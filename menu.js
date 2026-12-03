const groups = [];
const oneTwo = ['1 pessoa', '2 pessoas'];
const halfFull = ['Meia', 'Inteira'];

function group(category, title, labels, rows, note = '') {
  groups.push({category, title, note, items: rows.map(([name, values, description], index) => {
    const prices = Array.isArray(values) ? values : [values];
    return {
      id: `${groups.length}-${index}`,
      name,
      description,
      options: prices.flatMap((price, option) => price == null ? [] : [{label: labels[option] || '', price}]),
    };
  })});
}

group('dia', 'Terça-feira', oneTwo, [
  ['Costela com batata', [34, 68]], ['Strogonoff', [30, 59]],
]);
group('dia', 'Quarta-feira', oneTwo, [
  ['Feijoada', [43, 80]], ['Bife de panela com purê de batatas', [36, 70]], ['Virado à paulista', [34, 68]],
]);
group('dia', 'Quinta-feira', oneTwo, [
  ['Carne assada', [34, 68]], ['Dobradinha', [36, 71]], ['Frango assado', [36, 65]],
]);
group('dia', 'Sexta-feira', oneTwo, [
  ['Filé de peixe ao molho de camarão', [36, 72]], ['Rabada', [37, 78]],
]);
group('dia', 'Sábado', [...oneTwo, '3 pessoas', '4 pessoas'], [
  ['Feijoada', [43, 80, 105, 130], 'Arroz, couve, farofa, molho e torresmo.'],
]);

group('executivos', 'Filé de frango', oneTwo, [
  ['Filé de frango grelhado', [28, 56]], ['Filé de frango à milanesa', [30, 59]],
  ['Frango a cavalo', [32, 63]], ['Frango acebolado', [36, 63]], ['Frango à parmegiana', [38, 78]],
]);
group('executivos', 'Contrafilé', oneTwo, [
  ['Contrafilé grelhado', [36, 72]], ['Contrafilé à milanesa', [38, 75]], ['Contrafilé a cavalo', [39, 75]],
  ['Contrafilé acebolado', [39, 76]], ['Contrafilé à parmegiana', [40, 80]],
]);
group('executivos', 'Filé mignon e picanha', oneTwo, [
  ['Filé mignon grelhado', [49, 94]], ['Filé mignon à milanesa', [51, 96]], ['Filé mignon a cavalo', [51, 96]],
  ['Filé mignon acebolado', [51, 96]], ['Filé mignon à parmegiana', [56, 114]],
  ['Picanha grelhada', [56, 118]], ['Picanha acebolada', [56, 121]],
]);
group('executivos', 'Peixes e suínos', oneTwo, [
  ['Calabresa acebolada', [31, 60]], ['Bisteca', [30, 62]], ['Lombo suíno', [30, 62]], ['Filé de peixe grelhado', [35, 70]],
  ['Filé de peixe à milanesa', [38, 72]], ['Filé de peixe à parmegiana', [40, 80]], ['Salmão grelhado', [52, 103]],
  ['Salmão com arroz e legumes', [54, 105]],
]);
group('executivos', 'Massas', oneTwo, [
  ['Talharim ao sugo', [39, 76], 'Molho tradicional de tomate.'], ['Talharim à bolonhesa', [39, 76], 'Molho de tomate com carne moída.'],
  ['Talharim quatro queijos', [40, 80], 'Molho branco, parmesão, gorgonzola, catupiry e muçarela.'],
  ['Talharim à parisiense', [40, 80], 'Molho branco com presunto, peito de frango, catupiry e ervilha.'],
]);
group('executivos', 'Omeletes', oneTwo, [
  ['Omelete de calabresa', [30, 59]], ['Omelete de queijo', [28, 58]],
  ['Omelete americana', [33, 65], 'Calabresa, tomate, cebola, presunto e queijo.'],
]);

