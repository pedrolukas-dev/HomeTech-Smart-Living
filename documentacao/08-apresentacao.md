# 8. Apresentacao

## Roteiro sugerido

Duracao sugerida: 7 a 10 minutos. Apresentar a versao como prototipo academico, com frontend e circuito IoT independentes.

1. **Contexto e problema (1 min)**  
   Explique a proposta de concentrar informacoes e controles de uma residencia em um painel, sem afirmar que o painel controle uma casa real.
2. **Visao geral da solucao (1 min)**  
   Mostre a divisao em aplicacao Angular e simulacao de ESP32 no Wokwi. Destaque a ausencia de backend e de integracao entre eles.
3. **Demonstracao do painel (3-4 min)**  
   Percorra Dashboard, Iluminacao, Climatizacao, Cozinha, Banheiro, Cortinas, Automacoes e Historico. Execute alteracoes locais e mostre o evento registrado.
4. **Demonstracao IoT (2 min)**  
   Abra a simulacao Wokwi separadamente, apresente sensores/atuadores e use Monitor Serial para enviar `status` e um comando JSON. Mostre os JSONs e acoes locais do firmware.
5. **Arquitetura e limites (1 min)**  
   Mostre persistencia LocalStorage, fluxo de mensagens seriais do firmware e explique que nao ha trafego entre o navegador e o ESP32.
6. **Evolucao e encerramento (1 min)**  
   Apresente integracao futura como possibilidade condicionada a projeto de protocolo, seguranca e testes.

## Demonstracao pratica

### Roteiro no frontend

1. Execute a aplicacao na pasta `hometech-frontend` com `npm install` (se as dependencias ainda nao estiverem instaladas) e `npm start`.
2. Abra `http://localhost:4200`.
3. No Dashboard, identifique os valores simulados e o historico recente.
4. Em Iluminacao, altere uma intensidade e observe a mudanca de estado e o registro local no Historico.
5. Em Cozinha, inicie o forno e escolha um timer curto apenas se houver tempo para observar a simulacao; alternativamente, explique os tempos disponiveis.
6. Em Banheiro, inicie o enchimento para demonstrar a progressao simulada e interrupcao automatica.
7. Em Configuracoes, demonstre o controle manual de presenca na garagem e explique que ele nao aciona o PIR do circuito.
8. Abra Historico e aplique filtros.

### Roteiro no Wokwi

1. Abra `iot/diagram.json` no ambiente Wokwi conforme a configuracao do projeto.
2. Inicie a simulacao e abra o Monitor Serial em 115200 baud.
3. Digite `status` para observar estado/telemetria.
4. Envie, por exemplo, `{"dispositivo":"luzes","comodo":"sala","acao":"intensidade","valor":40}`.
5. Observe o LED correspondente e as linhas de comando/JSON emitidas.
6. Se demonstrar PIR, DHT22 ou LDR, altere a entrada no simulador e observe a resposta serial.

O roteiro Wokwi e uma orientacao de demonstracao; sua execucao deve ser confirmada no ensaio. Nao apresentar esses passos como uma conexao com o navegador.

## Explicacao tecnica

- **Angular** organiza a apresentacao em componentes e rotas. `HomeService` gerencia os estados e a simulacao local; `PersistenceService` usa LocalStorage; `HistoryService` registra eventos.
- **Persistencia** e local ao navegador e nao sincroniza usuarios ou dispositivos.
- **ESP32** le DHT22, LDR e PIR, controla LEDs/servos/rele/buzzer e simula estados de equipamentos sem sensores dedicados.
- **Canal atual do firmware** e Serial, com comandos JSON, eventos e telemetria. JSON com campo chamado `topico` nao significa que esteja sendo publicado via MQTT.
- **Integracao** entre as duas partes e futura. O payload de comando semelhante entre os lados e apenas uma base para evolucao, nao um canal operacional.

## Proposta comercial (conceitual)

Como proposta de produto futuro, HomeTech poderia evoluir para uma interface de supervisao de dispositivos residenciais, com instalacao e configuracao adequadas ao ambiente do cliente. Esta versao e apenas uma demonstracao e nao esta pronta para venda, instalacao ou uso como sistema de seguranca.

Uma oferta comercial exigiria, no minimo:

- integracao validada com hardware e protocolo definidos;
- avaliacao de seguranca, privacidade, atualizacoes e suporte;
- testes de confiabilidade e comportamento em falhas de rede/energia;
- instalacao eletrica e conformidade aplicavel;
- autenticacao, gerenciamento de residencias e protecao dos dados;
- definicao de custos, manutencao, garantias e responsabilidades.

Nenhuma dessas capacidades comerciais e presumida como existente.

## Possibilidades de evolucao

1. Definir contrato unico de comandos, telemetria, eventos, timestamp e versao de payload.
2. Implementar uma ponte MQTT ou API HTTP autenticada, com validacao e tratamento de desconexao.
3. Substituir dados demonstrativos da UI por telemetria real e apresentar claramente dados desatualizados/indisponiveis.
4. Completar automacoes, configuracoes e sincronizacao de estado; cobrir as regras com testes.
5. Adicionar persistencia de longo prazo, usuarios e controles de acesso, apos definir requisitos.
6. Expandir testes automatizados para servicos, componentes, navegacao e integracao.
7. Validar responsividade, acessibilidade e operacao em diferentes navegadores.
8. Validar eletricamente uma instalacao fisica antes de controlar cargas reais.

## Perguntas para avaliacao

- O painel torna claras as diferencas entre simulacao, telemetria e comando?
- Quais dispositivos e automacoes devem fazer parte de uma primeira integracao real?
- O sistema deve operar apenas em rede local, remotamente ou em ambos os modos?
- Quais requisitos de privacidade, disponibilidade e seguranca sao necessarios antes de qualquer piloto?

