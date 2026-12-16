# 5. Funcionalidades

## Navegacao e comportamento global

A aplicacao tem uma casca comum com navegacao lateral, identificacao estatica da residencia e do perfil, relogio local e painel de notificacoes. Em larguras menores, o menu lateral torna-se recolhivel. A rota raiz redireciona ao Dashboard; as rotas desconhecidas tambem retornam ao Dashboard.

O rotulo "Conexao simulada" e um estado de demonstracao definido no `HomeService`; nao mede conectividade. Todas as paginas de recurso mostram "Dados simulados", salvo a pagina Historico. Nao ha autenticacao: o nome/perfil apresentado e estatico.

## Paginas

| Rota | Pagina e comportamento |
|---|---|
| `/dashboard` | Indicadores, graficos SVG, status de luzes, resumo estatico de ambientes e ate cinco eventos recentes. Historico de temperatura/consumo usado pelos graficos e composto por arrays predefinidos. |
| `/ambientes` | Cartoes para sala, cozinha, quarto, banheiro e garagem, com temperaturas e quantidades de dispositivos definidas no template; a presenca da garagem usa o estado simulado. |
| `/iluminacao` | Cartoes das cinco luzes do estado local; alternador, slider de intensidade e indicacao de estado. |
| `/climatizacao` | Controle do ar simulado, setpoint, modo `auto`/`resfriar`/`ventilar` e ventilacao `auto`/`baixa`/`media`/`alta`. |
| `/cozinha` | Controle do forno modelado, alvo entre 50 e 280 C, estado de aquecimento/pre-aquecido e timer com atalhos de 10, 20, 30 e 45 minutos e cancelamento. |
| `/banheiro` | Controle do chuveiro e alvo entre 25 e 45 C; enchimento, interrupcao, esvaziamento, nivel e alvo de temperatura da banheira entre 25 e 42 C. |
| `/cortinas` | Cortina para sala e quarto; botao para abrir, pausar em 50%, fechar, slider de posicao e campos de agenda. Alterar horario chama a rotina que registra um comando local. |
| `/automacoes` | Lista de cinco regras com alternancia de estado e indicacao visual de escopo frontend/compatibilidade descrita na interface. |
| `/historico` | Tabela de eventos com filtros por ambiente, texto exato do dispositivo e periodo (todo, ultima hora ou ultimo dia). |
| `/configuracoes` | Campos de nome da residencia e responsavel, botao salvar, simulacao de presenca PIR e indicacao do estado do canal. Os campos nao sao persistidos; o botao salvar nao grava esses valores. |

## Controles e simulacoes por ambiente

### Iluminacao

As cinco luzes sao dados frontend. O controle atualiza estado e intensidade, persiste a lista no LocalStorage e registra um comando serializado no historico. O comando nao e enviado ao circuito.

### Climatizacao

O alvo e o modo sao estado local. A temperatura ambiente apresentada varia em um pequeno intervalo por funcao senoidal no servico; umidade tambem oscila em torno de 61%. Nao ha leitura DHT22 no painel nem controle automatico fisico da temperatura.

### Cozinha

A temperatura do forno e atualizada por modelo local ao longo dos ciclos de um segundo. O timer decresce em segundos internos e, ao terminar, desliga o forno e registra evento/notificacao. O firmware tem um modelo proprio e independente.

### Banheiro

A temperatura do chuveiro aproxima-se do alvo quando ligado e de 24 C quando desligado. O nivel da banheira cresce 1,5 ponto percentual por segundo enquanto enchendo; em 100%, interrompe enchimento, registra evento e notifica. O esvaziamento redefine o nivel local. Nenhum desses estados provem de medidor de agua ou temperatura fisico.

### Cortinas

O frontend altera posicao e envia um objeto de agenda ao seu mecanismo local de registro de comandos; nao executa movimento de servo. O firmware possui posicoes, atuacao de servos e agenda proprias, acessiveis apenas pela Serial no estado atual.

### Garagem

A pagina Configuracoes oferece um controle manual de presenca para demonstracao. Ao detectar presenca, o servico verifica se a automacao da garagem esta habilitada, pode acender a luz local e registra um evento. Esse controle nao esta conectado ao sensor PIR Wokwi.

## Automações

| Regra exibida | Implementacao observada |
|---|---|
| Luz da garagem por presenca | Acao frontend ao mudar presenca via controle de demonstracao, se a regra estiver habilitada; o firmware tambem possui regra propria para PIR real/simulado no Wokwi. |
| Controle termico automatico | Regra listada e alternavel; o modelo local varia a temperatura ambiente, mas nao foi encontrada rotina que ajuste automaticamente dispositivos com base nessa regra. |
| Cortinas por horario | O firmware implementa agenda via Serial. A interface edita horarios e registra comando, mas nao tem agendador proprio nem envia ao firmware. |
| Desligar forno ao terminar | O timer frontend desliga o forno simulado; o firmware tem seu timer independente. |
| Fechar valvula da banheira | O modelo frontend interrompe o enchimento em 100%; o firmware tambem implementa interrupcao do processo modelado. |

Alternar uma automacao atualiza o indicador, registra evento no historico e persiste a lista. Isso nao significa que todos os mecanismos tenham seu comportamento condicionado pelo indicador.

## Historico e notificacoes

- O historico registra comandos locais como strings JSON, alternancias de automacao, eventos de presenca, conclusao de timer e enchimento. E persistido localmente e limitado a 100 eventos.
- O Dashboard mostra os cinco eventos mais recentes; Historico permite filtragem.
- Notificacoes sao mantidas apenas na sessao em memoria, com limite de 20. Ha uma notificacao inicial e notificacoes para conclusao do timer do forno e banheira cheia.
- Abrir a gaveta de notificacoes marca todas como lidas; ha tambem acao explicita de marcar como lidas.
- Eventos emitidos na Serial pelo firmware nao sao importados para o historico web.

## Interface, acessibilidade e limitacoes de comportamento

A interface usa tema escuro, componentes de cartao, controles HTML e layouts CSS responsivos. Botoes e alguns controles possuem rotulos acessiveis; a cobertura completa de teclado/leitor de tela nao foi verificada. Indicadores percentuais, horarios e graficos sao demonstrativos e nao devem ser interpretados como leituras reais.

