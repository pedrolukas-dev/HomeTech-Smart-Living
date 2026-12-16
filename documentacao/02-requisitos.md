# 2. Requisitos

Este documento descreve o comportamento encontrado no codigo atual. Requisitos identificados como demonstrativos nao implicam conexao com equipamentos reais.

## Requisitos funcionais

| ID | Requisito | Estado observado |
|---|---|---|
| RF-01 | A aplicacao deve iniciar no Dashboard ao acessar a rota raiz. | Implementado por redirecionamento Angular. |
| RF-02 | A navegacao deve oferecer Dashboard, Ambientes, Iluminacao, Climatizacao, Cozinha, Banheiro, Cortinas, Automacoes, Historico e Configuracoes. | Implementado. |
| RF-03 | O Dashboard deve exibir indicadores de temperatura, umidade, iluminacao externa, consumo, estado das luzes, ambientes e eventos recentes. | Implementado com dados simulados e alguns valores fixos. |
| RF-04 | A pagina Ambientes deve apresentar cinco ambientes e seus indicadores de demonstracao. | Implementado; varios valores sao constantes no template. |
| RF-05 | A pagina Iluminacao deve permitir ligar/desligar cinco luzes e alterar intensidade de 0 a 100%. | Implementado localmente; intensidade zero desliga a luz. |
| RF-06 | A pagina Climatizacao deve permitir ligar/desligar o ar, ajustar setpoint, modo e ventilacao. | Implementado localmente; setpoint no firmware e limitado a 16-30 C. |
| RF-07 | A pagina Cozinha deve permitir ligar/desligar o forno, ajustar alvo e selecionar/cancelar um timer. | Implementado localmente; o timer inicia o forno e registra seu desligamento automatico no modelo frontend. |
| RF-08 | A pagina Banheiro deve controlar o chuveiro e seu alvo de temperatura, assim como encher, interromper, esvaziar e ajustar a temperatura da banheira. | Implementado localmente; o nivel simulado da banheira fecha o enchimento ao atingir 100%. |
| RF-09 | A pagina Cortinas deve controlar duas cortinas, alterar posicao e editar horarios de abertura e fechamento. | Posicao e horarios estao na interface; o firmware suporta agenda via comando Serial. O painel nao move o firmware nem executa agenda autonomamente. |
| RF-10 | A pagina Automacoes deve listar cinco regras e permitir alternar seus indicadores habilitado/desabilitado. | Implementado como estado local; nem toda alternancia ativa/desativa o comportamento correspondente. |
| RF-11 | A pagina Historico deve listar eventos e filtrar por ambiente, dispositivo e periodo. | Implementado; o historico local conserva no maximo 100 eventos. |
| RF-12 | A interface deve apresentar notificacoes e permitir marca-las como lidas. | Implementado em memoria; abrir o painel marca todas como lidas. |
| RF-13 | O firmware deve ler DHT22, entrada analogica do LDR e sinal digital do PIR. | Implementado no sketch. |
| RF-14 | O firmware deve aceitar comandos pela Serial e emitir mensagens de estado, eventos e telemetria. | Implementado a 115200 baud; comandos JSON sao interpretados pelo firmware. |
| RF-15 | O firmware deve acionar suas saidas conforme comandos e regras locais. | Implementado no contexto da simulacao Wokwi. |

## Requisitos nao funcionais

| ID | Requisito | Evidencia/limite |
|---|---|---|
| RNF-01 | A interface deve ser uma SPA Angular com navegacao por rotas. | Angular 21, rotas com carregamento lazy das paginas. |
| RNF-02 | A interface deve se adaptar a larguras menores. | CSS inclui layouts responsivos e menu lateral recolhivel. Teste visual em dispositivos reais pendente. |
| RNF-03 | Os dados locais persistidos devem ser serializados como JSON no LocalStorage. | Implementado pelo PersistenceService. |
| RNF-04 | O firmware deve usar comunicacao serial configurada a 115200 baud. | Implementado em `Serial.begin(115200)`. |
| RNF-05 | A telemetria do firmware deve ser emitida periodicamente. | Intervalo de 3000 ms, conforme constante do sketch. |
| RNF-06 | A leitura do DHT22 deve respeitar intervalo adequado para o sensor utilizado. | O loop atual limita essa leitura a aproximadamente 2000 ms. |
| RNF-07 | A compilacao de producao deve concluir sem erros. | Verificada nesta execucao; houve aviso de orcamento CSS. |
| RNF-08 | O sistema deve oferecer persistencia remota, seguranca, autenticacao ou integracao fisica. | Nao implementado; requisitos futuros a definir. |

