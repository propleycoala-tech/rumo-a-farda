/* Login e sincronização (Supabase). A chave abaixo é a PÚBLICA: o acesso aos dados é protegido no banco (RLS). */
const Cloud = (function(){
  const URL_ = 'https://icmvaqqfasvqoqgcwzyo.supabase.co';
  const PUB = 'sb_publishable_U3WVH8L1uI9sz7oTwbY6lA_UZYVEmSP';
  const AUTH = 'rumo-a-farda:auth';
  const BASE = 'rumo-a-farda:v1';
  let ses = null;
  try{ ses = JSON.parse(localStorage.getItem(AUTH)); }catch(e){}

  const keep = s => { ses = s; try{ s ? localStorage.setItem(AUTH, JSON.stringify(s)) : localStorage.removeItem(AUTH); }catch(e){} };
  const toSession = d => ({access:d.access_token, refresh:d.refresh_token, exp:Date.now()+(d.expires_in||3600)*1000, uid:d.user.id, email:d.user.email});

  function explain(d, status){
    const t = String((d && (d.error_code||d.code))||'') + ' ' + String((d && (d.msg||d.message||d.error_description))||'');
    if(/invalid_credentials|Invalid login/i.test(t)) return 'E-mail ou senha incorretos.';
    if(/already (been )?registered|user_already_exists/i.test(t)) return 'Essa conta já existe. Toque em ENTRAR.';
    if(/Database error|email_nao_autorizado/i.test(t)) return 'Este e-mail não está autorizado a usar o app.';
    if(/weak_password|at least/i.test(t)) return 'Senha muito fraca. Use pelo menos 8 caracteres.';
    if(/email_address_not_authorized|not authorized|email_not_confirmed|not confirmed|rate limit/i.test(t)) return 'A confirmação por e-mail ainda está ligada no Supabase. Desligue "Confirm email".';
    return 'Não foi possível concluir (erro '+status+').';
  }
  async function call(path, opt){
    opt = opt || {};
    const h = {apikey:PUB, 'Content-Type':'application/json'};
    if(opt.token) h.Authorization = 'Bearer '+opt.token;
    if(opt.prefer) h.Prefer = opt.prefer;
    let r;
    try{ r = await fetch(URL_+path, {method:opt.method||'GET', headers:h, body:opt.body?JSON.stringify(opt.body):undefined}); }
    catch(e){ const x = new Error('Sem conexão com a internet.'); x.offline = true; throw x; }
    const txt = await r.text(); let d = null; try{ d = txt ? JSON.parse(txt) : null; }catch(e){}
    if(!r.ok){ const x = new Error(explain(d, r.status)); x.status = r.status; throw x; }
    return d;
  }

  async function signIn(email, password){
    keep(toSession(await call('/auth/v1/token?grant_type=password', {method:'POST', body:{email, password}})));
  }
  async function signUp(email, password){
    const d = await call('/auth/v1/signup', {method:'POST', body:{email, password}});
    if(d && d.access_token) return keep(toSession(d));
    throw new Error('Conta criada, mas falta confirmar o e-mail. Desligue "Confirm email" no Supabase ou abra o link recebido e depois toque em ENTRAR.');
  }
  let refreshing = null;
  async function token(){
    if(!ses) throw new Error('Entre na sua conta.');
    if(ses.exp - Date.now() > 60000) return ses.access;
    if(!refreshing) refreshing = call('/auth/v1/token?grant_type=refresh_token', {method:'POST', body:{refresh_token:ses.refresh}})
      .then(d => keep(toSession(d)))
      .catch(e => { if(e.status === 400 || e.status === 401 || e.status === 403) keep(null); throw e; })
      .finally(() => { refreshing = null; });
    await refreshing;
    return ses.access;
  }
  async function signOut(){
    const t = ses && ses.access; keep(null);
    if(t) try{ await call('/auth/v1/logout?scope=local', {method:'POST', token:t}); }catch(e){}
  }
  async function changePassword(password){
    await call('/auth/v1/user', {method:'PUT', token:await token(), body:{password}});
  }

  /* Une o progresso de dois aparelhos sem perder respostas. */
  function mergeProfile(a, b){
    if(!a) return b; if(!b) return a;
    if((a.resetAt||0) !== (b.resetAt||0)) return (a.resetAt||0) > (b.resetAt||0) ? a : b;
    const [n, o] = (a.updatedAt||0) >= (b.updatedAt||0) ? [a, b] : [b, a];
    const union = (x, y, key) => { const m = new Map(); (x||[]).concat(y||[]).forEach(i => m.set(key(i), i)); return [...m.values()]; };
    const log = union(o.log, n.log, i => i.q+'|'+i.t).sort((x, y) => x.t - y.t);
    return Object.assign({}, o, n, {
      xp: Math.max(a.xp, b.xp), log,
      days: union(a.days, b.days, i => i).sort(),
      correct: Object.assign({}, o.correct, n.correct),
      reviewed: Object.assign({}, o.reviewed, n.reviewed),
      sims: union(o.sims, n.sims, i => JSON.stringify(i)).sort((x, y) => String(y.d).localeCompare(String(x.d)))
    });
  }

  async function sync(local){
    const t = await token(), uid = ses.uid;
    const rows = await call('/rest/v1/app_state?select=data&user_id=eq.'+uid, {token:t});
    const remote = rows && rows[0] && rows[0].data;
    const now = local();
    const profile = mergeProfile(now.profile, remote && remote.profile);
    const custom = [...new Map(((remote && remote.custom)||[]).concat(now.custom||[]).map(q => [q.id, q])).values()];
    return {profile, custom};
  }
  const upsert = 'resolution=merge-duplicates,return=minimal';
  async function push(data, summary){
    const t = await token(), uid = ses.uid, at = new Date().toISOString();
    await call('/rest/v1/app_state?on_conflict=user_id', {method:'POST', token:t, prefer:upsert, body:{user_id:uid, data, updated_at:at}});
    if(summary) await call('/rest/v1/duo_summary?on_conflict=user_id', {method:'POST', token:t, prefer:upsert, body:Object.assign({user_id:uid, updated_at:at}, summary)});
  }
  async function partners(){
    const t = await token();
    return call('/rest/v1/duo_summary?select=name,xp,answered,correct,days,updated_at&user_id=neq.'+ses.uid, {token:t});
  }

  return {BASE, signIn, signUp, signOut, changePassword, sync, push, partners, mergeProfile,
    get session(){ return ses; },
    key: () => ses ? BASE+':'+ses.uid : BASE};
})();
