# 6. Modelo de dados

## Interfaces TypeScript

Definicoes principais estao em `src/app/core/models/home.models.ts`.

| Interface | Propriedades | Finalidade |
|---|---|---|
| `Telemetry` | `temperature`, `humidity`, `lux`, `presenceGarage`, `ovenTemperature`, `showerTemperature`, `bathtubLevel`, `bathtubTemperature`, `curtainSala`, `curtainQuarto`, `powerWatts`, `time` | Snapshot de telemetria consumido pelo frontend; preenchido pelo modelo local, nao pelo ESP32. |
| `LightDevice` | `id` (`sala`, `cozinha`, `quarto`, `banheiro`, `garagem`), `name`, `room`, `on`, `intensity` | Estado da iluminacao na interface. |
| `Device` | `id`, `name`, `category`, `on`, `value?` | Tipo generico declarado; nao e o tipo principal dos controles atuais. |
| `Room` | `id`, `name`, `icon`, `temperature`, `devices`, `active` | Tipo de ambiente declarado; listas exibidas sao montadas diretamente nos templates. |
| `HomeCommand` | `id`, `dispositivo`, `comodo?`, `acao`, `valor` | Modelo de comando com vocabulario semelhante ao firmware; na UI serve para registro local, sem transporte. |
| `HomeEvent` | `id`, `device`, `room`, `type`, `message`, `time: Date` | Evento do historico web. Tipos: `command`, `presence`, `automation`, `warning`. |
| `Automation` | `id`, `name`, `description`, `enabled`, `frontendOnly`, `icon` | Regras exibidas na tela Automacoes. |
| `Curtain` | `id` (`sala`/`quarto`), `name`, `position`, `openTime`, `closeTime` | Estado frontend de cortina e horarios apresentados. |

`NotificationItem`, declarada em `notification.service.ts`, possui `id`, `title`, `detail`, `tone` (`info`, `warning`, `success`), `read` e `time: Date`.

O servico tambem mantem objetos de estado inferidos para ar, forno, chuveiro e banheira. Seus campos iniciais incluem, respectivamente:

- Ar: `on`, `setpoint`, `mode`, `ventilation`, `ambient`.
- Forno: `on`, `target`, `temperature`, `timer`, `remaining`, `preheated`.
- Chuveiro: `on`, `target`, `temperature`.
- Banheira: `filling`, `target`, `temperature`, `level`.

## Comando JSON

Formato utilizado pelo sketch e aproximado pelo servico frontend:

```json
{
  "id": 1,
  "dispositivo": "luzes",
  "comodo": "sala",
  "acao": "intensidade",
  "valor": 70
}
```

No tipo `HomeCommand`, `dispositivo` pode ser `luzes`, `ar`, `forno`, `chuveiro`, `banheira`, `cortinas` ou `sistema`; `comodo` e opcional, `acao` e string e `valor` aceita booleano, numero, string ou registro de booleanos/strings. O firmware aceita campos JSON adicionais, como `valor` objeto para agenda de cortina. O frontend nao valida o comando contra o firmware nem o transmite.

Exemplos de acoes tratadas no sketch:

| Dispositivo | Acoes encontradas |
|---|---|
| `luzes` | `energia`, `intensidade`, `sensor_auto` |
| `ar` | `energia`, `setpoint`, `modo`, `ventilacao` |
| `forno` | `energia`, `temperatura`, `timer` |
| `chuveiro` | `energia`, `temperatura` |
| `banheira` | `encher`, `esvaziar`, `temperatura` |
| `cortinas` | `posicao`, `agenda` |
| `sistema` | `sincronizar_hora` |

## Telemetria do firmware

O documento JSON de telemetria usa chaves diferentes dos nomes TypeScript do frontend:

```json
{
  "tipo": "telemetria",
  "topico": "casa/hub/telemetria",
  "temp": 24.1,
  "umid": 55,
  "lux": 640,
  "presenca_garagem": false,
  "forno_temp": 180,
  "chuveiro_temp": 38.0,
  "banheira_nivel": 0,
  "banheira_temp": 37.0,
  "cortina_sala": 100,
  "cortina_quarto": 30,
  "potencia_w": 850,
  "hora": "06:30"
}
```

Os nomes de mensagem sao exemplos da estrutura emitida pelo firmware; os valores sao ilustrativos. A saida efetiva depende de sensores/estado no simulador.

Correspondencia aproximada, caso se crie futuramente um adaptador:

| JSON firmware | `Telemetry` frontend | Observacao |
|---|---|---|
| `temp` | `temperature` | Leitura DHT22 no firmware. |
| `umid` | `humidity` | Leitura DHT22 no firmware. |
| `lux` | `lux` | Estimativa derivada de ADC no firmware. |
| `presenca_garagem` | `presenceGarage` | Nome convertido. |
| `forno_temp` | `ovenTemperature` | Estado modelado no firmware. |
| `chuveiro_temp` | `showerTemperature` | Estado modelado no firmware. |
| `banheira_nivel` | `bathtubLevel` | Estado modelado no firmware. |
| `banheira_temp` | `bathtubTemperature` | Estado modelado no firmware. |
| `cortina_sala`, `cortina_quarto` | `curtainSala`, `curtainQuarto` | Posicoes percentuais. |
| `potencia_w` | `powerWatts` | Consumo estimado por formula no firmware. |
| `hora` | `time` | Hora interna do firmware. |

Essa tabela nao descreve mapeamento existente. `HomeService` nao desserializa a telemetria serial.

## Eventos

No frontend, `HistoryService.add()` cria `{id, device, room, type, message, time}`; `id` e `Date.now()` e `time` e uma instancia de `Date`. Ao persistir, a data e serializada como string ISO por JSON; na inicializacao e convertida novamente para `Date`.

Eventos do firmware tem outro formato:

```json
{
  "tipo": "evento",
  "topico": "casa/hub/evento",
  "mensagem": "Presenca detectada na garagem - luz da garagem acionada",
  "hora": "06:30"
}
```

Os dois formatos nao sao atualmente unidos.

## Chaves do LocalStorage

O `HomeService` persiste os itens abaixo. Valores padrao usados quando a chave nao existe estao indicados na secao de modelos.

| Chave | Conteudo |
|---|---|
| `hometech-lights` | Array de `LightDevice`. |
| `hometech-ac` | Estado local do ar-condicionado. |
| `hometech-oven` | Estado local do forno e timer. |
| `hometech-shower` | Estado local do chuveiro. |
| `hometech-bathtub` | Estado local da banheira. |
| `hometech-curtains` | Array de `Curtain`. |
| `hometech-automations` | Array de `Automation`. |
| `hometech-history` | Array de eventos, com `time` representado como string serializada. |

Nao ha chave persistida para a telemetria, notificacoes, perfil ou campos de configuracao. `PersistenceService.get()` devolve o fallback se a leitura ou parse falhar; `set()` escreve JSON e nao envolve a escrita em tratamento de erro.

