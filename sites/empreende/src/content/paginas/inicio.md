---
titulo: 'Sampa Empreende'
descricao: 'Programas e serviços gratuitos da ADE SAMPA de apoio ao micro e pequeno empreendedor: atendimento, cursos, orientação empresarial e acesso a crédito.'

hero:
  etiqueta: 'Empreendedorismo em São Paulo'
  titulo: 'Sampa Empreende'
  texto: 'Reúne programas e serviços gratuitos de apoio ao micro e pequeno empreendedor como atendimento, cursos, capacitações, apoio técnico para a gestão de negócios e acesso a linhas de crédito com taxas de juros reduzidas para fortalecer o desenvolvimento econômico.'

# Submenu (Figma: duas linhas abaixo do menu). link vazio = pendente.
# Quando cada seção for montada, o link vira a âncora dela (ex.: '#atendimento').
submenu:
  - { rotulo: 'Atendimento ao empreendedor', link: '#atendimento' }
  - { rotulo: 'Orientação empresarial', link: '#orientacao' }
  - { rotulo: 'Curso fábrica de negócios', link: '#curso-fabrica' }
  - { rotulo: 'Curso de gestão de negócios', link: '#curso-gestao' }
  - { rotulo: 'Linhas de crédito', link: '#credito' }
  - { rotulo: 'Educação financeira', link: '#educacao-financeira' }
  - { rotulo: 'Consultoria em gestão financeira', link: '#consultoria' }

# Faixa azul abaixo do topo.
apoio:
  titulo: 'Apoio ao empreendedor'
  texto: 'Orientação e acompanhamento personalizado e direcionado para a necessidade de cada negócio.'

# Seção com os 3 cartões de foto.
atendimento:
  etiqueta: 'Suporte completo'
  titulo: 'Atendimento ao empreendedor'
  texto: 'Orientações feitas por analistas de negócio sobre formalização como MEI, emissão de notas fiscais, consultas de registros como CCMEI, CCM, CNPJ, acesso a programas municipais, entre outros.'
  cards:
    - titulo: 'Atendimento remoto'
      texto: 'Receba orientação sem sair de casa ou do trabalho. O atendimento ocorre via e-mail, por meio de contato com a equipe do Sampa Empreende.'
      imagem: ../../assets/fotos/atendimento-remoto.jpg
      imagemAlt: 'Analista de negócios com fone de ouvido sorri em frente ao computador, num escritório.'
      email: 'atendimento@adesampa.com.br' # só texto, sem link
    - titulo: 'Atendimento porta a porta'
      texto: 'Nossos analistas de negócios vão até o endereço do empreendimento para tirar dúvidas, orientar e identificar oportunidades de melhorias na gestão.'
      imagem: ../../assets/fotos/atendimento-porta-a-porta.jpg
      imagemAlt: 'Analista de negócios mostra um tablet a uma empreendedora dentro de uma loja de roupas.'
      email: 'atendimento@adesampa.com.br' # só texto, sem link
    - titulo: 'Atendimento presencial'
      texto: 'Estamos presentes em mais de 50 postos distribuídos em unidades dos Descomplicas, Cates, subprefeituras e Teias, coworkings públicos.'
      imagem: ../../assets/fotos/atendimento-presencial.jpg
      imagemAlt: 'Analista de negócios atende um empreendedor sorridente em um posto de atendimento.'
      botao: { texto: 'Confira os pontos de atendimento', link: '' } # TODO-LINK: página com os pontos de atendimento
  aviso:
    destaque: 'Atenção!'
    texto: 'Os analistas de negócios do Sampa Empreende sempre estão de uniforme e crachá.'

# Texto à esquerda + cartão branco com itens à direita. Trechos entre **asteriscos** ficam em negrito.
# Ícones disponíveis: atendimento-personalizado, acompanhamento-periodico, visitas-no-local,
# profissionais-cfp, encontros-mensais, gestao-na-pratica, planilhas.
orientacao:
  etiqueta: 'Apoio integral'
  titulo: 'Orientação empresarial'
  texto: 'Nossos analistas de negócios oferecem suporte em áreas como **gestão do negócio, finanças, vendas, marketing e acesso a crédito**. O objetivo é ajudar você, empreendedor, a identificar desafios, aprimorar processos e adotar práticas que favoreçam a saúde financeira e o crescimento da sua empresa.'
  botao: { texto: 'Inscreva-se pelo formulário', link: '' } # TODO-LINK: formulário de inscrição
  itens:
    - icone: atendimento-personalizado
      titulo: 'Atendimento personalizado:'
      texto: 'Cada negócio recebe orientações de acordo com suas necessidades. A equipe apresenta alternativas e recomenda ações para melhorar a gestão e ampliar a competitividade.'
    - icone: acompanhamento-periodico
      titulo: 'Acompanhamento periódico:'
      texto: 'Visitamos seu empreendimento em diferentes etapas do atendimento para acompanhar a evolução do negócio, avaliar os resultados e indicar novos caminhos.'
    - icone: visitas-no-local
      titulo: 'Visitas no local:'
      texto: 'Oferecemos suporte presencial para auxiliar na aplicação de melhorias na rotina, na organização e na gestão.'

