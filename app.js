const $ = (s) => document.querySelector(s);
const store = {
  get(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      return value ?? fallback;
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }
};

const sourcePdf = 'https://drive.google.com/file/d/1UqZ9f1w38QsF6_QIdRlTCZz0-gISCJLm/view';

const lessons = [
  {
    id: 'mac',
    title: 'Placa de rede e endereço MAC',
    ref: 'slides 27–31',
    intro:
      'Antes de estudar os equipamentos de interconexão, precisamos compreender como os dispositivos são identificados em uma rede local e como o quadro Ethernet usa esse identificador.',
    figures: [
      {
        src: './assets/mac-address.png',
        alt: 'Infográfico sobre endereço MAC',
        caption:
          'Figura didática: os 3 primeiros bytes identificam o fabricante (OUI) e os 3 últimos individualizam a placa.'
      }
    ],
    sections: [
      {
        title: 'Placa de rede (NIC)',
        text:
          'A interface de rede conecta o equipamento ao meio físico ou sem fio. Em uma LAN Ethernet, ela participa da comunicação da camada de enlace e encapsula os dados em quadros.'
      },
      {
        title: 'Endereço MAC',
        text:
          'O endereço MAC mais comum possui 48 bits, normalmente representados em 6 grupos hexadecimais, como 00:1A:2B:3C:4D:5E. Em endereços universais, no formato tradicional MA-L, os três primeiros bytes formam o OUI da organização; os três últimos são atribuídos por ela. Existem outros tamanhos de blocos IEEE e endereços locais.'
      },
      {
        title: 'Relação com o quadro Ethernet',
        text:
          'O quadro Ethernet leva MAC de origem e de destino. Já o endereço IP é usado para a comunicação lógica entre redes. Em outras palavras: o MAC é importante no enlace local, enquanto o IP é importante para o roteamento fim a fim.'
      }
    ],
    quizzes: [
      {
        q: 'Qual campo é normalmente usado pelo switch de camada 2 para decidir por onde encaminhar um quadro Ethernet?',
        options: ['Endereço IP de destino', 'Endereço MAC de destino', 'Número da porta TCP'],
        answer: 1,
        explain: 'O switch consulta a tabela MAC a partir do endereço MAC de destino do quadro.'
      },
      {
        q: 'Em um endereço MAC universal de 48 bits, o que normalmente representam os 3 primeiros bytes?',
        options: ['O fabricante da interface (OUI)', 'O número da VLAN', 'O endereço IPv4 da máquina'],
        answer: 0,
        explain: 'Os 24 primeiros bits compõem o OUI, associado ao fabricante.'
      },
      {
        q: 'Qual alternativa descreve melhor a diferença entre MAC e IP?',
        options: [
          'MAC identifica o enlace local; IP identifica logicamente a comunicação entre redes',
          'MAC e IP servem exatamente para a mesma função',
          'IP é usado apenas no cabo e MAC apenas na Internet'
        ],
        answer: 0,
        explain: 'O MAC atua no enlace local; o IP é o endereço lógico usado para roteamento e comunicação entre redes.'
      }
    ]
  },
  {
    id: 'hub',
    title: 'Hub e repetidores',
    ref: 'slides 32–34 e 44–49',
    intro:
      'O hub é um concentrador de camada física. Ele não interpreta endereços MAC; apenas repete os sinais recebidos para as demais portas.',
    figures: [
      {
        src: './assets/collision-domain.png',
        alt: 'Infográfico sobre domínio de colisão',
        caption:
          'Com hub, vários dispositivos compartilham o mesmo meio; por isso existe um único domínio de colisão.'
      }
    ],
    sections: [
      {
        title: 'Como ocorre a entrega',
        text:
          'Quando o hub recebe um sinal em uma porta, ele o repete para as demais. Ele não aprende MAC, não escolhe porta de destino e não altera o quadro recebido.'
      },
      {
        title: 'Repetição não é broadcast',
        text:
          'Um quadro broadcast tem destino FF:FF:FF:FF:FF:FF. O hub, porém, repete inclusive um quadro unicast comum. As outras interfaces recebem esse quadro, mas normalmente o descartam caso o MAC não seja o delas.'
      },
      {
        title: 'Colisões e limitações',
        text:
          'Como todos compartilham o mesmo meio, transmissões simultâneas podem colidir em ambientes half-duplex. Por isso o hub é muito menos eficiente que o switch.'
      }
    ],
    video: ['Demonstração: entrega de quadros no Hub', 'https://drive.google.com/file/d/1zqTqudTQiwGDSuG_Wys04dpCKUVsejsy/view'],
    lab: true,
    quizzes: [
      {
        q: 'Ao receber um quadro unicast de A destinado a C, o que o hub faz?',
        options: [
          'Repete o sinal nas demais portas',
          'Consulta a tabela MAC e envia apenas para C',
          'Troca o MAC de destino para broadcast'
        ],
        answer: 0,
        explain: 'O hub não interpreta endereços MAC; ele apenas repete os sinais para as outras portas.'
      },
      {
        q: 'Por que o hub favorece a ocorrência de colisões?',
        options: [
          'Porque cada porta cria um enlace isolado',
          'Porque todos compartilham o mesmo meio de transmissão',
          'Porque ele sempre envia os quadros para um roteador'
        ],
        answer: 1,
        explain: 'Em um hub, o meio é compartilhado; se dois hosts transmitirem ao mesmo tempo, pode haver colisão.'
      },
      {
        q: 'Qual alternativa diferencia corretamente repetição de sinal e broadcast?',
        options: [
          'São exatamente a mesma coisa',
          'Broadcast é um tipo de quadro; repetição é o comportamento físico do hub',
          'Broadcast ocorre só em roteadores'
        ],
        answer: 1,
        explain: 'Broadcast é um quadro endereçado a todos; repetição é o ato do hub de replicar o sinal recebido.'
      }
    ]
  },
  {
    id: 'switch',
    title: 'Switch e aprendizagem de endereços',
    ref: 'slides 35–36 e 49–52',
    intro:
      'O switch de camada 2 encaminha quadros Ethernet com base em endereços MAC e aprende dinamicamente em quais portas os dispositivos estão conectados.',
    figures: [
      {
        src: './assets/collision-domain.png',
        alt: 'Comparação entre hub e switch',
        caption:
          'No switch, cada porta forma um domínio de colisão separado, aumentando o desempenho da rede.'
      }
    ],
    sections: [
      {
        title: 'Aprendizagem por origem',
        text:
          'Ao receber um quadro, o switch observa o MAC de origem e associa esse endereço à porta de entrada. Essa informação passa a compor a tabela MAC.'
      },
      {
        title: 'Destino conhecido e desconhecido',
        text:
          'Se o MAC de destino já estiver aprendido, o quadro segue apenas pela porta correta. Caso contrário, o switch faz flooding de unicast desconhecido dentro da mesma VLAN, exceto na porta de entrada.'
      },
      {
        title: 'ARP, broadcast e VLAN',
        text:
          'Uma solicitação ARP costuma sair em broadcast e o switch a replica para as demais portas da VLAN. Já a resposta ARP é normalmente unicast. A aprendizagem do switch ocorre a partir dos MACs de origem, não porque o switch “procura” ativamente os dispositivos.'
      }
    ],
    video: ['Demonstração: broadcast Ethernet e ARP', 'https://drive.google.com/file/d/18shE_dwAbY-0T6YB4kmvYLWt9_InVjMs/view'],
    lab: true,
    quizzes: [
      {
        q: 'Quando o switch recebe um quadro unicast com destino desconhecido, o que normalmente ocorre?',
        options: [
          'Ele descarta o quadro obrigatoriamente',
          'Ele troca o destino para broadcast FF:FF:FF:FF:FF:FF',
          'Ele faz flooding dentro da VLAN, sem alterar o MAC de destino'
        ],
        answer: 2,
        explain: 'O quadro permanece unicast desconhecido; o switch apenas o envia pelas demais portas da mesma VLAN.'
      },
      {
        q: 'De que forma o switch aprende novos endereços para a tabela MAC?',
        options: [
          'Observando o MAC de origem dos quadros recebidos',
          'Consultando o DNS da rede',
          'Solicitando manualmente uma resposta de cada host'
        ],
        answer: 0,
        explain: 'A aprendizagem MAC ocorre ao observar o endereço de origem e a porta pela qual o quadro entrou.'
      },
      {
        q: 'Em relação às colisões, qual alternativa é a mais adequada para um switch em Ethernet full-duplex?',
        options: [
          'As colisões continuam normais em todas as portas',
          'Cada porta do switch isola o enlace, eliminando colisões no full-duplex',
          'O switch cria um único domínio de colisão para toda a rede'
        ],
        answer: 1,
        explain: 'Cada porta do switch estabelece um enlace separado; em full-duplex, as colisões não ocorrem.'
      }
    ]
  },
  {
    id: 'router',
    title: 'Roteador e comunicação entre redes',
    ref: 'slides 37–43',
    intro:
      'O roteador interliga redes IP distintas e toma decisões de encaminhamento com base no endereço IP de destino e na tabela de rotas.',
    figures: [
      {
        src: './assets/broadcast-domain.png',
        alt: 'Infográfico sobre domínios de broadcast com roteador',
        caption:
          'O roteador separa redes e não encaminha broadcasts Ethernet comuns entre elas.'
      }
    ],
    sections: [
      {
        title: 'Gateway padrão',
        text:
          'Quando o host percebe que o destino está fora da rede local, ele envia o pacote ao próximo salto — normalmente o gateway padrão. No primeiro enlace, o quadro Ethernet usa o MAC do gateway.'
      },
      {
        title: 'Encaminhamento IP',
        text:
          'O roteador consulta a tabela de roteamento e escolhe a rota mais específica. Ao encaminhar, ele decrementa o TTL e monta um novo quadro adequado ao próximo enlace.'
      },
      {
        title: 'Separação entre redes',
        text:
          'Broadcast Ethernet comum não atravessa roteadores. Essa característica ajuda a controlar o alcance do tráfego e a separar domínios de broadcast.'
      }
    ],
    quizzes: [
      {
        q: 'Ao enviar dados para uma rede remota, qual MAC normalmente aparece como destino no primeiro quadro Ethernet?',
        options: ['MAC do servidor remoto', 'MAC do gateway padrão', 'MAC de todos os roteadores do caminho'],
        answer: 1,
        explain: 'No primeiro enlace, o quadro é endereçado ao próximo salto local, normalmente o gateway padrão.'
      },
      {
        q: 'Qual informação o roteador usa principalmente para decidir o próximo salto?',
        options: ['Endereço IP de destino', 'Endereço MAC de origem', 'Número da porta física do computador'],
        answer: 0,
        explain: 'A decisão de roteamento se baseia no endereço IP de destino e na tabela de rotas.'
      },
      {
        q: 'Qual é um efeito direto da presença do roteador entre duas LANs?',
        options: [
          'Ele une tudo em um único domínio de broadcast',
          'Ele separa domínios de broadcast',
          'Ele elimina a necessidade de endereços IP'
        ],
        answer: 1,
        explain: 'O roteador separa redes e, por isso, normalmente não encaminha broadcasts Ethernet entre elas.'
      }
    ]
  },
  {
    id: 'domains',
    title: 'Domínios de colisão e broadcast',
    ref: 'slides 36 e 44–50',
    intro:
      'Esses conceitos explicam como o tráfego se espalha pela rede e como a arquitetura interfere no desempenho e no isolamento entre dispositivos.',
    figures: [
      {
        src: './assets/collision-domain.png',
        alt: 'Infográfico sobre domínios de colisão',
        caption:
          'Resumo visual dos domínios de colisão com hub e com switch.'
      },
      {
        src: './assets/broadcast-domain.png',
        alt: 'Infográfico sobre domínios de broadcast',
        caption:
          'Resumo visual dos domínios de broadcast em uma LAN e entre redes separadas por roteador.'
      }
    ],
    sections: [
      {
        title: 'Domínio de colisão',
        text:
          'É a região do meio compartilhado em que transmissões podem colidir. Em um hub, vários dispositivos compartilham esse domínio; em um switch, cada porta cria um enlace separado.'
      },
      {
        title: 'Domínio de broadcast',
        text:
          'É o conjunto de interfaces alcançadas por um broadcast de camada 2. Switches na mesma VLAN estendem esse domínio; VLANs e interfaces roteadas o separam.'
      },
      {
        title: 'Exemplo prático',
        text:
          'Quatro PCs ligados a um switch na mesma VLAN: um domínio de broadcast e quatro enlaces independentes. Quatro PCs em um hub: um domínio de broadcast e um domínio de colisão compartilhado.'
      }
    ],
    lab: true,
    quizzes: [
      {
        q: 'Dois switches interligados, com todos os hosts na mesma VLAN, formam quantos domínios de broadcast?',
        options: ['Um', 'Dois', 'Um por porta'],
        answer: 0,
        explain: 'Se todos permanecem na mesma VLAN, o domínio de broadcast continua sendo um só.'
      },
      {
        q: 'Qual equipamento tende a manter um único domínio de colisão para vários dispositivos?',
        options: ['Hub', 'Switch full-duplex', 'Roteador'],
        answer: 0,
        explain: 'No hub, vários dispositivos compartilham o mesmo meio; por isso há um único domínio de colisão.'
      },
      {
        q: 'Qual ação separa domínios de broadcast?',
        options: ['Adicionar um hub', 'Passar todos os hosts para a mesma VLAN', 'Inserir um roteador ou interfaces roteadas entre as redes'],
        answer: 2,
        explain: 'Roteadores e interfaces roteadas separam domínios de broadcast entre redes distintas.'
      }
    ]
  },
  {
    id: 'firewall',
    title: 'Firewall e DMZ',
    ref: 'slides 54–61',
    intro:
      'O firewall aplica políticas de controle de tráfego entre sistemas ou zonas de segurança, ajudando a proteger a rede e os serviços expostos.',
    sections: [
      {
        title: 'Software ou equipamento dedicado',
        text:
          'O firewall pode estar em um host, em um appliance dedicado ou em uma solução virtualizada. Ele analisa tráfego conforme regras baseadas em IP, portas, protocolos, estado de conexão e outros critérios.'
      },
      {
        title: 'Políticas de segurança',
        text:
          'Uma prática comum é negar por padrão e permitir apenas o que for explicitamente necessário. Isso reduz a superfície de ataque e torna a política mais previsível.'
      },
      {
        title: 'DMZ',
        text:
          'A DMZ é uma zona intermediária, separada da rede interna, onde podem ficar serviços que precisam ser acessados a partir de redes menos confiáveis. Em roteadores domésticos, a opção chamada “DMZ” muitas vezes significa apenas redirecionar conexões para um host.'
      }
    ],
    quizzes: [
      {
        q: 'Qual é uma finalidade importante do firewall?',
        options: ['Decorar endereços MAC', 'Filtrar tráfego com base em regras', 'Substituir completamente o roteador'],
        answer: 1,
        explain: 'Firewalls controlam o tráfego com base em políticas e regras definidas.'
      },
      {
        q: 'Uma política “negar por padrão” significa que:',
        options: [
          'Todo tráfego é liberado automaticamente',
          'Nada funciona na rede',
          'Somente o tráfego explicitamente permitido será liberado'
        ],
        answer: 2,
        explain: 'Essa abordagem restringe comunicações e libera apenas o que foi autorizado.'
      },
      {
        q: 'Qual é a ideia principal de uma DMZ bem segmentada?',
        options: [
          'Misturar serviços expostos com a rede interna',
          'Isolar serviços acessíveis externamente para limitar impactos',
          'Eliminar a necessidade de autenticação'
        ],
        answer: 1,
        explain: 'A DMZ ajuda a isolar serviços expostos e a proteger melhor a rede interna.'
      }
    ]
  }
];