group('porcoes', 'Carnes', halfFull, [
  ['Contrafilé', [100, 155]], ['Picanha no alho', [140, 195]], ['Filé mignon', [140, 195]],
  ['Carne seca com mandioca frita', [130, 135], 'Carne seca desfiada na manteiga de garrafa.'],
  ['Picanha com catupiry', [155, 199]], ['Filé mignon com catupiry', [155, 199]],
  ['Filé mignon e provolone à milanesa', []], ['Filé mignon, fritas e fondue de queijo', []],
  ['Picanha, mandioca e fondue de queijo', []],
]);
group('porcoes', 'Suínos', halfFull, [
  ['Costelinha aperitivo', [72, 88]], ['Costelinha assada', [93, 115], 'Molho barbecue e anéis de cebola.'],
  ['Costela suína com mandioca', [85, 105]], ['Torresminho', [37, 48]], ['Torresmo de rolo com mandioca', []],
  ['Calabresa acebolada na cachaça', []],
]);
group('porcoes', 'Peixes e camarões', halfFull, [
  ['Isca de peixe com fritas', []], ['Isca de peixe', []],
  ['Camarão à milanesa', [135, 160]], ['Camarão à paulista', [135, 160]],
]);
group('porcoes', 'Frango', halfFull, [
  ['Isca de frango com fritas', []], ['Tulipas de frango', []],
  ['Tulipas de frango com fritas', []], ['Tulipas de frango com batata portuguesa', []],
  ['Frango aperitivo', [], 'Grelhado.'], ['Isca de frango empanada', []],
]);
group('porcoes', 'Para compartilhar', halfFull, [
  ['Porção mista', [null, 120], 'Contrafilé, filé de frango, calabresa e cebola.'], ['Batata portuguesa', [40, 55]],
  ['Batatas fritas', [40, 48]], ['Fritas com bacon e cheddar', [50, 67]], ['Mandioca frita', [45, 60]],
  ['Polenta frita', [45, 60]], ['Provolone à milanesa', [74, 96]], ['Tábua de frios', [70, 83]],
  ['Anéis de cebola empanados', [50, 75]], ['Salame e provolone', []], ['Salame', []],
]);
group('porcoes', 'Para duas pessoas', oneTwo, [
  ['Baião de 2 chiquetoso', [null, 140], 'Filé bovino, tiras de bacon, calabresa e queijo coalho grelhado.'],
  ['Arrumadão arretado', [null, 140], 'Filé bovino, tiras de bacon, calabresa e queijo coalho grelhado.'],
]);

