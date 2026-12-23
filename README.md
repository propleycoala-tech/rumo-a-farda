# Rumo à Farda

Protótipo de PWA para preparação ao concurso da Guarda Municipal de Marituba (PA).
Slogan: SUA PREPARAÇÃO. SUA DISCIPLINA. SUA APROVAÇÃO.

## Como abrir

1. Publique a pasta em um HTTPS (GitHub Pages, Vercel ou Cloudflare Pages). Service worker e instalação exigem HTTPS.
2. No Android, abra o link no Google Chrome e escolha "Adicionar à tela inicial".
3. Crie o perfil de cada candidato. Cada um usa o próprio celular.

Para testar no computador, sirva a pasta com qualquer servidor estático, por exemplo `python3 -m http.server 8000`, e abra `http://localhost:8000`.

## O que funciona nesta versão

- Perfis locais (até 2), com nome, meta diária e data da prova opcional.
- Matérias com assuntos da estrutura de referência e questões cadastradas.
- Resposta com correção imediata, explicação e comentário sobre a alternativa escolhida.
- XP, níveis e sequência de dias. XP de acerto só é dado na primeira vez que a questão é acertada.
- Meus erros e revisão espaçada (1, 3, 7 e 14 dias).
- Favoritos e anotações por questão de erro.
- Simulados com cronômetro configurável, navegação, marcação para revisar, finalização manual ou automática, resultado por matéria e gabarito comentado.
- Desempenho calculado somente a partir do histórico salvo.
- Importação de questões em JSON com validação, e exportação de backup.
- Funcionamento offline do aplicativo (service worker) e dos dados (armazenamento local).

## O que ainda não está implementado

- Autenticação real, recuperação de senha e RLS. Hoje o perfil é local, sem senha.
- Sincronização entre dois celulares, desafios e incentivos entre os candidatos. Exige backend (Supabase, previsto na arquitetura).
- Cadastro do conteúdo oficial do edital. A estrutura de matérias é apenas de referência.
- Banco de questões de Legislação e Conhecimentos Específicos. Só há questões autorais de exemplo em Português, Matemática e Informática.
- Caderno de resumos, biblioteca de PDFs e modo de estudo adaptativo mais sofisticado.
- Ícone e splash finais.

## Regras de conteúdo

- Não inventar leis, artigos, datas ou critérios de avaliação.
- Questões autorais devem ser identificadas como tal. Questões de prova anterior só entram com origem verificada.
- Antes de usar qualquer conteúdo, confira o edital, as retificações e a legislação vigente.

## Estrutura

```
index.html      aplicativo completo (HTML, CSS e JavaScript)
manifest.json   instalação como PWA
sw.js           cache offline
icons/          ícones 192 e 512
```

## Backup

Em Perfil, toque em "Exportar backup (JSON)". O arquivo contém todos os perfis, histórico e questões importadas. Para restaurar, a versão atual ainda não tem importação de backup; guarde o arquivo como cópia.