const additionalQuestions = {"mac": [["Todo MAC tem necessariamente o prefixo de um fabricante.", false, "Endereços locais e aleatórios não seguem necessariamente esse padrão; a divisão 24 + 24 descreve o bloco MA-L tradicional."], ["Um MAC Ethernet usual tem 12 dígitos hexadecimais.", true, "Cada dígito hexadecimal representa quatro bits."]], "hub": [["O hub altera o MAC de destino para FF:FF:FF:FF:FF:FF.", false, "O hub repete sinais sem interpretar o quadro."], ["Quatro PCs ligados a um hub compartilham um domínio de colisão.", true, "O meio é compartilhado em half-duplex."]], "switch": [["O switch aprende o MAC de destino ao receber um quadro.", false, "Aprende o MAC de origem associado à porta de entrada."], ["Um switch pode fazer flooding sem que o quadro seja broadcast.", true, "É o caso de unicast desconhecido."]], "router": [["O MAC de destino do primeiro quadro precisa ser o do servidor remoto.", false, "O quadro local vai ao próximo salto, normalmente o gateway."], ["O roteador pode encaminhar o pacote IP usando um novo quadro.", true, "O encapsulamento de enlace é adequado ao próximo salto."]], "domains": [["Dois switches na mesma VLAN sempre criam dois domínios de broadcast.", false, "A VLAN define o domínio, não o número de switches."], ["Em enlaces Ethernet full-duplex não há colisões.", true, "Transmissão e recepção podem ocorrer simultaneamente."]], "firewall": [["Uma DMZ dispensa regras de firewall.", false, "A separação das zonas precisa de políticas de acesso."], ["Um firewall pode permitir HTTPS e bloquear outras conexões.", true, "As regras podem distinguir serviços e protocolos."]]};
const additionalFigures = {"router": [{"src": "./assets/gateway.svg", "alt": "Gateway e mudança de quadros", "caption": "O IP identifica o destino remoto; o quadro Ethernet identifica o próximo salto."}], "firewall": [{"src": "./assets/dmz.svg", "alt": "Firewall e zonas de segurança", "caption": "Exemplo de DMZ segmentada com regras entre zonas."}], "switch": [{"src": "./assets/switch-learning.svg", "alt": "Aprendizagem da tabela MAC", "caption": "O switch aprende pelo MAC de origem; o primeiro envio pode exigir flooding."}]};
for (const l of lessons) { l.quizzes.push(...additionalQuestions[l.id].map(([q,truth,explain])=>({q,options:["Verdadeiro","Falso"],answer:truth?0:1,explain,vf:true}))); l.figures=[...(l.figures||[]),...(additionalFigures[l.id]||[])]; }


