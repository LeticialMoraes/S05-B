# S05 → Interface Homem-Máquina

Repositório contendo o projeto desenvolvido durante a disciplina **S05 — Interface Homem-Máquina** do Instituto Nacional de Telecomunicações (Inatel).

É um protótipo de **dashboard acadêmico** para alunos do Inatel, feito com HTML, CSS e JavaScript puros, sem frameworks.

---

## Tecnologias

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-1572B6?logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-323330?logo=javascript&logoColor=F7DF1E)

## Funcionalidades

- Carrossel com as aulas: horário, local, prova, frequência e nota
- Três temas visuais: Inatel, Limão e Dark
- Canal de dúvidas por disciplina, com formulário para enviar perguntas
- Área de materiais com pré-visualização

Os dados são de exemplo e as aulas são carregadas de um arquivo JSON.

## Estrutura do repositório

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Estrutura da página |
| `styles_componente.css` | Estilos |
| `script_component.js` | Interações, temas e carregamento dos dados |
| `aulas.json` | Dados das aulas |

## Como rodar

A página lê o arquivo JSON, por isso precisa de um servidor local:

```bash
git clone https://github.com/LeticialMoraes/S05-B.git
cd S05-B
python -m http.server 8000
```

Depois acesse `http://localhost:8000`.
