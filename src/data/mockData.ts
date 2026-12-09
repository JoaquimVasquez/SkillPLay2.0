import { InteractiveStory, VocabWord, ChildProfile } from '../types';

// Clean initial state for real field tests
export const INITIAL_CHILD_PROFILE: ChildProfile = {
  name: '',
  age: 0,
  nativeLanguage: 'ES',
  streakDays: 0,
  xp: 0,
  storiesCompletedCount: 0,
  wordsLearnedCount: 0,
  completedStoryIds: [],
  lastStoryId: 'primeiro_dia',
  practicedWordIds: [],
  lastActivityDate: undefined,
  adaptationStatus: 'Em Adaptação',
  competencies: {
    comunicacao: 0,
    compreensaoPT: 0,
    convivencia: 0,
  },
};

export const STORIES: InteractiveStory[] = [
  {
    id: 'primeiro_dia',
    title: 'Primeiro Dia de Aula',
    subtitle: 'Adaptação escolar no Brasil',
    category: 'Na Escola',
    categoryColor: '#A29BFE',
    durationMinutes: 5,
    scenes: [
      {
        id: 'scene-1',
        sceneNumber: 1,
        title: 'Chegando na Sala',
        storyTextPT:
          'Hoje é o seu primeiro dia na escola nova aqui no Brasil! O sinal tocou e a professora te recebe na porta da sala com um sorriso acolhedor.',
        highlightedWords: [
          {
            wordPT: 'escola nova',
            wordES: 'nueva escuela',
            color: 'green',
            definitionPT: 'O novo colégio onde você vai estudar e fazer amigos no Brasil.',
          },
          {
            wordPT: 'professora',
            wordES: 'maestra / profesora',
            color: 'yellow',
            definitionPT: 'A educadora responsável pela turma na sala de aula.',
          },
        ],
        questionPrompt: 'O que você diz para a professora ao entrar?',
        choices: [
          {
            id: 'c1',
            text: 'Bom dia! Posso entrar?',
            translationES: '¡Buenos días! ¿Puedo entrar?',
            badgeType: 'positive',
            competencyTag: 'Acolhimento',
            pedagogicalFeedback:
              'Excelente iniciativa! Cumprimentar em português demonstra empatia, educação e abre portas para uma acolhida carinhosa da professora.',
            pedagogicalFeedbackES:
              '¡Excelente iniciativa! Saludar en portugués demuestra empatía, educación y abre las puertas a una cálida acogida de la maestra.',
            xpBonus: 20,
          },
          {
            id: 'c2',
            text: 'Hola... tengo vergüenza.',
            translationES: 'Hola... tengo vergüenza.',
            badgeType: 'hesitation',
            competencyTag: 'Comunicação',
            pedagogicalFeedback:
              'Sentir timidez é super normal no início. A professora compreendeu seu espanhol, mas aos poucos vamos praticar falar "Bom dia" em português!',
            pedagogicalFeedbackES:
              'Sentir timidez es súper normal al inicio. La maestra entendió su español, pero poco a poco practicaremos decir "Bom dia" en portugués.',
            xpBonus: 10,
          },
          {
            id: 'c3',
            text: 'Entrar em silêncio e sorrir.',
            translationES: 'Entrar en silencio y sonreír.',
            badgeType: 'hesitation',
            competencyTag: 'Socialização',
            pedagogicalFeedback:
              'O sorriso foi um ótimo gesto não-verbal de carinho. Na próxima cena, incentive seu filho(a) a arriscar uma palavrinha em português!',
            pedagogicalFeedbackES:
              'La sonrisa fue un gran gesto no verbal de afecto. En la próxima escena, anime a su hijo(a) a arriesgar una palabrita en portugués.',
            xpBonus: 10,
          },
        ],
        illustrationType: 'classroom',
      },
      {
        id: 'scene-2',
        sceneNumber: 2,
        title: 'Hora do Recreio',
        storyTextPT:
          'O sino tocou para o recreio! As crianças correram para o pátio com a merenda na mão. Um grupo animado está brincando perto dos bancos.',
        highlightedWords: [
          {
            wordPT: 'pátio',
            wordES: 'patio de recreo',
            color: 'green',
            definitionPT: 'Área aberta da escola onde as crianças brincam no recreio.',
          },
          {
            wordPT: 'merenda',
            wordES: 'merienda / refrigerio',
            color: 'yellow',
            definitionPT: 'O lanchinho gostoso que comemos no intervalo das aulas.',
          },
        ],
        questionPrompt: 'Como você se aproxima do grupo no pátio?',
        choices: [
          {
            id: 'c4',
            text: 'Posso brincar com vocês?',
            translationES: '¿Puedo jugar con ustedes?',
            badgeType: 'positive',
            competencyTag: 'Socialização',
            pedagogicalFeedback:
              'Brilhante! Usar "posso brincar" é a chave mágica da socialização infantil brasileira. Os colegas adoram novos integrantes no time!',
            pedagogicalFeedbackES:
              '¡Brillante! Usar "¿posso brincar?" es la llave mágica de la socialización infantil en Brasil. ¡A los compañeros les encanta recibir nuevos amigos!',
            xpBonus: 25,
          },
          {
            id: 'c5',
            text: 'Ficar olhando de longe até chamarem.',
            translationES: 'Quedarse mirando de lejos hasta que llamen.',
            badgeType: 'hesitation',
            competencyTag: 'Socialização',
            pedagogicalFeedback:
              'A criança preferiu observar primeiro a dinâmica dos colegas. Uma atitude cautelosa e observadora válida, mas que pode ser estimulada com proatividade.',
            pedagogicalFeedbackES:
              'El niño prefirió observar primero la dinámica de los compañeros. Una actitud cautelosa válida, pero que puede estimularse con proactividad.',
            xpBonus: 10,
          },
          {
            id: 'c6',
            text: 'Oferecer um pedaço do seu lanche.',
            translationES: 'Ofrecer un pedazo de su merienda.',
            badgeType: 'positive',
            competencyTag: 'Acolhimento',
            pedagogicalFeedback:
              'Gesto generoso e caloroso de partilha cultural! Compartilhar comida é uma das formas mais afetivas de conexão na infância latino-americana e brasileira.',
            pedagogicalFeedbackES:
              '¡Gesto generoso y afectuoso de compartir! Compartir comida es una de las formas más bonitas de conexión en la infancia.',
            xpBonus: 20,
          },
        ],
        illustrationType: 'recess',
      },
      {
        id: 'scene-3',
        sceneNumber: 3,
        title: 'Pedindo Material Escolar',
        storyTextPT:
          'Na aula de artes, você percebeu que esqueceu o seu lápis de cor azul. O colega da carteira ao lado tem um estojo cheio e parece muito amigo.',
        highlightedWords: [
          {
            wordPT: 'lápis de cor',
            wordES: 'lápiz de color',
            color: 'green',
            definitionPT: 'Material de desenho para colorir seus trabalhos escolares.',
          },
          {
            wordPT: 'amigo',
            wordES: 'amigo / compañero',
            color: 'yellow',
            definitionPT: 'Pessoa querida com quem convivemos, brincamos e aprendemos.',
          },
        ],
        questionPrompt: 'Como pedir o lápis emprestado em português?',
        choices: [
          {
            id: 'c7',
            text: 'Você me empresta o lápis azul, por favor?',
            translationES: '¿Me prestas el lápiz azul, por favor?',
            badgeType: 'positive',
            competencyTag: 'Vocabulário',
            pedagogicalFeedback:
              'Uso impecável da gentileza ("por favor") e do vocabulário escolar correto. Fortalece a cooperação e autonomia comunicativa da criança.',
            pedagogicalFeedbackES:
              'Uso impecable de la amabilidad ("por favor") y del vocabulario escolar correcto. Fortalece la cooperación y autonomía de su hijo(a).',
            xpBonus: 25,
          },
          {
            id: 'c8',
            text: 'Pegar o lápis da mesa dele sem avisar.',
            translationES: 'Tomar el lápiz de su mesa sin avisar.',
            badgeType: 'hesitation',
            competencyTag: 'Socialização',
            pedagogicalFeedback:
              'Momento pedagógico importante: conversar sobre respeitar o espaço e os pertences do amigo, ensinando a pedir com licença e por favor.',
            pedagogicalFeedbackES:
              'Momento pedagógico importante: conversar sobre respetar el espacio y las pertenencias del compañero, pidiendo con permiso y por favor.',
            xpBonus: 5,
          },
          {
            id: 'c9',
            text: 'Apontar para o lápis e dizer: "Azul?"',
            translationES: 'Señalar el lápiz y decir: "¿Azul?"',
            badgeType: 'positive',
            competencyTag: 'Comunicação',
            pedagogicalFeedback:
              'Muito bem! Mesmo com vocabulário curto, a criança buscou se comunicar e se fez entender com inteligência contextual e gestual.',
            pedagogicalFeedbackES:
              '¡Muy bien! Incluso con poco vocabulario, el niño buscó comunicarse y se hizo entender con inteligencia gestual.',
            xpBonus: 15,
          },
        ],
        illustrationType: 'art_supplies',
      },
    ],
  },
  {
    id: 'lancheira_especial',
    title: 'A Lancheira Especial',
    subtitle: 'Compartilhar, pertencer e fazer amigos',
    category: 'Cotidiano',
    categoryColor: '#FFEAA7',
    durationMinutes: 5,
    scenes: [
      {
        id: 'scene-l1',
        sceneNumber: 1,
        title: 'Hora do Lanche',
        storyTextPT:
          'É hora da merenda! Você abre sua lancheira e tira um pão de queijo e suco de maracujá que sua mãe preparou. Os colegas olham curiosos para a comida que você trouxe.',
        highlightedWords: [
          {
            wordPT: 'merenda',
            wordES: 'merienda / refrigerio',
            color: 'green',
            definitionPT: 'O lanche gostoso que se come no intervalo das aulas.',
          },
          {
            wordPT: 'pão de queijo',
            wordES: 'pan de queso brasileño',
            color: 'yellow',
            definitionPT: 'Um bolinho macio e delicioso típico do Brasil, feito com queijo.',
          },
        ],
        questionPrompt: 'O que você faz quando os colegas olham sua comida com curiosidade?',
        choices: [
          {
            id: 'cl1',
            text: 'Oferecer: "Quer provar? É pão de queijo, é muito bom!"',
            translationES: 'Ofrecer: "¿Quieres probar? Es pan de queso, ¡está riquísimo!"',
            badgeType: 'positive',
            competencyTag: 'Acolhimento',
            pedagogicalFeedback:
              'Excelente! Compartilhar comida é um ato de generosidade muito valorizado na cultura brasileira. Seu filho(a) criou uma ponte afetiva incrível nesse momento.',
            pedagogicalFeedbackES:
              '¡Excelente! Compartir comida es un acto de generosidade muy valorado en Brasil. Su hijo(a) creó un puente afectivo increíble.',
            xpBonus: 30,
          },
          {
            id: 'cl2',
            text: 'Comer rapidinho sem fazer barulho.',
            translationES: 'Comer rapidito sin hacer ruido.',
            badgeType: 'hesitation',
            competencyTag: 'Socialização',
            pedagogicalFeedback:
              'Sentiu-se um pouco envergonhado(a) com a diferença cultural. É natural! Vale conversar sobre o orgulho da própria comida e cultura em casa.',
            pedagogicalFeedbackES:
              'Se sintió un poco tímido(a) con la diferencia cultural. Es natural; vale conversar en casa sobre el orgullo de la propia comida.',
            xpBonus: 10,
          },
          {
            id: 'cl3',
            text: 'Dizer: "É comida do Brasil! Minha mãe fez!"',
            translationES: 'Decir: "¡Es comida de Brasil! ¡Mi mamá la hizo!"',
            badgeType: 'positive',
            competencyTag: 'Comunicação',
            pedagogicalFeedback:
              'Ótima demonstração de identidade cultural! Falar com orgulho da própria cultura é um passo enorme para o sentimento de pertencimento.',
            pedagogicalFeedbackES:
              '¡Gran demostración de identidad! Hablar con orgullo de su entorno es un paso enorme hacia el sentido de pertenencia.',
            xpBonus: 25,
          },
        ],
        illustrationType: 'lunchbox',
      },
      {
        id: 'scene-l2',
        sceneNumber: 2,
        title: 'A Dúvida da Colega',
        storyTextPT:
          'Sua colega Ana olha para você e pergunta: "De onde você é?" com um sorriso curioso. Você percebe que ela quer conhecer mais sobre você e sua família.',
        highlightedWords: [
          {
            wordPT: 'família',
            wordES: 'familia',
            color: 'green',
            definitionPT: 'As pessoas queridas com quem vivemos e que nos amam.',
          },
          {
            wordPT: 'curioso',
            wordES: 'curioso / interesado',
            color: 'yellow',
            definitionPT: 'Quem quer aprender e descobrir coisas novas com interesse.',
          },
        ],
        questionPrompt: 'O que você conta para a colega Ana?',
        choices: [
          {
            id: 'cl4',
            text: 'Contar sobre seu país com alegria e mostrar uma foto da família.',
            translationES: 'Contar sobre su país con alegría y mostrar una foto familiar.',
            badgeType: 'positive',
            competencyTag: 'Acolhimento',
            pedagogicalFeedback:
              'Maravilhoso! Compartilhar a própria história cria laços de amizade profundos. A criança demonstrou segurança emocional e orgulho de sua origem.',
            pedagogicalFeedbackES:
              '¡Maravilloso! Compartir la propia historia crea lazos de amistad profundos y seguridad emocional en su hijo(a).',
            xpBonus: 30,
          },
          {
            id: 'cl5',
            text: 'Dizer apenas "Venezuela" e continuar comendo.',
            translationES: 'Decir solo "Venezuela" y seguir comiendo.',
            badgeType: 'hesitation',
            competencyTag: 'Comunicação',
            pedagogicalFeedback:
              'Um primeiro passo tímido, mas importante. Encorage a criança a contar um pequeno detalhe especial do país de origem em suas próximas interações.',
            pedagogicalFeedbackES:
              'Un primer paso tímido, pero importante. Anime a su hijo(a) a contar un detalle especial de su país en las próximas charlas.',
            xpBonus: 10,
          },
          {
            id: 'cl6',
            text: 'Responder: "Sou da Venezuela! Que legal que você perguntou!"',
            translationES: 'Responder: "¡Soy de Venezuela! ¡Qué lindo que preguntes!"',
            badgeType: 'positive',
            competencyTag: 'Socialização',
            pedagogicalFeedback:
              'Resposta calorosa e receptiva! Validar a curiosidade do colega cria um ambiente de amizade mútua e acolhimento genuíno.',
            pedagogicalFeedbackES:
              '¡Respuesta cálida y receptiva! Validar la curiosidad del compañero crea un ambiente de amistad mutua.',
            xpBonus: 25,
          },
        ],
        illustrationType: 'conversation',
      },
      {
        id: 'scene-l3',
        sceneNumber: 3,
        title: 'Novo Amigo!',
        storyTextPT:
          'Ana convida você para sentar com ela e o grupo de amigos no recreio amanhã. Você sente seu coração quentinho e feliz. Fez um novo amigo no Brasil!',
        highlightedWords: [
          {
            wordPT: 'amigo',
            wordES: 'amigo / compañero',
            color: 'green',
            definitionPT: 'Pessoa com quem gostamos de conviver, brincar e dividir momentos.',
          },
          {
            wordPT: 'feliz',
            wordES: 'feliz / contento',
            color: 'yellow',
            definitionPT: 'Sentimento gostoso de alegria, satisfação e bem-estar.',
          },
        ],
        questionPrompt: 'Como você responde ao convite da Ana?',
        choices: [
          {
            id: 'cl7',
            text: '"Adorei! Amanhã eu trago pão de queijo para todo mundo!"',
            translationES: '"¡Me encantó! ¡Mañana traigo pan de queso para todos!"',
            badgeType: 'positive',
            competencyTag: 'Acolhimento',
            pedagogicalFeedback:
              'Proposta generosa e encantadora! A criança já começa a integrar sua identidade cultural na nova amizade — uma das formas mais belas de pertencimento.',
            pedagogicalFeedbackES:
              '¡Propuesta generosa y encantadora! El niño integra su identidad cultural en la nueva amistad con sus compañeros brasileños.',
            xpBonus: 35,
          },
          {
            id: 'cl8',
            text: 'Sorrir e dizer: "Sim! Obrigado!"',
            translationES: 'Sonreír y decir: "¡Sí! ¡Gracias!"',
            badgeType: 'positive',
            competencyTag: 'Comunicação',
            pedagogicalFeedback:
              'Uso perfeito de "obrigado" em português! Um gesto simples e elegante que demonstra boa educação e gratidão. Muito bem!',
            pedagogicalFeedbackES:
              'Uso perfecto de "obrigado" en portugués. Un gesto sencillo y educado que demuestra gratitud.',
            xpBonus: 20,
          },
          {
            id: 'cl9',
            text: 'Aceitar com timidez: "Tá... se puder..."',
            translationES: 'Aceptar con timidez: "Bueno... si se puede..."',
            badgeType: 'hesitation',
            competencyTag: 'Socialização',
            pedagogicalFeedback:
              'Um aceite ainda hesitante, mas válido! O importante é que a criança disse sim. Com o tempo, a confiança crescerá e os laços se fortalecerão.',
            pedagogicalFeedbackES:
              'Una aceptación algo tímida, pero muy valiosa. Con el tiempo, la confianza crecerá y los lazos se fortalecerán.',
            xpBonus: 10,
          },
        ],
        illustrationType: 'friendship',
      },
    ],
  },
  {
    id: 'novos_amigos_quadra',
    title: 'Novos Amigos na Quadra',
    subtitle: 'Brincadeiras e convivência em grupo',
    category: 'Convivência',
    categoryColor: '#FFAAA5',
    durationMinutes: 4,
    scenes: [
      {
        id: 'scene-q1',
        sceneNumber: 1,
        title: 'Apresentando-se na Roda',
        storyTextPT:
          'O professor de educação física reuniu todos na quadra em uma grande roda. Ele pediu para você dizer seu nome e de qual país você veio.',
        highlightedWords: [
          {
            wordPT: 'roda',
            wordES: 'círculo / ronda',
            color: 'green',
            definitionPT: 'Formato circular onde todas as crianças sentam juntas para conversar.',
          },
          {
            wordPT: 'país',
            wordES: 'país de origen',
            color: 'yellow',
            definitionPT: 'A terra natal de onde sua família veio com suas tradições.',
          },
        ],
        questionPrompt: 'O que você fala para toda a turma reunida?',
        choices: [
          {
            id: 'cq1',
            text: 'Meu nome é Mateo e vim da Venezuela! Muito prazer!',
            translationES: '"¡Mi nombre es Mateo y vine de Venezuela! ¡Mucho gusto!"',
            badgeType: 'positive',
            competencyTag: 'Acolhimento',
            pedagogicalFeedback:
              'Demonstração notável de orgulho de sua identidade de origem e alegria em pertencer. Constrói pontes imediatas de empatia com a turma.',
            pedagogicalFeedbackES:
              'Notable demostración de orgullo por su identidad de origen y alegría de pertenecer. Construye empatía inmediata con el grupo.',
            xpBonus: 25,
          },
          {
            id: 'cq2',
            text: 'Falar baixinho só o primeiro nome.',
            translationES: 'Hablar bajito solo el primer nombre.',
            badgeType: 'hesitation',
            competencyTag: 'Socialização',
            pedagogicalFeedback:
              'A exposição diante de um grupo grande pode ser intimidadora. Vale valorizar em casa a história e a riqueza da sua cultura familiar.',
            pedagogicalFeedbackES:
              'La exposición ante un grupo grande puede intimidar. Vale la pena valorar en casa la riqueza de su cultura.',
            xpBonus: 10,
          },
          {
            id: 'cq3',
            text: 'Dar um tchauzinho animado e dizer "Oi, galera!"',
            translationES: 'Saludar con la mano animado y decir "¡Hola, chicos!"',
            badgeType: 'positive',
            competencyTag: 'Comunicação',
            pedagogicalFeedback:
              'Uso espontâneo de gíria brasileira de convivência ("galera")! Gera risos saudáveis e identificação rápida entre as crianças.',
            pedagogicalFeedbackES:
              '¡Uso espontáneo de jerga brasileña ("galera")! Genera risas saludables e identificación rápida.',
            xpBonus: 20,
          },
        ],
        illustrationType: 'court_circle',
      },
      {
        id: 'scene-q2',
        sceneNumber: 2,
        title: 'Brincando em Grupo',
        storyTextPT:
          'Começou a brincadeira de queimada e pique-pega! Um colega tropeçou na linha e precisa de ajuda para levantar antes de voltar a brincar.',
        highlightedWords: [
          {
            wordPT: 'ajuda',
            wordES: 'ayuda / auxilio',
            color: 'green',
            definitionPT: 'Apoio e carinho dado a quem está precisando de socorro ou suporte.',
          },
          {
            wordPT: 'brincar',
            wordES: 'jugar / divertirse',
            color: 'yellow',
            definitionPT: 'A atividade de lazer, imaginação e diversão entre amigos.',
          },
        ],
        questionPrompt: 'Qual atitude você toma nesse momento do jogo?',
        choices: [
          {
            id: 'cq4',
            text: 'Dar a mão e perguntar: "Você está bem?"',
            translationES: 'Dar la mano y preguntar: "¿Estás bien?"',
            badgeType: 'positive',
            competencyTag: 'Acolhimento',
            pedagogicalFeedback:
              'Atitude exemplar de empatia e solidariedade! Ações de cuidado mútuo consolidam as amizades mais verdadeiras na escola.',
            pedagogicalFeedbackES:
              '¡Actitud ejemplar de empatía y solidaridad! Cuidarse mutuamente consolida las verdaderas amistades.',
            xpBonus: 30,
          },
          {
            id: 'cq5',
            text: 'Continuar correndo para não ser pego.',
            translationES: 'Seguir corriendo para no ser atrapado.',
            badgeType: 'hesitation',
            competencyTag: 'Socialização',
            pedagogicalFeedback:
              'A competitividade do jogo falou mais alto. É uma oportunidade valiosa para conversar com a criança sobre o espírito esportivo e o cuidado com o outro.',
            pedagogicalFeedbackES:
              'La competencia pesó más. Es una buena oportunidad para hablar sobre el espíritu deportivo y el cuidado al compañero.',
            xpBonus: 5,
          },
          {
            id: 'cq6',
            text: 'Chamar o professor: "Professor, ele caiu!"',
            translationES: 'Llamar al profesor: "¡Profesor, se cayó!"',
            badgeType: 'positive',
            competencyTag: 'Comunicação',
            pedagogicalFeedback:
              'Excelente senso de responsabilidade e segurança coletiva. Soube pedir ajuda à autoridade escolar em português claro.',
            pedagogicalFeedbackES:
              'Excelente sentido de seguridad colectiva. Supo pedir ayuda a la autoridad escolar en portugués claro.',
            xpBonus: 20,
          },
        ],
        illustrationType: 'team_play',
      },
    ],
  },
];

