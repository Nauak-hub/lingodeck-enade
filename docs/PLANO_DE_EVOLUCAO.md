# Evolução do LingoDeck ENADE — abordagem incremental

## Estado atual

**v0.1.0 — Protótipo navegável (preparado para publicação):** HTML/CSS/JavaScript, sem backend. Há exemplos de questões e biblioteca, armazenamento do progresso em `localStorage` e revisão demonstrativa. A publicação em GitHub Pages depende de envio do repositório pelo responsável.

## Próximas versões propostas (não implementadas)

| Versão planejada | Entrega | Como validar |
|---|---|---|
| v0.2 | Cadastro e edição de decks/cartões e persistência local real | Criar, editar, fechar/reabrir e confirmar dados |
| v0.3 | Agendamento de repetição espaçada e simulados com dados editáveis | Testes de intervalo, erros e persistência; casos de borda |
| v0.4 | Backend, autenticação e sincronização entre dispositivos | Testes de API, segurança, autorização e integridade |
| v0.5 | Biblioteca comunitária e critérios de moderação | Publicar, recuperar, denunciar, moderar e verificar métricas |
| v1.0 | Plataforma estável, acessibilidade, avaliações de IHC e implantação | Testes automatizados, inspeção heurística e testes reais com consentimento |

Essas versões são planejamento e podem mudar conforme os resultados da Fase 4 (avaliação heurística) e Fase 5 (testes empíricos com usuários). Não se deve afirmar a implementação antes dos testes.

## Teste manual para a primeira publicação

1. Abra a URL pública em uma janela anônima: a página inicial deve carregar sem erro visual.
2. No painel inicial, clique em **Começar meu plano** e abra um módulo de conteúdo.
3. Abra **Revisar cartões**, clique no cartão para virar e classifique a resposta.
4. Entre em **Simulados**, responda algumas questões e conclua: deve aparecer a correção comentada.
5. Use **Revisar meus erros**; o conteúdo equivocado deve virar cartão de revisão demonstrativo.
6. Consulte **Meu desempenho**, atualize a página e confira se os registros persistem no mesmo navegador.
7. Confira a **Biblioteca**: ela deve avisar que os itens são exemplos, não postagens públicas reais.
8. Repita as verificações com largura de celular e usando somente teclado nas interações principais.
9. Anote data, dispositivo, navegador, sucesso/falha, problemas e capturas de tela para as próximas fases de IHC.

## Cuidados ao publicar

- Não envie respostas de pesquisas, documentos com dados pessoais, credenciais ou chaves.
- A publicação no GitHub Pages é estática: autenticação, banco central e comunidade exigem outro serviço.
- A versão web não usa nem lê automaticamente os dados do antigo LingoDeck Python.
- Diferencie análise heurística e testes com usuários reais dos testes simulados de JavaScript.
