# 1. Visao geral

## Apresentacao

HomeTech Smart Living e um prototipo academico de painel para automacao residencial. O repositorio combina uma aplicacao web Angular, que demonstra controles e dados simulados, com um firmware para ESP32 executavel como circuito independente no Wokwi. A aplicacao nao recebe dados do microcontrolador e nao transmite comandos a ele nesta versao.

O painel apresenta uma residencia com cinco ambientes de demonstracao (sala, cozinha, quarto, banheiro e garagem), controles de dispositivos, telemetria simulada, eventos e notificacoes locais. O circuito Wokwi tem seus proprios sensores, atuadores e modelo de simulacao, comandados pelo Monitor Serial.

## Problema identificado

Uma residencia com dispositivos de diferentes tipos pode exigir interfaces separadas para acompanhar estados e acionar equipamentos. O projeto demonstra como reunir, em uma interface unica, informacoes e controles de uma casa inteligente. A necessidade de integrar essa interface a equipamentos reais permanece como uma etapa futura: no estado atual, o painel nao monitora uma residencia fisica.

## Objetivos

### Objetivo geral

Construir uma demonstracao de automacao residencial que apresente, de forma centralizada, controles por ambiente, indicadores, historico e conceitos de interacao com um hub IoT.

### Objetivos especificos

- Organizar a interface web em paginas para visao geral, ambientes, dispositivos e atividades.
- Permitir alterar estados de dispositivos simulados e manter parte desses estados no armazenamento local do navegador.
- Apresentar indicadores e modelos simulados de temperatura, umidade, iluminacao e consumo.
- Registrar comandos locais, eventos e notificacoes de demonstracao.
- Implementar firmware separado para ESP32, com leitura dos componentes existentes no circuito Wokwi, acionamento de saidas e interface de comandos pela Serial.
- Documentar uma evolucao possivel para comunicacao entre painel e hub, sem apresentar essa integracao como existente.

## Publico-alvo

- Usuarios e avaliadores que precisam compreender conceitos de automacao residencial por meio de uma demonstracao.
- Estudantes e desenvolvedores interessados em Angular, ESP32 e modelagem de interfaces IoT.
- Potenciais interessados em uma futura solucao de painel residencial, condicionada a validacao tecnica e integracao real.

O prototipo nao deve ser utilizado como sistema de seguranca, controle de equipamentos reais ou fonte confiavel de telemetria.

## Proposta de valor

Demonstrar, em um mesmo projeto academico, a experiencia de um painel residencial e um firmware de hub IoT, deixando visivel a separacao entre a simulacao da interface e a simulacao do circuito. Essa separacao permite avaliar fluxos de uso e conceitos de controle sem afirmar uma integracao que ainda nao existe.

## Diferenciais observaveis

- Interface com paginas dedicadas a iluminacao, climatizacao, cozinha, banheiro, cortinas, automacoes e historico.
- Controles de demonstracao com persistencia local de diversos estados.
- Modelo de firmware que inclui dispositivos/estados adicionais, mensagens JSON pela Serial e regras autonomas como a luz da garagem acionada por movimento.
- Identificacao na interface de automacoes que funcionam somente no frontend e das consideradas compativeis com o firmware.

Os diferenciais descrevem o prototipo; nao representam compatibilidade certificada com produtos comerciais.

## Escopo

### Implementado na aplicacao web

- Dashboard e navegacao entre secoes.
- Controles locais para luzes, ar-condicionado, forno, chuveiro, banheira e cortinas.
- Simulacao temporal de forno, chuveiro, banheira e indicadores.
- Historico local de eventos, filtros e notificacoes em memoria.
- Persistencia via LocalStorage dos estados de dispositivos, automacoes e historico.
- Controles de demonstracao, incluindo alternancia manual de presenca na garagem.

### Implementado no firmware/Wokwi

- Firmware para ESP32 com leitura de DHT22, LDR e PIR.
- Acionamento de LEDs, dois servos, rele e buzzer.
- Processamento de comandos JSON pela Serial e emissao periodica de telemetria JSON, alem de texto no Monitor Serial.
- Modelos locais de processos do forno, chuveiro e banheira, sem sensores fisicos dedicados a esses valores.

### Fora do escopo atual

- Comunicacao Angular-ESP32, via cabo, Web Serial, MQTT ou HTTP.
- Backend, API, banco de dados remoto, contas, autenticacao ou autorizacao.
- Controle ou monitoramento de equipamentos instalados em uma residencia real.
- Garantias de seguranca funcional, eletrica, termica ou contra intrusao.

## Limitacoes e pendencias de confirmacao

- A telemetria do painel e gerada no navegador; nao vem do ESP32. O firmware emite dados por Serial, mas nao existe cliente no Angular que os consuma.
- O estado de conexao exibido no painel e demonstrativo, nao verifica uma rede ou hub real.
- Algumas informacoes visuais sao valores fixos ou calculados para a demonstracao, nao leituras de sensores.
- As configuracoes de nome e responsavel exibidas na tela nao sao salvas por um mecanismo de configuracao.
- Os componentes e conexoes foram inspecionados no arquivo Wokwi; nao foi verificada montagem fisica.
- Requisitos de seguranca, privacidade, acessibilidade e compatibilidade com dispositivos reais estao pendentes de especificacao.
- O README da raiz cita itens como fechaduras, alarme, fumaça/gases e sensores de portas/janelas, mas eles nao estao no circuito atual nem nas paginas de controle implementadas.

