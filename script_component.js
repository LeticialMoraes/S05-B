function openMenu() {
  // Verificar qual menu está visível
  const menuDashboard = document.getElementById("menu_aba");
  const menuCanal = document.getElementById("menu_aba_canal");
  
  if (menuCanal && menuCanal.parentElement.style.display !== 'none') {
    menuCanal.style.display = "block";
  } else if (menuDashboard) {
    menuDashboard.style.display = "block";
  }
}

function closeMenu() {
  // Fechar ambos os menus
  const menuDashboard = document.getElementById("menu_aba");
  const menuCanal = document.getElementById("menu_aba_canal");
  
  if (menuDashboard) {
    menuDashboard.style.display = "none";
  }
  if (menuCanal) {
    menuCanal.style.display = "none";
  }
}

function temaLim() {
    document.documentElement.style.setProperty('--cor-click', '#38184C');
    document.documentElement.style.setProperty('--cor-sombra', '#9b0a59');
    document.documentElement.style.setProperty('--cor-text', 'black');
    document.documentElement.style.setProperty('--cor-back1', '#CEF09D');
    document.documentElement.style.setProperty('--cor-back2', '#4f6a93');
    document.documentElement.style.setProperty('--md-sys-color-primary', '#38184C');
}

function temaInatel() {
    document.documentElement.style.setProperty('--cor-click', '#126ae2');
    document.documentElement.style.setProperty('--cor-sombra', '#0a599b');
    document.documentElement.style.setProperty('--cor-text', 'black');
    document.documentElement.style.setProperty('--cor-back1', '#edf2f4');
    document.documentElement.style.setProperty('--cor-back2', '#6a937a');
    document.documentElement.style.setProperty('--md-sys-color-primary', '#126ae2');
  
}

function temaDark() {
    const cores = {
        '--cor-click': '#CEF09D',
        '--cor-sombra': '#9b0a59',
        '--cor-text': 'black',
        '--cor-back1': '#38184C',
        '--cor-back2': '#4f6a93',
        '--md-sys-color-primary': '#CEF09D'
    };

    for (const [variavel, valor] of Object.entries(cores)) {
        document.documentElement.style.setProperty(variavel, valor);
    }
}


// Dados das disciplinas e materiais
let disciplinas = [];
let disciplinasCarregadas = false;

// Função para obter ícone baseado no código da disciplina
function obterIconeDisciplina(nomeDisciplina) {
  const nome = nomeDisciplina.toLowerCase();
  if (nome.includes('interface') || nome.includes('homem-máquina') || nome.startsWith('s05')) return 'computer';
  if (nome.includes('circuito') || nome.includes('elétrico') || nome.startsWith('e01')) return 'bolt';
  if (nome.includes('álgebra') || nome.includes('geometria') || nome.startsWith('m02')) return 'calculate';
  if (nome.includes('banco') || nome.includes('dados') || nome.includes('bd')) return 'storage';
  if (nome.includes('algoritmo') || nome.includes('lógica')) return 'code';
  if (nome.includes('física') || nome.startsWith('f')) return 'science';
  if (nome.includes('química') || nome.startsWith('q')) return 'beaker';
  return 'school';
}

function obterProfessor(nomeDisciplina) {
  const professores = {
    'S05 - Interface Homem-máquina': 'Raphael Cardoso Mota Pereira',
    'E01 - Circuitos Elétricos em Corrente Contínua': 'Antonio Alves',
    'M02 - Álgebra e Geometria Analítica': 'Edson Josias'
  };
  
  return professores[nomeDisciplina] || `Professor(a) - ${nomeDisciplina.split(' - ')[0]}`;
}