const byId = id => lessons.find(l=>l.id===id);
byId('mac').sections.push({title:'MACs iguais em redes diferentes?',text:'Sim. Dois dispositivos podem usar o mesmo MAC unicast em LANs isoladas por roteamento, sem interferir um no outro. Isso pode ocorrer por configuração manual, clonagem ou virtualização. Na mesma VLAN (domínio de camada 2), dois dispositivos ativos com o mesmo MAC podem causar instabilidade na tabela do switch e entregas incorretas. O MAC universal é projetado para ser único; não é recomendável duplicá-lo deliberadamente na mesma LAN.'});
byId('mac').figures.push({src:'./assets/mac-lans.svg',alt:'Duas LANs isoladas com MACs iguais',caption:'Mesmo MAC em duas redes isoladas: não há conflito de aprendizagem entre elas. Na mesma VLAN, pode ocorrer alternância da porta na tabela MAC.'});
byId('mac').quizzes.push({q:'Dois hosts ativos em LANs separadas por um roteador podem usar o mesmo MAC unicast sem conflito de camada 2.',options:['Verdadeiro','Falso'],answer:0,explain:'Sim, desde que os domínios de camada 2 sejam isolados. Na mesma VLAN, a duplicidade pode causar instabilidade.',vf:true});
byId('domains').figures.push({src:'./assets/hub-switch-domains.svg',alt:'Hub conectado ao switch com três domínios de colisão',caption:'3 domínios de colisão na contagem didática: o hub e seu enlace ao switch constituem um só domínio; os dois PCs diretamente ligados ao switch formam outros dois. Um domínio de broadcast, considerando uma única VLAN.'},{src:'./assets/two-switch-router.svg',alt:'Dois switches conectados a um roteador com seis enlaces',caption:'6 domínios de colisão na contagem tradicional: quatro enlaces dos PCs e dois enlaces ao roteador. São 2 domínios de broadcast. Em full-duplex não ocorrem colisões reais.'});
byId('domains').sections.push({title:'Como contar em redes mistas',text:'Conte cada segmento compartilhado por hubs como um único domínio, incluindo a porta do switch ligada ao hub. Conte separadamente cada enlace ponto a ponto de switch ou roteador. Não conte portas sem conexão. Para broadcast, conte as VLANs ou redes de camada 2 separadas por roteamento. Em enlaces full-duplex, a contagem de domínios de colisão é uma convenção didática: não existem colisões reais nesses enlaces.'});
byId('domains').quizzes.push({q:'Um switch possui um hub em uma porta e dois PCs diretamente ligados a outras duas portas. Quantos domínios de colisão existem na contagem tradicional?',options:['3','5','1'],answer:0,explain:'O segmento do hub conta uma vez; os dois enlaces diretos contam mais dois.'},{q:'Dois switches ligados a interfaces distintas de um roteador, cada switch com dois PCs, possuem quantos domínios de broadcast e enlaces de colisão na contagem tradicional?',options:['1 e 4','2 e 6','6 e 2'],answer:1,explain:'São duas LANs separadas pelo roteador e seis enlaces: quatro dos hosts e dois do roteador.'});
byId('firewall').sections.push({title:'Entrada, decisão e saída',text:'Em um firewall em linha, o pacote chega pela interface de entrada. O equipamento avalia a política e, se autorizado, encaminha pela interface de saída apropriada. Se bloqueado, pode descartá-lo silenciosamente ou rejeitá-lo com uma resposta, conforme a regra. Um switch comum encaminha quadros por MAC; filtragem por regras depende de recursos como ACLs ou de um firewall integrado.'},{title:'Regras por destino',text:'Um firewall pode permitir o tráfego HTTPS para o servidor A e negar o mesmo serviço ao servidor B. O destino, a origem, o protocolo, a porta e o estado da conexão podem participar da decisão.'});
byId('firewall').quizzes.push({q:'Uma política pode permitir HTTPS para o servidor A e bloquear HTTPS para o servidor B.',options:['Verdadeiro','Falso'],answer:0,explain:'Sim. Uma regra pode considerar o IP de destino além do protocolo e da porta.',vf:true});

