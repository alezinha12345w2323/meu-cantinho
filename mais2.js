(()=>{
const q=s=>s.trim().split("\n");
const ini=q(`Toc toc, sou eu!
Vim de fininho.
Estava pensando em você.
Fiz uma coroa de flores.
Minha almofada mandou um oi.
Terminei meu chazinho.
Achei uma estrelinha de papel.
Que gostoso te encontrar.
Vesti meu capuz favorito.
Pintei um coração no caderno.
Organizei meus lacinhos.
Sentei pertinho da janela.
Colhi um morango de mentirinha.
Fiz carinho na nuvem de pelúcia.
Acordei da soneca agorinha.
Abri um sorriso enorme.
Dobrei um coelhinho de papel.
Arrumei uma cestinha de flores.
Ouvi um passarinho cantar.
Balancei minhas orelhinhas.`);
const fim=q(`Hoje vale comemorar até o que foi pequeno.
Sua companhia é muito querida.
Não se compare, seu caminho é seu.
Pausar também ajuda a continuar.
Já comeu alguma coisa gostosa?
Solte os ombros um pouquinho.
Tem beleza nas coisas simples.
Você não precisa dar conta de tudo sozinha.
Que tal guardar uma lembrança boa de hoje?
Uma coisa de cada vez.
Sua imaginação é uma graça.
Fale com você como falaria com uma amiga.
Um céu bonito merece uma olhadinha.
Chamar alguém querido pode fazer bem.
Você pode mudar de ideia.
Começar já é um passo bonito.
Aqui não tem pressa.
Descanse os olhos da tela um instante.
Que venha uma surpresa fofa pra você.
Estou feliz por ser sua coelhinha.`);
PAPOS.papo.push(...ini.flatMap(a=>fim.map(b=>a+" "+b)));
PAPOS.mundo3=q(`O Japão tem uma palavra, komorebi, para a luz que passa entre as folhas.
A Festa Junina reúne tradições europeias, indígenas e africanas no Brasil.
O pão de queijo é um símbolo da cozinha mineira.
Ouro Preto é Patrimônio Mundial da Unesco.
O conjunto da Pampulha, em BH, também é Patrimônio Mundial.
O Instituto Inhotim, em Brumadinho, reúne arte e jardins.
A Serra do Curral é um cartão-postal de Belo Horizonte.
As Cataratas do Iguaçu ficam entre o Brasil e a Argentina.
Os Lençóis Maranhenses têm lagoas formadas pela água da chuva entre dunas.
Fernando de Noronha é um arquipélago de origem vulcânica.
A Chapada Diamantina fica na Bahia.
O Jalapão fica no Tocantins.
Machu Picchu fica no Peru, nos Andes.
A Torre Eiffel foi inaugurada em 1889.
O Coliseu fica em Roma.
A Grande Muralha da China foi construída ao longo de séculos.
Petra, na Jordânia, tem fachadas esculpidas na rocha.
O Taj Mahal foi erguido como um mausoléu.
Veneza foi construída sobre ilhas em uma laguna.
O Monte Fuji é um vulcão.
O Kilimanjaro é a montanha mais alta da África.
O Nilo corre em direção ao norte.
A Finlândia é conhecida como a terra dos mil lagos.
A Noruega é famosa pelos fiordes.
O Atacama é um dos desertos mais secos do mundo.`);
PAPOS.ceu3=q(`Vênus é o planeta mais quente do Sistema Solar.
Júpiter é o maior planeta do Sistema Solar.
Os anéis de Saturno são feitos principalmente de gelo e rocha.
O Sol é uma estrela.
A luz do Sol leva cerca de oito minutos para chegar à Terra.
A Lua mostra sempre quase a mesma face para nós.
Marte é avermelhado por causa de óxidos de ferro.
Um dia em Vênus é mais longo que o ano de lá.
Urano gira quase deitado.
Netuno tem ventos extremamente velozes.
Cometas têm gelo e poeira e formam caudas perto do Sol.
A Via Láctea é a galáxia onde vivemos.
Constelações são desenhos que imaginamos no céu.
O Cruzeiro do Sul ajuda a encontrar a direção sul.
Lá no espaço o som não se propaga como no ar.`);
window.MAIS_ADV=(window.MAIS_ADV||[]).concat(q(`Capital da Argentina?|Buenos Aires|Córdoba|Santiago
Capital do Chile?|Santiago|Lima|Valparaíso
Capital da Colômbia?|Bogotá|Medellín|Caracas
Capital do Uruguai?|Montevidéu|Assunção|Punta del Este
Capital de Portugal?|Lisboa|Porto|Coimbra
Capital da Espanha?|Madri|Barcelona|Sevilha
Capital da Itália?|Roma|Milão|Veneza
Capital da Alemanha?|Berlim|Munique|Viena
Capital da Grécia?|Atenas|Roma|Sófia
Capital do Egito?|Cairo|Alexandria|Rabat
Capital da China?|Pequim|Xangai|Seul
Capital da Coreia do Sul?|Seul|Pequim|Tóquio
Capital da Noruega?|Oslo|Estocolmo|Helsinque
Capital da Suécia?|Estocolmo|Oslo|Copenhague
Capital de Cuba?|Havana|Kingston|Santiago
Capital de Angola?|Luanda|Maputo|Praia
Capital de Moçambique?|Maputo|Luanda|Dacar
Capital da Tailândia?|Bangkok|Hanói|Manila
Capital do Quênia?|Nairóbi|Kampala|Acra
Capital de Minas Gerais?|Belo Horizonte|Ouro Preto|Uberlândia
Capital do Ceará?|Fortaleza|Natal|Recife
Capital de Pernambuco?|Recife|Olinda|Maceió
Capital do Pará?|Belém|Manaus|Macapá
Capital do Amazonas?|Manaus|Belém|Porto Velho
Capital do Paraná?|Curitiba|Londrina|Florianópolis
Capital de Santa Catarina?|Florianópolis|Joinville|Curitiba
Capital de Goiás?|Goiânia|Brasília|Anápolis
Capital do Maranhão?|São Luís|Teresina|Natal
Capital do Tocantins?|Palmas|Goiânia|Cuiabá
Capital do Acre?|Rio Branco|Boa Vista|Porto Velho
Onde ficam os Lençóis Maranhenses?|Maranhão|Ceará|Bahia
Onde fica o Jalapão?|Tocantins|Goiás|Pará
Onde fica a Chapada Diamantina?|Bahia|Minas Gerais|Mato Grosso
Onde fica Machu Picchu?|Peru|México|Bolívia
Onde fica Petra?|Jordânia|Egito|Grécia
Onde fica o Taj Mahal?|Índia|Irã|Nepal
Onde fica o Coliseu?|Roma|Atenas|Paris
Montanha mais alta da África:|Kilimanjaro|Atlas|Fuji
Onde fica o Monte Fuji?|Japão|China|Filipinas
País famoso pelos fiordes:|Noruega|Portugal|Egito
Planeta mais quente:|Vênus|Mercúrio|Marte
Maior planeta:|Júpiter|Saturno|Netuno
Planeta vermelho:|Marte|Vênus|Júpiter
Planeta que gira quase deitado:|Urano|Terra|Marte
Planeta mais próximo do Sol:|Mercúrio|Vênus|Terra
Nossa galáxia:|Via Láctea|Andrômeda|Orion
O Sol é...|Uma estrela|Um planeta|Um cometa
Quanto a luz do Sol demora até nós?|Uns 8 minutos|Uns 8 segundos|Umas 8 horas
Gás que as plantas absorvem:|Gás carbônico|Hélio|Neônio
Fórmula da água:|H2O|CO2|O2
A que temperatura a água ferve ao nível do mar?|100 °C|50 °C|200 °C
Água vira gelo a...|0 °C|10 °C|-50 °C
Quantas cores tem o arco-íris na lista tradicional?|7|5|10
Vapor virando gotinhas é...|Condensação|Evaporação|Fusão
Gelo virando água é...|Fusão|Condensação|Solidificação
Animal terrestre mais rápido em corridas curtas:|Guepardo|Cavalo|Leão
Que ave imita a fala?|Papagaio|Pombo|Avestruz
Maior ave viva:|Avestruz|Ema|Condor
Ave que faz casa de barro:|João-de-barro|Sabiá|Beija-flor
Morcegos se guiam muitas vezes por...|Ecos|Cheiro de flores apenas|Estrelas
Baleia respira...|Ar|Água pelas brânquias|Não respira
Tubarão tem esqueleto de...|Cartilagem|Osso|Madeira
Qual é inseto?|Joaninha|Aranha|Minhoca
Girino vira...|Sapo|Peixe|Lagarto
Coletivo de abelhas:|Enxame|Cardume|Matilha
Coletivo de peixes:|Cardume|Enxame|Alcateia
Coletivo de lobos:|Alcateia|Manada|Revoada
Filhote de coelho é o...|Láparo|Potro|Bezerro
Quem pintou a Mona Lisa?|Leonardo da Vinci|Michelangelo|Van Gogh
Quem pintou A Noite Estrelada?|Van Gogh|Monet|Picasso
Quem pintou Abaporu?|Tarsila do Amaral|Anita Malfatti|Portinari
Quem escreveu Dom Casmurro?|Machado de Assis|José de Alencar|Clarice Lispector
Quem escreveu A Hora da Estrela?|Clarice Lispector|Cecília Meireles|Carolina de Jesus
Quem escreveu Quarto de Despejo?|Carolina Maria de Jesus|Clarice Lispector|Conceição Evaristo
Quantas linhas tem a pauta musical?|5|4|6
Instrumento de teclas:|Piano|Violino|Flauta
Cores primárias da luz:|Vermelho, verde e azul|Verde, roxo e laranja|Preto, branco e cinza`));
})();