const cavalo = 'Arroz branco, fritas, farofa, vinagrete e ovos fritos.';
const cubana = 'Arroz à grega, fritas, banana à milanesa, palmito e ervilha na manteiga.';
const daniel = 'Arroz branco, fritas e molho à Daniel.';
const moda = 'Arroz com brócolis, fritas, queijo, presunto, ovos, palmito e ervilha na manteiga.';
const parmegiana = 'Arroz branco, fritas, molho de tomate e queijo.';
const francesa = 'À milanesa, com arroz branco e batata palha com presunto, ervilha e cebola na manteiga.';
group('lacarte', 'Contrafilé', halfFull, [
  ['Contrafilé a cavalo', [135, 170], cavalo], ['Contrafilé à cubana', [165, 220], cubana],
  ['Contrafilé à Daniel', [155, 210], daniel], ['Contrafilé à moda', [170, 225], moda], ['Contrafilé à parmegiana', [155, 220], parmegiana],
]);
group('lacarte', 'Picanha', halfFull, [
  ['Picanha à moda', [], 'Arroz com brócolis e batata portuguesa.'],
  ['Picanha à moda do Villa', [], 'Arroz branco, mandioca frita, feijão tropeiro e farofa com banana.'],
  ['Picanha aligot do Villa', [], 'Aligot de batata com parmesão, arroz com brócolis, batata frita, farofa e vinagrete.'],
]);
group('lacarte', 'Especial para duas pessoas', oneTwo, [
  ['Picanha do chef', [null, 170], 'Batata portuguesa, arroz à grega, palmito e banana à milanesa.'],
]);
group('lacarte', 'Filé mignon', halfFull, [
  ['Filé mignon diplomata', [235, 275], 'À milanesa, com arroz à grega, fritas, palmito, ervilha na manteiga, queijo e banana à milanesa.'],
  ['Filé mignon à Daniel', [200, 240], daniel], ['Filé mignon a cavalo', [190, 210], cavalo],
  ['Filé mignon à cubana', [220, 265], cubana], ['Filé mignon à moda', [255, 275], moda],
  ['Filé mignon à parmegiana', [200, 250], parmegiana], ['Filé mignon à francesa', [215, 250], francesa],
  ['Filé mignon ao molho de quatro queijos', [235, 289], 'Arroz com brócolis e batata portuguesa.'],
  ['Filé mignon recheado', [235, 279], 'Arroz à grega, vinagrete, fritas e farofa.'],
]);
group('lacarte', 'Frangos', halfFull, [
  ['Frango à passarinho simples', [80, 95]], ['Frango à passarinho com fritas', [100, 130]],
  ['Frango à passarinho com fritas e arroz', [125, 155]], ['Frango à passarinho com legumes e arroz', [125, 155]],
  ['Frango à parmegiana', [135, 170], parmegiana], ['Supremo de frango', [140, 170], 'À milanesa, com arroz branco, fritas e creme de milho.'],
  ['Frango à cubana', [140, 170], `À milanesa. ${cubana}`], ['Frango à francesa', [150, 180], francesa],
  ['Frango à diplomata', [160, 185], 'À milanesa, com arroz à grega, fritas, banana à milanesa, queijo, presunto, palmito e ervilha na manteiga.'],
]);
group('lacarte', 'Peixes', halfFull, [
  ['Filé de peixe Acapulco', [150, 190], 'Grelhado, com palmito e ervilha na manteiga, batata sauté e arroz branco.'],
  ['Filé de peixe grelhado', [140, 180], 'Com legumes e arroz.'], ['Filé de peixe à cubana', [160, 200], cubana],
  ['Filé de peixe belle meunière', [180, 210], 'Grelhado, com molho de champignon, alcaparras e camarão, batata sauté, cebola na manteiga e arroz branco.'],
  ['Filé de peixe ao molho de camarão', [170, 200], 'Arroz branco e purê de batata.'],
]);
group('lacarte', 'Espetos', halfFull, [
  ['Espeto à moda', [190, 235], 'Contrafilé, calabresa, lombo, filé de frango, legumes na manteiga, farofa, arroz à grega e fritas.'],
  ['Espetão à gaúcha', [170, 225], 'Contrafilé, calabresa, lombo, filé de frango, arroz branco e fritas.'],
  ['Espeto misto', [225, 255], 'Contrafilé, calabresa, filé de frango, lombo, arroz à grega, fritas e farofa.'],
  ['Espeto especial', [240, 270], 'Picanha, filé mignon, lombo, linguiça, arroz carreteiro, farofa, fritas e banana à milanesa.'],
]);
group('lacarte', 'Escondidinhos', halfFull, [
  ['Escondidinho de carne seca', [150, 180], 'Carne seca desfiada, purê de mandioca, queijo ao forno e arroz branco.'],
  ['Escondidinho de camarão', [150, 180], 'Camarão cozido, purê de batata, queijo ao forno e arroz branco.'],
  ['Escondidinho de frango', [120, 140]],
]);
group('lacarte', 'Risotos', halfFull, [
  ['Risoto de camarão', [103, 135]], ['Risoto de carne seca', [99, 130]],
  ['Risoto de frango', [60, 90]], ['Risoto de legumes', [55, 75]],
], 'Todos acompanham muçarela e parmesão.');
group('lacarte', 'Saladas', halfFull, [
  ['Salada mista', [39, 50], 'Alface, tomate, cebola, ervilha e palmito.'],
  ['Salada completa', [50, 60], 'Alface, tomate, cebola, palmito, brócolis, cenoura, queijo, presunto, ovo, ervilha, couve-flor e azeitona.'],
  ['Salada de palmito', 48],
]);

