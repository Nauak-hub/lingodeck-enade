<div align="center">

# 📚 LingoDeck ENADE

### Um jeito mais organizado de estudar Computação

**Plataforma educacional em desenvolvimento para revisão de conteúdos, flashcards e simulados voltados à preparação para o ENADE de Computação.**

![Status](https://img.shields.io/badge/status-em%20desenvolvimento-blue)
![Versão](https://img.shields.io/badge/vers%C3%A3o-0.1.0-informational)
![HTML5](https://img.shields.io/badge/HTML5-estrutura-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-estilos-1572B6?logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-interatividade-F7DF1E?logo=javascript&logoColor=black)

</div>

---

## 🎯 Sobre o projeto

O **LingoDeck ENADE** é um sistema tutor educacional projetado para ajudar estudantes da área de Computação a organizar suas revisões, praticar questões e identificar dificuldades ao longo da preparação para o Exame Nacional de Desempenho dos Estudantes (ENADE).

O projeto começou como uma atividade de **Interação Humano-Computador (IHC)** e será desenvolvido de forma incremental, com atenção a usabilidade, acessibilidade, feedback claro e testes com usuários.

> **Importante:** esta é uma versão demonstrativa (v0.1.0). O LingoDeck ENADE é um projeto independente e **não possui vínculo oficial com o INEP ou o ENADE**. As questões disponíveis são exemplos didáticos, não questões oficiais do exame.

## ✨ Funcionalidades da versão atual

- **Painel de estudos:** acesso aos conteúdos e visão inicial do progresso.
- **Módulos de Computação:** navegação por áreas de conhecimento.
- **Flashcards interativos:** animação para virar o cartão e revelar a resposta.
- **Autoavaliação:** classificação da lembrança como *Errei*, *Difícil*, *Bom* ou *Fácil*.
- **Simulado demonstrativo:** cinco questões de exemplo, com correção comentada.
- **Revisão de erros:** possibilidade de retomar assuntos respondidos incorretamente.
- **Acompanhamento do desempenho:** histórico básico salvo neste navegador.
- **Biblioteca demonstrativa:** interface ilustrativa, ainda sem compartilhamento real entre usuários.

A aplicação usa o `localStorage` do navegador. **Não há contas, sincronização entre dispositivos ou banco de dados remoto nesta versão.** A lógica de avaliação dos cartões é demonstrativa; o agendamento completo de repetição espaçada faz parte das próximas etapas.

## 🖥️ Como executar

Não é preciso instalar Python, Tesseract ou um servidor para usar a versão atual.

1. Baixe o repositório em **Code → Download ZIP**.
2. Extraia os arquivos.
3. Abra o arquivo `index.html` no navegador.
4. Explore o painel, os flashcards e o simulado.

### Publicar pelo GitHub Pages

No repositório, abra **Settings → Pages** e configure:

- **Source:** Deploy from a branch
- **Branch:** `main`
- **Folder:** `/(root)`

O arquivo `index.html` deve estar na **raiz do repositório**. Após a publicação, o GitHub informará o endereço público do site na seção Pages.

## 🧩 Prototipação e IHC

A elaboração da interface considera necessidades levantadas na modelagem de usuários e nos cenários de uso: plano de estudo organizado, simulados com feedback explicativo, navegação intuitiva e redução de elementos desnecessários.

As entregas acadêmicas incluem personas, cenários de uso, análise hierárquica de tarefas (HTA), storyboards e wireframes. Os materiais de design estão organizados em [`docs/design/`](docs/design/).

**Exemplo de wireframes do projeto:**

![Wireframes do painel, conteúdos e estudo](docs/design/wireframes/wireframes_1_painel_conteudos_estudo.png)

*Fonte: Elaborado pelos autores (2026).*

## 🛠️ Tecnologias

| Tecnologia | Utilização |
| --- | --- |
| HTML5 | Estrutura das telas |
| CSS3 | Layout responsivo e componentes visuais |
| JavaScript | Interações, flashcards e simulados |
| localStorage | Armazenamento local e demonstrativo do progresso |
| Node.js (opcional) | Execução dos testes automatizados de lógica |

## 🧪 Testes

Se tiver Node.js instalado, execute na raiz do repositório:

```bash
node tests/test_logic.js
```

Esses testes verificam regras de lógica, **não substituem** testes de usabilidade, navegação real no navegador ou avaliação heurística.

## 🗺️ Planejamento do desenvolvimento

| Versão | Objetivo | Situação |
| --- | --- | --- |
| **v0.1.0** | Protótipo navegável com flashcards, simulado e painel | ✅ Base preparada |
| **v0.2.0** | Organização de dados e funcionalidades de estudo reais | 📋 Planejado |
| **v0.3.0** | Repetição espaçada completa e revisões recomendadas | 📋 Planejado |
| **v0.4.0** | Usuários, biblioteca compartilhada e rankings | 📋 Planejado |
| **v1.0.0** | Aplicação validada, documentada e pronta para lançamento | 📋 Planejado |

Consulte o [plano de evolução](docs/PLANO_DE_EVOLUCAO.md) e o [histórico de alterações](CHANGELOG.md).

## 📁 Estrutura do repositório

```text
lingodeck-enade/
├── index.html                  # Protótipo web
├── README.md                   # Documentação inicial
├── CHANGELOG.md                # Histórico de alterações
├── tests/
│   └── test_logic.js           # Testes de lógica
└── docs/
    ├── PLANO_DE_EVOLUCAO.md    # Planejamento das versões
    └── design/
        ├── storyboards/
        └── wireframes/
```
##  Creditos

- ARIEL ANDRADE CRUZ
- DANIEL SANTOS LIMA
- HUGO REIS SANTANA
- JOSE AGNALDO DOS SANTOS NETO
- KAUAN GUTIERREZ SANTOS ESTACIO
  
## 🔒 Privacidade e limitações

- Os dados de progresso permanecem no navegador usado. Apagar os dados do site pode removê-los.
- As avaliações de usuários e as entrevistas do projeto acadêmico não devem ser publicadas com informações pessoais.
- O compartilhamento comunitário e a sincronização ainda **não estão implementados**.
- A publicação de um repositório não implica, por si só, autorização irrestrita de reutilização do código. Uma licença poderá ser definida posteriormente.

---

<div align="center">

**LingoDeck ENADE** · Projeto acadêmico de IHC em evolução contínua · 2026

</div>
