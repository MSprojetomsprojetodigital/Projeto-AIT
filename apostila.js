// ============================================
// APOSTILA DE LEGISLAÇÃO — aulas + exercícios de fixação
// Conteúdo em linguagem simples, baseado no CTB e nas resoluções do CONTRAN.
// ============================================
(function(){

const MODS=[
// ---------------------------------------------------------------
{id:'snt',icon:'🏛️',title:'O CTB e o Sistema Nacional de Trânsito',desc:'Quem faz as regras, quem fiscaliza e os tipos de via',min:12,
html:`
<h2>🏛️ O CTB e o Sistema Nacional de Trânsito</h2>
<h3>O que é o CTB</h3>
<p>O <strong>Código de Trânsito Brasileiro (Lei nº 9.503/1997)</strong> está em vigor desde janeiro de 1998 e vale em todo o país, para todos: motoristas, motociclistas, ciclistas, pedestres e passageiros.</p>
<ul><li><strong>Anexo I:</strong> conceitos e definições (o "dicionário" do trânsito).</li><li><strong>Anexo II:</strong> a sinalização (placas, marcas no chão, semáforos, gestos).</li></ul>
<div class="highlight-box"><div class="label">PRINCÍPIO Nº 1</div><div class="value">O trânsito seguro é um <strong>direito de todos</strong> e um <strong>dever</strong> dos órgãos de trânsito, que devem dar prioridade à <strong>defesa da vida</strong> (Art. 1º).</div></div>

<h3>Quem é quem no Sistema Nacional de Trânsito (SNT)</h3>
<table class="ap-table"><tr><th>Órgão</th><th>O que faz</th></tr>
<tr><td><strong>CONTRAN</strong></td><td>Órgão <strong>máximo normativo</strong> e coordenador. Cria as resoluções.</td></tr>
<tr><td><strong>CETRAN</strong> (estados) e <strong>CONTRANDIFE</strong> (DF)</td><td>Órgãos normativos e consultivos regionais. Julgam recursos em <strong>2ª instância</strong>.</td></tr>
<tr><td><strong>SENATRAN</strong> (antigo DENATRAN)</td><td>Órgão <strong>máximo executivo</strong> da União. Cuida dos cadastros nacionais de condutores (RENACH) e veículos (RENAVAM).</td></tr>
<tr><td><strong>DETRAN</strong></td><td>Órgão executivo do estado: <strong>habilitação</strong>, <strong>registro</strong> e <strong>licenciamento</strong> de veículos.</td></tr>
<tr><td><strong>Órgão municipal</strong></td><td>Trânsito da cidade: semáforos, estacionamento, fiscalização urbana.</td></tr>
<tr><td><strong>DNIT</strong> e <strong>DER</strong></td><td>Órgãos rodoviários: rodovias federais (DNIT) e estaduais (DER).</td></tr>
<tr><td><strong>PRF</strong></td><td>Policiamento e fiscalização nas <strong>rodovias federais</strong>.</td></tr>
<tr><td><strong>Polícia Militar</strong></td><td>Fiscaliza por <strong>convênio</strong> com os órgãos de trânsito.</td></tr>
<tr><td><strong>JARI</strong></td><td>Julga os recursos contra multas em <strong>1ª instância</strong>.</td></tr></table>
<div class="tip-box"><div class="label">🧠 MACETE</div><div class="value"><strong>CON</strong>TRAN <strong>CON</strong>stitui as regras · DE<strong>TRAN</strong> cuida do seu documento · <strong>J</strong>ARI <strong>J</strong>ulga primeiro · CE<strong>TRAN</strong> julga depois.</div></div>

<h3>Tipos de via (Art. 60)</h3>
<table class="ap-table"><tr><th>Via</th><th>Como reconhecer</th><th>Limite sem placa</th></tr>
<tr><td>Trânsito rápido</td><td>Sem semáforo, sem acesso direto aos lotes e sem travessia de pedestres no mesmo nível</td><td>80 km/h</td></tr>
<tr><td>Arterial</td><td>Cruzamentos no mesmo nível, geralmente com semáforo; liga regiões da cidade</td><td>60 km/h</td></tr>
<tr><td>Coletora</td><td>Recolhe e distribui o trânsito entre as arteriais e as locais</td><td>40 km/h</td></tr>
<tr><td>Local</td><td>Sem semáforo, dá acesso a áreas residenciais ou restritas</td><td>30 km/h</td></tr></table>
<p>Fora da cidade (vias rurais): <strong>rodovia</strong> é pavimentada e <strong>estrada</strong> não é pavimentada.</p>
<div class="tip-box"><div class="label">🧠 MACETE</div><div class="value"><strong>R</strong>odovia tem <strong>R</strong>evestimento (asfalto). <strong>E</strong>strada é de t<strong>E</strong>rra.</div></div>

<h3>Conceitos que mais caem</h3>
<ul>
<li><strong>Pista:</strong> parte da via usada pelos veículos. <strong>Faixa:</strong> cada "corredor" da pista.</li>
<li><strong>Acostamento:</strong> para paradas de emergência e, quando não houver local próprio, para pedestres e bicicletas.</li>
<li><strong>Calçada:</strong> parte da via reservada aos pedestres (e ao mobiliário urbano, como postes). <strong>Passeio:</strong> parte da calçada (ou da pista) só para pedestres e, excepcionalmente, ciclistas.</li>
<li><strong>Ciclomotor:</strong> veículo de 2 ou 3 rodas com motor de até 50 cm³ (ou elétrico equivalente) e velocidade máxima de até 50 km/h. Exige <strong>ACC</strong> ou categoria <strong>A</strong>.</li>
</ul>`,
ex:[
{text:'Qual é o órgão máximo normativo e coordenador do Sistema Nacional de Trânsito?',options:['DETRAN','SENATRAN','CONTRAN','PRF'],correct:2,explanation:'O CONTRAN é o órgão máximo normativo e coordenador do SNT: é ele que cria as resoluções (Art. 7º e Art. 12).',legal:'CTB Art. 7º e Art. 12'},
{text:'Quem julga, em PRIMEIRA instância, o recurso contra uma multa?',options:['JARI','CETRAN','CONTRAN','DETRAN'],correct:0,explanation:'A JARI (Junta Administrativa de Recursos de Infrações) julga em 1ª instância. O CETRAN (ou o CONTRANDIFE, no DF) julga em 2ª instância.',legal:'CTB Art. 285 e Art. 288'},
{text:'No estado, qual órgão é responsável pela habilitação de condutores e pelo licenciamento de veículos?',options:['DNIT','DETRAN','JARI','Polícia Rodoviária Federal'],correct:1,explanation:'O DETRAN é o órgão executivo de trânsito do estado: cuida da habilitação, do registro e do licenciamento dos veículos.',legal:'CTB Art. 22'},
{text:'Quem faz o policiamento e a fiscalização nas rodovias FEDERAIS?',options:['Guarda Municipal','DETRAN','Polícia Rodoviária Federal','CETRAN'],correct:2,explanation:'A Polícia Rodoviária Federal (PRF) faz o policiamento e a fiscalização nas rodovias federais.',legal:'CTB Art. 20'},
{text:'A via sem semáforo, sem acesso direto aos lotes e sem travessia de pedestres no mesmo nível é a:',options:['Via local','Via coletora','Via arterial','Via de trânsito rápido'],correct:3,explanation:'Essa é a definição de via de trânsito rápido (Anexo I do CTB). Sem placa, o limite nela é de 80 km/h.',legal:'CTB Anexo I e Art. 61'},
{text:'Uma via rural NÃO pavimentada é chamada de:',options:['Rodovia','Estrada','Avenida','Via local'],correct:1,explanation:'Pelo Art. 60, as vias rurais são as rodovias (pavimentadas) e as estradas (não pavimentadas). Macete: Estrada é de tErra.',legal:'CTB Art. 60'},
{text:'O acostamento é destinado a:',options:['Ultrapassagens rápidas','Estacionamento de longa duração','Paradas de emergência e, sem local próprio, circulação de pedestres e bicicletas','Circulação de motocicletas'],correct:2,explanation:'Pelo Anexo I do CTB, o acostamento serve para paradas e estacionamentos de emergência e, quando não houver local apropriado, para a circulação de pedestres e bicicletas.',legal:'CTB Anexo I'}
]},
// ---------------------------------------------------------------
{id:'sinal',icon:'🚦',title:'Sinalização de trânsito',desc:'Placas, marcas no chão, semáforos, apitos e gestos',min:15,
html:`
<h2>🚦 Sinalização de trânsito</h2>
<img class="ap-hero" src="/professor-obras.jpg" alt="Professor Rodinha explicando a sinalização de obras e a placa PARE">
<h3>Qual sinal vale mais? (Art. 89)</h3>
<table class="ap-table"><tr><th>Ordem</th><th>Sinal</th></tr>
<tr><td>1º</td><td><strong>Ordens do agente de trânsito</strong></td></tr>
<tr><td>2º</td><td><strong>Semáforo</strong></td></tr>
<tr><td>3º</td><td>Placas e demais sinais</td></tr>
<tr><td>4º</td><td>Regras gerais de circulação</td></tr></table>
<div class="tip-box"><div class="label">🧠 MACETE</div><div class="value"><strong>"A Sua Placa Regula"</strong>: Agente → Semáforo → Placa → Regra geral.</div></div>

<h3>Tipos de sinalização</h3>
<ul><li><strong>Vertical:</strong> as placas.</li><li><strong>Horizontal:</strong> as marcas pintadas no chão.</li><li><strong>Luminosa:</strong> os semáforos.</li><li><strong>Sonora:</strong> os apitos do agente.</li><li><strong>Gestos:</strong> do agente e do condutor.</li><li><strong>Dispositivos auxiliares:</strong> tachões, cones, defensas, sonorizadores.</li></ul>

<h3>As placas: forma e cor dizem tudo</h3>
<table class="ap-table"><tr><th>Tipo</th><th>Aparência</th><th>Função</th></tr>
<tr><td>Regulamentação</td><td>Círculo branco com borda vermelha</td><td>Obriga, proíbe ou limita. Desobedecer é <strong>infração</strong>.</td></tr>
<tr><td>Advertência</td><td>Losango amarelo com símbolo preto</td><td>Avisa sobre perigo adiante.</td></tr>
<tr><td>Obras</td><td>Laranja com preto</td><td>Sinalização temporária.</td></tr>
<tr><td>Indicação</td><td>Verde (destino), azul (serviços), marrom (turismo), branca (educativa)</td><td>Orienta e informa.</td></tr></table>
<div class="highlight-box"><div class="label">AS DUAS EXCEÇÕES</div><div class="value"><strong>R-1 (PARE)</strong> é a única octogonal. <strong>R-2 (Dê a preferência)</strong> é o único triângulo com a ponta para baixo. As duas podem ser reconhecidas até de costas.</div></div>

<h3>Marcas no chão (sinalização horizontal)</h3>
<table class="ap-table"><tr><th>Cor</th><th>Significado</th></tr>
<tr><td><strong>Amarela</strong></td><td>Separa fluxos de <strong>sentidos opostos</strong>; também marca proibição de parar ou estacionar junto ao meio-fio.</td></tr>
<tr><td><strong>Branca</strong></td><td>Separa fluxos do <strong>mesmo sentido</strong>; faixas de pedestres, linha de retenção (onde parar), setas.</td></tr>
<tr><td><strong>Vermelha</strong></td><td>Ciclovias e ciclofaixas.</td></tr>
<tr><td><strong>Azul</strong></td><td>Vagas reservadas, como para pessoas com deficiência.</td></tr></table>
<ul><li><strong>Linha contínua:</strong> proibido atravessar (não ultrapasse, não mude de faixa).</li><li><strong>Linha tracejada:</strong> pode atravessar, com segurança.</li><li><strong>Contínua + tracejada lado a lado:</strong> vale a linha que está <strong>do seu lado</strong>.</li></ul>
<div class="tip-box"><div class="label">🧠 MACETE</div><div class="value"><strong>Amarelo = "Ao contrário"</strong> (sentidos opostos). <strong>Branco = "Bando no mesmo sentido".</strong></div></div>

<h3>Semáforo</h3>
<ul><li><strong>Vermelho:</strong> pare antes da linha de retenção.</li><li><strong>Amarelo:</strong> atenção; pare, se puder fazer isso com segurança. Não é "acelere".</li><li><strong>Verde:</strong> siga, se o cruzamento estiver livre.</li><li><strong>Semáforo de pedestre com vermelho piscando:</strong> não comece a travessia; quem já está atravessando deve terminar.</li></ul>

<h3>Apito do agente</h3>
<table class="ap-table"><tr><th>Apito</th><th>Significado</th></tr>
<tr><td>Um silvo breve</td><td><strong>Siga</strong></td></tr>
<tr><td>Dois silvos breves</td><td><strong>Pare</strong></td></tr>
<tr><td>Um silvo longo</td><td><strong>Diminua a marcha</strong></td></tr></table>
<div class="tip-box"><div class="label">🧠 MACETE</div><div class="value">"<strong>1 é Siga, 2 é Pare, Longo é Lento</strong>".</div></div>

<h3>Gestos</h3>
<ul><li><strong>Agente com o braço levantado na vertical, palma para a frente:</strong> parada para <strong>todos</strong> os veículos.</li><li><strong>Agente com os braços abertos na horizontal:</strong> parada para quem vem de frente e de trás dele.</li><li><strong>Agente com o braço estendido, mão movendo para cima e para baixo:</strong> diminua a marcha.</li></ul>
<p><strong>Gestos do condutor</strong> (braço esquerdo para fora da janela):</p>
<ul><li>Braço <strong>estendido na horizontal</strong>: vou virar à <strong>esquerda</strong>.</li><li>Braço <strong>dobrado para cima</strong>: vou virar à <strong>direita</strong>.</li><li>Braço <strong>para baixo, balançando</strong>: vou <strong>diminuir a marcha ou parar</strong>.</li></ul>`,
signs:true,
ex:[
{text:'O semáforo está vermelho, mas o agente de trânsito manda você seguir. O que fazer?',options:['Obedecer ao semáforo','Obedecer ao agente','Buzinar e esperar','Fazer o retorno'],correct:1,explanation:'Pelo Art. 89, as ordens do agente prevalecem sobre o semáforo, que prevalece sobre as placas. Macete: Agente → Semáforo → Placa.',legal:'CTB Art. 89'},
{text:'Há uma linha contínua do seu lado e uma tracejada do outro lado. Você pode ultrapassar?',options:['Sim, sempre','Não: vale a linha que está do seu lado, a contínua','Sim, se estiver de dia','Só motos podem'],correct:1,explanation:'Quando há linhas contínua e tracejada lado a lado, vale a que está do lado do condutor. Contínua do seu lado = proibido ultrapassar.',legal:'Manual Brasileiro de Sinalização (CONTRAN)'},
{text:'Dois silvos breves do apito do agente significam:',options:['Siga','Pare','Diminua a marcha','Acenda os faróis'],correct:1,explanation:'Pelo Anexo II do CTB: um silvo breve = siga; dois silvos breves = pare; um silvo longo = diminua a marcha.',legal:'CTB Anexo II'},
{text:'Um silvo LONGO do apito do agente significa:',options:['Pare','Siga','Diminua a marcha','Encoste o veículo'],correct:2,explanation:'Um silvo longo pede que o condutor diminua a marcha. Macete: 1 é Siga, 2 é Pare, Longo é Lento.',legal:'CTB Anexo II'},
{text:'O condutor coloca o braço esquerdo para fora, estendido na horizontal. Ele vai:',options:['Virar à direita','Virar à esquerda','Parar','Ultrapassar'],correct:1,explanation:'Braço esquerdo estendido na horizontal indica conversão à esquerda. Dobrado para cima indica conversão à direita.',legal:'CTB Anexo II'},
{text:'As placas de ADVERTÊNCIA têm, em geral:',options:['Forma circular e borda vermelha','Forma de losango e fundo amarelo','Forma retangular e fundo verde','Forma octogonal e fundo vermelho'],correct:1,explanation:'Advertência = losango amarelo com símbolo preto. Regulamentação = círculo com borda vermelha.',legal:'Manual Brasileiro de Sinalização (CONTRAN)'},
{text:'No semáforo, a luz AMARELA significa:',options:['Acelerar para passar antes do vermelho','Atenção: parar, se for possível com segurança','Siga com prioridade','Pare obrigatoriamente, mesmo freando bruscamente'],correct:1,explanation:'O amarelo indica atenção: o condutor deve parar, salvo se já estiver tão perto que a parada não seja segura.',legal:'CTB Anexo II'},
{text:'A marca VERMELHA pintada no chão indica:',options:['Vaga para pessoa com deficiência','Ciclovia ou ciclofaixa','Separação de sentidos opostos','Faixa exclusiva de ônibus'],correct:1,explanation:'O vermelho na sinalização horizontal é usado em ciclovias e ciclofaixas. O azul indica vagas reservadas, como para pessoas com deficiência.',legal:'Manual Brasileiro de Sinalização (CONTRAN)'}
]},
// ---------------------------------------------------------------
{id:'circ',icon:'🚗',title:'Normas de circulação e conduta',desc:'Preferência, ultrapassagem, luzes, velocidade e segurança',min:15,
html:`
<h2>🚗 Normas de circulação e conduta</h2>
<h3>Regras básicas</h3>
<ul><li>Circule pelo <strong>lado direito</strong> da via.</li><li>Mantenha <strong>distância segura</strong> do veículo da frente.</li><li>Antes de qualquer manobra, <strong>sinalize</strong> com a seta e confira os retrovisores.</li></ul>

<h3>Quem tem a preferência em cruzamento SEM sinalização (Art. 29)</h3>
<table class="ap-table"><tr><th>Situação</th><th>Quem passa primeiro</th></tr>
<tr><td>Uma das vias é rodovia</td><td>Quem está na <strong>rodovia</strong></td></tr>
<tr><td>Rotatória</td><td>Quem já está <strong>circulando</strong> nela</td></tr>
<tr><td>Demais casos</td><td>Quem vem pela <strong>direita</strong></td></tr></table>
<div class="tip-box"><div class="label">🧠 MACETE</div><div class="value"><strong>"Rodovia, Roda, Direita"</strong>: primeiro a rodovia, depois quem já roda na rotatória, depois a direita.</div></div>
<p><strong>Veículos de emergência</strong> (ambulância, bombeiros, polícia) com sirene e luzes ligadas têm prioridade: deixe a faixa da esquerda livre e vá para a direita, parando se for preciso.</p>

<h3>Ultrapassagem</h3>
<ul><li>Sempre pela <strong>esquerda</strong>. <strong>Exceção:</strong> quando o veículo da frente sinalizou que vai virar à esquerda, você pode passar pela direita.</li><li><strong>Proibido</strong> ultrapassar em curvas e subidas sem visibilidade, pontes, viadutos, túneis, passagens de nível, faixas de pedestres e onde houver linha contínua.</li><li><strong>Quem é ultrapassado</strong> deve se manter à direita e <strong>não pode acelerar</strong> (Art. 30).</li><li>Ao passar por uma <strong>bicicleta</strong>, guarde pelo menos <strong>1,50 m</strong> de distância lateral (Art. 201).</li></ul>

<h3>Luzes (Art. 40)</h3>
<ul><li><strong>Farol baixo:</strong> à noite; de dia em túneis; sob chuva forte, neblina ou cerração; e, para veículos sem luz diurna (DRL), em rodovias de pista simples fora das cidades.</li><li><strong>Moto:</strong> farol aceso dia e noite.</li><li><strong>Farol alto:</strong> só em vias sem iluminação e nunca quando houver veículo à frente ou vindo no sentido contrário.</li><li><strong>Pisca-alerta:</strong> só com o veículo imobilizado ou em emergência (ou onde a regulamentação mandar). Não é para "parar rapidinho" em fila dupla.</li></ul>

<h3>Velocidade máxima sem placa (Art. 61)</h3>
<table class="ap-table"><tr><th>Via</th><th>Carros, camionetas e motos</th><th>Demais veículos</th></tr>
<tr><td>Trânsito rápido</td><td colspan="2">80 km/h</td></tr>
<tr><td>Arterial</td><td colspan="2">60 km/h</td></tr>
<tr><td>Coletora</td><td colspan="2">40 km/h</td></tr>
<tr><td>Local</td><td colspan="2">30 km/h</td></tr>
<tr><td>Rodovia pista dupla</td><td>110 km/h</td><td>90 km/h</td></tr>
<tr><td>Rodovia pista simples</td><td>100 km/h</td><td>90 km/h</td></tr>
<tr><td>Estrada (sem asfalto)</td><td colspan="2">60 km/h</td></tr></table>
<p>A <strong>velocidade mínima</strong> é a <strong>metade</strong> da máxima da via (Art. 62).</p>
<div class="tip-box"><div class="label">🧠 MACETE</div><div class="value">Cidade: <strong>80-60-40-30</strong> (rápido, arterial, coletora, local), sempre caindo. Rodovia: <strong>110 / 100</strong> para carro, <strong>90</strong> para caminhão e ônibus.</div></div>

<h3>Segurança dos ocupantes</h3>
<ul><li><strong>Cinto</strong> obrigatório para todos, em todas as vias (Art. 65).</li><li><strong>Crianças de até 10 anos</strong> que ainda não têm <strong>1,45 m</strong> vão no <strong>banco traseiro</strong>, com o dispositivo de retenção adequado: bebê-conforto, cadeirinha ou assento de elevação (Art. 64).</li></ul>`,
ex:[
{text:'Quando é permitido ultrapassar outro veículo pela DIREITA?',options:['Nunca','Quando o veículo da frente sinalizou que vai entrar à esquerda','Quando estiver com pressa','Sempre que a faixa da direita estiver livre'],correct:1,explanation:'A ultrapassagem é pela esquerda, exceto quando o veículo a ser ultrapassado estiver sinalizando que vai entrar à esquerda (Art. 29, IX).',legal:'CTB Art. 29'},
{text:'Ao perceber que está sendo ultrapassado, o condutor deve:',options:['Acelerar para não ficar para trás','Manter-se na faixa da direita, sem acelerar','Frear bruscamente','Ligar o farol alto'],correct:1,explanation:'O Art. 30 manda o condutor que está sendo ultrapassado se manter à direita e não acelerar.',legal:'CTB Art. 30'},
{text:'Ao passar por uma bicicleta, qual distância lateral mínima o condutor deve manter?',options:['50 cm','1 metro','1,50 metro','3 metros'],correct:2,explanation:'Deixar de guardar 1,50 m de distância lateral ao passar ou ultrapassar uma bicicleta é infração média (Art. 201).',legal:'CTB Art. 201'},
{text:'Em uma rodovia de pista simples, sem placa, qual é a velocidade máxima para caminhões e ônibus?',options:['80 km/h','90 km/h','100 km/h','110 km/h'],correct:1,explanation:'Pelo Art. 61, em rodovia de pista simples o limite é de 100 km/h para carros, camionetas e motos e de 90 km/h para os demais veículos.',legal:'CTB Art. 61'},
{text:'O pisca-alerta deve ser usado:',options:['Para estacionar em fila dupla','Em imobilizações ou situações de emergência','Sempre que chover','Para agradecer outro motorista'],correct:1,explanation:'O Art. 40, V permite o pisca-alerta em imobilizações ou situações de emergência e quando a regulamentação determinar.',legal:'CTB Art. 40'},
{text:'Uma criança de 8 anos com 1,30 m de altura deve ser transportada:',options:['No banco da frente, com cinto','No banco traseiro, com o dispositivo de retenção adequado','No colo de um adulto','No banco traseiro, só com o cinto comum'],correct:1,explanation:'Crianças de até 10 anos que não atingiram 1,45 m vão no banco traseiro, no dispositivo de retenção adequado (Art. 64).',legal:'CTB Art. 64'},
{text:'Em um cruzamento sem sinalização entre uma RODOVIA e uma via secundária, a preferência é de quem:',options:['Vem pela direita','Está na rodovia','Chegou primeiro','Está em veículo maior'],correct:1,explanation:'Pelo Art. 29, III, a primeira regra é: quem está na rodovia tem preferência. Macete: Rodovia, Roda (rotatória), Direita.',legal:'CTB Art. 29'},
{text:'Em uma via com velocidade máxima de 80 km/h, a velocidade MÍNIMA é:',options:['20 km/h','30 km/h','40 km/h','60 km/h'],correct:2,explanation:'A velocidade mínima é a metade da máxima da via (Art. 62). Metade de 80 = 40 km/h.',legal:'CTB Art. 62'}
]},
// ---------------------------------------------------------------
{id:'hab',icon:'🪪',title:'Habilitação: como tirar e manter a CNH',desc:'Requisitos, provas, PPD, categorias e validade',min:12,
html:`
<h2>🪪 Habilitação</h2>
<h3>Requisitos (Art. 140)</h3>
<ul><li>Ter <strong>18 anos</strong> ou mais (ser penalmente imputável).</li><li>Saber <strong>ler e escrever</strong>.</li><li>Ter <strong>documento de identidade</strong> (e CPF).</li></ul>

<h3>As etapas em 2026</h3>
<ol class="ap-steps"><li><strong>Curso teórico:</strong> pode ser feito de graça no app <strong>CNH do Brasil</strong> ou em autoescola (Resolução CONTRAN 1.020/2025).</li><li><strong>Exames:</strong> aptidão física e mental, avaliação psicológica e, conforme a categoria, exame toxicológico.</li><li><strong>Prova teórica:</strong> <strong>30 questões</strong> do Banco Nacional de Questões; aprova com <strong>20 acertos</strong>. Candidatos com TDAH e/ou TEA têm direito a tempo dobrado.</li><li><strong>Aulas práticas</strong> e <strong>prova prática</strong> de direção.</li></ol>
<div class="alert-box"><div class="label">ATENÇÃO</div><div class="value">Leis recentes também passaram a exigir o exame toxicológico na primeira habilitação das categorias A e B. Confirme no Detran do seu estado como está sendo aplicado.</div></div>

<h3>Permissão para Dirigir (PPD)</h3>
<p>Quem é aprovado recebe primeiro a <strong>PPD</strong>, válida por <strong>1 ano</strong>. A CNH definitiva só sai se, nesse ano, o condutor <strong>não</strong> cometer:</p>
<ul><li>nenhuma infração <strong>grave</strong> ou <strong>gravíssima</strong>;</li><li>nem for <strong>reincidente</strong> em infração <strong>média</strong>.</li></ul>
<div class="tip-box"><div class="label">🧠 MACETE</div><div class="value">Na PPD: <strong>leve pode, uma média pode; duas médias, grave ou gravíssima: recomeça</strong>.</div></div>

<h3>Categorias (Art. 143 e 145)</h3>
<table class="ap-table"><tr><th>Cat.</th><th>Veículos</th><th>Exigência extra</th></tr>
<tr><td><strong>A</strong></td><td>Motos, motonetas e triciclos</td><td>—</td></tr>
<tr><td><strong>B</strong></td><td>Carros até 3.500 kg e até 8 lugares além do motorista</td><td>—</td></tr>
<tr><td><strong>C</strong></td><td>Veículos de carga acima de 3.500 kg</td><td>Ter B há pelo menos 1 ano</td></tr>
<tr><td><strong>D</strong></td><td>Passageiros: mais de 8 lugares além do motorista</td><td>21 anos; B há 2 anos ou C há 1 ano</td></tr>
<tr><td><strong>E</strong></td><td>Combinações (com reboque, semirreboque ou articulado) acima dos limites da B</td><td>21 anos; C há 1 ano</td></tr></table>
<p>Para <strong>ciclomotor</strong> (as "cinquentinhas"): <strong>ACC</strong> ou categoria <strong>A</strong>.</p>

<h3>Validade da CNH</h3>
<table class="ap-table"><tr><th>Idade</th><th>Validade</th></tr>
<tr><td>Menos de 50 anos</td><td><strong>10 anos</strong></td></tr>
<tr><td>De 50 a 69 anos</td><td><strong>5 anos</strong></td></tr>
<tr><td>70 anos ou mais</td><td><strong>3 anos</strong></td></tr></table>
<p>A Lei 15.428/2026 criou a <strong>renovação automática</strong> para quem está no <strong>Registro Nacional Positivo de Condutores (RNPC)</strong>, mas os <strong>exames de aptidão física e mental continuam obrigatórios</strong>. Ela não vale para quem tem 70 anos ou mais, e quem tem 50 anos ou mais só pode usar uma vez.</p>
<ul><li>A <strong>CNH digital</strong> (app Carteira Digital de Trânsito) tem o <strong>mesmo valor</strong> da física.</li><li>Dirigir com a CNH vencida há <strong>mais de 30 dias</strong> é infração <strong>gravíssima</strong> (Art. 162).</li></ul>`,
ex:[
{text:'São requisitos para se habilitar (Art. 140):',options:['16 anos e autorização dos pais','18 anos, saber ler e escrever e ter documento de identidade','18 anos e ensino médio completo','21 anos e carro próprio'],correct:1,explanation:'O Art. 140 exige ser penalmente imputável (18 anos), saber ler e escrever e possuir documento de identidade.',legal:'CTB Art. 140'},
{text:'Pelas regras de 2026, quantos acertos são necessários para passar na prova teórica de 30 questões?',options:['15','18','20','21'],correct:2,explanation:'Com a Resolução CONTRAN 1.020/2025, a prova tem 30 questões do Banco Nacional de Questões e aprova com 20 acertos.',legal:'Resolução CONTRAN 1.020/2025'},
{text:'Durante a Permissão para Dirigir, qual situação IMPEDE receber a CNH definitiva?',options:['Uma infração leve','Uma única infração média','Uma infração grave','Nenhuma infração'],correct:2,explanation:'Pelo Art. 148, §3º, impede a CNH definitiva cometer infração grave ou gravíssima, ou ser reincidente em infração média.',legal:'CTB Art. 148'},
{text:'Qual é a validade da CNH de um condutor de 40 anos?',options:['3 anos','5 anos','10 anos','Indeterminada'],correct:2,explanation:'Para condutores com menos de 50 anos, a CNH vale 10 anos.',legal:'CTB Art. 147 (Lei 14.071/2020 e Lei 15.428/2026)'},
{text:'Qual é a validade da CNH de um condutor de 72 anos?',options:['3 anos','5 anos','10 anos','1 ano'],correct:0,explanation:'Para condutores com 70 anos ou mais, a validade é de 3 anos.',legal:'CTB Art. 147 (Lei 14.071/2020 e Lei 15.428/2026)'},
{text:'Um carro com 7 lugares além do motorista e 2.000 kg pode ser dirigido com qual categoria?',options:['A','B','C','D'],correct:1,explanation:'A categoria B vale para veículos de até 3.500 kg e até 8 lugares, excluído o motorista.',legal:'CTB Art. 143'},
{text:'A renovação automática criada pela Lei 15.428/2026:',options:['Dispensa todos os exames médicos','Vale para quem está no RNPC, mas os exames de aptidão física e mental continuam obrigatórios','Vale só para motoristas acima de 70 anos','Dispensa o pagamento de multas pendentes'],correct:1,explanation:'A lei permite a renovação automática para bons condutores cadastrados no RNPC, mas mantém os exames de aptidão física e mental.',legal:'Lei 15.428/2026'},
{text:'A CNH digital, no app Carteira Digital de Trânsito:',options:['Não vale em blitz','Tem o mesmo valor da CNH física','Só vale no estado onde foi emitida','Vale apenas por 30 dias'],correct:1,explanation:'O documento digital tem a mesma validade jurídica do documento físico em todo o país.',legal:'CTB e Resoluções do CONTRAN'}
]},
// ---------------------------------------------------------------
{id:'inf',icon:'⚖️',title:'Infrações, pontos e penalidades',desc:'Natureza, valores, medidas administrativas e suspensão',min:15,
html:`
<h2>⚖️ Infrações, pontos e penalidades</h2>
<h3>A tabela que você precisa decorar</h3>
<table class="ap-table"><tr><th>Natureza</th><th>Pontos</th><th>Multa</th></tr>
<tr><td>Leve</td><td>3</td><td>R$ 88,38</td></tr>
<tr><td>Média</td><td>4</td><td>R$ 130,16</td></tr>
<tr><td>Grave</td><td>5</td><td>R$ 195,23</td></tr>
<tr><td>Gravíssima</td><td>7</td><td>R$ 293,47</td></tr></table>
<div class="tip-box"><div class="label">🧠 MACETE</div><div class="value">Pontos: <strong>3-4-5-7</strong> (o 6 "pula"). Multiplicadores da gravíssima: ×2 = R$ 586,94 · ×3 = R$ 880,41 · ×5 = R$ 1.467,35 · ×10 = R$ 2.934,70.</div></div>

<h3>Penalidade × medida administrativa</h3>
<table class="ap-table"><tr><th>Penalidades (Art. 256)</th><th>Medidas administrativas (Art. 269)</th></tr>
<tr><td>Advertência por escrito · multa · suspensão do direito de dirigir · cassação da CNH ou da PPD · curso de reciclagem</td><td>Retenção do veículo · remoção do veículo · recolhimento da CNH · recolhimento do documento do veículo · transbordo do excesso de carga · teste de alcoolemia</td></tr></table>
<p><strong>Penalidade</strong> é a <strong>punição</strong>. <strong>Medida administrativa</strong> é a <strong>providência na hora</strong>, para corrigir a situação.</p>

<h3>Quem responde pela infração (Art. 257)</h3>
<ul><li><strong>Condutor:</strong> pelo que faz ao dirigir (sinal vermelho, velocidade, celular).</li><li><strong>Proprietário:</strong> pela documentação, pelos equipamentos e pela regularidade do veículo (licenciamento, placa).</li><li><strong>Embarcador e transportador:</strong> pelo excesso de peso, conforme o caso.</li></ul>
<p>Se outra pessoa dirigia, o proprietário deve <strong>indicar o condutor</strong> dentro do prazo informado na notificação.</p>

<h3>Suspensão e cassação</h3>
<ul><li><strong>Suspensão por pontos em 12 meses:</strong> 20 pontos (com 2 ou mais gravíssimas), 30 pontos (com 1 gravíssima) ou 40 pontos (sem gravíssima, e para motorista profissional).</li><li>Algumas infrações <strong>suspendem direto</strong>: álcool, recusa do bafômetro, racha, velocidade mais de 50% acima do limite, entre outras.</li><li><strong>Cassação:</strong> dirigir com o direito suspenso, reincidência em certas infrações em 12 meses, ou condenação por crime de trânsito. Só depois de 2 anos dá para recomeçar.</li><li>Quem tem a CNH suspensa precisa do <strong>curso de reciclagem</strong> para voltar a dirigir (Art. 268).</li></ul>

<h3>Infrações que mais caem</h3>
<table class="ap-table"><tr><th>Infração</th><th>Natureza</th></tr>
<tr><td>Avançar o sinal vermelho</td><td>Gravíssima</td></tr>
<tr><td>Segurar ou manusear o celular</td><td>Gravíssima</td></tr>
<tr><td>Usar fone de ouvido ao dirigir</td><td>Média</td></tr>
<tr><td>Não usar o cinto</td><td>Grave</td></tr>
<tr><td>Criança sem cadeirinha</td><td>Gravíssima</td></tr>
<tr><td>Dirigir sob efeito de álcool</td><td>Gravíssima ×10 + suspensão por 12 meses</td></tr>
<tr><td>Dirigir sem CNH</td><td>Gravíssima ×3</td></tr>
<tr><td>Estacionar em vaga de idoso ou de pessoa com deficiência sem credencial</td><td>Gravíssima</td></tr>
<tr><td>Não dar preferência ao pedestre na faixa</td><td>Gravíssima</td></tr>
<tr><td>Ultrapassar em linha amarela contínua</td><td>Gravíssima ×5</td></tr>
<tr><td>Não usar a seta</td><td>Grave</td></tr>
<tr><td>Dirigir sem atenção</td><td>Leve</td></tr></table>`,
ex:[
{text:'A retenção do veículo é:',options:['Uma penalidade','Uma medida administrativa','Um crime de trânsito','Uma advertência'],correct:1,explanation:'Retenção, remoção e recolhimento de documentos são medidas administrativas (Art. 269). Multa, suspensão e cassação são penalidades (Art. 256).',legal:'CTB Art. 256 e Art. 269'},
{text:'Quem responde pela infração de conduzir um veículo NÃO licenciado?',options:['Sempre o condutor','O proprietário','O agente de trânsito','O Detran'],correct:1,explanation:'Pelo Art. 257, §2º, o proprietário responde pelas infrações ligadas à regularização e à documentação do veículo.',legal:'CTB Art. 257'},
{text:'Quem responde pela infração de avançar o sinal vermelho?',options:['O proprietário, sempre','O condutor','O passageiro','O fabricante'],correct:1,explanation:'Pelo Art. 257, §3º, o condutor responde pelas infrações decorrentes de atos praticados na direção do veículo.',legal:'CTB Art. 257'},
{text:'Uma infração gravíssima com fator multiplicador ×3 custa:',options:['R$ 586,94','R$ 880,41','R$ 1.467,35','R$ 2.934,70'],correct:1,explanation:'R$ 293,47 × 3 = R$ 880,41. É o caso de dirigir sem habilitação, por exemplo.',legal:'CTB Art. 258'},
{text:'Quantos pontos uma infração MÉDIA soma no prontuário?',options:['3','4','5','7'],correct:1,explanation:'Leve 3, média 4, grave 5 e gravíssima 7 pontos (Art. 259). Macete: 3-4-5-7.',legal:'CTB Art. 259'},
{text:'Para fins de suspensão, os pontos são somados em um período de:',options:['6 meses','12 meses','24 meses','5 anos'],correct:1,explanation:'A suspensão por pontos considera as infrações cometidas no período de 12 meses (Art. 261).',legal:'CTB Art. 261'},
{text:'Dirigir com o direito de dirigir SUSPENSO resulta em:',options:['Advertência','Cassação da CNH','Mais 3 pontos','Nada, se for perto de casa'],correct:1,explanation:'Dirigir com o direito suspenso é causa de cassação (Art. 263) e também crime (Art. 307).',legal:'CTB Art. 263'},
{text:'O curso de reciclagem é obrigatório para quem:',options:['Renova a CNH aos 40 anos','Teve o direito de dirigir suspenso','Muda de endereço','Compra um carro novo'],correct:1,explanation:'O Art. 268 exige o curso de reciclagem, entre outros casos, de quem teve o direito de dirigir suspenso.',legal:'CTB Art. 268'}
]},
// ---------------------------------------------------------------
{id:'proc',icon:'📄',title:'Multas: notificação, prazos e recursos',desc:'Do auto de infração ao CETRAN, com os descontos',min:8,
html:`
<h2>📄 Multas: notificação, prazos e recursos</h2>
<h3>O caminho de uma multa</h3>
<ol class="ap-steps"><li><strong>Auto de infração:</strong> registrado pelo agente ou por equipamento homologado, como radar (Art. 280).</li><li><strong>Notificação da autuação:</strong> deve ser expedida em até <strong>30 dias</strong>; se não for, o auto é <strong>arquivado</strong> (Art. 281). Aqui você pode fazer a <strong>defesa prévia</strong> e indicar o condutor.</li><li><strong>Notificação da penalidade:</strong> a multa em si, com prazo para pagar ou recorrer de <strong>no mínimo 30 dias</strong> (Art. 282).</li><li><strong>Recurso à JARI</strong> (1ª instância).</li><li><strong>Recurso ao CETRAN</strong> ou CONTRANDIFE, no DF (2ª instância).</li></ol>
<div class="tip-box"><div class="label">🧠 MACETE</div><div class="value"><strong>"Defendo, Junto, Concluo"</strong>: <strong>D</strong>efesa prévia → <strong>J</strong>ARI → <strong>C</strong>ETRAN.</div></div>

<h3>Descontos (Art. 284)</h3>
<table class="ap-table"><tr><th>Como pagar</th><th>Você paga</th></tr>
<tr><td>Até o vencimento</td><td><strong>80%</strong> do valor (20% de desconto)</td></tr>
<tr><td>Pelo Sistema de Notificação Eletrônica (SNE), abrindo mão da defesa e dos recursos</td><td><strong>60%</strong> do valor (40% de desconto)</td></tr></table>
<p>Recorrer é <strong>gratuito</strong> e não exige advogado, mas, em casos complicados, um especialista ajuda. O app tem a trilha <strong>"Recuperar minha CNH"</strong> com o passo a passo.</p>`,
ex:[
{text:'A notificação da autuação deve ser expedida em até quantos dias? Se não for, o auto é arquivado.',options:['15 dias','30 dias','60 dias','90 dias'],correct:1,explanation:'Pelo Art. 281, se a notificação da autuação não for expedida em até 30 dias, o auto de infração é arquivado.',legal:'CTB Art. 281'},
{text:'Pagando a multa até o vencimento, sem usar o SNE, o condutor paga:',options:['100% do valor','80% do valor','60% do valor','50% do valor'],correct:1,explanation:'O Art. 284 permite pagar 80% do valor (20% de desconto) até o vencimento.',legal:'CTB Art. 284'},
{text:'Pelo Sistema de Notificação Eletrônica (SNE), abrindo mão da defesa e dos recursos, o desconto é de:',options:['10%','20%','40%','60%'],correct:2,explanation:'Pelo Art. 284, §1º, quem opta pelo SNE e renuncia à defesa e aos recursos paga 60% do valor, ou seja, tem 40% de desconto.',legal:'CTB Art. 284'},
{text:'Qual é a ordem correta dos recursos contra uma multa?',options:['CETRAN → JARI → Defesa prévia','Defesa prévia → JARI → CETRAN','JARI → Defesa prévia → CONTRAN','Detran → Polícia → Justiça'],correct:1,explanation:'Primeiro a defesa prévia (na autuação), depois o recurso à JARI (1ª instância) e, por fim, ao CETRAN ou CONTRANDIFE (2ª instância).',legal:'CTB Art. 281 a Art. 289'},
{text:'O prazo para pagar ou recorrer, informado na notificação da penalidade, NÃO pode ser menor que:',options:['10 dias','15 dias','30 dias','60 dias'],correct:2,explanation:'O Art. 282, §4º, determina que esse prazo não seja inferior a 30 dias.',legal:'CTB Art. 282'},
{text:'Um auto de infração pode ser lavrado com base em:',options:['Apenas na palavra de outro motorista','Constatação do agente ou registro de equipamento homologado, como radar','Fotos de redes sociais','Somente com a assinatura do condutor'],correct:1,explanation:'O Art. 280 prevê a lavratura pelo agente ou com base em equipamento eletrônico ou audiovisual homologado.',legal:'CTB Art. 280'}
]},
// ---------------------------------------------------------------
{id:'crime',icon:'🚨',title:'Crimes de trânsito',desc:'Quando a infração vira caso de polícia',min:8,
html:`
<h2>🚨 Crimes de trânsito</h2>
<p>Além da multa, algumas condutas são <strong>crimes</strong>, julgados pela Justiça. Os principais:</p>
<table class="ap-table"><tr><th>Art.</th><th>Crime</th><th>Pena principal</th></tr>
<tr><td>302</td><td>Homicídio culposo na direção</td><td>Detenção de 2 a 4 anos (reclusão de 5 a 8 anos se sob efeito de álcool ou drogas)</td></tr>
<tr><td>303</td><td>Lesão corporal culposa na direção</td><td>Detenção de 6 meses a 2 anos</td></tr>
<tr><td>304</td><td>Omissão de socorro</td><td>Detenção de 6 meses a 1 ano, ou multa</td></tr>
<tr><td>305</td><td>Fugir do local do acidente</td><td>Detenção de 6 meses a 1 ano, ou multa</td></tr>
<tr><td>306</td><td>Dirigir com capacidade alterada por álcool ou drogas</td><td>Detenção de 6 meses a 3 anos, multa e suspensão</td></tr>
<tr><td>307</td><td>Violar a suspensão ou proibição de dirigir</td><td>Detenção de 6 meses a 1 ano e multa</td></tr>
<tr><td>308</td><td>Participar de racha</td><td>Detenção de 6 meses a 3 anos, multa e suspensão</td></tr>
<tr><td>309</td><td>Dirigir sem habilitação gerando perigo</td><td>Detenção de 6 meses a 1 ano, ou multa</td></tr>
<tr><td>310</td><td>Entregar o veículo a quem não pode dirigir</td><td>Detenção de 6 meses a 1 ano, ou multa</td></tr>
<tr><td>311</td><td>Velocidade incompatível perto de escolas, hospitais e aglomerações, gerando perigo</td><td>Detenção de 6 meses a 1 ano, ou multa</td></tr></table>
<div class="highlight-box"><div class="label">"CULPOSO" × "DOLOSO"</div><div class="value"><strong>Culposo</strong> = sem intenção (imprudência, negligência ou imperícia). <strong>Doloso</strong> = com intenção.</div></div>
<div class="tip-box"><div class="label">🧠 MACETE</div><div class="value">Álcool: <strong>qualquer quantidade</strong> já é infração gravíssima (Art. 165). A partir de <strong>0,3 mg/L</strong> no bafômetro, também é <strong>crime</strong> (Art. 306).</div></div>`,
ex:[
{text:'No homicídio culposo na direção, sem álcool ou drogas, a pena é de:',options:['Advertência','Detenção de 2 a 4 anos','Reclusão de 20 anos','Apenas multa'],correct:1,explanation:'O Art. 302 prevê detenção de 2 a 4 anos e suspensão ou proibição de dirigir. Sob efeito de álcool ou drogas, a pena é de reclusão de 5 a 8 anos.',legal:'CTB Art. 302'},
{text:'O condutor envolvido em acidente que deixa de prestar socorro à vítima comete:',options:['Apenas infração leve','O crime de omissão de socorro (Art. 304)','Nenhuma irregularidade, se estiver com pressa','Infração de estacionamento'],correct:1,explanation:'Deixar de prestar socorro imediato à vítima, ou de pedir ajuda quando não puder socorrer, é crime previsto no Art. 304.',legal:'CTB Art. 304'},
{text:'Afastar-se do local do acidente para fugir da responsabilidade é crime previsto no:',options:['Art. 302','Art. 305','Art. 310','Art. 165'],correct:1,explanation:'O Art. 305 trata da fuga do local do acidente para evitar a responsabilidade penal ou civil.',legal:'CTB Art. 305'},
{text:'Participar de corrida não autorizada (racha) na via, gerando risco, é:',options:['Só infração média','Crime previsto no Art. 308','Permitido em vias vazias','Infração apenas para motos'],correct:1,explanation:'O racha é crime (Art. 308) e também infração gravíssima com multa ×10 e suspensão (Art. 173).',legal:'CTB Art. 308'},
{text:'Dirigir enquanto cumpre suspensão do direito de dirigir é crime previsto no:',options:['Art. 307','Art. 302','Art. 311','Art. 303'],correct:0,explanation:'Violar a suspensão ou a proibição de dirigir é crime (Art. 307) e ainda leva à cassação da CNH.',legal:'CTB Art. 307'},
{text:'Andar em velocidade incompatível perto de uma escola, gerando perigo de dano, é crime previsto no:',options:['Art. 311','Art. 306','Art. 309','Art. 304'],correct:0,explanation:'O Art. 311 trata da velocidade incompatível perto de escolas, hospitais, estações e locais com grande movimentação de pessoas, gerando perigo.',legal:'CTB Art. 311'}
]},
// ---------------------------------------------------------------
{id:'veic',icon:'📋',title:'Veículo: documentos e equipamentos',desc:'Registro, licenciamento, equipamentos obrigatórios e pneus',min:8,
html:`
<h2>📋 Veículo: documentos e equipamentos</h2>
<h3>Documentos</h3>
<ul><li><strong>Registro:</strong> todo veículo é registrado no Detran (CRV).</li><li><strong>Licenciamento anual</strong> (Art. 130): gera o <strong>CRLV</strong>, que pode ser digital (CRLV-e). Dirigir veículo não licenciado é <strong>gravíssima</strong>, com remoção do veículo.</li><li><strong>Transferência:</strong> o comprador tem <strong>30 dias</strong> para transferir o veículo para o nome dele (Art. 123).</li></ul>

<h3>Equipamentos obrigatórios (automóvel)</h3>
<ul><li>Cinto de segurança para todos os ocupantes e encosto de cabeça.</li><li>Retrovisores, buzina, velocímetro, para-choques.</li><li>Faróis, lanternas, luz de freio, luz de ré, setas e pisca-alerta.</li><li><strong>Triângulo de sinalização</strong>, macaco, chave de roda e estepe.</li><li>Desde 2014, carros novos saem de fábrica com <strong>airbag frontal</strong> e <strong>freio ABS</strong>.</li></ul>
<div class="highlight-box"><div class="label">EXTINTOR</div><div class="value">Desde 2015 (Resolução CONTRAN 556), o extintor <strong>não é mais obrigatório</strong> para automóveis, camionetas e caminhonetes. Continua obrigatório para caminhões, ônibus e veículos de produtos perigosos.</div></div>

<h3>Pneus e vidros</h3>
<ul><li>Sulco mínimo dos pneus: <strong>1,6 mm</strong>. Abaixo disso, o pneu está "careca".</li><li>Película no <strong>para-brisa</strong>: o vidro precisa deixar passar pelo menos <strong>75%</strong> da luz. Vidros laterais dianteiros: <strong>70%</strong>.</li></ul>
<div class="tip-box"><div class="label">🧠 MACETE</div><div class="value">Pneu: <strong>"1,6 ou troca"</strong>. Película: <strong>75 na frente, 70 do lado</strong>.</div></div>`,
ex:[
{text:'Com que frequência o veículo deve ser licenciado?',options:['A cada 5 anos','Anualmente','Só na compra','A cada 2 anos'],correct:1,explanation:'O Art. 130 determina o licenciamento anual de todo veículo automotor.',legal:'CTB Art. 130'},
{text:'Depois de comprar um veículo usado, o novo dono tem quantos dias para transferi-lo?',options:['10 dias','15 dias','30 dias','1 ano'],correct:2,explanation:'Pelo Art. 123, §1º, o prazo para a transferência é de 30 dias.',legal:'CTB Art. 123'},
{text:'Conduzir veículo não licenciado é infração:',options:['Leve','Média','Grave','Gravíssima, com remoção do veículo'],correct:3,explanation:'O Art. 230, V prevê infração gravíssima e remoção do veículo.',legal:'CTB Art. 230'},
{text:'Qual destes é equipamento obrigatório no automóvel?',options:['Extintor de incêndio','Triângulo de sinalização','GPS','Câmera de ré'],correct:1,explanation:'O triângulo de sinalização é obrigatório. O extintor deixou de ser obrigatório para automóveis desde a Resolução CONTRAN 556/2015.',legal:'Resoluções do CONTRAN'},
{text:'O para-brisa com película deve permitir a passagem de, no mínimo:',options:['28% da luz','50% da luz','70% da luz','75% da luz'],correct:3,explanation:'O para-brisa deve ter transmissão luminosa mínima de 75%. Os vidros laterais dianteiros, 70%.',legal:'Resoluções do CONTRAN'},
{text:'O CRLV digital (CRLV-e):',options:['Não tem validade em fiscalização','Tem o mesmo valor do documento impresso','Só vale em rodovias','Precisa ser autenticado em cartório'],correct:1,explanation:'O CRLV-e, disponível na Carteira Digital de Trânsito, tem a mesma validade do documento impresso.',legal:'Resoluções do CONTRAN'}
]},
// ---------------------------------------------------------------
{id:'pesos',icon:'🚚',title:'Caminhões e ônibus: pesos e dimensões',desc:'Peso por eixo, PBT, comprimento, largura e altura',min:15,
html:`
<h2>🚚 Caminhões e ônibus: pesos e dimensões</h2>
<p>Os limites estão na <strong>Resolução CONTRAN nº 882/2021</strong> (com atualizações). Quem passa deles sem autorização comete infração do <strong>Art. 231</strong> do CTB.</p>
<h3>Primeiro, as palavras</h3>
<ul><li><strong>Tara:</strong> o peso do veículo vazio.</li><li><strong>Lotação:</strong> a carga (ou os passageiros) que ele pode levar.</li><li><strong>PBT (Peso Bruto Total):</strong> tara + lotação. É o peso máximo que o veículo pode transmitir ao asfalto.</li><li><strong>PBTC (Peso Bruto Total Combinado):</strong> o PBT de um conjunto, como cavalo mecânico + carreta.</li><li><strong>CMT (Capacidade Máxima de Tração):</strong> o máximo que o caminhão consegue puxar, segundo o fabricante.</li><li><strong>Rodagem simples:</strong> 1 pneu em cada ponta do eixo (2 pneus). <strong>Rodagem dupla:</strong> 2 pneus em cada ponta (4 pneus).</li><li><strong>Tandem:</strong> eixos próximos (entre 1,20 m e 2,40 m) que trabalham juntos, dividindo o peso.</li></ul>

<h3>⚖️ Peso máximo por eixo</h3>
<table class="ap-table"><tr><th>Eixo ou conjunto</th><th>Limite</th></tr>
<tr><td>Eixo isolado com <strong>2 pneus</strong> (ex.: dianteiro)</td><td><strong>6 t</strong></td></tr>
<tr><td>Eixo isolado com <strong>4 pneus</strong> (rodagem dupla)</td><td><strong>10 t</strong></td></tr>
<tr><td>2 eixos <strong>direcionais</strong> (2 pneus cada)</td><td><strong>12 t</strong></td></tr>
<tr><td>2 eixos em <strong>tandem</strong> (tandem duplo)</td><td><strong>17 t</strong></td></tr>
<tr><td>2 eixos <strong>não em tandem</strong></td><td><strong>15 t</strong></td></tr>
<tr><td>3 eixos em tandem (tandem triplo, só em semirreboque)</td><td><strong>25,5 t</strong></td></tr></table>
<div class="tip-box"><div class="label">🧠 MACETE</div><div class="value"><strong>"6 na frente, 10 atrás; 17 no par, 25 e meio no trio"</strong>.</div></div>
<p><strong>Ônibus rodoviário</strong> tem limites próprios por eixo: 7 t (2 pneus), 11 t (4 pneus), 14,5 t (eixo duplo com 6 pneus) e 18 t (eixo duplo com 8 pneus).</p>

<h3>🔧 Monte o caminhão</h3>
<p>Escolha um tipo de caminhão e veja quanto cada eixo pode levar e o peso total permitido:</p>
<div id="apTruckBox"></div>

<h3>📦 Peso total (PBT e PBTC)</h3>
<table class="ap-table"><tr><th>Veículo</th><th>Limite</th></tr>
<tr><td>Veículo <strong>não articulado</strong> (caminhão simples)</td><td><strong>29 t</strong></td></tr>
<tr><td>Cavalo + semirreboque com menos de 16 m</td><td><strong>45 t</strong></td></tr>
<tr><td>Cavalo + semirreboque com tandem triplo, 16 m ou mais</td><td><strong>54,5 t</strong></td></tr>
<tr><td>Caminhão + reboque com menos de 17,5 m</td><td><strong>45 t</strong></td></tr>
<tr><td>Caminhão + reboque com 17,5 m ou mais</td><td><strong>57 t</strong></td></tr></table>
<p>Acima dos limites, só com <strong>AET (Autorização Especial de Trânsito)</strong>, como no caso de cargas indivisíveis (um transformador, uma pá eólica) e de combinações maiores, como o rodotrem.</p>

<h3>📏 Dimensões máximas</h3>
<table class="ap-table"><tr><th>Medida</th><th>Limite</th></tr>
<tr><td><strong>Largura</strong></td><td><strong>2,60 m</strong></td></tr>
<tr><td><strong>Altura</strong></td><td><strong>4,40 m</strong></td></tr>
<tr><td>Comprimento: veículo <strong>não articulado</strong></td><td><strong>14 m</strong></td></tr>
<tr><td>Comprimento: <strong>cavalo + semirreboque</strong></td><td><strong>19,30 m</strong></td></tr>
<tr><td>Comprimento: <strong>caminhão ou ônibus + reboque</strong></td><td><strong>19,80 m</strong></td></tr>
<tr><td>Comprimento: <strong>ônibus articulado</strong></td><td><strong>19,80 m</strong></td></tr></table>
<div class="alert-box"><div class="label">ATENÇÃO: MATERIAL ANTIGO</div><div class="value">O limite do cavalo + semirreboque era de <strong>18,60 m</strong> e passou para <strong>19,30 m</strong> com a Resolução CONTRAN 1.005/2024. Muitas apostilas antigas ainda trazem 18,60 m.</div></div>
<div class="tip-box"><div class="label">🧠 MACETE</div><div class="value">Largura <strong>2,60</strong>, altura <strong>4,40</strong>, simples <strong>14</strong>: "<strong>2-6, 4-4, 14</strong>".</div></div>

<h3>⚖️ Tolerância na balança</h3>
<ul><li><strong>5%</strong> sobre o PBT ou PBTC.</li><li><strong>12,5%</strong> sobre o peso por eixo.</li><li>Só há autuação quando o peso passa do limite <strong>somado à tolerância</strong> (Art. 99, §4º).</li></ul>
<h3>🚫 As infrações</h3>
<ul><li><strong>Excesso de peso</strong> (Art. 231, V): infração <strong>média</strong>, com multa acrescida conforme o excesso, e retenção do veículo até o transbordo da carga.</li><li><strong>Excesso de dimensões</strong> sem autorização (Art. 231, IV): infração <strong>grave</strong>.</li></ul>

<h3>🚦 As placas de peso e dimensão</h3>
<div id="apSignRow"></div>`,
ex:[
{text:'Qual é o peso máximo de um eixo isolado com 2 pneus (como o eixo dianteiro do caminhão)?',options:['5 t','6 t','10 t','12 t'],correct:1,explanation:'Pela Resolução CONTRAN 882/2021, o eixo isolado com dois pneumáticos pode levar até 6 t.',legal:'Resolução CONTRAN 882/2021, Art. 6º'},
{text:'Qual é o peso máximo de um eixo isolado com 4 pneus (rodagem dupla)?',options:['6 t','8 t','10 t','17 t'],correct:2,explanation:'O eixo isolado com quatro pneumáticos (rodagem dupla) pode levar até 10 t.',legal:'Resolução CONTRAN 882/2021, Art. 6º'},
{text:'Um conjunto de 2 eixos em tandem pode levar, no máximo:',options:['12 t','15 t','17 t','25,5 t'],correct:2,explanation:'Dois eixos em tandem (distância entre 1,20 m e 2,40 m) podem levar até 17 t. Se não estiverem em tandem, o limite cai para 15 t.',legal:'Resolução CONTRAN 882/2021, Art. 6º'},
{text:'O tandem triplo do semirreboque pode levar, no máximo:',options:['17 t','22 t','25,5 t','30 t'],correct:2,explanation:'Três eixos em tandem, no semirreboque, podem levar até 25,5 t.',legal:'Resolução CONTRAN 882/2021, Art. 6º'},
{text:'Qual é a LARGURA máxima permitida para veículos de carga, sem autorização especial?',options:['2,20 m','2,60 m','3,00 m','3,20 m'],correct:1,explanation:'A largura máxima é de 2,60 m (a exceção são certos tratores e máquinas, com 2,80 m).',legal:'Resolução CONTRAN 882/2021, Art. 4º'},
{text:'Qual é a ALTURA máxima permitida para veículos, sem autorização especial?',options:['3,80 m','4,00 m','4,40 m','5,00 m'],correct:2,explanation:'A altura máxima é de 4,40 m.',legal:'Resolução CONTRAN 882/2021, Art. 4º'},
{text:'Qual é o COMPRIMENTO máximo de um caminhão não articulado (caminhão simples)?',options:['12 m','14 m','18,60 m','19,80 m'],correct:1,explanation:'Veículos não articulados podem ter até 14 m de comprimento.',legal:'Resolução CONTRAN 882/2021, Art. 4º'},
{text:'Um caminhão "truck" tem eixo dianteiro com 2 pneus e 2 eixos traseiros em tandem. Qual é o seu PBT máximo pelos eixos?',options:['16 t','23 t','29 t','45 t'],correct:1,explanation:'6 t (dianteiro) + 17 t (tandem duplo) = 23 t. O "toco", com um só eixo traseiro de rodagem dupla, fica em 6 + 10 = 16 t.',legal:'Resolução CONTRAN 882/2021, Art. 6º'},
{text:'Na pesagem em balança, qual é a tolerância sobre o peso POR EIXO?',options:['5%','7,5%','10%','12,5%'],correct:3,explanation:'A tolerância é de 12,5% sobre o peso por eixo e de 5% sobre o PBT ou PBTC (Lei 14.229/2021 e Resolução 882/2021).',legal:'Resolução CONTRAN 882/2021, Art. 50'},
{text:'A placa R-17 indica:',options:['Peso bruto total máximo permitido','Peso máximo permitido por eixo','Comprimento máximo permitido','Altura máxima permitida'],correct:1,explanation:'R-14 = peso bruto total máximo; R-15 = altura; R-16 = largura; R-17 = peso por eixo; R-18 = comprimento.',legal:'Manual Brasileiro de Sinalização (CONTRAN)'},
{text:'Para transportar uma carga indivisível maior que os limites de peso ou dimensão, é preciso:',options:['Só avisar a polícia','A Autorização Especial de Trânsito (AET)','Viajar à noite','Ligar o pisca-alerta'],correct:1,explanation:'O trânsito acima dos limites legais só é permitido com AET, emitida pelo órgão com circunscrição sobre a via (Art. 101).',legal:'CTB Art. 101'}
]}
];

// ---------- caminhões para o "Monte o caminhão" ----------
const TRUCKS=[
 {id:'toco',name:'Toco (2 eixos)',groups:[{n:1,w:6,d:'Dianteiro, 2 pneus'},{n:1,w:10,d:'Traseiro, 4 pneus'}],units:'rigid',note:'O caminhão mais simples: um eixo traseiro com rodagem dupla.'},
 {id:'truck',name:'Truck (3 eixos)',groups:[{n:1,w:6,d:'Dianteiro, 2 pneus'},{n:2,w:17,d:'Tandem duplo'}],units:'rigid',note:'Dois eixos traseiros em tandem dividem a carga.'},
 {id:'bitruck',name:'Bitruck (4 eixos)',groups:[{n:2,w:12,d:'2 eixos direcionais'},{n:2,w:17,d:'Tandem duplo'}],units:'rigid',note:'Pelos eixos daria 29 t, que é exatamente o limite para veículo não articulado.'},
 {id:'2s3',name:'Carreta 2S3 (5 eixos)',groups:[{n:1,w:6,d:'Dianteiro'},{n:1,w:10,d:'Tração, 4 pneus'},{n:3,w:25.5,d:'Tandem triplo'}],units:'semi',note:'Cavalo mecânico de 2 eixos com semirreboque de 3 eixos.'},
 {id:'3s3',name:'Carreta 3S3 (6 eixos)',groups:[{n:1,w:6,d:'Dianteiro'},{n:2,w:17,d:'Tandem duplo'},{n:3,w:25.5,d:'Tandem triplo'}],units:'semi',note:'Pelos eixos: 48,5 t. Mas, com menos de 16 m de comprimento total, o limite do conjunto é 45 t.'},
 {id:'bitrem',name:'Bitrem (7 eixos)',groups:[{n:1,w:6,d:'Dianteiro'},{n:2,w:17,d:'Tandem duplo'},{n:2,w:17,d:'Tandem duplo'},{n:2,w:17,d:'Tandem duplo'}],units:'bitrem',note:'Dois semirreboques. Até 57 t, cumprindo os requisitos da Resolução 882 (até 7 eixos e comprimento entre 17,5 m e 19,8 m).'},
 {id:'rodotrem',name:'Rodotrem (9 eixos)',groups:[{n:1,w:6,d:'Dianteiro'},{n:2,w:17,d:'Tandem duplo'},{n:2,w:17,d:'Tandem duplo'},{n:2,w:17,d:'Dolly'},{n:2,w:17,d:'Tandem duplo'}],units:'rodotrem',note:'Pelos eixos: 74 t. Por passar de 57 t, só pode circular com AET.'}
];
const fmt=v=>(Math.round(v*10)/10).toString().replace('.',',');

function truckSVG(t){
  const K='#e2e8f0',W=520,H=150,Y=110;
  let x=14,parts='',wheels='',labels='';
  const cab=(x0)=>`<path d="M${x0},${Y-8} L${x0},${Y-52} Q${x0},${Y-60} ${x0+8},${Y-60} L${x0+34},${Y-60} L${x0+46},${Y-36} L${x0+46},${Y-8} Z" fill="#3b82f6"/><rect x="${x0+6}" y="${Y-54}" width="26" height="16" rx="2" fill="#0f172a"/>`;
  const box=(x0,w,c)=>`<rect x="${x0}" y="${Y-62}" width="${w}" height="50" rx="3" fill="${c||'#334155'}" stroke="#64748b"/>`;
  const axle=(cx,n)=>{let s='';const g=24;const st=cx-(n-1)*g/2;for(let i=0;i<n;i++){s+=`<circle cx="${st+i*g}" cy="${Y}" r="10" fill="#0b1120" stroke="#94a3b8" stroke-width="3"/><circle cx="${st+i*g}" cy="${Y}" r="3" fill="#94a3b8"/>`;}return s;};
  const lab=(cx,gr)=>`<text x="${cx}" y="${Y+28}" fill="#facc15" font-size="14" font-weight="800" text-anchor="middle" font-family="Arial">${fmt(gr.w)} t</text>`;
  const pos=[];
  if(t.units==='rigid'){
    parts+=cab(x)+box(x+50,250);
    const g=t.groups;
    if(g.length===2&&g[0].n===2){pos.push(x+22,x+240);}else{pos.push(x+24,x+250);}
  }else{
    // cavalo
    parts+=cab(x)+`<rect x="${x}" y="${Y-14}" width="90" height="8" fill="#475569"/>`;
    pos.push(x+24);
    const tracX=x+70; pos.push(tracX);
    if(t.units==='semi'){parts+=box(x+56,300,'#334155');pos.push(x+320);}
    if(t.units==='bitrem'){parts+=box(x+56,190,'#334155')+box(x+250,200,'#1e3a5f');pos.push(x+220,x+420);}
    if(t.units==='rodotrem'){parts+=box(x+56,170,'#334155')+`<rect x="${x+228}" y="${Y-14}" width="50" height="8" fill="#475569"/>`+box(x+284,200,'#1e3a5f');pos.push(x+200,x+262,x+450);}
  }
  t.groups.forEach((gr,i)=>{wheels+=axle(pos[i],gr.n);labels+=lab(pos[i],gr);});
  const maxX=Math.max(...pos)+40;
  return `<svg viewBox="0 0 ${Math.max(W,maxX)} ${H}" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block">${parts}${wheels}${labels}<line x1="0" y1="${Y+11}" x2="${Math.max(W,maxX)}" y2="${Y+11}" stroke="#475569" stroke-width="2"/></svg>`;
}
window.apTruck=function(id){
  const t=TRUCKS.find(x=>x.id===id)||TRUCKS[0];
  const box=document.getElementById('apTruckBox');if(!box)return;
  const total=t.groups.reduce((s,g)=>s+g.w,0);
  box.innerHTML=`<div class="truck-tabs">${TRUCKS.map(x=>`<button class="sign-tab${x.id===t.id?' active':''}" style="${x.id===t.id?'border-color:var(--blue);color:var(--blue)':''}" onclick="apTruck('${x.id}')">${x.name}</button>`).join('')}</div>
  <div class="truck-card">${truckSVG(t)}
   <table class="ap-table"><tr><th>Eixo</th><th>Limite</th></tr>${t.groups.map(g=>`<tr><td>${g.d}${g.n>1?` (${g.n} eixos)`:''}</td><td>${fmt(g.w)} t</td></tr>`).join('')}<tr><td><strong>Soma pelos eixos</strong></td><td><strong>${fmt(total)} t</strong></td></tr></table>
   <p style="font-size:13px;color:#cbd5e1;margin-top:8px">💡 ${t.note}</p></div>`;
};

// ---------- estado ----------
function st(){if(!state.apostila)state.apostila={read:{},score:{}};return state.apostila;}
function modQs(m){return QUESTIONS.filter(q=>q.apMod===m.id);}
function progress(){const s=st();return MODS.filter(m=>s.read[m.id]).length;}
window.apostilaProgress=function(){return {done:progress(),total:MODS.length};};

// adiciona os exercícios ao banco de questões (também entram no simulado)
if(typeof QUESTIONS!=='undefined'){
  MODS.forEach((m,mi)=>m.ex.forEach((q,i)=>QUESTIONS.push(Object.assign({id:5000+mi*20+i,theme:'Legislação',category:m.id==='pesos'?'CDE':'all',apMod:m.id},q))));
}

// ---------- telas ----------
window.openApostila=function(id){
  navigate('screen-apostila');
  if(id)return openModule(id);
  renderApList();
};
function renderApList(){
  const s=st(),done=progress();
  document.getElementById('apostilaBody').innerHTML=`
   <div class="card" style="border-color:var(--blue)">
     <h3>📘 Estude antes de fazer o simulado</h3>
     <p style="margin-top:4px">São ${MODS.length} aulas curtas, em linguagem simples, com macetes para memorizar e exercícios no final de cada uma.</p>
     <div class="progress-bar"><div class="progress-fill green" style="width:${Math.round(done/MODS.length*100)}%"></div></div>
     <div style="font-size:12px;color:var(--gray)">${done} de ${MODS.length} aulas estudadas</div>
   </div>
   ${MODS.map((m,i)=>{const sc=s.score[m.id];const ok=s.read[m.id];return `<div class="topic-item" onclick="openApostila('${m.id}')"><div class="topic-icon">${m.icon}</div><div class="topic-info"><div class="topic-title">Aula ${i+1}: ${m.title}</div><div class="topic-desc">${m.desc} · ⏱ ${m.min} min</div><div class="topic-progress" style="${ok?'color:var(--green)':''}">${ok?'✓ Estudada':'Estudar →'}${sc!=null?` · Exercícios: ${sc}%`:''}</div></div></div>`;}).join('')}
   ${done===MODS.length?`<button class="btn btn-success" style="margin-top:12px" onclick="startSimulado()">🎯 Você estudou tudo! Fazer o simulado</button>`:''}`;
  window.scrollTo(0,0);
}
let curMod=null;
function openModule(id){
  const i=MODS.findIndex(m=>m.id===id);if(i<0)return renderApList();
  const m=MODS[i];curMod=m;
  const nQ=modQs(m).length;
  const next=MODS[i+1];
  document.getElementById('apostilaBody').innerHTML=`
   <button class="btn btn-sm btn-outline" style="margin-bottom:10px" onclick="openApostila()">← Todas as aulas</button>
   <div class="content-viewer ap-content" style="padding:0">${m.html}</div>
   <div class="ap-actions">
     <button class="btn btn-outline" onclick="apListen()">🔊 Ouvir esta aula</button>
     ${m.signs?`<button class="btn btn-outline" style="margin-top:8px" onclick="openSigns('reg')">🚦 Estudar todas as placas</button>`:''}
     <button class="btn btn-primary" style="margin-top:8px" onclick="apExercises('${m.id}')">📝 Fazer os ${nQ} exercícios desta aula</button>
     ${next?`<button class="btn btn-outline" style="margin-top:8px" onclick="apMarkRead('${m.id}');openApostila('${next.id}')">Próxima aula: ${next.title} →</button>`:`<button class="btn btn-success" style="margin-top:8px" onclick="apMarkRead('${m.id}');startSimulado()">🎯 Última aula! Fazer o simulado</button>`}
   </div>`;
  if(m.id==='pesos'){apTruck('truck');apSignRow();}
  window.scrollTo(0,0);
}
function apSignRow(){
  const el=document.getElementById('apSignRow');if(!el||!window.SIGNS)return;
  const codes=['R-14','R-15','R-16','R-17','R-18','A-37','A-38','A-46','A-47','A-48'];
  el.innerHTML='<div class="sign-grid">'+codes.map(c=>SIGNS.find(s=>s.code===c)).filter(Boolean).map(s=>`<div class="sign-card" onclick="openSign('${s.code}')"><div class="sign-img">${s.svg}</div><div class="sign-code">${s.code}</div><div class="sign-name">${s.name}</div></div>`).join('')+'</div>';
}
window.apMarkRead=function(id){st().read[id]=true;saveState();};
window.apListen=function(){
  if(!curMod||!window.speakText)return;
  const d=document.createElement('div');d.innerHTML=curMod.html;
  d.querySelectorAll('#apTruckBox,#apSignRow').forEach(e=>e.remove());
  speakText(d.textContent.replace(/\s+/g,' ').trim());
};
window.apExercises=function(id){
  const m=MODS.find(x=>x.id===id);if(!m)return;
  apMarkRead(id);
  if(window.speechSynthesis)speechSynthesis.cancel();
  window.__apMod=id;
  const qs=shuffleArray(modQs(m));
  startQuizWithQuestions(qs,qs.length,qs.length*120);
};

// registra o resultado dos exercícios e oferece voltar para a apostila
if(typeof finishQuiz==='function'){
  const orig=finishQuiz;
  finishQuiz=function(){
    const id=window.__apMod;window.__apMod=null;
    let pct=null;
    if(id&&quizState){const c=quizState.answers.filter(a=>a==='correct').length;pct=Math.round(c/quizState.total*100);}
    orig();
    const res=document.getElementById('screen-result');
    let b=document.getElementById('apBackBtn');
    if(!b&&res){b=document.createElement('button');b.id='apBackBtn';b.className='btn btn-success';b.style.marginTop='8px';res.appendChild(b);}
    if(id){
      const s=st();s.score[id]=Math.max(s.score[id]||0,pct);saveState();
      const i=MODS.findIndex(m=>m.id===id),next=MODS[i+1];
      b.style.display='';
      b.textContent=next?`📘 Próxima aula: ${next.title}`:'📘 Voltar para a apostila';
      b.onclick=()=>openApostila(next?next.id:undefined);
    }else if(b){b.style.display='none';}
  };
}

// aviso antes do simulado para quem ainda não estudou
if(typeof startSimulado==='function'){
  const origSim=startSimulado;
  startSimulado=function(force){
    let seen=false;try{seen=sessionStorage.getItem('apNudge')==='1';}catch(e){}
    if(force!==true&&!seen&&progress()<3&&document.getElementById('skipModal')){
      try{sessionStorage.setItem('apNudge','1');}catch(e){}
      document.getElementById('skipBody').innerHTML=`
        <div class="skip-warn" style="animation:none">
          <div style="font-size:28px">📘</div>
          <h3>Que tal estudar antes?</h3>
          <p>O simulado é para <strong>testar</strong> o que você já aprendeu. Se você ainda não estudou, a <strong>Apostila de Legislação</strong> explica tudo em linguagem simples, com macetes e exercícios.</p>
          <p style="font-size:12px">💡 Já tem CNH ou já estudou? Pode ir direto para o simulado.</p>
        </div>
        <button class="btn btn-primary" onclick="closeSkip();openApostila()">📘 Estudar a apostila primeiro</button>
        <button class="btn btn-outline" style="margin-top:8px" onclick="closeSkip();startSimulado(true)">Fazer o simulado mesmo assim</button>`;
      document.getElementById('skipModal').classList.add('show');
      return;
    }
    return origSim();
  };
}

// cartão da tela inicial
window.renderApCard=function(){
  const el=document.getElementById('apHomeProgress');if(!el)return;
  const d=progress();el.style.width=Math.round(d/MODS.length*100)+'%';
  const t=document.getElementById('apHomeText');if(t)t.textContent=d?`${d} de ${MODS.length} aulas estudadas`:`${MODS.length} aulas com exercícios · comece aqui`;
};
if(typeof updateHome==='function'){
  const origHome=updateHome;
  updateHome=function(){origHome();renderApCard();};
}
setTimeout(()=>{try{renderApCard();}catch(e){}},0);
window.APOSTILA=MODS;
})();