const modules = [
  'História das redes e da Internet',
  'Conceitos fundamentais',
  'Meios físicos de transmissão',
  'Dispositivos de rede',
  'Arquitetura de redes',
  'Classificação e topologias',
  'Comutação',
  'Modelo OSI e TCP/IP',
  'Camada de aplicação',
  'Camada de transporte',
  'Camada de rede',
  'Endereçamento IPv4',
  'Camada de enlace',
  'Camada física',
  'Tecnologias complementares'
];

let completed = store.get('da-completed', []);
let theme = store.get('da-theme', 'light');
document.documentElement.dataset.theme = theme;
$('#theme').onclick = () => {
  theme = theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = theme;
  store.set('da-theme', theme);
};

const progress = () => Math.round((completed.length / lessons.length) * 100);
const lessonDone = (id) => completed.includes(id);
const totalQuestions = lessons.reduce((acc, item) => acc + item.quizzes.length, 0);
const totalFigures = new Set(lessons.flatMap(l=>l.figures.map(f=>f.src))).size;

function nav(route) {
  const items = [
    ['home', '⌂ Início'],
    ['networks', '▦ Redes de Computadores'],
    ['devices', '↳ Dispositivos de rede'],
    ...lessons.map((l) => [l.id, l.title]),
    ['lab', '⚙ Laboratório']
  ];
  $('#nav').innerHTML = items
    .map(
      ([id, label]) =>
        `<a class="${route === id ? 'active' : ''} ${lessons.some((l) => l.id === id) ? 'sub' : ''}" href="#${id}">${label}</a>`
    )
    .join('');
}

function lessonLinks(items) {
  if (!items.length) {
    return '<div class="card"><p class="muted">Nenhum conteúdo encontrado para essa busca.</p></div>';
  }
  return items
    .map(
      (l, index) => `
      <a class="lesson-link" href="#${l.id}">
        <span class="number">${String(index + 1).padStart(2, '0')}</span>
        <span>
          <strong>${l.title}</strong>
          <small>${l.ref}</small>
        </span>
        ${lessonDone(l.id) ? '<span class="done">✓ Concluída</span>' : ''}
      </a>`
    )
    .join('');
}

