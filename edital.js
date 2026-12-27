/* Conteúdo programático (resumo do Anexo 01 do Edital 005/2026) e questões autorais por item.
   Questões elaboradas por IA, não são de prova. */
const EDITAL = (function(){
const items = {};
const ORDER = [];
const def=(s,list)=>list.forEach(x=>{ items[x[0]]={id:x[0],s,name:x[1]}; ORDER.push(x[0]); });
def('port',[['interp','Compreensão e interpretação de textos'],['orto','Ortografia e uso dos porquês'],['acento','Acentuação'],['crase','Crase'],['semant','Sinônimos, antônimos, homônimos e parônimos'],['classes','Classes de palavras'],['frase','Frase simples e composta'],['pont','Pontuação'],['concord','Concordância'],['regencia','Regência'],['coloc','Colocação pronominal'],['figuras','Figuras de linguagem']]);
def('mat',[['razao','Razão e proporção'],['regra3','Regra de três'],['porcent','Porcentagem'],['juros','Juros compostos'],['estat','Tabelas, gráficos, média, moda, mediana e desvio'],['comb','Análise combinatória'],['prob','Probabilidade'],['prog','Progressões (PA e PG)'],['conj','Conjuntos'],['logica','Raciocínio lógico e problemas']]);
def('info',[['windows','Windows'],['word','Word'],['excel','Excel'],['ppt','PowerPoint'],['internet','Internet e intranet'],['arquivos','Arquivos, pastas e programas'],['seg','Segurança (apoio)']]);
def('leg',[['l036','Lei municipal 036/1998 (servidores)'],['l316','Lei municipal 316/2015 (Guarda de Marituba)'],['l318','Lei municipal 318/2015 (reestruturação e PCCR)'],['l13022','Lei 13.022/2014 (Estatuto das Guardas)']]);
def('esp',[['cf','Constituição Federal e direito constitucional'],['eca','Estatuto da Criança e do Adolescente'],['idoso','Estatuto da Pessoa Idosa'],['pcd','Estatuto da Pessoa com Deficiência'],['adm','Direito administrativo (inclui 9.784)'],['improb','Improbidade (8.429)'],['penal','Direito penal'],['ppenal','Processo penal (inclui arts. 158 a 184)'],['temp','Prisão temporária (7.960)'],['orcrim','Organização criminosa (12.850)'],['lavagem','Lavagem de dinheiro (9.613)'],['tortura','Tortura (9.455)'],['antic','Anticorrupção (12.846)'],['abuso','Abuso de autoridade (13.869)']]);

/* item das questões que já existiam */
const map={};
const put=(item,ids)=>ids.split(' ').forEach(i=>map[i]=item);
put('interp','p1-01 p1-02 p1-04 p1-05'); put('classes','p1-03');
put('crase','x58 x59'); put('orto','x60 x61 x62'); put('concord','x63 x64'); put('regencia','x65 x66');
put('logica','p1-06 p1-09 x72 x73 x74 x75 x76'); put('regra3','p1-07 x70 x71'); put('porcent','p1-08 x67 x68 x69'); put('juros','p1-10');
put('windows','p1-11 p1-14 p1-15'); put('excel','p1-12 x81'); put('word','p1-13 x82'); put('internet','x77 x78'); put('seg','x79 x80');
put('l036','p1-16 p1-20 p1-21 p1-23 p1-25 p1-27 p1-28 x21 x22 x23 x24 x25 x26 x27 x28 x29 x30 x31 x32 x33 x34');
put('l316','p1-18 p1-22 p1-24 p1-26 p1-30'); put('l13022','p1-17 p1-19 p1-29'); for(let i=0;i<=20;i++) map['x'+i]='l13022';
put('improb','p1-31 x51'); put('tortura','p1-32 p1-48 x52'); put('penal','p1-33 p1-43 p1-44 p1-47 x42 x43 x44 x45 x46');
put('idoso','p1-34 x55'); put('orcrim','p1-35 x53'); put('cf','p1-36 p1-39 x35 x36 x37 x38 x39 x40 x41'); put('lavagem','p1-37');
put('ppenal','p1-38 p1-41 p1-46 p1-50 x47'); put('eca','p1-40 x54'); put('adm','p1-42 p1-49 x48 x49 x50'); put('pcd','p1-45'); put('abuso','x56'); put('antic','x57');
put('acento','b1');

const Q=[];
let n=0;
function add(item,list){
  list.forEach(([q,right,w1,w2,w3,exp])=>{
    const opts=[w1,w2,w3]; const k=(n*7+3)%4; opts.splice(k,0,right);
    Q.push({id:'e'+n,subject:items[item].s,topic:items[item].name,item,difficulty:'medio',q,opts,answer:k,exp,source:'Questão autoral elaborada por IA. Confira no texto oficial.'});
    n++;
  });
}

/* ---------- Língua Portuguesa ---------- */
add('acento',[
['Todas as palavras devem ser acentuadas em:','lampada, oculos, medico','caju, urubu, tatu','item, hifens, itens','rubrica, recorde, ibero','Lâmpada, óculos e médico são proparoxítonas, e todas as proparoxítonas são acentuadas.'],
['Pelo Acordo Ortográfico, qual palavra NÃO leva acento?','ideia','herói','céu','dói','Ditongos abertos ei e oi perderam o acento em paroxítonas (ideia, jiboia). Continuam em oxítonas e monossílabos (herói, dói, céu).']]);
add('semant',[
['"Ratificar" e "retificar" são exemplos de:','parônimos','sinônimos','homônimos perfeitos','antônimos','Parônimos têm grafia e som parecidos e sentidos diferentes: ratificar é confirmar; retificar é corrigir.'],
['Complete: "O guarda prendeu o suspeito em ___."','flagrante','fragrante','flagante','fraglante','Flagrante é o que se observa no ato; fragrante significa perfumado.'],
['"Sessão", "seção" e "cessão" são:','homônimos homófonos (mesmo som, grafia e sentido diferentes)','sinônimos','antônimos','homógrafos','Sessão é reunião; seção é divisão ou departamento; cessão é o ato de ceder.'],
['O antônimo de "negligente" é:','diligente','displicente','omisso','indolente','Diligente é cuidadoso e aplicado, o oposto de negligente.']]);
add('frase',[
['"A guarda chegou e o tumulto acabou." O período é:','composto por coordenação','simples','composto por subordinação','uma frase nominal','Há dois verbos (duas orações) independentes, ligadas pela conjunção aditiva "e".'],
['Em "Espero que todos sejam aprovados", a oração destacada "que todos sejam aprovados" é:','subordinada substantiva objetiva direta','subordinada adjetiva','coordenada explicativa','subordinada adverbial causal','Ela funciona como objeto direto de "espero".'],
['Qual é uma oração sem sujeito?','Havia muitos candidatos na sala.','Chegaram os guardas.','Precisa-se de vigilantes.','Alguém bateu à porta.','"Haver" no sentido de existir é impessoal. Em "precisa-se de", o sujeito é indeterminado.']]);
add('pont',[
['Assinale a frase corretamente pontuada.','Os guardas, atentos, observavam a praça.','Os guardas atentos, observavam a praça.','Os guardas observavam, a praça.','Os, guardas atentos observavam a praça.','O termo "atentos" intercalado fica entre duas vírgulas. Não se separa sujeito de verbo nem verbo de complemento.'],
['Em "Candidatos, a prova começou", a vírgula separa:','o vocativo','o aposto','o sujeito','o adjunto adverbial','O vocativo é o chamamento e é sempre separado por vírgula.'],
['Em "Marituba, município do Pará, fará concurso", as vírgulas isolam:','um aposto explicativo','um vocativo','uma oração adjetiva restritiva','um predicativo do objeto','O aposto explica o termo anterior.']]);
add('coloc',[
['Segundo a norma culta, está correta a próclise em:','Não me avisaram da reunião.','Me avisaram da reunião.','Avisarei-te amanhã.','Tinha avisado-me.','Palavras negativas atraem o pronome. Não se inicia frase com pronome átono, nem se usa ênclise no futuro ou com particípio.'],
['No futuro do presente, sem palavra atrativa, a forma culta é:','Informar-te-ei o resultado.','Informarei-te o resultado.','Te informarei o resultado.','Informarei o resultado-te.','Com verbo no futuro iniciando a frase, usa-se a mesóclise.']]);
add('figuras',[
['"A cidade é uma selva de pedra." A figura é:','metáfora','comparação','metonímia','hipérbole','A comparação é direta, sem conectivo como "como".'],
['"Já falei isso um milhão de vezes." A figura é:','hipérbole','eufemismo','ironia','antítese','Há exagero intencional.'],
['"Ele passou desta para melhor." A figura é:','eufemismo','personificação','onomatopeia','pleonasmo','O eufemismo suaviza uma ideia desagradável.'],
['"O vento sussurrava na janela." A figura é:','personificação (prosopopeia)','metonímia','catacrese','elipse','Atribui ação humana a um ser inanimado.']]);

/* ---------- Matemática ---------- */
add('razao',[
['Em uma turma há 12 homens e 18 mulheres. A razão entre homens e o total é:','2/5','2/3','3/5','3/2','Total 30. 12/30 = 2/5.'],
['Dividindo 600 em partes proporcionais a 2 e 3, a maior parte é:','360','240','400','300','600 ÷ 5 = 120; a maior é 3 × 120 = 360.']]);
add('juros',[
['R$ 1.000 a juros compostos de 10% ao mês, após 2 meses, viram:','R$ 1.210','R$ 1.200','R$ 1.100','R$ 1.220','1.000 × 1,1 × 1,1 = 1.210.'],
['R$ 2.000 a juros compostos de 5% ao ano, por 2 anos, rendem de juros:','R$ 205','R$ 200','R$ 210','R$ 2.205','Montante = 2.000 × 1,05² = 2.205. Juros = 205.']]);
add('estat',[
['A média de 4, 6, 8 e 10 é:','7','6','8','7,5','(4+6+8+10) ÷ 4 = 28 ÷ 4 = 7.'],
['A mediana de 9, 3, 7, 5, 11 é:','7','5','9','35','Em ordem: 3, 5, 7, 9, 11. O valor central é 7.'],
['A moda de 2, 3, 3, 5, 5, 5, 8 é:','5','3','4','8','Moda é o valor que mais se repete.'],
['O desvio padrão dos valores 6, 6, 6, 6 é:','0','1','6','36','Sem variação em torno da média, o desvio é zero.'],
['Frequências por classe: 5, 8, 7. A frequência acumulada até a segunda classe é:','13','8','15','20','5 + 8 = 13.']]);
add('comb',[
['De quantas maneiras 4 pessoas podem formar uma fila?','24','16','12','4','4! = 4×3×2×1 = 24.'],
['Quantas duplas diferentes podem ser formadas com 6 guardas?','15','30','12','36','C(6,2) = (6×5)/2 = 15. A ordem não importa.'],
['Com os algarismos 1 a 5, sem repetir, quantos números de 3 algarismos existem?','60','125','10','15','5 × 4 × 3 = 60.'],
['Quantos anagramas tem a palavra ROTA?','24','12','16','4','Quatro letras distintas: 4! = 24.']]);
add('prob',[
['A probabilidade de sair número par em um dado comum é:','1/2','1/3','1/6','2/3','Há 3 pares (2, 4, 6) em 6 resultados.'],
['Em uma urna com 3 bolas azuis e 7 vermelhas, a chance de tirar uma azul é:','30%','3/7','70%','33%','3 em 10 = 30%.'],
['Lançando duas moedas, a probabilidade de duas caras é:','1/4','1/2','1/3','3/4','1/2 × 1/2 = 1/4.']]);
add('prog',[
['Na PA 3, 7, 11, ..., o 10º termo é:','39','40','43','36','a10 = 3 + 9 × 4 = 39.'],
['Na PG 2, 6, 18, ..., o 5º termo é:','162','54','486','90','Razão 3: 2 × 3⁴ = 162.'],
['A soma dos 10 primeiros números naturais positivos é:','55','45','50','110','(1 + 10) × 10 ÷ 2 = 55.']]);
add('conj',[
['Em um grupo de 40 pessoas, 25 gostam de futebol, 20 de vôlei e 10 dos dois. Quantas não gostam de nenhum?','5','10','15','0','Gostam de ao menos um: 25 + 20 − 10 = 35. Restam 5.'],
['Se A = {1,2,3,4} e B = {3,4,5}, então A ∩ B é:','{3,4}','{1,2,3,4,5}','{1,2}','{5}','A interseção reúne o que está nos dois.']]);

/* ---------- Informática ---------- */
add('ppt',[
['No PowerPoint, a tecla que inicia a apresentação desde o primeiro slide é:','F5','F2','F7','F12','F5 inicia do começo; Shift + F5 inicia do slide atual.'],
['O efeito aplicado na passagem de um slide para outro chama-se:','transição','animação','slide mestre','layout','Animação atua nos objetos dentro do slide; transição, entre slides.'],
['Para padronizar fonte e logotipo em todos os slides, usa-se:','Slide Mestre','Classificação de slides','Modo de leitura','Anotações','O Slide Mestre controla o modelo visual de toda a apresentação.']]);
add('internet',[
['A intranet é:','uma rede privada de uma organização que usa tecnologias da internet','a mesma coisa que a internet pública','um antivírus','um tipo de navegador','A intranet tem acesso restrito aos usuários da organização.'],
['Em um navegador, Ctrl + F5 serve para:','recarregar a página ignorando o cache','fechar a aba','abrir o histórico','salvar a página','Força o navegador a baixar os arquivos novamente.']]);
add('arquivos',[
['No Windows, apagar definitivamente um arquivo sem enviar à Lixeira:','Shift + Delete','Ctrl + Delete','Alt + Delete','Ctrl + X','Shift + Delete exclui sem passar pela Lixeira.'],
['A extensão típica de uma planilha do Excel 2016 é:','.xlsx','.docx','.pptx','.pdf','docx é do Word; pptx, do PowerPoint.']]);
add('windows',[
['No Windows, o atalho que abre o Explorador de Arquivos é:','Windows + E','Windows + L','Windows + D','Windows + R','L bloqueia, D mostra a área de trabalho e R abre Executar.']]);
add('excel',[
['No Excel, =MÉDIA(2;4;9) retorna:','5','15','4','9','(2+4+9) ÷ 3 = 5.'],
['No Excel, a referência $A$1 é:','absoluta','relativa','mista','circular','O cifrão trava coluna e linha ao copiar a fórmula.']]);

/* ---------- Conhecimentos específicos ---------- */
add('eca',[
['Pelo ECA, o adolescente só pode ser privado de liberdade em flagrante de ato infracional ou:','por ordem escrita e fundamentada da autoridade judiciária','por ordem verbal de qualquer autoridade','por pedido do diretor da escola','por decisão do Conselho Tutelar','Art. 106 do ECA.'],
['A internação antes da sentença pode durar, no máximo:','45 dias','30 dias','90 dias','6 meses','Art. 108 do ECA.'],
['A medida de internação não pode exceder:','3 anos','1 ano','5 anos','9 anos','Art. 121, § 3º. A liberação é compulsória aos 21 anos.'],
['Suspeita ou confirmação de maus-tratos contra criança deve ser comunicada obrigatoriamente ao:','Conselho Tutelar','Procon','Cartório de registro civil','Tribunal de Contas','Art. 13 do ECA, sem prejuízo de outras providências.'],
['Ato infracional praticado por criança (menos de 12 anos) sujeita-a a:','medidas de proteção','internação','liberdade assistida','prisão temporária','Art. 105 do ECA.']]);
add('idoso',[
['Entre as pessoas idosas, têm prioridade especial as maiores de:','80 anos','65 anos','70 anos','75 anos','Art. 3º, § 2º, do Estatuto.'],
['A gratuidade no transporte coletivo público urbano é assegurada pelo Estatuto aos maiores de:','65 anos','60 anos','70 anos','75 anos','Art. 39 do Estatuto.'],
['Suspeita de violência contra pessoa idosa atendida em serviço de saúde:','é de notificação compulsória','só é comunicada se a vítima pagar','é sigilosa e não pode ser comunicada','depende de ordem judicial','Art. 19 do Estatuto.']]);
add('pcd',[
['Pelo Estatuto, a deficiência NÃO afeta a plena capacidade civil da pessoa para:','casar-se e constituir união estável','nenhum ato da vida civil, pois é sempre incapaz','apenas votar','apenas assinar recibos','Art. 6º da Lei 13.146/2015.'],
['Considera-se pessoa com deficiência quem tem impedimento:','de longo prazo, físico, mental, intelectual ou sensorial, que com barreiras pode obstruir a participação em igualdade','apenas físico e temporário','somente visual ou auditivo','que impeça qualquer trabalho','Art. 2º da Lei 13.146/2015.'],
['Praticar discriminação contra pessoa em razão de sua deficiência é:','crime, com pena de reclusão e multa','apenas infração de trânsito','fato atípico','mera falta de educação sem sanção','Art. 88 da Lei 13.146/2015.']]);
add('temp',[
['A prisão temporária, como regra, tem prazo de:','5 dias, prorrogável por igual período em extrema e comprovada necessidade','10 dias, improrrogável','30 dias, prorrogável indefinidamente','24 horas','Art. 2º da Lei 7.960/1989.'],
['A prisão temporária é decretada:','pelo juiz, mediante representação da autoridade policial ou requerimento do Ministério Público','de ofício pela guarda municipal','pelo delegado, sem juiz','pelo prefeito','Art. 2º da Lei 7.960/1989.'],
['Nos crimes hediondos, a prisão temporária pode durar:','30 dias, prorrogáveis por mais 30','5 dias, sem prorrogação','15 dias, sem prorrogação','1 ano','Art. 2º, § 4º, da Lei 8.072/1990.']]);
add('ppenal',[
['Quando a infração deixa vestígios, o exame de corpo de delito é:','indispensável, não podendo a confissão supri-lo','dispensável se houver confissão','facultativo','exclusivo dos crimes contra o patrimônio','Art. 158 do CPP.'],
['A cadeia de custódia começa com:','a preservação do local de crime ou com procedimentos em que se detecte o vestígio','o julgamento','a sentença transitada em julgado','o arquivamento','Art. 158-A, § 1º, do CPP.'],
['Desaparecidos os vestígios, a falta do exame de corpo de delito poderá ser suprida pela:','prova testemunhal','confissão isolada','opinião da imprensa','presunção','Art. 167 do CPP.'],
['Isolar o local, na cadeia de custódia, significa:','evitar que se altere o estado das coisas, preservando o ambiente','descrever o vestígio em fotografias','embalar o vestígio','descartar o material','Art. 158-B, II, do CPP. Fotografar e descrever é a fixação.']]);
add('penal',[
['Solicitar ou receber vantagem indevida em razão da função é:','corrupção passiva','concussão','corrupção ativa','peculato','Art. 317 do CP. Na concussão o verbo é exigir; na ativa, o particular oferece ou promete.'],
['O funcionário que se apropria de bem que tem em posse em razão do cargo comete:','peculato','furto simples','estelionato','receptação','Art. 312 do CP.'],
['Opor-se à execução de ato legal mediante violência ou ameaça a funcionário competente é:','resistência','desobediência','desacato','denunciação caluniosa','Art. 329 do CP. Sem violência ou ameaça, pode ser desobediência.'],
['Desrespeitar funcionário público no exercício da função ou em razão dela é:','desacato','resistência','prevaricação','condescendência criminosa','Art. 331 do CP.'],
['Adquirir, em proveito próprio, coisa que sabe ser produto de crime é:','receptação','furto','apropriação indébita','extorsão','Art. 180 do CP.'],
['Praticar contra alguém, sem anuência, ato libidinoso para satisfazer a própria lascívia é, se não houver crime mais grave:','importunação sexual','assédio moral','injúria simples','ato obsceno','Art. 215-A do CP.']]);
add('cf',[
['Segundo a Constituição, a tortura é crime:','inafiançável e insuscetível de graça ou anistia','imprescritível e afiançável','de menor potencial ofensivo','punível apenas na esfera civil','Art. 5º, XLIII.'],
['O Município rege-se por:','lei orgânica','constituição municipal outorgada pelo Estado','decreto do prefeito','regimento interno da Câmara','Art. 29: lei orgânica votada em dois turnos e aprovada por dois terços da Câmara.'],
['Ninguém será preso senão em flagrante delito ou por:','ordem escrita e fundamentada de autoridade judiciária competente, ressalvadas as exceções militares','ordem verbal de autoridade policial','decisão do síndico','requisição do prefeito','Art. 5º, LXI.']]);
add('adm',[
['A Administração deve anular seus atos ilegais e pode revogá-los por:','conveniência ou oportunidade, respeitados os direitos adquiridos','ilegalidade apenas','vontade do servidor','decisão exclusiva do Judiciário','Art. 53 da Lei 9.784/1999.'],
['O direito de anular atos com efeitos favoráveis ao destinatário decai, salvo má-fé, em:','5 anos','2 anos','10 anos','20 anos','Art. 54 da Lei 9.784/1999.'],
['A competência administrativa é:','irrenunciável','livremente renunciável','sempre delegável, sem exceções','privada do particular','Art. 11 da Lei 9.784/1999.']]);
add('tortura',[
['A condenação por crime de tortura acarreta a perda do cargo e a interdição para exercê-lo:','pelo dobro do prazo da pena aplicada','pela metade da pena','por 1 ano','apenas enquanto durar o processo','Art. 1º, § 5º, da Lei 9.455/1997.'],
['Quem se omite diante da tortura, tendo o dever de evitá-la ou apurá-la:','responde criminalmente','não comete crime','só recebe advertência','é isento se for superior hierárquico','Art. 1º, § 2º, da Lei 9.455/1997.']]);
add('lavagem',[
['Lavagem de dinheiro consiste em:','ocultar ou dissimular a origem de bens ou valores provenientes de infração penal','sonegar uma multa de trânsito','emprestar dinheiro a juros','gastar o próprio salário','Art. 1º da Lei 9.613/1998.'],
['O julgamento do crime de lavagem:','independe do julgamento da infração penal antecedente','exige condenação prévia pelo antecedente','é sempre da Justiça do Trabalho','só ocorre após 5 anos','Art. 2º, II, da Lei 9.613/1998.']]);
add('orcrim',[
['Na organização criminosa, a ação controlada consiste em:','retardar a intervenção policial para agir no momento mais eficaz à prova','prender imediatamente todos os suspeitos','arquivar o inquérito','divulgar a investigação','Art. 8º da Lei 12.850/2013.']]);
add('antic',[
['A responsabilidade da pessoa jurídica na Lei Anticorrupção é:','objetiva, nas esferas administrativa e civil','subjetiva, exigindo dolo do dono','apenas penal','inexistente se houver gerente','Art. 2º da Lei 12.846/2013.']]);
add('abuso',[
['A divergência na interpretação de lei ou na avaliação de fatos e provas:','não configura abuso de autoridade','configura sempre abuso','é crime de tortura','gera demissão automática','Art. 1º, § 2º, da Lei 13.869/2019.'],
['Pode ser sujeito ativo de abuso de autoridade:','qualquer agente público, servidor ou não','apenas juízes','apenas militares','somente particulares','Art. 2º da Lei 13.869/2019.']]);

function tag(list){ list.forEach(q=>{ if(!q.item && map[q.id]) q.item=map[q.id]; }); }
return {items, order:ORDER, questions:Q, tag};
})();