const lightNote = 'Legumes na manteiga: batata, cenoura, brócolis e couve-flor. Salada: alface, tomate, cebola, palmito, ervilha, cenoura e azeitona.';
group('complementos', 'Pratos leves', [], [
  ['Frango grelhado com legumes', 30], ['Frango grelhado com salada', 29], ['Frango grelhado com fritas', 29],
  ['Filé de peixe grelhado com salada', 35], ['Filé de peixe grelhado com legumes', 37],
  ['Salmão grelhado com salada', 45], ['Salmão grelhado com legumes', 47],
  ['Filé mignon grelhado com salada', 44], ['Filé mignon grelhado com fritas', 44], ['Filé mignon grelhado com legumes', 47],
  ['Contrafilé grelhado com salada', 35], ['Contrafilé grelhado com fritas', 35], ['Contrafilé grelhado com legumes', 36],
  ['Picanha grelhada com salada', 43], ['Picanha grelhada com fritas', 44], ['Picanha grelhada com legumes', 44],
], lightNote);
group('complementos', 'Porções à parte', [], [
  ['Arroz branco', 15], ['Arroz à grega', 25], ['Feijão', 12], ['Legumes na manteiga', 29],
  ['Fritas executiva', 18], ['Banana à milanesa', 4], ['Ovo frito', 4],
]);
group('complementos', 'Misturas', [], [
  ['Filé de frango grelhado', 16], ['Filé de frango à milanesa', 18], ['Frango à parmegiana', 22],
  ['Frango acebolado', 18], ['Frango a cavalo', 18], ['Frango assado', 17], ['Contrafilé grelhado', 22],
  ['Contrafilé à milanesa', 23], ['Contrafilé a cavalo', 23], ['Contrafilé acebolado', 23], ['Contrafilé à parmegiana', 25],
  ['Filé mignon grelhado', 27], ['Filé mignon à milanesa', 29], ['Filé mignon acebolado', 29], ['Filé mignon a cavalo', 29],
  ['Filé mignon à parmegiana', 32], ['Picanha grelhada', 30], ['Picanha acebolada', 31],
  ['Strogonoff de carne', 16], ['Strogonoff de frango', 16], ['Panqueca de carne', 17], ['Panqueca de frango', 17],
  ['Calabresa acebolada', 17], ['Bisteca', 17], ['Lombo suíno', 17], ['Carne assada', 20], ['Bife de panela', 20],
  ['Virado à paulista', 22], ['Rabada', 25], ['Feijoada', 25], ['Dobradinha', 25], ['Costela', 20],
  ['Filé de peixe grelhado', 21], ['Filé de peixe à milanesa', 23], ['Peixe com molho de camarão', 23],
  ['Filé de peixe à parmegiana', 25], ['Salmão grelhado', 35],
]);

group('bebidas', 'Refrigerantes', ['Lata', '600 ml', '1 litro', '2 litros'], [
  ['Coca-Cola', [9, 12]], ['Coca-Cola Zero', [9, 12]], ['Guaraná', [9, 10]], ['Guaraná Zero', [9, 11]],
  ['Itubaína', [null, 12]], ['Fanta Laranja', 9], ['Fanta Uva', 9], ['Soda', 9], ['Tônica', 9], ['Schweppes', 9],
  ['Refrigerante', [null, null, 14, 18]],
]);
group('bebidas', 'Sucos', [], [
  ['Suco natural de uma fruta', 11], ['Suco natural de duas frutas', 12], ['Suco natural com leite', 13],
  ['Jarra de suco natural', 20], ['Del Valle pêssego', 11], ['Del Valle uva', 11], ['Del Valle goiaba', 11],
]);
group('bebidas', 'Águas e outras bebidas', [], [
  ['Água', 5], ['Água com gás', 5.5], ['Água 1,5 L', 7], ['Água de coco', 5], ['Guaraviton', 9],
  ['H2OH! limão', 9], ['H2OH! limoneto', 9], ['Chá de pêssego', 11], ['Chá de limão', 11], ['Red Bull', 16],
]);
group('bebidas', 'Chopp e cervejas', ['600 ml', 'Long neck', 'Lata'], [
  ['Caldereta de chopp Brahma', [null, null, null, 13]], ['Stella Pure Gold', [20, 15]], ['Amstel', [15, null, 7]],
  ['Spaten', 15], ['Original', [16, null, 7]], ['Antarctica', 12], ['Stella Artois', [17, 13]], ['Budweiser', [16, 13]],
  ['Serra Malte', 15], ['Brahma Duplo Malte', 13], ['Brahma Chopp', 12], ['Skol', [14, null, 7]], ['Heineken', [19, 14, 10]],
  ['Eisenbahn', [14, 13]], ['Itaipava', [11, null, 6]], ['Itaipava Petra', 14], ['Império', [15, null, 7]], ['Black Princess', 16],
  ['Corona', [20, 15]], ['Amstel Ultra', [null, 14]], ['Skol Beats', [null, 14]], ['Heineken 0,0% álcool', [null, 15]],
  ['Malzbier', [null, 13]], ['Corona Zero', [null, 15]],
]);
group('bebidas', 'Vinhos e ice', [], [
  ['Vinho nacional em garrafa', 60], ['Taça de vinho nacional', 20], ['Vinho importado em garrafa', 90], ['Smirnoff Ice', 16],
]);