function home() {
  return `
    <section class="hero">
      <div class="eyebrow">DENILSON ACADEMY · PWA DIDÁTICA</div>
      <h1>Aprenda. Explore. Conecte.</h1>
      <p>Protótipo público e multidisciplinar com foco em conteúdos de Redes de Computadores, explicações ampliadas, figuras didáticas, exercícios e experiências interativas.</p>
      <div class="stats-grid">
        <article class="stat-card"><strong>1</strong><span>disciplina ativa</span></article>
        <article class="stat-card"><strong>${modules.length}</strong><span>módulos previstos</span></article>
        <article class="stat-card"><strong>${lessons.length}</strong><span>aulas disponíveis</span></article>
        <article class="stat-card"><strong>${totalFigures}</strong><span>figuras didáticas exclusivas</span></article>
      </div><div class="hero-actions"><a class="btn primary" href="#devices">Começar a estudar →</a><a class="btn" href="#networks">Explorar disciplinas</a></div>
    </section>

    <section class="grid home-grid">
      <article class="card">
        <span class="tag">Status da versão</span>
        <h3>V0.1.5 aprimorada</h3>
        <p>Esta versão já possui conteúdo navegável, tema claro/escuro, progresso local, laboratório interativo e figuras próprias incorporadas ao material.</p>
      </article>
      <article class="card">
        <span class="tag">Módulo piloto</span>
        <h3>Dispositivos de rede</h3>
        <p>O módulo completo inicial aborda placa de rede, MAC, hub, switch, roteador, domínios e firewall.</p>
      </article>
      <article class="card">
        <span class="tag">Atividades</span>
        <h3>${totalQuestions} questões</h3>
        <p>Cada aula do módulo recebeu múltiplas questões com feedback explicativo, em vez de apenas uma pergunta.</p>
      </article>
    </section>

    <div class="card">
      <div class="toolbar split">
        <div>
          <div class="eyebrow">PROGRESSO LOCAL DO ESTUDANTE</div>
          <h2>Seu andamento</h2>
        </div>
        <strong>${progress()}%</strong>
      </div>
      <div class="progress" aria-label="Progresso no módulo"><span style="width:${progress()}%"></span></div>
      <p class="muted">O progresso é salvo localmente neste navegador. Nesta fase da plataforma, não há login nem sincronização entre dispositivos.</p>
    </div>

    <div class="card">
      <div class="eyebrow">BUSCA INTERNA</div>
      <h2>Pesquisar conteúdos da disciplina</h2>
      <input id="search" type="search" placeholder="Ex.: MAC, switch, broadcast, gateway, colisão">
      <div id="results">${lessonLinks(lessons)}</div>
    </div>`;
}

function networks() {
  return `
    <div class="crumb">Início / Redes de Computadores</div>
    <h1>Redes de Computadores</h1>
    <p>Disciplina-piloto da Denilson Academy. A estrutura abaixo mostra os módulos planejados a partir do material-base do professor, com o módulo <strong>Dispositivos de rede</strong> desenvolvido primeiro.</p>
    <section class="grid">
      ${modules
        .map(
          (m, i) => `<article class="card compact">
            <span class="tag">Módulo ${String(i + 1).padStart(2, '0')}</span>
            <h3>${m}</h3>
            <p>${i === 3 ? 'Módulo disponível · <a href="#devices">Acessar aulas →</a>' : 'Planejado para versões futuras.'}</p>
          </article>`
        )
        .join('')}
    </section>
    <div class="callout"><strong>Fonte principal desta etapa:</strong> <a href="${sourcePdf}" target="_blank" rel="noreferrer">Redes_I_V5.pdf</a>. O PPTM atualizado ainda não foi lido diretamente, então a revisão final do conteúdo continua recomendada.</div>`;
}

function devices() {
  return `
    <div class="crumb">Redes de Computadores / Módulo piloto</div>
    <h1>Dispositivos de rede</h1>
    <p>Este primeiro módulo completo da Denilson Academy reúne conteúdo textual ampliado, figuras didáticas próprias, vídeos de apoio e atividades rápidas de verificação.</p>
    <section class="grid home-grid">
      <article class="card compact"><span class="tag">Aulas</span><h3>${lessons.length}</h3><p>Sequência completa do módulo.</p></article>
      <article class="card compact"><span class="tag">Figuras</span><h3>${totalFigures}</h3><p>Imagens incorporadas para reforçar a aprendizagem.</p></article>
      <article class="card compact"><span class="tag">Questões</span><h3>${totalQuestions}</h3><p>Banco de perguntas com feedback.</p></article>
    </section>
    <div class="card">${lessonLinks(lessons)}</div>`;
}

function figureGallery(figures = []) {
  if (!figures.length) return '';
  return `
    <div class="card">
      <div class="eyebrow">FIGURAS DIDÁTICAS</div>
      <h2>Representações visuais do conteúdo</h2>
      <div class="figure-grid">
        ${figures
          .map(
            (f) => `
            <figure class="figure-card">
              <img src="${f.src}" alt="${f.alt}">
              <figcaption>${f.caption}</figcaption>
            </figure>`
          )
          .join('')}
      </div>
    </div>`;
}

