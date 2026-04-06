# User Stories — Sistema de Streaming (Estilo Netflix)

As histórias de usuário abaixo foram elaboradas seguindo o método **INVEST**:

- **I**ndependent (Independente) — cada história pode ser desenvolvida sem depender de outra
- **N**egotiable (Negociável) — os detalhes podem ser ajustados conforme necessidade
- **V**aluable (Valiosa) — entrega valor real ao usuário ou ao negócio
- **E**stimable (Estimável) — é possível estimar o esforço de desenvolvimento
- **S**mall (Pequena) — pode ser concluída dentro de uma iteração/sprint
- **T**estable (Testável) — possui critérios de aceitação verificáveis

---

## US01 — Cadastro e Autenticação de Usuário

**Como** novo usuário da plataforma,  
**quero** criar uma conta e fazer login com e-mail e senha,  
**para que** eu possa acessar o catálogo de filmes e séries disponíveis.

### Critérios de Aceitação
- [ ] O usuário pode se cadastrar informando nome, e-mail e senha.
- [ ] O sistema valida o formato do e-mail e exige senha com no mínimo 8 caracteres.
- [ ] O usuário recebe um e-mail de confirmação após o cadastro.
- [ ] O usuário pode fazer login com e-mail e senha válidos.
- [ ] Credenciais inválidas exibem mensagem de erro adequada.
- [ ] O usuário pode encerrar sua sessão (logout) a qualquer momento.

### Notas INVEST
| Critério | Atendido? | Justificativa |
|---|---|---|
| Independente | ✅ | Pode ser desenvolvida sem outras funcionalidades do catálogo |
| Negociável | ✅ | Login social (Google/Facebook) pode ser incluído em versão futura |
| Valiosa | ✅ | Sem autenticação, o usuário não acessa nenhum conteúdo |
| Estimável | ✅ | Escopo claro de registro, login e logout |
| Pequena | ✅ | Completa em uma sprint |
| Testável | ✅ | Testes com credenciais válidas e inválidas |

---

## US02 — Busca de Conteúdo

**Como** assinante da plataforma,  
**quero** buscar filmes e séries por título, gênero ou ator,  
**para que** eu encontre rapidamente o conteúdo que desejo assistir.

### Critérios de Aceitação
- [ ] O campo de busca está acessível em todas as páginas da plataforma.
- [ ] Os resultados aparecem em tempo real (a partir de 3 caracteres digitados).
- [ ] É possível filtrar resultados por gênero (ação, comédia, drama, etc.).
- [ ] Quando não há resultados, o sistema exibe a mensagem "Nenhum conteúdo encontrado".
- [ ] Os resultados exibem título, capa e ano de lançamento.

### Notas INVEST
| Critério | Atendido? | Justificativa |
|---|---|---|
| Independente | ✅ | Pode ser desenvolvida independentemente do player de vídeo |
| Negociável | ✅ | Busca por voz ou filtros avançados podem ser negociados para sprints futuras |
| Valiosa | ✅ | Permite ao usuário encontrar conteúdo sem navegar por todo o catálogo |
| Estimável | ✅ | Escopo limitado à pesquisa e exibição de resultados |
| Pequena | ✅ | Completa em uma sprint |
| Testável | ✅ | Testes com termos válidos, inválidos e filtros por gênero |

---

## US03 — Reprodução de Vídeo

**Como** assinante da plataforma,  
**quero** reproduzir filmes e episódios de séries diretamente no navegador,  
**para que** eu assista ao conteúdo sem precisar instalar nenhum aplicativo externo.

### Critérios de Aceitação
- [ ] O vídeo inicia automaticamente ao clicar em "Assistir".
- [ ] O player oferece controles de play, pause, avanço (10s), retrocesso (10s) e volume.
- [ ] O usuário pode selecionar a qualidade do vídeo (480p, 720p, 1080p).
- [ ] É possível ativar e desativar legendas disponíveis.
- [ ] O sistema salva o progresso e retoma da última posição assistida.
- [ ] O player funciona em telas fullscreen.

### Notas INVEST
| Critério | Atendido? | Justificativa |
|---|---|---|
| Independente | ✅ | O player pode ser desenvolvido como módulo isolado |
| Negociável | ✅ | Qualidade adaptativa (HLS) pode ser incluída em iteração futura |
| Valiosa | ✅ | Funcionalidade central da plataforma |
| Estimável | ✅ | Controles do player têm escopo bem definido |
| Pequena | ✅ | Completa em uma sprint com controles básicos |
| Testável | ✅ | Testes de play/pause, qualidade, legendas e retomada de progresso |

---

## US04 — Gerenciamento de Perfis

**Como** assinante com plano familiar,  
**quero** criar e gerenciar até 5 perfis diferentes na minha conta,  
**para que** cada membro da família tenha seu próprio histórico e preferências personalizadas.

### Critérios de Aceitação
- [ ] O assinante pode criar até 5 perfis por conta.
- [ ] Cada perfil possui nome e avatar personalizáveis.
- [ ] É possível criar um perfil infantil com restrição de conteúdo (classificação etária).
- [ ] Cada perfil mantém seu próprio histórico de visualização e lista de favoritos.
- [ ] O assinante pode excluir perfis existentes (exceto o principal).
- [ ] A seleção de perfil é exibida na tela inicial após o login.

### Notas INVEST
| Critério | Atendido? | Justificativa |
|---|---|---|
| Independente | ✅ | Gerenciamento de perfis independe do catálogo e do player |
| Negociável | ✅ | PIN de acesso por perfil pode ser negociado para sprints futuras |
| Valiosa | ✅ | Permite experiências personalizadas para toda a família |
| Estimável | ✅ | CRUD de perfis com escopo claro |
| Pequena | ✅ | Completa em uma sprint |
| Testável | ✅ | Testes de criação, edição, exclusão e isolamento de dados entre perfis |

---

## US05 — Recomendações Personalizadas de Conteúdo

**Como** assinante da plataforma,  
**quero** receber recomendações de filmes e séries baseadas no meu histórico de visualização,  
**para que** eu descubra novos conteúdos alinhados com meus gostos sem precisar procurar manualmente.

### Critérios de Aceitação
- [ ] A tela inicial exibe uma seção "Recomendados para você" com ao menos 10 títulos.
- [ ] As recomendações são atualizadas a cada novo conteúdo assistido (ou ao menos diariamente).
- [ ] O usuário pode marcar um título como "Não tenho interesse" para remover da lista.
- [ ] Novos usuários sem histórico recebem recomendações baseadas nos títulos mais populares.
- [ ] As recomendações são individuais por perfil.

### Notas INVEST
| Critério | Atendido? | Justificativa |
|---|---|---|
| Independente | ✅ | O módulo de recomendação pode ser desenvolvido como serviço separado |
| Negociável | ✅ | Algoritmo de ML avançado pode ser substituído por regras simples inicialmente |
| Valiosa | ✅ | Aumenta o engajamento e o tempo de permanência na plataforma |
| Estimável | ✅ | Versão inicial com regras simples (gênero, popularidade) tem escopo claro |
| Pequena | ✅ | Completa em uma sprint com algoritmo básico |
| Testável | ✅ | Testes com usuários com e sem histórico, e remoção de títulos indesejados |

---

> **Referência:** Método INVEST proposto por Bill Wake (2003) — [https://xp123.com/articles/invest-in-good-stories-and-smart-tasks/](https://xp123.com/articles/invest-in-good-stories-and-smart-tasks/)