async function carregarDisciplinas() {
  if (disciplinasCarregadas) return;
  
  try {
    const response = await fetch('aulas.json');
    const aulas = await response.json();
    
    // Converter aulas em disciplinas únicas
    const disciplinasMap = new Map();
    aulas.forEach(aula => {
      if (!disciplinasMap.has(aula.disciplina)) {
        const id = aula.disciplina.toLowerCase()
          .replace(/\s+/g, '-')
          .replace(/[^a-z0-9-]/g, '')
          .substring(0, 20);
        
        disciplinasMap.set(aula.disciplina, {
          id: id,
          nome: aula.disciplina,
          professor: obterProfessor(aula.disciplina),
          icon: obterIconeDisciplina(aula.disciplina)
        });
      }
    });
    
    disciplinas = Array.from(disciplinasMap.values());
    disciplinasCarregadas = true;
  } catch (error) {
    console.error('Erro ao carregar disciplinas:', error);
    // Fallback para disciplinas padrão se houver erro
    disciplinas = [
      { id: 's05', nome: 'S05 - Interface Homem-máquina', professor: 'Raphael Cardoso Mota Pereira', icon: 'computer' },
      { id: 'e01', nome: 'E01 - Circuitos Elétricos em Corrente Contínua', professor: 'Antonio Alves', icon: 'bolt' },
      { id: 'm02', nome: 'M02 - Álgebra e Geometria Analítica', professor: 'Edson Josias', icon: 'calculate' }
    ];
  }
}

const materiaisApoio = [
  { id: 1, disciplinaNome: 'S05 - Interface Homem-máquina', titulo: 'Guia de Design de Interfaces', tipo: 'PDF', descricao: 'Princípios fundamentais de UX/UI', link: '#' },
  { id: 2, disciplinaNome: 'S05 - Interface Homem-máquina', titulo: 'Vídeo: Prototipagem Figma', tipo: 'Vídeo', descricao: 'Tutorial completo de prototipagem', link: '#' },
  { id: 3, disciplinaNome: 'E01 - Circuitos Elétricos em Corrente Contínua', titulo: 'Exercícios Resolvidos - Circuitos', tipo: 'PDF', descricao: 'Lista com gabarito comentado', link: '#' },
  { id: 4, disciplinaNome: 'M02 - Álgebra e Geometria Analítica', titulo: 'Mapa Mental: Álgebra Linear', tipo: 'Imagem', descricao: 'Resumo visual dos conceitos', link: '#' }
];

let duvidas = [
  {
    id: 1,
    disciplinaNome: 'S05 - Interface Homem-máquina',
    assunto: 'Dúvida sobre acessibilidade',
    descricao: 'Como implementar contraste adequado para daltonismo?',
    status: 'respondida',
    resposta: 'Use ferramentas como WebAIM Contrast Checker e teste com simuladores de daltonismo.',
    data: 'há 2 horas',
    util: null
  },
  {
    id: 2,
    disciplinaNome: 'E01 - Circuitos Elétricos em Corrente Contínua',
    assunto: 'Cálculo de resistência equivalente',
    descricao: 'Não entendi como calcular em circuitos paralelos',
    status: 'pendente',
    resposta: '',
    data: 'há 30 minutos',
    util: null
  }
];

let disciplinaSelecionada = null;

async function abrirCanalDuvidas() {
  await carregarDisciplinas();
  
  // Fechar o menu se estiver aberto
  closeMenu();
  
  // Esconder o conteúdo principal do dashboard
  const mainOriginal = document.querySelector('main');
  if (mainOriginal) {
    mainOriginal.style.display = 'none';
  }
  
  // Esconder o header original
  const headerOriginal = document.getElementById('head');
  if (headerOriginal) {
    headerOriginal.style.display = 'none';
  }
  
  // Esconder o menu original do dashboard
  const menuOriginal = document.getElementById('menu_aba');
  if (menuOriginal) {
    menuOriginal.style.display = 'none';
  }
  
  // Mostrar o Canal de Dúvidas
  const canalContainer = document.getElementById('canal-duvidas-container');
  if (canalContainer) {
    canalContainer.style.display = 'block';
    renderizarDisciplinas();
    temaInatel();
  }
}