function lesson(l) {
  return `
    <div class="crumb">Redes de Computadores / Dispositivos de rede</div>
    <div class="lesson-hero">
      <span class="tag">${l.ref}</span>
      <h1>${l.title}</h1>
      <p>${l.intro}</p>
    </div>

    ${figureGallery(l.figures)}

    <div class="card">
      <div class="eyebrow">EXPLICAÇÃO GUIADA</div>
      <h2>Conceitos principais</h2>
      ${l.sections
        .map(
          (s, i) => `
          <section class="section-block">
            <div class="section-number">${String(i + 1).padStart(2, '0')}</div>
            <div>
              <h3>${s.title}</h3>
              <p>${s.text}</p>
            </div>
          </section>`
        )
        .join('')}
    </div>

    ${
      l.video
        ? `<div class="card"><div class="eyebrow">VÍDEO TÉCNICO ASSOCIADO</div><a class="video-card" href="${l.video[1]}" target="_blank" rel="noreferrer"><div class="video-thumb"><img src="${l.id==='hub'?'./assets/collision-domain.png':'./assets/switch-learning.svg'}" alt="Ilustração temática do vídeo"><span class="play">▶</span></div><div><span class="tag">Vídeo de apoio</span><h3>${l.video[0]}</h3><p>Abrir no Google Drive ↗</p></div></a><p class="muted">Capa ilustrativa, não extraída do vídeo. O acesso depende das permissões do Drive e da internet.</p></div>`
        : ''
    }

    ${l.lab ? '<div id="lab" class="card lab"></div>' : ''}
    ${l.id==='firewall'?'<div id="firewallLab" class="card lab"></div>':''}

    <div class="card">
      <div class="eyebrow">VERIFIQUE SUA COMPREENSÃO</div>
      <h2>Questões da aula</h2>
      <div class="quiz-stack">
        ${l.quizzes
          .map(
            (q, qIndex) => `
            <article class="quiz-card" id="quiz-${l.id}-${qIndex}">
              <div class="quiz-head"><span class="tag">Questão ${qIndex + 1} · ${q.vf ? "V/F" : "Múltipla escolha"}</span></div>
              <h3>${q.q}</h3>
              <div class="quiz options">
                ${q.options
                  .map(
                    (opt, optIndex) => `<button class="quiz-option" data-lesson="${l.id}" data-q="${qIndex}" data-answer="${optIndex}">${String.fromCharCode(65 + optIndex)}) ${opt}</button>`
                  )
                  .join('')}
              </div>
              <p class="feedback" id="feedback-${l.id}-${qIndex}">Selecione uma alternativa para receber o feedback.</p>
            </article>`
          )
          .join('')}
      </div>
    </div>

    <div class="lesson-pager">${lessons.indexOf(l)>0?`<a class="btn" href="#${lessons[lessons.indexOf(l)-1].id}">← Aula anterior</a>`:""}<a class="btn" href="#devices">Todas as aulas</a>${lessons.indexOf(l)<lessons.length-1?`<a class="btn primary" href="#${lessons[lessons.indexOf(l)+1].id}">Próxima aula →</a>`:""}</div><div class="bottom">
      <a class="btn" href="${sourcePdf}" target="_blank" rel="noreferrer">Abrir PDF de referência</a>
      <button id="complete" class="primary">${lessonDone(l.id) ? '✓ Aula concluída' : 'Marcar aula como concluída'}</button>
    </div>`;
}

function setupQuizHandlers(lessonId) {
  const lessonObj = lessons.find((l) => l.id === lessonId);
  if (!lessonObj) return;

  document.querySelectorAll(`[data-lesson="${lessonId}"]`).forEach((btn) => {
    btn.onclick = () => {
      const qIndex = Number(btn.dataset.q);
      const picked = Number(btn.dataset.answer);
      const q = lessonObj.quizzes[qIndex];
      const buttons = document.querySelectorAll(`[data-lesson="${lessonId}"][data-q="${qIndex}"]`);
      buttons.forEach((item, index) => {
        item.classList.remove('correct', 'incorrect');
        item.classList.remove('hint-correct'); if (index === q.answer) item.classList.add('correct');
      });
      if (picked === q.answer) {
        btn.classList.remove('incorrect');
        btn.classList.add('correct');
        $(`#feedback-${lessonId}-${qIndex}`).textContent = `Correto! ${q.explain}`;
      } else {
        btn.classList.remove('correct');
        btn.classList.add('incorrect');
        $(`#feedback-${lessonId}-${qIndex}`).textContent = `Ainda não. ${q.explain}`;
      }
    };
  });
}