# Faixa azul-escura antes dos cursos.
cursosFaixa:
  titulo: 'Cursos'
  texto: 'Formações gratuitas para quem deseja empreender do zero, aprimorar a gestão ou desenvolver novas habilidades.'

# Cada curso vira um bloco com foto (fundo branco e azul-claro alternados).
# status.cor: verde (inscrições abertas) ou amarelo (em breve). Nos itens, *asteriscos* = itálico.
# imagemFoco: parte da foto que aparece quando ela é cortada (centro ou baixo).
cursos:
  - id: curso-fabrica
    status: { texto: 'Inscrições abertas', cor: verde }
    titulo: 'Curso fábrica de negócios'
    texto: 'Curso de empreendedorismo do zero, que ensina a criar e gerir negócios, voltado para quem deseja tirar uma ideia do papel ou fortalecer o seu empreendimento.'
    itens:
      - 'Turmas em várias regiões da cidade'
      - 'Apostila de exercícios'
      - 'Acompanhamento e suporte inicial'
      - 'Kit lanche em todas as aulas'
    botao: { texto: 'Saiba mais e inscreva-se', link: '' } # TODO-LINK: página/inscrição do Curso fábrica de negócios
    imagem: ../../assets/fotos/curso-fabrica-de-negocios.jpg
    imagemAlt: 'Professora sorridente conversa com uma aluna numa sala de aula; ao fundo, um aluno faz anotações.'
  - id: curso-gestao
    status: { texto: 'Novas turmas em janeiro', cor: amarelo }
    titulo: 'Curso de gestão de negócios'
    texto: 'Curso para quem já empreende e quer profissionalizar seu negócio. Com metodologia prática, aborda temas como planejamento, vendas, finanças, comunicação, inteligência artificial e proteção jurídica.'
    itens:
      - 'Turmas em várias regiões da cidade'
      - 'Apostila de exercícios'
      - 'Duas mentorias coletivas'
      - '*Coffee break* na 1ª e última aula'
    botao: { texto: 'Saiba mais e inscreva-se', link: '' } # TODO-LINK: página/inscrição do Curso de gestão de negócios
    imagem: ../../assets/fotos/curso-gestao-de-negocios.jpg
    imagemAlt: 'Empreendedora sorridente segura livros diante de uma estante.'
    imagemFoco: baixo

# Faixa azul-escura antes dos programas de finanças. **Asteriscos duplos** = negrito.
financasFaixa:
  titulo: 'Finanças'
  texto: 'Confira nossos parceiros nos programas **Linhas de crédito**, **Educação financeira** e **Consultoria em gestão financeira** do Sampa Empreende.'

# Texto à esquerda + foto à direita.
credito:
  etiqueta: 'Apoio financeiro'
  titulo: 'Linhas de crédito'
  texto: 'Iniciativas que facilitam o acesso de empreendedores informais, MEIs, micro e pequenas empresas a linhas de crédito e financiamento com taxas de juros reduzidas e condições especiais, além de orientação para identificar as melhores opções financeiras, entender os requisitos e reunir a documentação necessária.'
  botao: { texto: 'Conheça o programa', link: '' } # TODO-LINK: página do programa Linhas de crédito
  imagem: ../../assets/fotos/linhas-de-credito.jpg
  imagemAlt: 'Empreendedora sorridente aperta a mão de um gerente numa agência bancária.'

# Texto à esquerda + cartão azul-claro com itens de ícone à direita. No título, \n = quebra de linha.
consultoria:
  etiqueta: 'Individual e personalizada'
  titulo: "Consultoria em\ngestão financeira"
  texto: 'Um programa que apoia micro e pequenos empreendedores na organização financeira e na construção de estratégias sustentáveis para o futuro de seus negócios.'
  botao: { texto: 'Saiba mais e inscreva-se', link: '' } # TODO-LINK: inscrição na Consultoria em gestão financeira
  itens:
    - { icone: profissionais-cfp, titulo: 'Orientações com profissionais CFP®' }
    - { icone: encontros-mensais, titulo: 'Encontros mensais nos Teias' }
    - { icone: gestao-na-pratica, titulo: 'Gestão financeira na prática' }
    - { icone: planilhas, titulo: 'Acesso às planilhas de gestão financeira' }

# Texto à esquerda + cartões azuis das plataformas à direita.
educacao:
  etiqueta: 'Trilhas de qualificação'
  titulo: 'Educação financeira'
  texto: 'O Sampa Empreende oferece acesso a plataformas online com conteúdos exclusivos para o desenvolvimento do seu negócio.'
  plataformas:
    - nome: 'Meu Bolso em Dia'
      texto: 'Uma ferramenta gamificada e gratuita que usa inteligência artificial para oferecer cursos personalizados, baseados no Índice de Saúde Financeira de cada usuário.'
      botao: { texto: 'Acesse', link: '' } # TODO-LINK: endereço do Meu Bolso em Dia
---