## Regras de negocio identificadas

1. As luzes da interface sao cinco: sala, cozinha, quarto, banheiro e garagem. Intensidade maior que zero representa ligada; intensidade zero representa desligada.
2. No firmware, o setpoint do ar e limitado a 16-30 C; modo e ventilacao sao valores textuais recebidos no comando.
3. O alvo do forno no firmware e limitado a 50-280 C; o timer e expresso em minutos e pode iniciar o forno.
4. O alvo do chuveiro e limitado a 25-45 C; o da banheira, a 25-42 C.
5. O enchimento simulado da banheira aumenta o nivel ate 100%, quando a valvula e fechada automaticamente e e emitido um evento.
6. As cortinas do firmware tem posicoes de 0 a 100%; os servos avancam em passos de ate 5 pontos percentuais por ciclo de simulacao.
7. Com a automacao de presenca da garagem habilitada no firmware, a borda de subida do PIR liga a luz e programa seu desligamento apos 30 segundos sem movimento.
8. A agenda do firmware permite horarios de abertura e fechamento das cortinas. O estado inicial e configurado como ativo, com 06:30 e 18:30.
9. O historico frontend e ordenado do mais recente para o mais antigo e limitado a 100 entradas; notificacoes sao limitadas a 20 itens em memoria.
10. Alteracoes feitas no Angular sao registradas como payloads JSON no historico local; nao sao transmitidas ao firmware.

## Restricoes do projeto

- Nao existe backend nem armazenamento remoto.
- Angular e ESP32/Wokwi sao executados e operados de forma independente.
- O frontend nao tem adaptador MQTT, HTTP ou Web Serial.
- Os dados do painel sao simulados, parcialmente fixos e nao constituem telemetria fisica.
- O circuito descrito e um diagrama de simulacao, nao um projeto eletrico validado para instalacao real.
- Os requisitos academicos/comerciais formais, os usuarios finais definitivos e os criterios de seguranca permanecem pendentes de confirmacao.
- A pagina de configuracoes possui campos de nome/responsavel, mas sua acao de salvar nao persiste esses valores.

## Criterios de aceitacao

Os criterios abaixo servem para uma validacao manual da versao atual; os resultados dos comandos automatizados executados estao registrados em [07-testes-e-validacao.md](./07-testes-e-validacao.md).

| ID | Criterio |
|---|---|
| CA-01 | A rota raiz encaminha para `/dashboard`; rotas conhecidas exibem a secao correspondente e rota desconhecida retorna ao Dashboard. |
| CA-02 | As cinco luzes podem ser ligadas/desligadas e ter intensidade alterada, com atualizacao visual do estado. |
| CA-03 | Setpoint e modo do ar, alvo/timer do forno, controles de agua e posicao de cortina alteram o modelo local e registram comandos no historico. |
| CA-04 | O enchimento simulado chega a 100%, para e registra evento; timer do forno concluido desliga o forno simulado. |
| CA-05 | O usuario consegue filtrar eventos pelo ambiente, dispositivo e periodo disponiveis. |
| CA-06 | Estados cobertos pelas chaves `hometech-*` sao recuperados apos recarregar a aplicacao no mesmo navegador, quando o LocalStorage esta disponivel. |
| CA-07 | Na simulacao Wokwi, cada sensor/atuador deve corresponder ao pino documentado; comando Serial valido deve alterar o estado correspondente e gerar saidas apropriadas. A execucao dessa validacao de ponta a ponta esta pendente. |
| CA-08 | Nao se deve interpretar estados, graficos ou notificacoes do painel como dados de uma residencia fisica ou do ESP32. |

