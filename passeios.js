// ============================================
// ROTEIROS DOS PASSEIOS DO SIMULADOR (um por aula)
// "at" = número do trecho da estrada (cada trecho tem cerca de 5 m)
// ============================================
(function(root){
const trees=(from,to,every=7,off=1.5)=>({kind:'tree',from,to,every,off});
const houses=(from,to)=>({kind:'house',from,to,every:9,off:1.42});
const bldgs=(from,to)=>({kind:'building',from,to,every:6,off:1.42});
const lamps=(from,to)=>({kind:'lamp',from,to,every:14,off:1.1});
const cones=(a,b,offA,offB,step=3)=>{const r=[];for(let s=a;s<=b;s+=step){const t=(s-a)/Math.max(1,b-a);r.push({at:s,obj:'cone',off:offA+(offB-offA)*t});}return r;};

const R={};

// ---------- Aula 1: tipos de via ----------
R.snt={title:'Os tipos de via',limit0:30,sections:[
  {n:220,theme:'bairro',center:'none'},{n:230,theme:'bairro',center:'yellow-dash'},
  {n:300,theme:'city',center:'yellow-double',lanes:4},{n:300,theme:'city',center:'none',lanes:4,median:'wall'},
  {n:400,theme:'rural',center:'none',lanes:4,median:'grass'}],
 marks:[{type:'cross',from:646,to:649},{type:'stopline',from:642,to:644}],
 decor:[houses(0,440),trees(4,440,11,1.9),bldgs(452,1040),lamps(455,1040),trees(1060,1440,6,1.6)],
 lights:[{id:'L1',state:'green'}],
 vehicles:[{seg:520,x:.25,kmh:45,type:'car',col:'#f59e0b'},{seg:820,x:.25,kmh:65,type:'car',col:'#10b981'},{seg:1150,x:.25,kmh:85,type:'truck'}],
 items:[
  {at:2,speed:30,say:'Olá! Vamos dar uma volta e conhecer os tipos de via. Repare como a rua, as placas e a velocidade mudam.'},
  {at:40,speedSign:30,limit:30},{at:20,card:{speed:30,title:'Via local',sub:'Rua de bairro, sem semáforo'},say:'Esta é uma via local: rua de bairro, sem semáforo. Sem placa, o limite é 30 quilômetros por hora.'},
  {at:210,speed:40,say:'Agora entramos numa via coletora. Ela recolhe o trânsito do bairro e leva até as avenidas. Só aumento a velocidade depois de passar pela placa.'},
  {at:250,speedSign:40,limit:40},{at:230,card:{speed:40,title:'Via coletora',sub:'Liga o bairro às avenidas'},say:'Na via coletora, o limite sem placa é 40 quilômetros por hora.'},
  {at:445,lane:.75,speed:60,say:'Chegamos numa via arterial: uma avenida com semáforo, que liga regiões da cidade. Ela tem duas faixas em cada sentido. Ligo a seta e fico na faixa da direita.'},
  {at:500,speedSign:60,limit:60},{at:480,card:{speed:60,title:'Via arterial',sub:'Avenida com semáforo'},say:'O limite da via arterial é 60 quilômetros por hora.'},
  {at:640,light:'L1'},{at:600,say:'O semáforo está verde e o cruzamento está livre: podemos seguir.'},
  {at:652,ok:'CERTO: verde e cruzamento livre'},
  {at:740,speed:80,say:'Agora uma via de trânsito rápido: sem semáforo, sem cruzamento no mesmo nível e sem travessia de pedestres. Repare no muro no meio da pista.'},
  {at:800,speedSign:80,limit:80},{at:780,card:{speed:80,title:'Via de trânsito rápido',sub:'Sem semáforo e sem cruzamento'},say:'Nela, o limite é 80 quilômetros por hora.'},
  {at:930,obj:'bridge'},{at:890,say:'Os cruzamentos são feitos por viadutos, em outro nível.'},
  {at:1045,speed:100,say:'Saímos da cidade por uma rodovia de pista dupla, com canteiro no meio.'},
  {at:1110,speedSign:110,limit:110},{at:1080,card:{speed:110,title:'Rodovia de pista dupla',sub:'Carros 110, caminhões e ônibus 90'},say:'Aqui, carros, camionetas e motos podem andar até 110. Caminhões e ônibus, até 90.'},
  {at:1300,say:'Resumo: na cidade, 80, 60, 40 e 30, sempre caindo: trânsito rápido, arterial, coletora e local. Agora faça os exercícios da aula!'},
  {at:1390,end:true}]};

// ---------- Aula 2: sinalização ----------
R.sinal={title:'Sinalização na prática',limit0:50,sections:[
  {n:200,theme:'city',center:'yellow-dash'},{n:200,theme:'city',center:'yellow-solid',curve:2},{n:300,theme:'city',center:'yellow-dash'},
  {n:200,theme:'city',center:'yellow-dash'},{n:250,theme:'rural',center:'yellow-dash'},{n:150,theme:'rural',center:'yellow-dash'},{n:220,theme:'rural',center:'yellow-dash'}],
 marks:[{type:'cross',from:520,to:523},{type:'stopline',from:514,to:516},{type:'stopline',from:816,to:818},{type:'cross',from:821,to:824},{type:'stopline',from:1296,to:1298},{type:'sideroad',from:1301,to:1306}],
 decor:[bldgs(0,880),lamps(2,880),trees(905,1520,7,1.5)],
 lights:[{id:'L1',state:'red'}],
 vehicles:[{seg:330,x:-.5,kmh:-45,type:'oncoming',col:'#f59e0b'},{seg:680,x:-.5,kmh:-40,type:'oncoming',col:'#10b981'}],
 items:[
  {at:2,speed:50,say:'Olá! Agora vamos dirigir juntos e observar a sinalização: placas, marcas no chão e semáforos.'},
  {at:95,speedSign:50},{at:55,card:{speed:50,title:'R-19: velocidade máxima',sub:'Regulamentação: obedecer é obrigatório'},say:'Lá na frente, uma placa de regulamentação: velocidade máxima de 50 quilômetros por hora. Círculo com borda vermelha é ordem: obedecer é obrigatório.'},
  {at:140,say:'Repare na linha amarela tracejada no centro: ela separa os sentidos opostos. Tracejada quer dizer que pode ultrapassar, se for seguro.'},
  {at:225,sign:'R-7'},{at:192,card:{sign:'R-7',title:'R-7: proibido ultrapassar',sub:'E a linha amarela agora é contínua'},say:'Agora a linha amarela ficou contínua, e veja a placa: proibido ultrapassar. Mantenha-se na sua faixa.'},
  {at:470,sign:'A-32b'},{at:440,speed:30,card:{sign:'A-32b',title:'A-32b: passagem de pedestres',sub:'Advertência: losango amarelo'},say:'Placa amarela em losango é advertência. Esta avisa: faixa de pedestres adiante. Vamos reduzir.'},
  {at:521,ped:'p1',from:1.35,to:-1.35,dur:6},
  {at:490,stop:514,hold:2,walk:'p1',go:'Pronto, o pedestre terminou a travessia. Podemos seguir.'},
  {at:505,say:'Tem um pedestre atravessando. Na faixa, a preferência é dele. Não dar preferência ao pedestre na faixa é infração gravíssima.'},
  {at:540,speed:50},
  {at:548,ok:'CERTO: parou para o pedestre'},
  {at:575,replay:{kind:'ped',from:455,at:521,speed:45,intro:'Agora veja o jeito errado: um motorista distraído, que não reduz na faixa de pedestres.',
    say:'Quase atropelou! Foi uma freada de última hora. Não dar preferência ao pedestre na faixa é infração gravíssima: 7 pontos e 293 reais e 47 centavos. E um atropelamento pode matar.',
    card:{icon:'🚸',title:'ERRADO: não parar na faixa',sub:'Gravíssima: 7 pontos e R$ 293,47'}}},
  {at:710,sign:'A-14'},{at:680,card:{sign:'A-14',title:'A-14: semáforo à frente',sub:'Prepare-se para parar'},say:'Placa de advertência: semáforo à frente. Prepare-se para parar.'},
  {at:827,light:'L1',off:1.05},
  {at:770,stop:816,hold:2,waitLight:'L1',go:'Abriu o verde. Podemos seguir, com o cruzamento livre.'},
  {at:790,say:'O sinal está vermelho. Paramos antes da linha branca, que se chama linha de retenção.'},
  {at:840,speed:50},
  {at:846,ok:'CERTO: parou no vermelho'},
  {at:870,replay:{kind:'red',from:765,at:822,speed:50,light:'L1',intro:'E se o motorista avançasse o sinal vermelho? Repare no carro que vem pela rua da esquerda, com o sinal verde para ele.',
    say:'Bum! A batida lateral é uma das mais graves, porque a porta protege pouco. Avançar o sinal vermelho é infração gravíssima: 7 pontos e 293 reais e 47 centavos.',
    card:{icon:'🚦',title:'ERRADO: avançar o vermelho',sub:'Gravíssima: 7 pontos e R$ 293,47'}}},
  {at:930,speedSign:60},{at:905,speed:60,say:'Saímos da cidade. Lá na frente, a placa vai indicar 60 quilômetros por hora. Só acelero depois de passar por ela.'},
  {at:975,text:['OBRAS','A 300 m'],bg:'#f97316',fg:'#111'},
  {at:995,sign:'A-24 (temp.)'},{at:955,speed:30,card:{sign:'A-24 (temp.)',title:'Obras na pista',sub:'Laranja = sinalização temporária'},say:'Atenção: placa laranja é sinalização temporária de obras. Reduza e siga os cones e cavaletes.'},
  {at:1010,text:['DESVIO','<<<'],bg:'#f97316',fg:'#111'},
  {at:1000,lane:-.5,say:'A pista da direita está fechada. Ligo a seta para a esquerda e sigo o desvio indicado pelos cones, devagar e com cuidado.'},
  ...cones(1018,1036,.95,.08),...cones(1039,1090,.06,.06),...cones(1093,1108,.08,.95),
  {at:1048,obj:'cavalete',off:.5},{at:1078,obj:'cavalete',off:.5},
  {at:1110,lane:.5,say:'Fim do desvio: seta para a direita e voltamos para a nossa faixa.'},{at:1118,speed:60},
  {at:1200,sign:'A-15'},{at:1170,card:{sign:'A-15',title:'A-15: parada obrigatória à frente',sub:'Advertência'},say:'Placa de advertência: parada obrigatória à frente.'},
  {at:1294,sign:'R-1',off:1.22},
  {at:1255,stop:1296,hold:3,go:'Tudo livre. Agora sim, seguimos.'},
  {at:1265,card:{sign:'R-1',title:'R-1: parada obrigatória',sub:'A única placa octogonal'},say:'PARE é a única placa octogonal. Paramos completamente, olhamos para os dois lados e só seguimos quando for seguro.'},
  {at:1320,speed:60},
  {at:1326,ok:'CERTO: parada total no PARE'},
  {at:1350,replay:{kind:'pare',from:1245,at:1303,speed:50,intro:'Agora o jeito errado: passar direto pelo PARE, sem parar.',
    say:'Bum! Quem vem pela outra rua tem a preferência e não espera você. Não parar no PARE é infração gravíssima: 7 pontos e 293 reais e 47 centavos.',
    card:{sign:'R-1',title:'ERRADO: não parar no PARE',sub:'Gravíssima: 7 pontos'}}},
  {at:1380,say:'Muito bem! Você viu placas de regulamentação, de advertência e de obras, a faixa de pedestres, o semáforo e a linha de retenção. Agora faça os exercícios da aula!'},
  {at:1490,end:true}]};

// ---------- Aula 3: normas de circulação ----------
R.circ={title:'Na estrada: normas de circulação',limit0:100,sections:[
  {n:250,theme:'rural',center:'yellow-dash'},{n:350,theme:'rural',center:'yellow-dash'},{n:100,theme:'rural',center:'yellow-dash'},
  {n:180,theme:'rural',center:'yellow-solid',curve:3},{n:250,theme:'rural',center:'yellow-dash'},{n:250,theme:'rural',center:'solid-ours'},{n:350,theme:'rural',center:'yellow-dash'}],
 decor:[trees(0,1730,6,1.5)],
 vehicles:[{seg:120,x:-.5,kmh:-70,type:'oncoming',col:'#f59e0b'},{seg:700,x:-.5,kmh:-60,type:'oncoming',col:'#a855f7'}],
 items:[
  {at:2,speed:90,head:true,say:'Agora estamos numa rodovia de pista simples. Vamos treinar as normas de circulação.'},
  {at:70,speedSign:100},{at:40,card:{speed:100,title:'Rodovia de pista simples',sub:'Carros 100, caminhões e ônibus 90'},say:'Para carros, o limite aqui é 100 quilômetros por hora. Para caminhões e ônibus, 90.'},
  {at:150,card:{icon:'💡',title:'Farol baixo de dia',sub:'Na rodovia de pista simples, fora da cidade'},say:'Repare: estamos com o farol baixo ligado. Em rodovia de pista simples, fora da cidade, ele é obrigatório também de dia, se o carro não tiver luz de rodagem diurna.'},
  {at:255,spawn:{id:'t1',type:'truck',dz:40*200,x:.5,kmh:55,col:'#e5e7eb'}},
  {at:262,say:'Um caminhão lento à frente. A linha é tracejada e não vem ninguém. Olho o retrovisor, ligo a seta para a esquerda e ultrapasso, sempre pela esquerda.'},
  {at:280,overtake:'t1'},
  {at:420,say:'Quando vejo o caminhão inteiro no retrovisor, ligo a seta para a direita e volto com segurança. E lembre: quem está sendo ultrapassado não pode acelerar.'},
  {at:428,ok:'CERTO: ultrapassou na linha tracejada'},
  {at:690,sign:'A-2b'},{at:790,ok:'CERTO: na curva, sem ultrapassar'},{at:655,speed:70,card:{sign:'A-2b',title:'A-2b: curva à direita',sub:'Na curva, linha contínua: não ultrapasse'},say:'Placa de advertência: curva à direita. Na curva, a linha é contínua: é proibido ultrapassar. Reduza a velocidade.'},
  {at:900,speed:80},
  
  {at:910,replay:{kind:'overtake',from:715,at:800,speed:80,lane:-.5,intro:'E se alguém ultrapassasse aqui, na curva com linha contínua? Daqui não dá para ver quem vem no sentido contrário.',
    say:'Bum! Batida de frente, o tipo de acidente mais grave da estrada. Ultrapassar onde é proibido é infração gravíssima, com multa vezes 5: 1467 reais e 35 centavos.',
    card:{sign:'R-7',title:'ERRADO: ultrapassar na linha contínua',sub:'Gravíssima ×5: R$ 1.467,35'}}},
  {at:955,spawn:{type:'bike',dz:34*200,x:.85,kmh:20}},
  {at:950,speed:50},{at:957,say:'Um ciclista no acostamento. Reduzo a velocidade, ligo a seta e passo deixando pelo menos 1 metro e meio de distância lateral. A linha é tracejada e não vem ninguém.'},
  {at:972,lane:.08},{at:1050,lane:.5},{at:1065,speed:80},
  {at:1130,fog:true,speed:50,card:{icon:'🌫️',title:'Neblina',sub:'Farol baixo, nunca o alto. Reduza e aumente a distância.'},say:'Entramos numa neblina. Use o farol baixo, nunca o alto, porque a luz alta reflete na neblina. Reduza e aumente a distância.'},
  {at:1300,say:'Repare na linha dupla: a contínua está do nosso lado, então não podemos ultrapassar.'},
  {at:1385,fog:false,speed:80},
  {at:1450,lane:.85,speed:40,spawn:{type:'ambulance',dz:-6*200,x:-.45,kmh:115},card:{icon:'🚑',title:'Veículo de emergência',sub:'Deixe a esquerda livre e vá para a direita'},say:'Ouviu a sirene? Veículo de emergência tem prioridade: ligue a seta, vá para a direita, reduza e deixe a esquerda livre.'},
  {at:1530,lane:.5,speed:90},
  {at:1600,say:'Muito bem! Você treinou o farol baixo, a ultrapassagem, as curvas, o ciclista, a neblina e o veículo de emergência. Agora faça os exercícios!'},
  {at:1710,end:true}]};

// ---------- Aula 5: infrações ----------
R.inf={title:'Infrações do dia a dia',limit0:40,sections:[{n:1320,theme:'city',center:'yellow-dash'}],
 marks:[{type:'cross',from:700,to:703},{type:'stopline',from:694,to:696},{type:'stopline',from:896,to:898},{type:'cross',from:901,to:904}],
 decor:[bldgs(0,1320),lamps(3,1320)],
 lights:[{id:'L1',state:'red'}],
 vehicles:[{seg:430,x:.5,kmh:0,type:'car',hazard:true,col:'#f8fafc'},{seg:250,x:-.5,kmh:-40,type:'oncoming',col:'#ef4444'}],
 items:[
  {at:2,speed:40,say:'Vamos dar uma volta pela cidade e ver as infrações mais comuns.'},
  {at:40,card:{icon:'📱',title:'Celular na mão',sub:'Gravíssima: 7 pontos e R$ 293,47'},say:'Primeira regra: celular guardado. Segurar ou mexer no celular dirigindo é infração gravíssima: 7 pontos e 293 reais e 47 centavos.'},
  {at:95,ok:'CERTO: celular guardado'},
  {at:110,replay:{kind:'rear',from:120,at:205,speed:40,intro:'Veja o perigo: um motorista olhando o celular, sem ver o carro parado lá na frente.',
    say:'Bum! Olhou o celular por 2 segundos e não viu o carro parado. A 40 por hora, em 2 segundos o carro anda mais de 20 metros sem ninguém olhando a rua.',
    card:{icon:'📱',title:'ERRADO: celular na mão',sub:'Gravíssima: 7 pontos e R$ 293,47'}}},
  {at:150,card:{icon:'🔒',title:'Cinto para todos',sub:'Grave: 5 pontos e R$ 195,23'},say:'O cinto é obrigatório para todos, inclusive no banco de trás. Não usar é infração grave.'},
  {at:290,speedSign:40},{at:305,obj:'radar',off:1.2},
  {at:288,ok:'CERTO: dentro do limite'},
  {at:345,replay:{kind:'radar',from:240,at:305,speed:75,intro:'E se passasse no radar a 75 por hora, numa via de 40?',
    say:'Flash! 75 numa via de 40 é mais de 50% acima do limite: infração gravíssima, com multa vezes 3, 880 reais e 41 centavos, e suspensão da CNH. E quanto maior a velocidade, mais grave a batida.',
    card:{speed:40,title:'ERRADO: 75 km/h numa via de 40',sub:'Gravíssima ×3: R$ 880,41 e suspensão'}}},
  {at:250,card:{speed:40,title:'Excesso de velocidade',sub:'Até 20% acima: média · 20 a 50%: grave · mais de 50%: gravíssima'},say:'Placa de 40 e radar. Passar até 20% acima é média; de 20 a 50% é grave; mais de 50% é gravíssima, com suspensão.'},
  {at:385,card:{icon:'🚗',title:'Fila dupla',sub:'Grave: 5 pontos'},say:'Um carro parado em fila dupla, com pisca-alerta. Isso é infração grave, e o pisca-alerta não libera! Para passar, ligo a seta e confiro se não vem ninguém.'},
  {at:400,speed:25},{at:405,lane:-.5},{at:458,lane:.5},{at:470,speed:40},
  {at:560,sign:'R-6b'},{at:548,obj:'parked',off:.95},{at:572,obj:'parked',off:.95},
  {at:525,card:{sign:'R-6b',title:'Vaga de idoso ou de pessoa com deficiência',sub:'Sem credencial: gravíssima e remoção'},say:'Vagas reservadas para idosos e pessoas com deficiência. Estacionar nelas sem a credencial é infração gravíssima.'},
  {at:701,ped:'p1',from:-1.35,to:1.35,dur:6,col:'#7c3aed'},
  {at:660,speed:30,stop:694,hold:2,walk:'p1',go:'O pedestre terminou de atravessar. Seguimos.'},
  {at:672,say:'Pedestre na faixa: a preferência é dele. Não parar é infração gravíssima.'},
  {at:715,speed:40},
  {at:907,light:'L1',off:1.05},
  {at:850,stop:896,hold:2,waitLight:'L1',go:'Verde. Agora sim, com o cruzamento livre.'},
  {at:868,card:{icon:'🚦',title:'Avançar o sinal vermelho',sub:'Gravíssima: 7 pontos'},say:'Sinal vermelho: pare antes da linha. Avançar o vermelho é infração gravíssima.'},
  {at:920,speed:40},
  {at:926,ok:'CERTO: esperou o verde'},
  {at:1030,card:{icon:'🍺',title:'Álcool: tolerância zero',sub:'Gravíssima ×10: R$ 2.934,70 e suspensão por 12 meses'},say:'E nunca beba antes de dirigir. A lei tem tolerância zero: multa de 2934 reais e 70 centavos e suspensão por 12 meses.'},
  {at:1180,say:'Fim do passeio! Celular, cinto, velocidade, fila dupla, vaga reservada, pedestre, semáforo e álcool. Agora faça os exercícios da aula!'},
  {at:1300,end:true}]};

// ---------- Aula 9: caminhões ----------
R.pesos={title:'Dirigindo um caminhão',truck:true,limit0:80,sections:[
  {n:300,theme:'rural',center:'yellow-dash'},{n:250,theme:'rural',center:'yellow-solid'},{n:300,theme:'rural',center:'yellow-dash'},
  {n:250,theme:'rural',center:'solid-ours',curve:-2},{n:320,theme:'rural',center:'yellow-dash'}],
 decor:[trees(0,1420,7,1.6)],
 vehicles:[{seg:500,x:-.5,kmh:-60,type:'oncoming',col:'#f59e0b'}],
 items:[
  {at:2,speed:60,head:true,say:'Agora você está dirigindo um caminhão truck: 6 toneladas no eixo da frente e 17 no tandem de trás. Vamos ver as placas que o caminhoneiro precisa conhecer.'},
  {at:95,sign:'R-27'},{at:62,card:{sign:'R-27',title:'R-27: veículos grandes à direita',sub:'Regulamentação'},say:'Placa R-27: ônibus, caminhões e veículos de grande porte, mantenham-se à direita.'},
  {at:205,text:['PESAGEM','OBRIGATÓRIA','1 km'],bg:'#15803d',fg:'#fff'},
  {at:175,card:{icon:'⚖️',title:'Posto de pesagem',sub:'Tolerância: 5% no peso total e 12,5% por eixo'},say:'Posto de pesagem à frente. Na balança, a tolerância é de 5% sobre o peso total e de 12 e meio por cento sobre o peso por eixo.'},
  {at:300,obj:'station',off:1.35},
  {at:425,sign:'R-17'},{at:392,card:{sign:'R-17',title:'R-17: peso máximo por eixo',sub:'Nenhum eixo pode passar de 10 t'},say:'Placa R-17: peso máximo por eixo. Neste trecho, nenhum eixo pode transmitir mais de 10 toneladas ao chão.'},
  {at:610,sign:'R-14',repl:[['10t','23t']]},{at:578,card:{sign:'R-14',repl:[['10t','23t']],title:'R-14: peso bruto total máximo',sub:'Caminhão + carga'},say:'Placa R-14: peso bruto total máximo de 23 toneladas. É o peso do caminhão somado ao da carga.'},
  {at:835,sign:'A-20a'},{at:805,speed:40,card:{sign:'A-20a',title:'A-20a: declive acentuado',sub:'Use o freio motor'},say:'Declive acentuado: desça com marcha reduzida, usando o freio motor. Nunca desça em ponto morto, a famosa banguela.'},
  {at:1110,speed:55},
  {at:900,ok:'CERTO: descendo com freio motor'},
  {at:1095,replay:{kind:'rear',from:845,at:960,speed:75,intro:'Agora o jeito errado: descer a serra na banguela, em ponto morto, só no freio. Repare no carro lá embaixo.',
    say:'Bum! Na banguela, o freio esquenta, perde a força e o caminhão não para a tempo. Descer em ponto morto é infração, e é uma das causas de acidentes graves com caminhões.',
    card:{sign:'A-20a',title:'ERRADO: descer na banguela',sub:'Use sempre o freio motor'}}},
  {at:1135,sign:'A-37',repl:[['3,0 m','4,2 m']]},{at:1190,sign:'R-15',repl:[['3,0 m','4,2 m']]},{at:1215,obj:'bridge'},
  {at:1105,card:{sign:'R-15',repl:[['3,0 m','4,2 m']],title:'R-15: altura máxima de 4,2 m',sub:'O limite geral é 4,40 m'},say:'Viaduto à frente, com altura limitada a 4 metros e 20. O limite geral de altura é 4 metros e 40, mas aqui vale a placa.'},
  {at:1300,say:'Muito bem! Você viu as placas de peso por eixo, de peso total, de altura e o posto de pesagem. Agora faça os exercícios!'},
  {at:1400,end:true}]};

root.AIT_PASSEIOS=R;
})(typeof window!=='undefined'?window:globalThis);
