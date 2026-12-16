# 4. Sistema IoT

## Descricao

O subsistema IoT e um sketch para ESP32 configurado para o simulador Wokwi. O diagrama usa uma placa `board-esp32-devkit-c-v4`. O sketch inicia a Serial em 115200 baud e apresenta um hub identificado nas mensagens como `ESP32-LUMEN-01`.

O firmware pode ser comandado pelo Monitor Serial usando `status`, `ajuda` ou linhas JSON. Ele emite texto legivel e documentos JSON. Nao ha comunicacao de rede no sketch atual e nao existe ligacao com o frontend.

## Componentes reais declarados no diagrama

| Quantidade | Componente Wokwi | Funcao no prototipo |
|---:|---|---|
| 1 | ESP32 DevKit C V4 | Controlador. |
| 1 | DHT22 | Temperatura e umidade ambiente. |
| 1 | Sensor fotoresistor (LDR) | Leitura analogica de iluminacao. |
| 1 | Sensor PIR | Deteccao de movimento/presenca para garagem. |
| 5 | LEDs amarelo/branco identificados por ambiente | Indicacao de luzes de sala, cozinha, quarto, banheiro e garagem. |
| 3 | LEDs azul, vermelho e laranja | Indicacao de compressor do ar, resistencia do forno e aquecedor de agua. |
| 8 | Resistores de 220 ohms | Resistores em serie com os LEDs no diagrama. |
| 1 | Modulo rele | Indicacao/acionamento da valvula de agua no modelo. |
| 2 | Servos | Posicionamento das cortinas da sala e do quarto. |
| 1 | Buzzer | Sinais sonoros de eventos e comandos. |

**Nao constam** no diagrama atual sensores MQ-2, reed switch, fechadura, sensor de porta/janela, alarme independente ou sensor de fumaça. A lista generica de componentes no README nao corresponde integralmente ao circuito versionado.

## Sensores e valores modelados

- **DHT22 (GPIO 15)**: fornece temperatura e umidade. A leitura e aceita quando a temperatura nao e NaN; o sketch limita consultas a intervalos aproximados de 2 s.
- **LDR (GPIO 34 / ADC)**: le o canal analogico AO e converte a leitura do ADC em uma estimativa de lux.
- **PIR (GPIO 27)**: detecao digital; a borda de subida e tratada como chegada/presenca na garagem.
- **Valores ficticios/modelados**: temperaturas do forno, chuveiro e banheira, nivel da banheira e posicao/agenda das cortinas sao estados internos, nao leituras de sensores fisicos presentes no circuito.

## Mapeamento de pinos

| GPIO ESP32 | Componente/sinal | Uso no sketch |
|---:|---|---|
| 15 | DHT22 SDA | Dados de temperatura/umidade. |
| 34 | LDR AO | Entrada analogica de luz. |
| 27 | PIR OUT | Entrada de movimento. |
| 4 | LED Sala | PWM da luz da sala. |
| 16 | LED Cozinha | PWM da luz da cozinha. |
| 17 | LED Quarto | PWM da luz do quarto. |
| 5 | LED Banheiro | PWM da luz do banheiro. |
| 18 | LED Garagem | PWM da luz da garagem. |
| 23 | LED azul (Ar) | PWM indicativo do compressor. |
| 19 | LED vermelho (Forno) | Estado da resistencia modelada. |
| 21 | LED laranja (Aquecedor) | Estado do aquecedor de agua modelado. |
| 26 | Entrada IN do rele | Valvula de agua representada pelo rele. |
| 13 | PWM do servo da sala | Cortina da sala. |
| 14 | PWM do servo do quarto | Cortina do quarto. |
| 25 | Buzzer | Tons de confirmacao/alerta. |

No diagrama, DHT22 e LDR usam 3V3; PIR, servos e modulo rele usam 5V. Os componentes compartilham conexoes GND do ESP32. Os cinco LEDs de ambiente e os tres LEDs de dispositivo passam por resistores de 220 ohms. O Monitor Serial e ligado aos sinais TX/RX virtuais do ESP32.

## Funcionamento do firmware

