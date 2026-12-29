export default {
  htmlLang: 'pt-BR',
  title: 'MAD Web Design | Sites para pequenos negócios em Salisbury, MD',
  description: 'Veja seu site pronto antes de pagar qualquer coisa. Sites em português, inglês e espanhol para pequenos negócios no Lower Shore de Maryland.',
  skip: 'Ir para o conteúdo',
  languageNav: 'Idioma',
  whatsappShort: 'WhatsApp',

  hero: {
    title: 'Veja seu site pronto antes de pagar.',
    lead: 'Um site é uma página sobre o seu negócio que qualquer pessoa abre no celular. Nós fazemos, cuidamos para que funcione e mudamos quando você pedir. Você olha primeiro e só paga se gostar.',
    from: 'A partir de {price} por mês',
    fromNote: 'Nada para pagar na entrada. Todos os preços estão nesta página.',
    nameLabel: 'Nome do seu negócio',
    tradeLabel: 'O que você faz',
    cta: 'Mandar no WhatsApp',
    caption: 'Este é só um exemplo. O seu vai ter o seu trabalho, as suas fotos e as suas palavras.',
  },
  trades: { cleaning: 'Limpeza', food: 'Comida', yard: 'Jardinagem', painting: 'Pintura', salon: 'Salão' },

  sample: {
    label: 'Site de exemplo',
    defaultName: 'Seu Negócio',
    services: 'Serviços',
    button: 'Fale com a gente',
    nav: ['Início', 'Serviços', 'Fotos', 'Sobre'],
    book: 'Agendar horário',
    news: 'Fotos novas deste mês',
    cleaning: { headline: 'Chegue em casa e encontre tudo limpo.', list: ['Limpeza de casas', 'Limpeza de mudança', 'Escritórios'] },
    food: { headline: 'Feito na hora, do jeito que você gosta.', list: ['Almoço e jantar', 'Para viagem', 'Festas e eventos'] },
    yard: { headline: 'Um quintal que dá gosto de usar.', list: ['Corte de grama', 'Canteiros e mulch', 'Limpeza de folhas'] },
    painting: { headline: 'Cor nova, acabamento limpo.', list: ['Interior', 'Exterior', 'Decks e portas'] },
    salon: { headline: 'Saia daqui se sentindo você.', list: ['Corte e escova', 'Coloração', 'Unhas'] },
  },
  order: {
    message: 'Oi Michael, quero ver um site para o meu negócio.',
    messageNamed: 'Oi Michael, quero ver um site para {name} ({trade}).',
    choices: 'Meu pedido:',
  },

  builder: {
    title: 'Escolha o que você precisa',
    intro: 'Esta página usa palavras simples. Se quiser saber exatamente como fazemos alguma coisa, abra “Detalhes técnicos” ao lado dela.',
    baseTitle: 'Comece pelo site',
    monthlyTitle: 'Adicione mais, pago por mês',
    onceTitle: 'Adicione mais, pago uma vez só',
    perMonth: '/mês',
    once: 'uma vez',
    items: {
      base: ['Site', 'Tudo isto vem junto:'],
      pages: ['Mais páginas', 'Até cinco páginas. Espaço para mais fotos, cada tipo de trabalho que você faz ou a sua história.'],
      booking: ['O cliente escolhe o horário', 'Ele escolhe o dia e a hora no seu site, e o pedido chega para você.'],
      google: ['Novidades no Google todo mês', 'Todo mês colocamos fotos novas e um texto curto onde as pessoas encontram você no Google.'],
      brand: ['Logo e cores', 'Um logo e cores que combinam para o site, o carro, as camisetas e os cartões.'],
      ai: ['Ajuda da inteligência artificial', 'Um ajudante no computador que escreve respostas, orçamentos e postagens para você conferir. Nós preparamos tudo e mostramos como usar.'],
    },
    included: [
      'Fácil de ler e de usar no celular',
      'Em português, inglês e espanhol',
      'Um botão para as pessoas falarem com você no WhatsApp',
      'Seu negócio no Google e no Yelp, para quem está perto encontrar você',
      'Cuidamos para que funcione e mudamos quando você pedir',
    ],
    orderTitle: 'Seu pedido',
    monthlyTotal: 'Por mês',
    onceTotal: 'Uma vez',
    today: 'Para pagar hoje',
    note: 'Mandar não custa nada. Você só paga depois de ver o site e dizer sim.',
    seeSample: 'Ver meu site',
  },

  steps: {
    title: 'O que acontece depois',
    items: [
      ['Você conta o que faz', 'Mande seu pedido pelo WhatsApp ou ligue. Fazemos algumas perguntas. Se tiver fotos do seu trabalho, mande também.'],
      ['Nós fazemos o seu site', 'Mandamos uma mensagem com um link. É só tocar, e o seu site abre no celular. Mostre para a família.'],
      ['Você decide', 'Se gostar, diga sim. Aí todo mundo pode ver o site e você começa a pagar. Se não gostar, não deve nada.'],
    ],
  },

  tech: {
    label: 'Detalhes técnicos',
    base: [
      ['A página', 'HTML, CSS e um pouco de JavaScript, sem construtor de sites e sem plugins. Desenhamos primeiro para uma tela de 320 pixels e depois ampliamos. As fotos são comprimidas em WebP para a página abrir mesmo com sinal fraco.'],
      ['Idiomas', 'Cada idioma é uma página separada, com endereço próprio, ligada às outras por tags hreflang para o Google mostrar a certa. Não usamos widget de tradução automática.'],
      ['WhatsApp', 'Um link wa.me com a primeira mensagem já escrita. Abre o aplicativo no celular e o WhatsApp Web no computador.'],
      ['Google e Yelp', 'Reivindicamos e verificamos o seu Perfil da Empresa no Google e a sua página no Yelp junto com você. No Google, você continua como proprietário principal e nós entramos como administradores. O site leva dados estruturados LocalBusiness iguais aos dos perfis.'],
      ['Manutenção', 'O site são arquivos estáticos em uma rede de distribuição de conteúdo (CDN), com certificado HTTPS que se renova sozinho. Não há banco de dados nem login de administrador para invadir. Cada mudança fica salva no Git, então podemos desfazer.'],
    ],
    pages: 'Cada página tem endereço, título e descrição próprios para os buscadores e entra no sitemap que enviamos ao Google Search Console.',
    booking: 'Pode ser um formulário de pedido ou uma ferramenta de agendamento ligada ao seu calendário, conforme o seu jeito de trabalhar. Com o calendário ligado, a mesma hora não é marcada duas vezes.',
    google: 'Publicamos pelo seu Perfil da Empresa no Google. Todo mês também conferimos se o horário, as categorias e a área de atendimento continuam certos.',
    brand: 'Você recebe o logo em arquivos vetoriais (SVG e PDF) e em PNG, as cores em valores hex, RGB e CMYK, e fontes com licença para uso comercial.',
    ai: 'Configuramos um assistente como o Claude ou o ChatGPT com os seus serviços, preços e jeito de falar, e escrevemos os prompts das tarefas que você repete. Nada vai para o cliente antes de você ler.',
    steps: [
      'Perguntamos sobre os serviços, a região, o horário e as dúvidas mais comuns dos clientes. As respostas definem a ordem da página e os termos de busca do texto.',
      'A prévia fica em um endereço não listado, marcado com noindex, então não aparece no Google até você aprovar. Testamos em tamanhos de iPhone e Android e conferimos o contraste e o uso pelo teclado segundo a WCAG 2.2 AA.',
      'Apontamos o seu domínio para o site pelo DNS, ativamos o HTTPS, enviamos o sitemap ao Google Search Console e testamos cada formulário e botão no site publicado.',
    ],
    about: 'Este site não usa construtor de sites, modelo pronto nem framework. É HTML, CSS e um script pequeno, transformados em páginas estáticas em três idiomas por um programa curto em Node.js. Testes automáticos conferem os links, os preços e as traduções.',
  },

  work: {
    title: 'Sites que já fizemos',
    visit: 'Visitar {name}',
    forestry: 'Um profissional florestal de Snow Hill, Maryland, que ajuda as pessoas a cuidar das suas terras. O site é em inglês.',
    homeeco: 'Produtos do dia a dia que cuidam mais do planeta, de Belém do Pará.',
  },

  about: {
    title: 'Você fala com o Michael',
    text: [
      'Sou Michael A. DiPaolo, de Salisbury. O nome MAD são as minhas iniciais, e essa assinatura é minha.',
      'Você não precisa saber nenhuma palavra técnica. É para isso que eu estou aqui.',
      'Falo português, inglês e espanhol. A gente conversa no idioma que for mais fácil para você.',
    ],
  },

  faq: {
    title: 'Perguntas comuns',
    items: [
      ['Quanto custa?', 'O site custa {price} por mês, sem nada para pagar na entrada. Você pode adicionar mais coisas da lista acima, e todos os preços estão lá. Você não paga nada antes de ver o site e dizer sim.'],
      ['Preciso entender de computador?', 'Não. Se você sabe mandar mensagem no celular, já basta. O resto é com a gente.'],
      ['Já tenho Facebook e Instagram. Preciso de um site?', 'Continue com eles. Funcionam bem para quem já segue você. O site é para todas as outras pessoas. É um lugar só que mostra o que você faz, onde atende e como ligar para você, mesmo para quem não usa Facebook.'],
      ['Já tenho um site. Vocês podem ajudar?', 'Sim. Fazemos um novo para você ver, e você fica com o que gostar mais.'],
      ['O que vocês precisam de mim?', 'O nome do negócio, o que você faz, onde atende e como os clientes falam com você. Fotos do seu trabalho ajudam muito. Só mostramos se você deixar.'],
    ],
  },

  contact: {
    title: 'Prefere não usar o WhatsApp?',
    lead: 'Ligue, mande um e-mail ou deixe seu nome e telefone aqui.',
    name: 'Seu nome',
    business: 'Nome do negócio',
    reach: 'Telefone ou e-mail',
    message: 'Algo que você queira contar (opcional)',
    send: 'Enviar meus dados',
    bot: 'Deixe em branco',
  },

  thanks: {
    slug: 'obrigado',
    title: 'Recebemos seus dados',
    text: 'O Michael vai responder para você. Se quiser falar antes, mande uma mensagem no WhatsApp.',
    cta: 'Falar com o Michael no WhatsApp',
    home: 'Voltar para a página inicial',
  },

  privacy: {
    slug: 'privacidade',
    title: 'Privacidade',
    sections: [
      ['O que recebemos', 'Se você preencher o formulário, recebemos seu nome, o nome do negócio, seu telefone ou e-mail e sua mensagem. O nome que você digita no exemplo da página inicial fica no seu navegador, a não ser que você escolha mandar para nós pelo WhatsApp.'],
      ['Como usamos', 'Usamos para responder e para fazer o seu site. Não vendemos seus dados.'],
      ['Serviços que usamos', 'A Netlify hospeda este site e guarda as mensagens do formulário. O Google Analytics conta as visitas e usa cookies para isso. Se você falar com a gente no WhatsApp, a conversa segue a política do próprio WhatsApp.'],
      ['Suas escolhas', 'Você pode pedir para ver, corrigir ou apagar seus dados quando quiser. Escreva para {email}.'],
    ],
  },
  footer: { place: 'Salisbury, Maryland', privacy: 'Privacidade' },
};