function voltarDashboard() {
  // Se estiver dentro de uma matéria, volta para a seleção de disciplinas
  if (disciplinaSelecionada) {
    voltarSelecao();
  } else {
    // Volta para o dashboard original
    const mainOriginal = document.querySelector('main');
    if (mainOriginal) {
      mainOriginal.style.display = 'block';
    }
    
    const headerOriginal = document.getElementById('head');
    if (headerOriginal) {
      headerOriginal.style.display = 'block';
    }
    
    const canalContainer = document.getElementById('canal-duvidas-container');
    if (canalContainer) {
      canalContainer.style.display = 'none';
    }
  }
}

function renderizarDisciplinas() {
  const grid = document.getElementById('disciplinasGrid');
  if (!grid) return;
  
  grid.innerHTML = disciplinas.map(d => `
    <div class="card-disciplina" onclick="selecionarDisciplina('${d.id}')">
      <div class="disciplina-icon">
        <span class="material-symbols-outlined">${d.icon}</span>
      </div>
      <h3>${d.nome}</h3>
      <p>${d.professor}</p>
    </div>
  `).join('');
}

function selecionarDisciplina(id) {
  disciplinaSelecionada = disciplinas.find(d => d.id === id);
  if (!disciplinaSelecionada) return;
  
  document.getElementById('disciplinasGrid').style.display = 'none';
  document.getElementById('conteudoDisciplina').style.display = 'block';
  document.getElementById('disciplinaNomeSelecionada').textContent = disciplinaSelecionada.nome;
  document.getElementById('disciplinaProfessor').textContent = disciplinaSelecionada.professor;
  
  // Mostrar a seção de dúvidas
  document.getElementById('conteudoDuvidas').style.display = 'block';
  
  // Mostrar a seção de materiais
  document.getElementById('conteudoMateriais').style.display = 'block';
  
  renderizarDuvidas();
  renderizarMateriais();
}

function voltarSelecao() {
  disciplinaSelecionada = null;
  document.getElementById('disciplinasGrid').style.display = 'grid';
  document.getElementById('conteudoDisciplina').style.display = 'none';
}


function renderizarDuvidas() {
  if (!disciplinaSelecionada) return;
  const lista = document.getElementById('duvidasLista');
  if (!lista) return;
  
  const duvidasDisciplina = duvidas.filter(d => d.disciplinaNome === disciplinaSelecionada.nome);
  
  if (duvidasDisciplina.length === 0) {
    lista.innerHTML = '<p class="texto-vazio">Você ainda não enviou dúvidas para esta disciplina.</p>';
    return;
  }
  
  lista.innerHTML = duvidasDisciplina.map(d => {
    const badgeClass = d.status === 'respondida' ? 'badge-respondida' : 'badge-pendente';
    const badgeText = d.status === 'respondida' ? 'Respondida' : 'Pendente';
    const respostaHtml = d.status === 'respondida' && d.resposta ? `
      <div class="duvida-resposta">
        <strong>Resposta do Professor:</strong>
        <p>${d.resposta}</p>
      </div>
    ` : '';
    
    return `
      <div class="card-duvida">
        <div class="duvida-header">
          <h4>${d.assunto}</h4>
          <span class="badge ${badgeClass}">${badgeText}</span>
        </div>
        <p class="duvida-descricao">${d.descricao}</p>
        ${respostaHtml}
        <div class="duvida-data">Enviada ${d.data}</div>
      </div>
    `;
  }).join('');
}

function renderizarMateriais() {
  if (!disciplinaSelecionada) return;
  const grid = document.getElementById('materiaisGrid');
  if (!grid) return;
  
  const materiais = materiaisApoio.filter(m => m.disciplinaNome === disciplinaSelecionada.nome);
  
  if (materiais.length === 0) {
    grid.innerHTML = '<p class="texto-vazio">Nenhum material disponível para esta disciplina.</p>';
    return;
  }
  
  grid.innerHTML = materiais.map(m => `
    <div class="card-material">
      <h4>${m.titulo}</h4>
      <p>${m.descricao}</p>
      <button class="btn-acessar" onclick="acessarMaterial(${m.id})">Acessar</button>
    </div>
  `).join('');
}