export const VOCABULARY_LIST: VocabWord[] = [
  {
    id: 'v1',
    wordPT: 'Professora',
    wordES: 'Maestra',
    category: 'Na Escola',
    examplePT: 'A professora explicou a lição com muita paciência.',
    exampleES: 'La maestra explicó la lección con mucha paciencia.',
  },
  {
    id: 'v2',
    wordPT: 'Brincar',
    wordES: 'Jugar',
    category: 'Convivência',
    examplePT: 'Vamos brincar de pega-pega no pátio da escola!',
    exampleES: '¡Vamos a jugar a las traes en el patio de la escuela!',
  },
  {
    id: 'v3',
    wordPT: 'Pátio',
    wordES: 'Patio de recreo',
    category: 'Na Escola',
    examplePT: 'Nos encontramos no pátio para o lanche.',
    exampleES: 'Nos encontramos en el patio para la merienda.',
  },
  {
    id: 'v4',
    wordPT: 'Lápis de cor',
    wordES: 'Lápiz de color',
    category: 'Na Escola',
    examplePT: 'Posso usar o seu lápis de cor vermelho?',
    exampleES: '¿Puedo usar tu lápiz de color rojo?',
  },
  {
    id: 'v5',
    wordPT: 'Merenda',
    wordES: 'Merienda / Refrigerio',
    category: 'Na Escola',
    examplePT: 'A merenda de hoje foi suco de maracujá e pão de queijo.',
    exampleES: 'La merienda de hoy fue jugo de maracuyá y pancito de queso.',
  },
  {
    id: 'v6',
    wordPT: 'Amigo',
    wordES: 'Amigo / Compañero',
    category: 'Convivência',
    examplePT: 'Meu novo amigo me ensinou uma brincadeira brasileira.',
    exampleES: 'Mi nuevo amigo me enseñó un juego brasileño.',
  },
  {
    id: 'v7',
    wordPT: 'Por favor',
    wordES: 'Por favor',
    category: 'Cotidiano',
    examplePT: 'Você me ajuda com esta palavra, por favor?',
    exampleES: '¿Me ayudas con esta palabra, por favor?',
  },
  {
    id: 'v8',
    wordPT: 'Obrigado',
    wordES: 'Gracias',
    category: 'Cotidiano',
    examplePT: 'Muito obrigado por me emprestar a borracha!',
    exampleES: '¡Muchas gracias por prestarme la goma de borrar!',
  },
  {
    id: 'v9',
    wordPT: 'Banheiro',
    wordES: 'Baño',
    category: 'Na Escola',
    examplePT: 'Com licença, professora, posso ir ao banheiro?',
    exampleES: 'Con permiso, maestra, ¿puedo ir al baño?',
  },
  {
    id: 'v10',
    wordPT: 'Ajuda',
    wordES: 'Ayuda',
    category: 'Sentimentos',
    examplePT: 'Sempre que precisar, pode pedir a minha ajuda.',
    exampleES: 'Siempre que lo necesites, puedes pedir mi ayuda.',
  },
];
