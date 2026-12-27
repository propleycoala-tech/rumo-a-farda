/* Questões autorais, elaboradas por IA. Não são de prova. [matéria, assunto, enunciado, certa, errada, errada, errada, explicação, base] */
const EXTRA = (function(){
const A='Lei nº 13.022/2014',M='Legislação municipal aplicável',S='Demais conteúdos previstos no edital';
const R=[];
const add=(s,tp,base,list)=>list.forEach(x=>R.push([s,tp,x[0],x[1],x[2],x[3],x[4],x[5],base+(x[6]?', art. '+x[6]:'')]));
add('leg',A,A,[
['Segundo o Estatuto Geral, as guardas municipais são instituições:','civis, uniformizadas e armadas conforme a lei','militares e auxiliares do Exército','civis e obrigatoriamente desarmadas','militares estaduais subordinadas à PM','A guarda é civil e faz proteção municipal preventiva.','2º'],
['Qual NÃO é princípio mínimo de atuação da guarda municipal?','Investigação de infrações penais','Patrulhamento preventivo','Uso progressivo da força','Preservação da vida','Investigar crimes é função de polícia judiciária, não está entre os princípios.','3º'],
['A competência geral das guardas municipais é proteger:','bens, serviços, logradouros públicos e instalações do Município','apenas os prédios da Prefeitura','rodovias federais','qualquer patrimônio privado','É a regra geral, que inclui bens de uso comum, especial e dominiais.','4º'],
['Sobre flagrante delito, compete à guarda municipal encaminhar o autor:','ao delegado de polícia, preservando o local do crime quando possível','ao Prefeito','ao comandante da Polícia Militar','ao juiz, após investigação própria','O destino é o delegado de polícia.','5º, XIV'],
['É competência específica da guarda municipal:','atuar na segurança escolar, com ações preventivas e educativas','apurar infrações penais por inquérito','fazer a segurança das fronteiras','julgar infrações de postura','A segurança escolar está entre as competências específicas.','5º, XVIII'],
['O número de telefone destinado às guardas municipais é o:','153','190','193','199','A lei prevê o número 153 e faixa exclusiva de rádio.','17'],
['O Município pode criar sua guarda municipal por meio de:','lei','decreto','portaria','resolução da Câmara','A criação exige lei.','6º'],
['A guarda municipal é subordinada:','ao chefe do Poder Executivo municipal','ao Presidente da Câmara','ao Governador do Estado','ao Ministério da Justiça','Subordinação ao Prefeito.','6º'],
['Em Município com até 50 mil habitantes, o efetivo não pode superar:','0,4% da população','0,3% da população','0,2% da população','1% da população','Até 50 mil habitantes: 0,4%.','7º'],
['Em Município com mais de 500 mil habitantes, o limite do efetivo é de:','0,2% da população, respeitado o piso da faixa anterior','0,4% da população','0,5% da população','0,3% sem qualquer ressalva','Acima de 500 mil: 0,2%, não inferior ao da faixa anterior.','7º, III'],
['Qual é requisito básico para investidura no cargo de guarda municipal?','Nível médio completo de escolaridade','Nível superior completo','Idade mínima de 21 anos','Experiência militar','O Estatuto exige nível médio e 18 anos; a lei municipal pode acrescentar requisitos.','10'],
['A idade mínima prevista no Estatuto Geral é de:','18 anos','16 anos','21 anos','25 anos','18 anos.','10, V'],
['A idoneidade moral é comprovada por:','investigação social e certidões das Justiças estadual, federal e distrital','declaração de dois vizinhos','carta do empregador anterior','apenas atestado médico','É o que prevê o requisito de idoneidade.','10, VII'],
['O controle interno por corregedoria é obrigatório em guardas:','com efetivo superior a 50 servidores e em todas as que usam arma de fogo','somente em capitais','apenas com mais de 500 servidores','nunca é obrigatório','Vale para mais de 50 servidores e para guardas armadas.','13, I'],
['O controle externo das guardas municipais é exercido por:','ouvidoria independente em relação à direção da guarda','corregedoria interna','comandante da guarda','sindicato da categoria','Ouvidoria independente, em qualquer guarda.','13, II'],
['Quanto ao regime disciplinar, as guardas municipais:','não podem estar sujeitas a regulamentos de natureza militar','seguem o regulamento do Exército','seguem o código da Polícia Militar','dispensam código de conduta','Têm código de conduta próprio, definido em lei municipal.','14'],
['Nos primeiros quatro anos de funcionamento, a guarda pode ser dirigida por:','profissional de fora dos seus quadros, preferencialmente com experiência em segurança','somente oficial da PM','somente o Prefeito','exclusivamente membro da carreira','Depois desse período, os cargos em comissão são de membros da carreira.','15, § 1º'],
['A estrutura hierárquica da guarda municipal:','não pode usar postos, graduações e distintivos idênticos aos militares','deve copiar as patentes da PM','usa as mesmas graduações do Exército','não admite hierarquia','A lei veda a identidade com as forças militares.','19'],
['Os uniformes das guardas municipais são preferencialmente na cor:','azul-marinho','verde-oliva','preta','cáqui','Padronização preferencial em azul-marinho.','21'],
['Antes da condenação definitiva, o guarda municipal preso tem direito a:','cela isolada dos demais presos','prisão domiciliar obrigatória','liberdade automática','julgamento militar','A lei assegura cela isolada.','18'],
['O porte de arma do guarda pode ser suspenso por:','restrição médica, decisão judicial ou justificativa do dirigente','pedido de qualquer cidadão','mudança de Prefeito','férias do servidor','São as três hipóteses legais.','16']]);
add('leg',M,'Lei municipal nº 036/1998',[
['O prazo para a posse em cargo público municipal é de:','30 dias, contados da publicação do ato de provimento','3 dias','15 dias úteis','60 dias','30 dias improrrogáveis.','17'],
['Após a posse, o prazo para entrar em exercício é de:','3 dias','30 dias','10 dias úteis','90 dias','3 dias, contados da posse.','19'],
['O estágio probatório previsto na lei dura:','3 anos','2 anos','1 ano','5 anos','São 3 anos, com avaliações periódicas.','23'],
['A posse depende de:','inspeção médica prévia e declaração de bens','estágio probatório concluído','três anos de exercício','autorização da Câmara','Ambas são exigidas na posse.','17 e 18'],
['O servidor tem direito a quantos dias de férias por ano?','30 dias consecutivos','20 dias úteis','45 dias','15 dias','Acumuláveis em no máximo dois períodos.','89'],
['O afastamento por casamento ou falecimento de cônjuge, pais, filhos ou irmãos é de até:','5 dias','8 dias','3 dias','15 dias','Sem prejuízo da remuneração.','109, III'],
['A licença-gestante é de:','120 dias consecutivos','90 dias','30 dias','150 dias','Sem prejuízo da remuneração.','218'],
['A licença para tratar de interesses particulares é:','de até 2 anos, sem remuneração','de até 6 meses, com remuneração','de 1 ano, com metade do salário','ilimitada','Sem remuneração.','104'],
['A penalidade de suspensão pode chegar a:','90 dias','30 dias','120 dias','180 dias','Limite de 90 dias.','141'],
['Configura abandono de cargo a ausência intencional por mais de:','30 dias consecutivos','10 dias consecutivos','60 dias intercalados','5 dias','Abandono é ausência intencional superior a 30 dias seguidos.','146'],
['A ação disciplinar quanto à advertência prescreve em:','1 ano','2 anos','5 anos','6 meses','Advertência 1 ano, suspensão 2 anos, demissão 5 anos.','152'],
['A ação disciplinar quanto a infrações puníveis com demissão prescreve em:','5 anos','1 ano','2 anos','10 anos','5 anos para demissão.','152'],
['A comissão de processo disciplinar é composta por:','3 servidores estáveis','5 vereadores','1 delegado','2 comissionados','Três servidores estáveis.','159'],
['O prazo de defesa escrita do indiciado é de:','10 dias','5 dias','30 dias','48 horas','10 dias.','171']]);
add('esp','Constituição Federal','Constituição Federal',[
['Segundo a Constituição, os Municípios podem constituir guardas municipais destinadas à:','proteção de seus bens, serviços e instalações','polícia judiciária','polícia ostensiva estadual','segurança das fronteiras','Texto do § 8º.','144, § 8º'],
['Qual NÃO é princípio expresso da administração pública no caput do art. 37?','Razoabilidade','Legalidade','Impessoalidade','Eficiência','O caput lista legalidade, impessoalidade, moralidade, publicidade e eficiência.','37'],
['A investidura em cargo efetivo depende de:','aprovação em concurso de provas ou de provas e títulos','indicação do Prefeito','sorteio','eleição','Ressalvados os cargos em comissão.','37, II'],
['São estáveis, após quantos anos de efetivo exercício, os servidores concursados?','Três','Dois','Cinco','Um','Três anos.','41'],
['A casa é asilo inviolável. É permitido entrar à noite sem consentimento em caso de:','flagrante delito, desastre ou para prestar socorro','ordem judicial','suspeita genérica','cobrança de dívida','Por ordem judicial, somente durante o dia.','5º, XI'],
['O habeas corpus protege a:','liberdade de locomoção','informação pessoal em banco de dados','propriedade','liberdade de imprensa','Para dados pessoais usa-se o habeas data.','5º, LXVIII'],
['A prática do racismo constitui crime:','inafiançável e imprescritível','afiançável e prescritível','apenas administrativo','anistiável a qualquer tempo','Sujeito à pena de reclusão.','5º, XLII']]);
add('esp','Direito Penal e Processo Penal','Código Penal e CPP',[
['Age em legítima defesa quem repele injusta agressão atual ou iminente:','usando moderadamente os meios necessários','com qualquer meio e sem limite','somente para defender a si mesmo','apenas depois de cessada a agressão','Vale para direito próprio ou alheio.','CP 25'],
['São excludentes de ilicitude:','estado de necessidade, legítima defesa, estrito cumprimento do dever legal e exercício regular de direito','erro, dolo, culpa e coação','menoridade e embriaguez','prescrição e decadência','Rol do Código Penal.','CP 23'],
['Subtrair coisa alheia móvel mediante violência ou grave ameaça é:','roubo','furto','apropriação indébita','estelionato','Sem violência ou ameaça seria furto.','CP 157'],
['Exigir vantagem indevida em razão da função pública caracteriza:','concussão','corrupção passiva','peculato','prevaricação','Exigir é concussão; solicitar ou receber é corrupção passiva.','CP 316'],
['Retardar ato de ofício para satisfazer interesse ou sentimento pessoal é:','prevaricação','concussão','corrupção ativa','desacato','É o crime de prevaricação.','CP 319'],
['Quem, sendo do povo, encontra alguém em flagrante delito:','pode prendê-lo','deve ignorar','precisa de mandado','só pode filmar','Qualquer do povo pode; autoridades policiais devem.','CPP 301']]);
add('esp','Direito Administrativo','Leis administrativas',[
['A sanção de polícia que interdita estabelecimento irregular expressa o:','poder de polícia','poder hierárquico','poder regulamentar','poder legislativo','O poder de polícia limita direitos em favor do interesse público.',''],
['A responsabilidade civil do Estado por danos causados por seus agentes é, em regra:','objetiva, com direito de regresso em caso de dolo ou culpa','subjetiva em todos os casos','inexistente','exclusiva do servidor','Constituição, art. 37, § 6º.',''],
['No processo administrativo federal, o prazo geral para recorrer é de:','10 dias','5 dias','15 dias','30 dias','Lei 9.784/1999, art. 59.',''],
['Após a Lei 14.230/2021, o ato de improbidade exige:','dolo','culpa leve','qualquer irregularidade','apenas prejuízo presumido','Lei 8.429/1992, art. 1º.','']]);
add('esp',S,'Leis especiais',[
['Constranger alguém com violência, causando sofrimento, para obter confissão é crime de:','tortura','lesão leve apenas','abuso de confiança','constrangimento ilegal apenas','Lei 9.455/1997, art. 1º, I, "a".',''],
['Organização criminosa exige a associação de, no mínimo:','4 pessoas','2 pessoas','3 pessoas','10 pessoas','Lei 12.850/2013, art. 1º, § 1º.',''],
['Para o ECA, considera-se criança a pessoa:','até 12 anos incompletos','até 14 anos completos','até 16 anos','até 18 anos','Adolescente é de 12 a 18 anos. ECA, art. 2º.',''],
['Para o Estatuto, pessoa idosa é a de idade igual ou superior a:','60 anos','55 anos','65 anos','70 anos','Lei 10.741/2003, art. 1º.',''],
['Os crimes da Lei de Abuso de Autoridade exigem finalidade de:','prejudicar outrem, beneficiar a si ou a terceiro, ou por capricho ou satisfação pessoal','obter apenas vantagem em dinheiro','cumprir ordem superior','nenhuma, bastando o erro','Lei 13.869/2019, art. 1º, § 1º.',''],
['A Lei 12.846/2013 (Anticorrupção) trata principalmente da:','responsabilização objetiva de pessoas jurídicas por atos contra a administração','prisão de servidores','regulação do trânsito','proteção de dados','Responsabilidade civil e administrativa de empresas.','']]);
add('port','Crase','Gramática',[
['Assinale o uso correto da crase.','Fui à escola.','Fui à pé.','Começou à chover.','Entreguei à ele.','"Ir a" + artigo "a" de "a escola". Não há crase antes de masculino, verbo ou pronome pessoal.',''],
['Em qual frase a crase é obrigatória?','A reunião será às 8 horas.','Andamos a cavalo.','Ficaram cara a cara.','Voltou a estudar.','Indicação de horas pede crase.','']]);
add('port','Ortografia','Gramática',[
['Complete: "Não sei ___ ele faltou."','por que','porque','porquê','por quê','Equivale a "por qual motivo": separado e sem acento no meio da frase.',''],
['Assinale a grafia correta.','exceção','excessão','esceção','exeção','Exceção, com xc e ç.',''],
['"Ele agiu ___ e foi ___ recebido." Complete.','mal / mal','mau / mal','mal / mau','mau / mau','Mal é o contrário de bem; mau é o contrário de bom.','']]);
add('port','Concordância','Gramática',[
['Assinale a frase correta.','Faltam duas questões.','Falta duas questões.','Haviam erros na prova.','Fazem dois meses.','O sujeito "duas questões" leva o verbo ao plural.',''],
['Complete: "Seguem ___ os documentos."','anexos','anexo','anexa','em anexos','"Anexo" concorda com o substantivo.','']]);
add('port','Regência','Gramática',[
['No sentido de "ver", a forma culta é:','Assisti ao filme.','Assisti o filme.','Assisti no filme.','Assisti do filme.','Assistir (ver) pede a preposição "a".',''],
['Assinale a regência correta.','Prefiro estudar a sair.','Prefiro estudar do que sair.','Prefiro mais estudar que sair.','Prefiro estudar que sair.','Preferir uma coisa a outra.','']]);
add('mat','Porcentagem','Cálculo',[
['Um salário de R$ 1.800 com aumento de 10% passa a:','R$ 1.980','R$ 1.810','R$ 1.900','R$ 2.000','1.800 × 1,10 = 1.980.',''],
['Em uma prova de 50 questões, 30 acertos equivalem a:','60%','30%','50%','70%','30 ÷ 50 = 0,6.',''],
['Um preço subiu 20% e depois caiu 20%. O resultado em relação ao inicial é:','queda de 4%','igual','alta de 4%','queda de 20%','1,2 × 0,8 = 0,96.','']]);
add('mat','Regra de três','Cálculo',[
['Se 3 viaturas gastam 90 litros, 5 viaturas iguais gastam:','150 litros','120 litros','180 litros','54 litros','90 ÷ 3 = 30; 30 × 5 = 150.',''],
['6 pessoas fazem um serviço em 10 dias. 15 pessoas fazem em:','4 dias','25 dias','5 dias','8 dias','Inversa: 6 × 10 ÷ 15 = 4.','']]);
add('mat','Sequências lógicas','Raciocínio',[
['Complete: 3, 6, 11, 18, 27, ...','38','36','34','40','Diferenças 3, 5, 7, 9, 11.',''],
['Complete: 1, 1, 2, 3, 5, 8, ...','13','11','12','16','Cada termo é a soma dos dois anteriores.','']]);
add('mat','Raciocínio lógico','Lógica',[
['A negação de "Todos os guardas são pontuais" é:','Algum guarda não é pontual','Nenhum guarda é pontual','Todos os guardas são atrasados','Algum guarda é pontual','Para negar "todos", basta um que não.',''],
['"Se chove, a rua molha" equivale a:','Se a rua não molha, não chove','Se não chove, a rua não molha','Se a rua molha, chove','Chove e a rua não molha','É a contrapositiva.',''],
['A negação de "João estuda e Maria trabalha" é:','João não estuda ou Maria não trabalha','João não estuda e Maria não trabalha','João estuda ou Maria trabalha','Se João estuda, Maria trabalha','Nega-se cada parte e troca-se "e" por "ou".','']]);
add('info','Internet','Informática',[
['O protocolo que indica navegação criptografada é:','HTTPS','HTTP','FTP','SMTP','O S indica conexão segura.',''],
['Ao enviar e-mail sem revelar os destinatários uns aos outros, usa-se:','Cco (cópia oculta)','Cc','Para','Assunto','Cco oculta os endereços.','']]);
add('info','Segurança da informação','Informática',[
['Programa que sequestra arquivos e pede resgate é o:','ransomware','spyware','adware','firewall','Ransomware criptografa e cobra resgate.',''],
['Mensagem falsa de banco pedindo senha é exemplo de:','phishing','backup','cache','spam inofensivo','É tentativa de roubar dados.','']]);
add('info','Pacote de escritório','Informática',[
['No Excel, a fórmula que soma de A1 a A10 é:','=SOMA(A1:A10)','=SOMA(A1;A10)','=MEDIA(A1:A10)','SOMA A1-A10','Dois-pontos indica intervalo; ponto e vírgula somaria só as duas células.',''],
['No Word, Ctrl + B (versão em português) serve para:','salvar','negrito','buscar','imprimir','No Word em português, Ctrl+B salva e Ctrl+N aplica negrito.','']]);
return R.map((r,i)=>{ const o=[r[3],r[4],r[5],r[6]]; const k=(i*7+3)%4; [o[0],o[k]]=[o[k],o[0]];
  return {id:'x'+i,subject:r[0],topic:r[1],difficulty:'medio',q:r[2],opts:o,answer:k,exp:r[7],source:'Questão autoral elaborada por IA, não é de prova. Base: '+r[8]+'.'}; });
})();
