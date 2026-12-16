# 3. Arquitetura

## Visao arquitetural

O repositorio contem dois subsistemas independentes:

1. **Frontend Angular**: aplicacao SPA executada no navegador. Mantem estado em servicos Angular, simula alteracoes e persiste uma parte dos dados no LocalStorage.
2. **Firmware IoT**: sketch C++ para ESP32, destinado a simulacao no Wokwi. Le sensores, modela processos, aciona saidas e recebe/envia dados pela Serial.

Nao ha backend, canal de rede ou ponte entre esses dois subsistemas na versao atual.

```mermaid
flowchart LR
  U[Usuario] --> UI[Aplicacao Angular no navegador]
  UI --> HS[HomeService: estado e simulacao]
  HS --> PS[PersistenceService]
  PS --> LS[(LocalStorage do navegador)]
  HS --> H[HistoryService]
  HS --> N[NotificationService]
  UI -. "sem canal de integracao" .-> ESP
  subgraph W[Simulacao independente no Wokwi]
    S[DHT22, LDR, PIR] --> ESP[ESP32 / sketch.ino]
    ESP --> A[LEDs, servos, rele, buzzer]
    ESP <--> SM[Monitor Serial: texto e JSON]
  end
```

## Tecnologias

| Camada | Tecnologia/artefato | Uso observado |
|---|---|---|
| Interface | Angular 21, TypeScript, HTML e CSS | SPA, componentes standalone, rotas e sinais reativos. |
| Estado/reatividade | Angular signals, RxJS como dependencia | O estado de dominio lido nas paginas usa signals; nao foi encontrado fluxo de telemetria via RxJS. |
| Persistencia local | Web Storage API / LocalStorage | Estados de dispositivos, automacoes e historico. |
| Testes | Angular CLI, Vitest e jsdom | Suite unitario existente em `src/app/app.spec.ts`. |
| Firmware | C++ com Arduino framework para ESP32 | Leitura, simulacao e controle de saidas. |
| Bibliotecas IoT | DHT sensor library for ESPx, ESP32Servo e ArduinoJson | Listadas em `iot/libraries.txt`. |
| Circuito | Wokwi / `diagram.json` | Descricao do circuito de simulacao. |

O package.json tambem declara Angular CLI/build, TypeScript e Prettier. Nao ha dependencia frontend de biblioteca de graficos ou icones; os graficos do Dashboard sao SVG desenhados no template e os simbolos sao texto/CSS.

## Estrutura de pastas

```text
HomeTech-Smart-Living/
├── README.md
├── documentacao/
│   ├── 01-visao-geral.md
│   ├── 02-requisitos.md
│   ├── 03-arquitetura.md
│   ├── 04-sistema-iot.md
│   ├── 05-funcionalidades.md
│   ├── 06-modelo-de-dados.md
│   ├── 07-testes-e-validacao.md
│   └── 08-apresentacao.md
├── hometech-frontend/
│   ├── package.json, angular.json, tsconfig*.json
│   └── src/
│       ├── main.ts, index.html, styles.css
│       └── app/
│           ├── app.ts, app.html, app.css, app.config.ts, app.routes.ts
│           ├── core/
│           │   ├── models/home.models.ts
│           │   └── services/
│           └── pages/
│               ├── dashboard/
│               └── feature-page/
└── iot/
    ├── diagram.json
    ├── sketch.ino
    └── libraries.txt
```

## Responsabilidades dos modulos

### Frontend

