# 7. Testes e validacao

## Plano de testes recomendado

| Nivel | Escopo | Estado nesta versao |
|---|---|---|
| Build frontend | Compilar aplicacao para producao e verificar warnings. | Executado; build passou com aviso de tamanho de CSS. |
| Teste unitario Angular | Testar bootstrap, roteamento, servicos, persistencia, simulacoes e filtros. | Suite existente executada; ambos os testes falharam. Cobertura de servicos/fluxos nao encontrada. |
| Teste funcional UI | Navegar pelas rotas e acionar cada controle no navegador; verificar estados, historico e recarga. | Pendente de execucao manual automatizada ou registro de evidencia. |
| Teste de responsividade/acessibilidade | Conferir resolucoes, foco, teclado e leitor de tela. | Pendente. |
| Compilacao e simulacao IoT | Compilar sketch com bibliotecas listadas, iniciar diagrama Wokwi e inspecionar Serial/atuadores. | Pendente de execucao neste ciclo. |
| Teste de integracao frontend-IoT | Verificar comando e telemetria entre Angular e ESP32. | Nao aplicavel: integracao nao implementada. |
| Teste eletrico/hardware | Validar componentes reais, alimentacao, protecao e cargas. | Nao executado; o repositorio descreve circuito de simulacao. |

## Casos de teste propostos

| ID | Procedimento | Resultado esperado |
|---|---|---|
| CT-01 | Abrir `/` e depois rota inexistente. | Ambos encaminham ao Dashboard. |
| CT-02 | Abrir cada rota declarada pelo menu. | Titulo e secao correspondem a rota. |
| CT-03 | Alterar estado e intensidade das cinco luzes. | Cartao reflete estado/intensidade e o historico registra comando local. |
| CT-04 | Alterar setpoint, modo e ventilacao do ar. | Estado e apresentacao atualizam; comando local aparece no historico. |
| CT-05 | Definir alvo do forno e iniciar timer. | Modelo aquece; ao fim do timer, forno desliga e evento/notificacao aparecem. |
| CT-06 | Encher banheira ate o nivel maximo e depois esvaziar. | Enchimento interrompe ao atingir 100%; esvaziar redefine nivel a zero. |
| CT-07 | Alterar posicao/agenda das cortinas. | Estado visual e registro local mudam; nao se deve esperar movimento do Wokwi via UI. |
| CT-08 | Filtrar historico por ambiente, dispositivo e periodo. | Somente eventos que correspondem aos filtros aparecem. |
| CT-09 | Recarregar navegador apos alterar um controle persistido. | Estado com chave `hometech-*` e recuperado se o armazenamento estiver disponivel. |
| CT-10 | Clicar no controle de presenca da garagem. | Presenca simulada alterna e pode acender luz local se automacao habilitada. |
| CT-11 | Executar no Wokwi `status` e um comando JSON valido. | Serial mostra telemetria e acao correspondente; saida muda de acordo com o circuito. |
| CT-12 | Alterar os sensores simulados DHT22, LDR e PIR no Wokwi. | Temperatura/umidade/lux/presenca da telemetria serial refletem os sinais do circuito. |

Os casos CT-01 a CT-12 sao plano de validacao e nao devem ser lidos como todos executados.

## Resultados efetivamente verificados

Os comandos foram executados a partir de `hometech-frontend/`:

| Verificacao | Resultado |
|---|---|
| `npm run build` | **Passou**. Bundle de producao gerado em `dist/hometech-frontend`. |
| Aviso do build | `feature-page.component.css` excede o limite de aviso de 8 kB: tamanho reportado 10,29 kB, excedente 2,29 kB. O limite de erro de 16 kB nao foi excedido. |
| `npm test -- --watch=false` | **Falhou: 2 testes de 2** em `src/app/app.spec.ts`. |
| Diagnostico dos testes | Os dois casos falham com `NG0201: No provider found for ActivatedRoute`, pois o TestBed importa `App` sem prover o contexto de roteamento requerido pelos links. Alem disso, o teste `should render title` espera `Hello, hometech-frontend`, texto que nao corresponde ao titulo renderizado atualmente. |
| Compilacao/execucao Wokwi | Nao executada nesta verificacao. |
| Integracao do painel com ESP32 | Nao existe e nao foi testada. |

Os testes foram observados no estado atual, sem alteracao do codigo. O warning de CSS tambem foi mantido como observacao, nao corrigido no escopo de documentacao.

## Problemas conhecidos e riscos de validacao

- A suite unitario esta desatualizada/incompleta em relacao a configuracao e interface atuais.
- Build bem-sucedido nao valida os comportamentos funcionais nem circuito.
- Graficos e alguns valores de pagina sao estaticos ou simulados.
- O botao de salvar configuracoes nao persiste nome/responsavel.
- Acoes de automacao nao estao todas conectadas a uma rotina condicional; a presenca frontend e manual.
- A rotina de persistencia captura falhas de leitura/parse e retorna padrao; falha de escrita pode ser propagada.
- O painel nao consome mensagens da Serial e seus comandos nao controlam o ESP32.
- Nao ha evidencia de simulacao Wokwi executada ou montagem fisica inspecionada.

## Criterios de validacao

Considerar a versao demonstravel quando: (1) a aplicacao compilar; (2) as rotas e controles locais se comportarem conforme os casos relevantes; (3) diferenca entre estados simulados e telemetria real estiver explicitada; e (4) circuito Wokwi for validado separadamente no proprio simulador. Afirmacoes de funcionamento fisico ou integracao exigem implementacao e testes especificos futuros.

