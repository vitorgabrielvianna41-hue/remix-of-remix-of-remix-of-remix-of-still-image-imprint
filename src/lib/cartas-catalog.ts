export const THEME_CODES = ["A", "B", "C", "D", "E", "F", "G"] as const;
export type ThemeCode = (typeof THEME_CODES)[number];

export type CardDefinition = {
  id: number;
  option: string;
  title: string;
  excerpt: string;
};

export type JourneyGroup = {
  code: ThemeCode;
  devotion: string;
  theme: string;
  journey: string;
  cards: readonly CardDefinition[];
};

export const JOURNEY_GROUPS: readonly JourneyGroup[] = [
  { code: "A", devotion: "Nossa Senhora Aparecida", theme: "Família", journey: "Um lugar à mesa", cards: [
    { id: 1, option: "Quero reunir a família", title: "Mais um Prato na Mesa", excerpt: "Jesus, ajuda-me a abrir espaço na mesa e na agenda para quem eu amo." },
    { id: 2, option: "Quero ouvir melhor meu filho", title: "Até Ele Terminar de Falar", excerpt: "Senhor, hoje eu quero ouvir a história inteira antes de oferecer um conselho." },
    { id: 3, option: "Alguém vai morar longe", title: "A Chave que Fica", excerpt: "Jesus, acompanha quem vai e ensina a quem fica um jeito novo de cuidar." },
    { id: 4, option: "Quero cuidar de quem envelhece", title: "As Mãos que Me Criaram", excerpt: "Que eu tenha delicadeza ao ajudar e paciência para respeitar o tempo de quem já cuidou de mim." },
    { id: 5, option: "Temos pouco tempo juntos", title: "Dez Minutos Sem Pressa", excerpt: "Senhor, que os poucos minutos de hoje tenham a minha atenção inteira." },
    { id: 6, option: "Nossa família está mudando", title: "Um Lugar para Cada Um", excerpt: "Maria, intercede por nossa casa enquanto aprendemos a viver esta fase que ainda é nova para todos." },
    { id: 7, option: "Quero rezar por quem está longe", title: "A Janela Acesa", excerpt: "Jesus, visita nesta noite a casa onde meus braços não conseguem chegar." },
  ] },
  { code: "B", devotion: "Nossa Senhora Desatadora dos Nós", theme: "Dificuldades e decisões", journey: "Um passo de cada vez", cards: [
    { id: 8, option: "Preciso fazer uma escolha", title: "Entre Duas Portas", excerpt: "Jesus, ajuda-me a distinguir o que eu desejo daquilo que estou escolhendo só por medo." },
    { id: 9, option: "Estou esperando uma resposta", title: "Enquanto o Telefone Não Toca", excerpt: "Que eu saiba cuidar do dia de hoje enquanto uma resposta ainda não chega." },
    { id: 10, option: "Estou com as contas apertadas", title: "Os Papéis Sobre a Mesa", excerpt: "Senhor, dá-me calma para olhar cada conta e humildade para pedir orientação quando precisar." },
    { id: 11, option: "Tenho medo de recomeçar", title: "O Primeiro Passo de Volta", excerpt: "Maria, intercede por mim enquanto junto coragem para tentar de novo." },
    { id: 12, option: "Tudo se acumulou", title: "Quando Tudo Parece Difícil Demais", excerpt: "Jesus, de tudo o que eu trouxe hoje, ajuda-me a reconhecer uma coisa que pode esperar até amanhã." },
    { id: 13, option: "Preciso pedir orientação", title: "A Pergunta que Falta", excerpt: "Senhor, ajuda-me a encontrar alguém de confiança e a fazer a pergunta que venho adiando." },
    { id: 14, option: "Quero aceitar o que não controlo", title: "As Mãos Abertas", excerpt: "Hoje, Senhor, eu Te entrego a parte desta escolha que depende de outra pessoa." },
  ] },
  { code: "C", devotion: "Nossa Senhora das Graças", theme: "Gratidão e esperança", journey: "Lembrar do bem recebido", cards: [
    { id: 15, option: "Recebi uma boa notícia", title: "O Dia da Resposta", excerpt: "Jesus, antes de contar a novidade a todo mundo, quero reservar este instante para Te agradecer." },
    { id: 16, option: "Quero agradecer a alguém", title: "Quem Ficou Comigo", excerpt: "Senhor, traz à minha memória quem ficou quando a conversa terminou e ainda havia muito por fazer." },
    { id: 17, option: "Quero perceber o bem no cotidiano", title: "O Que Virou Rotina", excerpt: "Hoje eu Te agradeço por aquilo que um dia pedi de joelhos e agora faz parte de uma terça-feira comum." },
    { id: 18, option: "Estou começando uma nova fase", title: "A Primeira Manhã", excerpt: "Maria, intercede por mim para que eu entre nesta nova fase com esperança e os pés no chão." },
    { id: 19, option: "Preciso de esperança", title: "Uma Fresta de Luz", excerpt: "Senhor, ajuda-me a reconhecer um pequeno motivo para seguir em frente hoje." },
    { id: 20, option: "Quero celebrar uma conquista em família", title: "A Foto que Faltava", excerpt: "Jesus, ao celebrar esta conquista, quero lembrar de quem trabalhou em silêncio para que ela acontecesse." },
    { id: 21, option: "Quero agradecer ao fim do dia", title: "Antes de Apagar a Luz", excerpt: "Senhor, antes que o sono venha, quero Te contar qual foi a melhor parte do meu dia." },
  ] },
  { code: "D", devotion: "Nossa Senhora de Fátima", theme: "Saudade e reaproximação", journey: "Um caminho de reencontro", cards: [
    { id: 22, option: "Quero que alguém que amo volte", title: "Um Lugar para o Reencontro", excerpt: "Jesus, acolhe a saudade de quem eu amo. Se houver um caminho de reencontro que faça bem a nós dois, ajuda-nos a reconhecê-lo, respeitando a liberdade de cada um." },
    { id: 23, option: "Nos afastamos depois de uma discussão", title: "Depois das Palavras Difíceis", excerpt: "Senhor, ajuda-me a reconhecer o que feriu nossa relação e a cuidar das minhas palavras, sem exigir que o outro esteja pronto no mesmo momento." },
    { id: 24, option: "Sinto falta de alguém que foi embora", title: "A Saudade que Ficou", excerpt: "Jesus, recebe a falta que essa pessoa faz e ajuda-me a cuidar de mim enquanto não sei se nossos caminhos vão se encontrar novamente." },
    { id: 25, option: "Quero retomar o contato", title: "Uma Mensagem com Carinho", excerpt: "Senhor, dá-me serenidade para perceber se é hora de abrir uma conversa e sabedoria para respeitar a resposta, inclusive quando ela for silêncio." },
    { id: 26, option: "Estou esperando uma resposta dessa pessoa", title: "Enquanto a Resposta Não Vem", excerpt: "Maria, acompanha-me nesta espera. Que eu não abandone minha própria vida nem transforme minha saudade em cobrança." },
    { id: 27, option: "Quero uma nova chance para nós", title: "Se Pudermos Recomeçar", excerpt: "Jesus, se houver vontade dos dois de recomeçar, ajuda-nos a construir uma relação com mais escuta, respeito e cuidado." },
    { id: 28, option: "Quero paz enquanto espero um reencontro", title: "Paz para Esta Espera", excerpt: "Senhor, ajuda-me a viver o dia de hoje com paz, mesmo sem saber quando ou se haverá um reencontro." },
  ] },
  { code: "E", devotion: "Nossa Senhora das Dores", theme: "Saudade e consolo", journey: "Guardar uma lembrança", cards: [
    { id: 29, option: "Sinto falta de uma voz", title: "A Voz no Corredor", excerpt: "Jesus, recebe a saudade que me visita quando imagino ouvir aquela voz chamando meu nome." },
    { id: 30, option: "Uma data está chegando", title: "O Dia Marcado no Calendário", excerpt: "Senhor, acompanha-me nesta data e dá-me liberdade para vivê-la do jeito que eu conseguir." },
    { id: 31, option: "Encontrei um objeto guardado", title: "No Fundo da Gaveta", excerpt: "Maria, fica comigo enquanto seguro nas mãos esta pequena parte de uma história tão grande." },
    { id: 32, option: "Quero preservar uma tradição", title: "A Receita Escrita à Mão", excerpt: "Senhor, que o carinho aprendido naquela cozinha encontre um jeito de chegar à mesa de hoje." },
    { id: 33, option: "Sinto falta de uma fase da vida", title: "A Casa Onde Cresci", excerpt: "Jesus, obrigado pelo que vivi naquele tempo. Ajuda-me a reconhecer o que ainda levo comigo." },
    { id: 34, option: "Quero acompanhar alguém em luto", title: "Sem Procurar a Frase Certa", excerpt: "Senhor, ensina-me a oferecer companhia e a respeitar o silêncio de quem sofre." },
    { id: 35, option: "Preciso de tempo para sentir", title: "Hoje Eu Vou Devagar", excerpt: "Jesus, acolhe o que eu ainda não consigo explicar nem para mim." },
  ] },
  { code: "F", devotion: "Nossa Senhora do Perpétuo Socorro", theme: "Amparo e cuidado", journey: "Dividir o peso do dia", cards: [
    { id: 36, option: "Cuido de muita gente", title: "Quem Cuida Também Cansa", excerpt: "Jesus, recebe o cansaço que eu escondi enquanto perguntava a todo mundo se estava tudo bem." },
    { id: 37, option: "Preciso pedir ajuda", title: "Duas Alças na Mesma Sacola", excerpt: "Senhor, dá-me coragem para dizer em voz alta qual parte do caminho eu preciso dividir." },
    { id: 38, option: "Quero companhia", title: "A Outra Xícara", excerpt: "Maria, intercede por mim enquanto crio coragem para convidar alguém a ficar mais um pouco." },
    { id: 39, option: "Estou começando num lugar novo", title: "O Primeiro Bom-Dia", excerpt: "Jesus, acompanha-me ao entrar nesse lugar onde quase ninguém sabe o meu nome." },
    { id: 40, option: "Preciso descansar", title: "A Louça Pode Esperar", excerpt: "Senhor, ajuda-me a reconhecer a hora de parar, mesmo quando ainda há trabalho na pia." },
    { id: 41, option: "Quero receber cuidado sem culpa", title: "Pode Deixar Comigo", excerpt: "Jesus, quando alguém me oferecer ajuda hoje, que eu saiba também responder sim." },
    { id: 42, option: "Quero incluir meu nome na oração", title: "O Verso da Lista", excerpt: "Senhor, entre tantos nomes queridos, hoje eu também quero colocar o meu nas Tuas mãos." },
  ] },
  { code: "G", devotion: "Nossa Senhora Rainha da Paz", theme: "Paz e relacionamentos", journey: "Escolher as palavras", cards: [
    { id: 43, option: "Quero pedir desculpas", title: "Depois do Que Eu Disse", excerpt: "Jesus, dá-me humildade para reconhecer onde errei sem acrescentar uma desculpa no fim da frase." },
    { id: 44, option: "Preciso ouvir antes de responder", title: "Um Minuto Antes da Resposta", excerpt: "Senhor, ajuda-me a escutar até o fim, mesmo quando já estou preparando a minha defesa." },
    { id: 45, option: "Quero retomar uma conversa", title: "Podemos Conversar Amanhã?", excerpt: "Maria, intercede por mim para que eu escolha uma hora boa para falar e respeite o tempo de quem vai ouvir." },
    { id: 46, option: "Preciso estabelecer um limite", title: "Um Não Dito com Respeito", excerpt: "Jesus, ajuda-me a dizer com serenidade o que posso oferecer e onde preciso parar." },
    { id: 47, option: "Estou pensando em enviar uma mensagem", title: "Ainda Está no Rascunho", excerpt: "Senhor, dá-me sabedoria para decidir se devo enviar estas palavras ou deixar que descansem até amanhã." },
    { id: 48, option: "Quero conviver melhor em casa", title: "O Tom da Nossa Casa", excerpt: "Jesus, que a minha voz ajude a tornar nossa casa um lugar onde todos possam falar sem medo." },
    { id: 49, option: "Preciso de paz mesmo à distância", title: "A Distância que Me Protege", excerpt: "Senhor, ajuda-me a buscar paz sem abrir mão dos limites que me mantêm em segurança." },
  ] },
];

export const ALL_CARDS = JOURNEY_GROUPS.flatMap((group) => group.cards);

export function getGroup(code: ThemeCode | undefined) {
  return JOURNEY_GROUPS.find((group) => group.code === code);
}

export function getCard(id: number | undefined) {
  return ALL_CARDS.find((card) => card.id === id);
}