// Função para acessar material - mostra preview na mesma aba
function acessarMaterial(materialId) {
  const material = materiaisApoio.find(m => m.id === materialId);
  if (!material) return;
  
  abrirPreviewMaterial(material);
}

function abrirPreviewMaterial(material) {
  const modal = document.getElementById('modalPreviewMaterial');
  if (!modal) return;
  
  // Preencher informações do material
  document.getElementById('previewTitulo').textContent = material.titulo;
  document.getElementById('previewDescricao').textContent = material.descricao;
  document.getElementById('previewTipo').textContent = material.tipo;
  
  // Se tiver link, mostrar botão de acesso
  const btnAcessarLink = document.getElementById('btnAcessarLink');
  if (material.link && material.link !== '#') {
    btnAcessarLink.style.display = 'inline-block';
    btnAcessarLink.href = material.link;
  } else {
    btnAcessarLink.style.display = 'none';
  }
  
  // Mostrar modal
  modal.style.display = 'flex';
  
  // Fechar ao clicar fora do modal
  modal.addEventListener('click', function(event) {
    if (event.target === modal) {
      fecharPreviewMaterial();
    }
  });
}

function fecharPreviewMaterial() {
  const modal = document.getElementById('modalPreviewMaterial');
  if (modal) {
    modal.style.display = 'none';
  }
}

// Funções para o formulário de dúvida
function abrirFormularioDuvida() {
  const modal = document.getElementById('modalDuvida');
  if (modal) {
    modal.style.display = 'flex';
    // Limpar formulário
    document.getElementById('formDuvida').reset();
    
    // Fechar ao clicar fora do modal
    modal.addEventListener('click', function(event) {
      if (event.target === modal) {
        fecharFormularioDuvida();
      }
    });
  }
}

function fecharFormularioDuvida() {
  const modal = document.getElementById('modalDuvida');
  if (modal) {
    modal.style.display = 'none';
    // Limpar formulário
    document.getElementById('formDuvida').reset();
  }
}

function enviarDuvida(event) {
  event.preventDefault();
  
  if (!disciplinaSelecionada) {
    alert('Por favor, selecione uma disciplina primeiro.');
    return;
  }
  
  const assunto = document.getElementById('assuntoDuvida').value.trim();
  const descricao = document.getElementById('descricaoDuvida').value.trim();
  
  if (!assunto || !descricao) {
    alert('Por favor, preencha todos os campos.');
    return;
  }
  
  // Criar nova dúvida
  const novaDuvida = {
    id: duvidas.length + 1,
    disciplinaNome: disciplinaSelecionada.nome,
    assunto: assunto,
    descricao: descricao,
    status: 'pendente',
    resposta: '',
    data: 'agora',
    util: null
  };
  
  // Adicionar à lista de dúvidas
  duvidas.push(novaDuvida);
  
  // Fechar modal
  fecharFormularioDuvida();
  
  // Atualizar a lista de dúvidas
  renderizarDuvidas();
  
  // Mostrar mensagem de sucesso
  alert('Sua dúvida foi enviada com sucesso! O professor receberá sua mensagem.');
  
  // Aqui você pode adicionar código para enviar para um servidor/API
  console.log('Dúvida enviada:', novaDuvida);
}






const eventos = [
    {
        id: 1,
        title: 'Semana do Software 2025',
        date: '12/05',
        time: '10:00',
        location: 'Salão de Eventos',
        type: 'tech',
        description: 'Uma semana inteira dedicada à tecnologia e inovação, com palestras, workshops e hackathons.',
        image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800&h=400'
    },
    {
        id: 2,
        title: 'Workshop de IoT',
        date: '12/01',
        time: '08:00',
        location: 'Laboratório CS&I',
        type: 'tech',
        description: 'Workshop prático sobre Internet das Coisas e suas aplicações na indústria 4.0.',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800&h=400'
    },
    {
        id: 3,
        title: 'Festa dos Alunos 2025',
        date: '18/05',
        time: '19:00',
        location: 'Área Esportiva',
        type: 'cultural',
        description: 'Venha comemorar a melhor Festa dos Alunos de todos os tempos!',
        image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=800&h=400'
    },
    {
        id: 4,
        title: 'Feira de Oportunidades',
        date: '04/05',
        time: '10:00',
        location: 'Salão de Eventos',
        type: 'academic',
        description: 'Venha conhecer empresas e projetos com destaque na área da engenharia.',
        image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800&h=400'
    }
];

