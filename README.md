# Prompt Lovable

## Contexto e fluxo de trabalho

A partir de agora, todas as alterações neste projeto serão feitas exclusivamente pelo Claude Code. O fluxo é:

1. Eu envio os comandos e pedidos de alteração na conversa.
2. Você implementa as mudanças diretamente no código e faz o commit/push no repositório do GitHub (branch `main`, a mesma que está sincronizada com o Lovable).
3. O Lovable é usado apenas para visualizar o preview e publicar o projeto. Ele recebe as atualizações automaticamente pela sincronização com o GitHub.

## Regras obrigatórias

- Nunca use, acione ou dependa do chat/agente do Lovable para gerar ou editar código. Todo o trabalho deve acontecer fora dele, para não consumir créditos.
- Mantenha a estrutura e as configurações que o Lovable espera (stack, `package.json`, arquivos de build, Vite/Supabase etc.), para que o preview e a publicação continuem funcionando.
- Faça commits pequenos e com mensagens descritivas, explicando o que foi alterado.
- Antes de cada push, garanta que o projeto compila sem erros, para não quebrar o preview.
- Se alguma tarefa só puder ser feita dentro do Lovable (por exemplo, configurações do painel ou integrações), avise antes e explique o motivo, em vez de prosseguir.

## Ao concluir cada pedido, informe

- Quais arquivos foram alterados.
- A mensagem do commit.
- Se é preciso fazer algo no Lovable (normalmente, apenas conferir o preview ou clicar em publicar).