- `src/main.ts`: inicializa a aplicacao Angular com `bootstrapApplication`.
- `src/app/app.config.ts`: configura listeners globais de erro do Angular e o Router.
- `src/app/app.routes.ts`: define rotas lazy; a raiz e rotas desconhecidas redirecionam ao Dashboard.
- `src/app/app.ts` e `app.html`: casca principal, navegacao lateral, barra superior, relogio e painel de notificacoes.
- `src/app/core/models/home.models.ts`: interfaces TypeScript de telemetria, dispositivos, comandos e eventos.
- `HomeService`: sinais de estado, controles locais, geracao da simulacao a cada segundo, registro de comandos e dados graficos.
- `PersistenceService`: leitura/escrita JSON no LocalStorage.
- `HistoryService`: recupera e registra eventos, mantendo ate 100.
- `NotificationService`: mantem notificacoes em memoria, contagem nao lida e acao de marcar como lida.
- `DashboardComponent`: agrega indicadores e eventos recentes.
- `FeaturePageComponent`: componente compartilhado, selecionado por `data.section`, para ambientes e as demais secoes.
- CSS global e CSS de componentes: tema escuro, layouts e regras responsivas.

### IoT

- `diagram.json`: lista os componentes Wokwi e suas conexoes.
- `sketch.ino`: configura GPIO, le sensores, simula processos, interpreta comandos JSON serializados e escreve estados/telemetria na Serial.
- `libraries.txt`: lista as bibliotecas declaradas para o firmware.

## Fluxo de funcionamento do frontend

1. Angular carrega a casca e resolve a rota.
2. Componentes injetam `HomeService`, `HistoryService` e, quando necessario, `NotificationService`.
3. `HomeService` inicializa sinais a partir do LocalStorage ou valores padrao.
4. Interacoes chamam metodos de `HomeService`, que atualizam sinais e salvam os estados persistidos. Os comandos gerados sao registrados como texto JSON no historico local.
5. Uma rotina frontend por intervalo de um segundo atualiza modelos de temperatura, nivel, relogio e consumo; nao consulta sensores.
6. Historico e notificacoes alimentam seus componentes de apresentacao. Notificacoes nao sao persistidas.

## Fluxo de funcionamento do firmware

1. `setup()` inicia Serial a 115200 baud, configura GPIO, DHT22 e servos, emite mensagem inicial e aplica o estado inicial dos atuadores.
2. `loop()` le caracteres da Serial e processa linhas terminadas em CR/LF, consulta os sensores e executa simulacoes aproximadamente por segundo.
3. O sketch emite telemetria aproximadamente a cada tres segundos.
4. A leitura do DHT22 e limitada a aproximadamente dois segundos entre leituras.
5. A telemetria e os eventos podem ser inspecionados no Monitor Serial; nao sao recebidos pela aplicacao Angular.

## Separacao entre frontend e IoT

Os dois lados possuem modelos de estado e controles semelhantes, mas operam isoladamente. `HomeService.sendCommand()` nao abre conexao: monta um payload, incrementa um identificador local e o grava como mensagem de historico. O firmware, por sua vez, aguarda comandos digitados/enviados pelo canal Serial. Portanto, estados iguais nos dois lados nao implicam sincronizacao.

## Integracao futura: alternativas, nao implementadas

Uma evolucao possivel e transportar a telemetria e comandos por MQTT ou HTTP. O firmware ja delimita comandos JSON por linha na Serial e compoe documentos JSON para eventos/telemetria, o que pode apoiar um adaptador; o contrato deve ser harmonizado antes de conectar os sistemas. O comentario no firmware sugere `publicar()`/`lerComandos()` com cliente MQTT, mas essas funcoes nao existem como camada de transporte atualmente.

Um desenho futuro (nao implementado) poderia introduzir:

```mermaid
flowchart LR
  UI[Angular] <--> API[Servico/API ou broker MQTT]
  API <--> GW[Gateway/adaptador ESP32]
  GW <--> ESP[ESP32]
  ESP --> S[Sensores]
  ESP --> A[Atuadores]
```

Antes dessa integracao, devem ser definidos autenticacao, autorizacao, validacao de payload, reconexao, tratamento de indisponibilidade, identificacao de dispositivos, seguranca da rede, sincronizacao de estado e estrategia de persistencia. A sugestao de MQTT/HTTP nao constitui implementacao ou garantia de compatibilidade.