function movingFrame(path, delay=0, color='#e89a28', label='Q') {
 return `<g opacity="0"><rect x="-16" y="-10" width="32" height="20" rx="5" fill="${color}" stroke="#fff" stroke-width="1.5"/><text text-anchor="middle" y="4" fill="#172a40" font-size="11" font-weight="800">${label}</text><animateMotion path="${path}" begin="${delay}s" dur="1.15s" fill="freeze"/><set attributeName="opacity" to="1" begin="${delay}s"/><set attributeName="opacity" to="0" begin="${delay+1.15}s"/></g>`;
}
function setupLab(initialMode='switch') {
 const holder=$('#lab'); if(!holder)return;
 const nodes=['A','B','C','D','E'], xs=[70,200,330,460,590];
 const addr=n=>'02:00:00:00:00:0'+(nodes.indexOf(n)+1), ip=n=>'192.168.1.'+(10+nodes.indexOf(n));
 let mode=initialMode, protocol=initialMode==='switch'?'arp':'frame', src='A', dst='B', mac={}, arp={}, history=[], busy=false, lastLearned=null, status='Escolha os computadores e inicie a comunicação.';
 const path=n=>`M330 85 L${xs[nodes.indexOf(n)]} 220`, reverse=n=>`M${xs[nodes.indexOf(n)]} 220 L330 85`;
 const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
 function learn(n){if(mode==='switch'){mac[n]=nodes.indexOf(n)+1;lastLearned=n;}}
 function remember(a,b){(arp[a]??={})[b]=addr(b);}
 function draw(frames='',labels={}){
 if(!holder.isConnected)return;
 const disabled=busy?'disabled':'';
 holder.innerHTML=`<div class="eyebrow">LABORATÓRIO ANIMADO · 5 COMPUTADORES</div><h2>Hub × Switch: Ethernet e ARP</h2><p>Compare o envio de um quadro isolado com a comunicação IPv4 completa. O switch aprende exclusivamente o MAC de origem de cada quadro recebido. Todos os PCs estão na mesma VLAN e sub-rede /24.</p>
 <div class="toolbar"><button id="hubMode" ${disabled} class="${mode==='hub'?'selected':''}">Hub</button><button id="switchMode" ${disabled} class="${mode==='switch'?'selected':''}">Switch</button><button id="resetLab" ${disabled}>Limpar tabelas e histórico</button></div>
 <div class="toolbar"><label>Tipo de simulação <select id="protocol" ${disabled}><option value="arp" ${protocol==='arp'?'selected':''}>Comunicação completa (ARP + dados)</option><option value="frame" ${protocol==='frame'?'selected':''}>Quadro Ethernet isolado</option></select></label></div>
 <svg viewBox="0 0 660 310" role="img" aria-label="Cinco computadores conectados ao ${mode}">${nodes.map(n=>`<path d="${path(n)}" fill="none" class="networkline"/>`).join('')}<rect x="250" y="22" width="160" height="63" rx="12" class="node"/><text x="330" y="48" text-anchor="middle" class="label">${mode.toUpperCase()}</text>${nodes.map((n,i)=>`<rect x="${268+i*25}" y="61" width="16" height="12" rx="2" fill="${mac[n]?'#127b65':'#1763c6'}"/><text x="${276+i*25}" y="70" text-anchor="middle" fill="white" font-size="9">${i+1}</text>`).join('')}${nodes.map((n,i)=>`<rect x="${xs[i]-43}" y="220" width="86" height="48" rx="8" class="node"/><text x="${xs[i]}" y="241" text-anchor="middle" class="label">PC ${n}</text><text x="${xs[i]}" y="258" text-anchor="middle" class="label small-label">${ip(n)}</text><text x="${xs[i]}" y="287" text-anchor="middle" class="label small-label">${labels[n]||'Porta '+(i+1)}</text>`).join('')}${frames}</svg>
 <div class="toolbar"><label>Origem <select id="src" ${disabled}>${nodes.map(n=>`<option ${n===src?'selected':''}>${n}</option>`).join('')}</select></label><label>Destino <select id="dst" ${disabled}>${nodes.filter(n=>n!==src).map(n=>`<option ${n===dst?'selected':''}>${n}</option>`).join('')}${protocol==='frame'?`<option value="broadcast" ${dst==='broadcast'?'selected':''}>Broadcast</option>`:''}</select></label><button id="send" class="primary" ${disabled}>${protocol==='arp'?'Iniciar comunicação':'Enviar quadro'}</button></div>
 <p class="feedback" role="status">${status}</p>
 ${mode==='switch'?`<h3>Tabela MAC dinâmica do switch</h3><p class="muted">${Object.keys(mac).length} de 5 endereços aprendidos</p><div class="table-scroll"><table><thead><tr><th>Host</th><th>MAC aprendido</th><th>Porta</th><th>Estado</th></tr></thead><tbody>${Object.entries(mac).map(([n,port])=>`<tr class="${n===lastLearned?'mac-latest':''}"><td>PC ${n}</td><td><code>${addr(n)}</code></td><td>${port}</td><td>${n===lastLearned?'Última origem observada':'Aprendido'}</td></tr>`).join('')||'<tr><td colspan="4">Tabela vazia</td></tr>'}</tbody></table></div>`:'<p>Hub não possui tabela MAC.</p>'}
 <h3>Cache ARP de cada computador</h3><p class="muted">Mapeamento IPv4 → MAC mantido pelos hosts, não pelo switch.</p><div class="table-scroll"><table><thead><tr><th>Computador</th><th>IPv4 conhecido</th><th>MAC correspondente</th></tr></thead><tbody>${nodes.map(n=>Object.entries(arp[n]||{}).map(([peer,m])=>`<tr><td>PC ${n}</td><td>${ip(peer)} (PC ${peer})</td><td><code>${m}</code></td></tr>`).join('')||`<tr><td>PC ${n}</td><td colspan="2">Vazio</td></tr>`).join('')}</tbody></table></div>
 <h3>Histórico de quadros</h3><div class="table-scroll"><table><thead><tr><th>Envio</th><th>Tipo</th><th>Saídas</th><th>Operação</th></tr></thead><tbody>${history.map(h=>`<tr><td>${h.from} → ${h.to==='broadcast'?'Todos':h.to}</td><td>${h.kind}</td><td>${h.out.join(', ')}</td><td>${h.action}</td></tr>`).join('')||'<tr><td colspan="4">Nenhum envio</td></tr>'}</tbody></table></div><p class="muted">Modelo didático: sem expiração de tabelas, perdas ou respostas de aplicação. A solicitação ARP usa FF:FF:FF:FF:FF:FF; o flooding de unicast desconhecido não altera o MAC de destino. Os hosts não envolvidos não são modelados aprendendo ARP passivamente.</p>`;
 holder.querySelector('#hubMode').onclick=()=>{if(mode!=='hub')reset('hub')};holder.querySelector('#switchMode').onclick=()=>{if(mode!=='switch')reset('switch')};holder.querySelector('#resetLab').onclick=()=>reset(mode);
 holder.querySelector('#protocol').onchange=e=>{protocol=e.target.value;if(dst==='broadcast'&&protocol==='arp')dst=nodes.find(n=>n!==src);status='Modo alterado; tabelas preservadas.';draw()};
 holder.querySelector('#src').onchange=e=>{src=e.target.value;if(src===dst)dst=nodes.find(n=>n!==src);draw()};holder.querySelector('#dst').onchange=e=>{dst=e.target.value;draw()};holder.querySelector('#send').onclick=send;
 }
 async function transmit(from,to,kind,label){
 status=`${kind}: PC ${from} envia ${to==='broadcast'?'em broadcast': 'para PC '+to}.`;draw(movingFrame(reverse(from),0,'#e89a28',label),{[from]:'Enviando'});await pause(1200);if(!holder.isConnected)return false;
 const fresh=mode==='switch'&&!mac[from];learn(from);
 const out=mode==='hub'||to==='broadcast'||!mac[to]?nodes.filter(n=>n!==from):[to];
 const action=mode==='hub'?'Repetição':to==='broadcast'?'Broadcast':out.length>1?'Flooding unicast':'Unicast conhecido';
 status=(mode==='switch'?(fresh?'Novo MAC aprendido: ':'MAC já conhecido: ')+'PC '+from+'. ':'')+kind+' · '+action+'.';
 draw(out.map(n=>movingFrame(path(n),0,to==='broadcast'||n===to?'#32d399':'#e89a28',label)).join(''),{[from]:'Origem'});await pause(1200);if(!holder.isConnected)return false;
 history.push({from,to,kind,out,action});draw('',Object.fromEntries(out.map(n=>[n,to==='broadcast'?'Recebe broadcast':n===to?'Recebe':'Descarta'])));return true;
 }
 async function send(){if(busy)return;busy=true;const a=src,b=dst;
 try{if(protocol==='arp'){
 if(!arp[a]?.[b]){if(!await transmit(a,'broadcast','ARP: solicitação','ARP?'))return;remember(b,a);status=`PC ${b} reconhece seu IPv4 e responde em unicast.`;draw();await pause(650);if(!holder.isConnected)return;if(!await transmit(b,a,'ARP: resposta','ARP!'))return;remember(a,b);status=`ARP concluído: PC ${a} conhece o MAC de PC ${b}.`;draw();await pause(650);}
 else{status=`Cache ARP de PC ${a} já contém PC ${b}: não é necessário novo broadcast.`;draw();await pause(800);}
 if(!holder.isConnected)return;if(!await transmit(a,b,'Dados Ethernet','D'))return;status=`Comunicação concluída: dados de PC ${a} entregues a PC ${b}.`;
 }else{if(!await transmit(a,b,'Quadro Ethernet','Q'))return;status+=' Quadro entregue; nenhuma resposta automática neste modo.';}}
 finally{busy=false;draw();}}
 function reset(m){mode=m;mac={};arp={};history=[];lastLearned=null;status='Tabelas e histórico limpos.';draw();}draw();
}
function setupFirewall(){
 const holder=$('#firewallLab'); let dest='A',busy=false,result='';
 function draw(){const allowed=dest==='A';holder.innerHTML=`<div class="eyebrow">DEMONSTRAÇÃO ANIMADA</div><h2>Firewall em linha: permitir ou bloquear</h2><p>Um cliente tenta acessar HTTPS (TCP/443). O firewall possui interfaces de entrada e saída. A regra permite o servidor A e descarta o tráfego para B.</p><div class="table-scroll"><table><thead><tr><th>Destino</th><th>Serviço</th><th>Regra</th></tr></thead><tbody><tr><td>192.168.10.10 (A)</td><td>TCP/443</td><td>PERMITIR</td></tr><tr><td>192.168.10.20 (B)</td><td>TCP/443</td><td>DESCARTAR</td></tr></tbody></table></div><svg viewBox="0 0 660 270" role="img" aria-label="Cliente, firewall com duas interfaces, switch e dois servidores"><path d="M100 130 H220 M350 130 H435 M485 130 L550 60 M485 130 L550 200" class="networkline" fill="none"/><rect x="12" y="103" width="88" height="54" rx="10" class="node"/><text x="56" y="135" class="label" text-anchor="middle">Cliente</text><rect x="220" y="90" width="130" height="80" rx="12" class="node"/><text x="285" y="120" class="label" text-anchor="middle">Firewall</text><text x="285" y="143" class="small-label label" text-anchor="middle">Avalia regra</text><text x="192" y="113" class="small-label label" text-anchor="middle">Entrada</text><text x="380" y="113" class="small-label label" text-anchor="middle">Saída</text><rect x="435" y="108" width="60" height="44" rx="7" class="node"/><text x="465" y="135" class="small-label label" text-anchor="middle">Switch</text>${['A','B'].map((n,i)=>`<rect x="550" y="${i?176:36}" width="100" height="48" rx="8" class="node"/><text x="600" y="${i?205:65}" class="label" text-anchor="middle">Servidor ${n}</text>`).join('')}${busy?movingFrame('M100 130 H285',0,'#e89a28','IP')+(allowed?movingFrame('M285 130 H465 L600 60',1.2,'#32d399','IP'):`<g opacity="0"><circle cx="285" cy="190" r="17" fill="#dc2626"/><text x="285" y="197" text-anchor="middle" fill="white" font-size="21">×</text><set attributeName="opacity" to="1" begin="1.15s"/></g>`):''}</svg><div class="toolbar"><button id="fwA" class="${dest==='A'?'selected':''}" ${busy?'disabled':''}>Destino A</button><button id="fwB" class="${dest==='B'?'selected':''}" ${busy?'disabled':''}>Destino B</button><button id="fwSend" class="primary" ${busy?'disabled':''}>Enviar pacote</button><button id="fwBoth" ${busy?'disabled':''}>Demonstrar A e B</button></div><p class="feedback" role="status">${busy?'Pacote em trânsito e análise…':result||'Escolha um destino e envie o pacote.'}</p><p class="muted">Modelo simplificado. O firewall em linha decide e o switch posterior encaminha quadros. Não se simula resposta TCP, NAT nem inspeção de estado.</p>`;$('#fwA').onclick=()=>{dest='A';result='';draw()};$('#fwB').onclick=()=>{dest='B';result='';draw()};$('#fwSend').onclick=()=>send();$('#fwBoth').onclick=()=>{dest='A';send(()=>{dest='B';send()})};}
 function send(next){busy=true;draw();setTimeout(()=>{busy=false;result=dest==='A'?'PERMITIDO: o pacote saiu pela segunda interface e chegou ao servidor A.':'BLOQUEADO: o pacote foi descartado no firewall e não chegou ao servidor B.';if(holder.isConnected){draw();if(next)setTimeout(()=>{if(holder.isConnected&&!busy)next()},1200)}},2500)}draw();
}
function render() {
  const route = location.hash.slice(1) || 'home';
  const l = lessons.find((item) => item.id === route);
  nav(route);

  if (route === 'networks') {
    $('#main').innerHTML = networks();
  } else if (route === 'devices') {
    $('#main').innerHTML = devices();
  } else if (route === 'lab') {
    $('#main').innerHTML = '<h1>Laboratórios</h1><div id="lab" class="card lab"></div>';
  } else if (l) {
    $('#main').innerHTML = lesson(l);
  } else {
    $('#main').innerHTML = home();
  }

  if (route === 'lab') setupLab('switch');
  if (l?.lab) setupLab(l.id === 'hub' ? 'hub' : 'switch');
  if(l?.id==='firewall') setupFirewall();
  if (l) {
    setupQuizHandlers(l.id);
    $('#complete').onclick = () => {
      if (!lessonDone(l.id)) {
        completed.push(l.id);
        store.set('da-completed', completed);
      }
      $('#complete').textContent = '✓ Aula concluída';
    };
  }

  if ($('#search')) {
    $('#search').oninput = (e) => {
      const q = e.target.value
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
      const filtered = lessons.filter((lessonItem) => {
        const text = [
          lessonItem.title,
          lessonItem.intro,
          ...(lessonItem.sections || []).map((s) => `${s.title} ${s.text}`),
          ...(lessonItem.quizzes || []).map((question) => question.q)
        ]
          .join(' ')
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '');
        return text.includes(q);
      });
      $('#results').innerHTML = lessonLinks(filtered);
    };
  }

  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('./sw.js').catch(console.warn);
}

let installEvent;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  installEvent = e;
  $('#install').hidden = false;
});

$('#install').onclick = async () => {
  if (installEvent) {
    await installEvent.prompt();
    installEvent = null;
    $('#install').hidden = true;
  }
};