const carousel = document.querySelector('.carousel');

// Função para criar os cards
function createCards() {
    eventos.forEach(event => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.innerHTML = `
            <img src="${event.image}" alt="${event.title}">
            <div class="info">
                <h3>${event.title}</h3>
                <p>${event.description}</p>
                <p><span class="material-symbols-outlined icon">event</span> ${event.date} às ${event.time} <span class="material-symbols-outlined icon">pin_drop</span> ${event.location}</p>
            </div>
        `;
        carousel.appendChild(card);
    });
}

// Controle do carrossel
let index = 0;
function nextCard() {
    index = (index + 1) % eventos.length;
    updateCarousel();
}

function prevCard() {
    index = (index - 1 + eventos.length) % eventos.length;
    updateCarousel();
}

function updateCarousel() {
    carousel.style.transform = `translateX(-${index * 100}%)`;
}

// Adicionando interatividade
document.getElementById('nextBtn').addEventListener('click', nextCard);
document.getElementById('prevBtn').addEventListener('click', prevCard);

// Auto avanço a cada 5 segundos
setInterval(nextCard, 5000);

// Arrastar no celular
let startX;
carousel.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
});
carousel.addEventListener('touchend', (e) => {
    let endX = e.changedTouches[0].clientX;
    if (startX - endX > 50) nextCard();
    if (endX - startX > 50) prevCard();
});

// Inicializando
createCards();


// Componente Aulas ----------------------------------------------------------------------------------

class AulasComponent extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }); // Cria o Shadow DOM
    this.hoje = this.getHoje(); // Dia atual
  }

  connectedCallback() {
    this.loadData();
  }

  getHoje() {
    const attrDia = this.getAttribute('dia');
    if (attrDia) return attrDia;
    const dias = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'];
    return dias[new Date().getDay()];
  }

  async loadData() {
    try {
      const response = await fetch('aulas.json');
      const aulas = await response.json();
      this.render(aulas);
    } catch (error) {
      console.error('Erro ao carregar os dados das aulas:', error);
      this.render([]);
    }
  }

  render(aulas) {
    const aulasDia = (Array.isArray(aulas) ? aulas : []).filter(a => a.data === 'ter' || a.data === this.hoje);

    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'styles_componente.css';
    this.shadowRoot.appendChild(link);

    this.shadowRoot.innerHTML += `
      <div>
        ${aulasDia.map(a => {
          let provaDisplay = a.prova_alert ? '' : 'display: none;';
          const notaNum = parseFloat(a.nota);
          const corNota = isNaN(notaNum)
            ? '#4caf50'
            : (notaNum < 6 ? '#e53935' : (notaNum >= 6 && notaNum < 8 ? '#fb8c00' : '#2e7d32'));
          return `
            <div class="comp-aula">
              <div class="lable-prova p_lable" style="${provaDisplay}">PROVA: <b>${a.prova}</b></div>
              <div class="titulo_aula">${a.disciplina}</div>
              <p class="p">Local e Horário: <b>${a.local} - ${a.horario}</b></p>
              <div class="lables">
                <div class="lable-frequencia p_lable">FALTAS: <b>${a.frequencia}</b></div>
                <div class="lable-nota p_lable" style="background-color: ${corNota};">CR: <b>${a.nota}</b></div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }
}

// Registrando o componente
customElements.define('aulas-component', AulasComponent);