- **Inicializacao**: configura pinos, inicia DHT22 e servos, coloca servos nas posicoes iniciais, emite banner e mensagem JSON de estado online.
- **Luzes**: aplica PWM proporcional a intensidade de 0-100%; desligadas recebem zero.
- **Ar**: o LED azul representa a potencia calculada do compressor; o modo `ventilar` usa intensidade reduzida. Nao e um compressor fisico.
- **Forno**: a resistencia (LED vermelho) e ligada enquanto o forno esta ligado e sua temperatura modelada e inferior ao alvo. O modelo aquece e emite eventos de pre-aquecimento e timer.
- **Agua**: o rele representa a valvula quando chuveiro ligado ou banheira enchendo; o LED laranja representa aquecimento baseado nos alvos modelados.
- **Cortinas**: o servo avanca ate o alvo em passos de ate 5 pontos percentuais por ciclo de simulacao de um segundo. A agenda configuravel abre/fecha as duas cortinas.
- **Presenca**: com sensor automatico habilitado, o PIR liga a luz da garagem por ate 30 s sem movimento e publica um evento.
- **Buzzer**: produz bips ao receber comandos, detectar presenca e em alguns eventos automaticos.
- **Telemetria**: texto sumarizado e um JSON sao emitidos em intervalo nominal de tres segundos.

O relogio interno comeca em 06:29:45 para que a agenda de demonstracao configurada em 06:30 possa disparar logo apos a inicializacao. O comando de sincronizacao ajusta esse relogio de execucao; nao ha RTC fisico indicado no diagrama.

## Comandos pela Serial

Comandos simples:

- `status`: imprime telemetria completa.
- `ajuda`: imprime telemetria completa e um exemplo de comando.

Comandos JSON usam os campos `dispositivo`, `acao`, `valor`, opcionalmente `comodo` e `id`. Exemplos:

```json
{"dispositivo":"luzes","comodo":"sala","acao":"intensidade","valor":70}
{"dispositivo":"luzes","comodo":"garagem","acao":"sensor_auto","valor":true}
{"dispositivo":"ar","acao":"setpoint","valor":23}
{"dispositivo":"forno","acao":"timer","valor":10}
{"dispositivo":"banheira","acao":"encher","valor":true}
{"dispositivo":"cortinas","comodo":"quarto","acao":"posicao","valor":50}
{"dispositivo":"cortinas","acao":"agenda","valor":{"ativo":true,"abrir":"06:30","fechar":"18:30"}}
{"dispositivo":"sistema","acao":"sincronizar_hora","valor":"06:30"}
```

O sketch tambem trata `energia`, `modo`, `ventilacao`, alvos de temperatura, esvaziamento e outras acoes dos dispositivos listados no contrato. A faixa de valores numericos e limitada em determinados comandos; os payloads invalidos e acoes desconhecidas geram linhas de erro no Monitor Serial.

## Mensagens e topicos de demonstracao

Os JSONs incluem um campo `topico` com nomes como `casa/hub/status`, `casa/hub/telemetria` e `casa/hub/evento`. Esses nomes sao metadados presentes nos documentos seriais; nao sao topicos MQTT publicados pelo firmware.

Mensagem inicial:

```json
{"tipo":"status","topico":"casa/hub/status","hub":"ESP32-LUMEN-01","online":true}
```

Telemetria inclui `tipo`, `topico`, `temp`, `umid`, `lux`, `presenca_garagem`, `forno_temp`, `chuveiro_temp`, `banheira_nivel`, `banheira_temp`, `cortina_sala`, `cortina_quarto`, `potencia_w` e `hora`. Eventos incluem `tipo: "evento"`, `topico`, `mensagem` e `hora`.

O sketch imprime uma secao textual de telemetria antes do objeto JSON correspondente. Portanto, o fluxo completo do Monitor Serial nao e exclusivamente JSON linha a linha; um consumidor futuro precisara separar as linhas de dados estruturados do texto de diagnostico.

## Estrutura do circuito Wokwi

`iot/diagram.json` contem a placa e os componentes acima em `parts`, as ligacoes em `connections` e `dependencies` vazio. O componente ESP32 e conectado ao Monitor Serial; sensores, atuadores e resistores tem conexoes explicitas de alimentacao, terra e sinais. O arquivo representa a topologia no simulador, nao um esquema eletrico certificado ou uma montagem fisica validada.

## Pendencias

- Confirmar comportamento do circuito executando a simulacao Wokwi e os comandos indicados.
- Confirmar compatibilidade/versoes das bibliotecas no ambiente de compilacao usado pela equipe; `libraries.txt` nao fixa versoes.
- Validar eletricamente qualquer futura montagem real, especialmente alimentacao de servos, rele e cargas.
- Definir adaptacao segura do protocolo serial para eventual MQTT/HTTP; nao implementada.