group('drinks', 'Clássicos', [], [
  ['Aperol Spritz', 32, 'Aperol, suco de laranja, prosecco e água com gás.'],
  ['Mojito tradicional', 30, 'Rum prata, limão-taiti, xarope de açúcar, hortelã e água tônica ou soda.'],
  ['Gin tônica do Villa', 23, 'Gin, xarope do sabor escolhido e água tônica. Troca por energético por R$ 13,00.'],
  ['Espanhola', 30, 'Vinho tinto suave, abacaxi e leite condensado.'],
  ['Moscow Mule', 30, 'Vodka, xarope de gengibre, limão-siciliano, água com gás e espuma.'],
]);
group('drinks', 'Sem álcool', [], [
  ['Soda italiana', 20, 'Morango, frutas vermelhas, melão verde, limão-siciliano, amora, melancia ou tangerina.'],
  ['Batida de frutas', 25, 'Maracujá, abacaxi, limão-taiti, acerola e açúcar.'],
]);
group('drinks', 'Caipirinhas', [], [
  ['Caipirinha de pinga', 25], ['Caipirinha de Bacardi', 26], ['Caipirinha de saquê', 24],
  ['Caipirinha de vodka Smirnoff', 28], ['Caipirinha de vodka Absolut', 31], ['Caipirinha espanhola', 29],
  ['Caipirinha de Sagatiba', 29], ['Caipirinha de vinho', 27], ['Fruta adicional', 2],
], 'Frutas: limão, limão-siciliano, abacaxi, maracujá, morango, kiwi, mexerica e caju.');
group('drinks', 'Caipirinhas do bar', [], [
  ['Caipirinha', 25], ['Caipirosca de Smirnoff', 30], ['Caipirosca de Absolut', 32.9], ['Saquerita', 26],
], 'A carta de drinks lista destilado, xarope e fruta à escolha.');
group('drinks', 'Exclusivos Villa', [], [
  ['Caipirinha de três limões e rapadura', 38.9], ['Caipirinha de paçoca', 37.9],
  ['Gin Tanqueray com xarope ou Red Bull', 35], ['Gin Tanqueray com xarope, tônica ou Red Bull', 28],
]);
group('drinks', 'Batidas e doses do bar', [], [
  ['Batida de amendoim (300 ml)', 16], ['Batida de maracujá (300 ml)', 16], ['Amarula', 20], ['Bacardi', 18],
  ['Campari', 16], ['Domecq', 13], ['Dreher', 11], ['Gin nacional', 15],
  ['Gin importado', 25, 'Tanqueray, Beefeater, Bulldog ou Bombay.'], ['Steinhäger', 15],
  ['Tequila', 20], ['Vodka Smirnoff', 18], ['Vodka Absolut', 25], ['Martini', 18],
]);
group('drinks', 'Cachaças', ['Carta de bebidas', 'Carta de drinks'], [
  ['Boazinha', [12, 15]], ['Chico Mineiro', 13], ['Seleta', [10, 16]], ['Salinas', [12, 18]], ['Sagatiba Prata', [12, 16]],
  ['São Francisco', 12], ['Jurupinga', 12], ['Ypióca', [11, 13]], ['São João da Barra', 9], ['Mel e limão', 6], ['Bananinha', [null, 15]],
]);
group('drinks', 'Doses da carta de bebidas', [], [
  ['Amarula', 20], ['Bacardi', 15], ['Campari', 12], ['Catuaba Selvagem', 9], ['Cynar', 11], ['Dreher', 10],
  ['Domecq', 12], ['Genebra', 12], ['Gin', 13], ['Gin Tanqueray', 25], ['Steinhäger', 12], ['Tequila', 20],
  ['Underberg', 12], ['Vodka Smirnoff', 15], ['Vodka Absolut', 23], ['Martini', 15],
]);
group('drinks', 'Whiskies', ['Carta de bebidas', 'Carta de drinks'], [
  ['Jack Daniel’s', [27, 27]], ['Red Label', [23, 25]], ['Black Label', [29, 35]], ['Cavalo Branco', [22, 25]], ['Chivas', [30, 30]],
]);
group('drinks', 'Combos Villa', [], [
  ['Chivas', 370], ['Black Label', 400], ['Red Label', 280], ['Gold Label', 580],
  ['Absolut', 250, 'Com quatro energéticos ou quatro Schweppes.'],
  ['Gin Tanqueray', 350, 'Com quatro energéticos e pratinho de frutas.'], ['Buchanan’s', 430],
], 'Combos de whisky com quatro energéticos e três gelos de coco.');

group('sobremesas', 'Sobremesas', [], [
  ['Petit gâteau com sorvete', 22], ['Pudim', 14], ['Torta holandesa', 14], ['Mousse de chocolate', 14],
]);
