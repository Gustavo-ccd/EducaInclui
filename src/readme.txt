========================================================
  EDUCAINCLUI PASCAL — Plataforma de Cursos Online
  Projeto Universitário | Apresentação de 5 minutos
========================================================

--------------------------------------------------------
  ROTEIRO DE APRESENTAÇÃO (5 MINUTOS)
--------------------------------------------------------

[0:00 – 0:30] INTRODUÇÃO
  O EducaInclui Pascal é uma plataforma web de cursos online
  desenvolvida como projeto integrador das disciplinas:
    • AEP (Algoritmos e Estruturas de Programação)
    • FrontEnd
    • APOO (Análise e Projeto Orientado a Objetos)
    • Mentalidade Criativa

  O objetivo foi simular um ambiente real de ensino digital,
  onde um administrador cria cursos e alunos os consomem,
  tudo rodando 100% no navegador, sem nenhum servidor.

[0:30 – 1:30] DEMONSTRAÇÃO — VISÃO DO ADMINISTRADOR
  Abrir: src/pages/courses.html
  → Mostrar o painel de cursos (lista, tópico, número de aulas)
  → Clicar em "Adicionar novo curso": nome, tópico, foto
  → Entrar em "Editar" → gerenciar aulas
  → Adicionar uma aula: nome, descrição, vídeo (.mp4)
  → Adicionar perguntas: tipo Aberta (com gabarito) e Fechada
    (4 alternativas, marcando a correta)

[1:30 – 2:15] DEMONSTRAÇÃO — DASHBOARD
  Abrir: src/pages/adminstrative.html
  → Mostrar os cursos cadastrados aparecendo automaticamente
  → Explicar que os dados ficam no localStorage do navegador

[2:15 – 3:15] DEMONSTRAÇÃO — VISÃO DO ALUNO
  Abrir: src/pages/user.html
  → Mostrar os cursos com foto, tópico e número de aulas
  → Usar a busca e o filtro por tópico
  → Clicar em "Ver curso"

[3:15 – 4:30] DEMONSTRAÇÃO — ASSISTINDO A AULA
  Abrir: src/pages/course-view.html
  → Mostrar o layout 3 colunas: lista de aulas | vídeo | abas
  → Reproduzir o vídeo: em determinados pontos ele PAUSA
    automaticamente e exibe uma pergunta em overlay
  → Mostrar pergunta Fechada: 4 alternativas, feedback de
    acerto/erro com destaque em verde e vermelho
  → Mostrar pergunta Aberta: campo de texto, ao responder
    aparece o gabarito do professor como referência
  → Aba "Perguntas": fila das perguntas liberadas
  → Aba "Anotações": bloco de texto salvo por aula
  → Aba "Gabarito": respostas desbloqueadas após cada
    pergunta aparecer no vídeo

[4:30 – 5:00] ENCERRAMENTO — TECNOLOGIAS USADAS
  Resumir os pontos técnicos (ver seção abaixo) e destacar
  que o projeto funciona sem internet após carregado.

--------------------------------------------------------
  TECNOLOGIAS E CONCEITOS UTILIZADOS
--------------------------------------------------------

LINGUAGENS
  • HTML5          — estrutura de todas as páginas
  • CSS3           — estilização, variáveis CSS, Grid, Flexbox
  • JavaScript     — ES2022+, sem frameworks ou bibliotecas

APIS DO NAVEGADOR
  • localStorage   — persistência de cursos, anotações e progresso
  • IndexedDB      — armazenamento de vídeos e fotos em binário (Blob)
  • Blob URL API   — reprodução de vídeo/imagem a partir de dados locais
  • File API       — leitura de arquivos .mp4 e imagens via <input>

ESTRUTURA DE DADOS (AEP)
  • Fila (Queue — FIFO)
    Implementada com classe JS usando campo privado (#items).
    Usada para controlar a ordem de liberação das perguntas
    conforme o vídeo avança: a primeira pergunta cadastrada
    é a primeira a aparecer para o aluno.

    class Fila {
        #items = [];
        enqueue(item) { this.#items.push(item); }
        dequeue()     { return this.#items.shift(); }
        isEmpty()     { return this.#items.length === 0; }
        get tamanho() { return this.#items.length; }
    }

ARQUITETURA (APOO / FrontEnd)
  • Site 100% estático — funciona via protocolo file://
  • Sem backend, sem banco de dados externo, sem build tools
  • Separação de responsabilidades em módulos JS:
      courses-data.js  → CRUD de cursos via localStorage
      video-store.js   → CRUD de blobs via IndexedDB
  • Páginas separadas por perfil: admin / aluno / landing

LAYOUT E UX (FrontEnd / Mentalidade Criativa)
  • CSS Grid para layout de 3 colunas no player de aula
  • CSS Custom Properties (variáveis) para tema escuro global
  • Design system consistente: surface / accent / border / muted
  • Responsivo com media queries para mobile
  • Overlay de perguntas que pausa o vídeo automaticamente
  • Sistema de abas na sidebar para melhor navegação

--------------------------------------------------------
  ESTRUTURA DE ARQUIVOS
--------------------------------------------------------

  index.html                  → Landing page pública
  src/
    pages/
      adminstrative.html      → Dashboard do administrador
      courses.html            → Gerenciamento de cursos e aulas
      user.html               → Catálogo de cursos do aluno
      course-view.html        → Player de aula com perguntas
    css/
      global.css              → Variáveis e reset global
      landing.css             → Estilos da landing page
      administrative.css      → Estilos do painel admin
      user.css                → Estilos da página do aluno
      course-view.css         → Estilos do player de aula
    js/
      courses-data.js         → Módulo localStorage (cursos)
      video-store.js          → Módulo IndexedDB (vídeos/fotos)
      script.js               → Lógica dos modais da landing
    assets/
      fotos/                  → Imagens estáticas do site

--------------------------------------------------------
  COMO EXECUTAR
--------------------------------------------------------

  Não requer instalação. Basta abrir o arquivo index.html
  diretamente no navegador (Chrome ou Edge recomendados).

  Para a experiência completa:
    1. Abrir index.html
    2. Clicar em "Entrar" → perfil Profissional (admin)
       ou acessar diretamente src/pages/courses.html
    3. Criar um curso com foto e adicionar aulas com vídeo
    4. Acessar src/pages/user.html para visualizar como aluno

========================================================
  Grupo: EducaInclui Pascal
  Disciplinas: AEP | FrontEnd | APOO | Mentalidade Criativa
========================================================
