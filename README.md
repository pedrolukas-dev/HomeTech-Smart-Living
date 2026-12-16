# HomeTech Smart Living

Plataforma de automação residencial inteligente desenvolvida para centralizar o monitoramento de sensores e o controle de dispositivos de uma residência.

O projeto combina uma aplicação Web desenvolvida em Angular com um circuito IoT simulado utilizando ESP32 no Wokwi. A solução permite acompanhar informações dos ambientes, controlar dispositivos, visualizar alertas e simular automações residenciais.

## Objetivo do Projeto

Desenvolver uma solução de automação residencial que ofereça praticidade, segurança e eficiência energética por meio de uma interface centralizada e intuitiva.

A HomeTech foi concebida como um produto comercial de automação inteligente, com foco em uma experiência profissional e possibilidade de expansão para integração com dispositivos físicos.

## Tecnologias Utilizadas

### Aplicação Web
- Angular 21
- TypeScript
- HTML5
- CSS3
- LocalStorage para persistência local
- Bibliotecas de gráficos e ícones, conforme necessidade

### Internet das Coisas (IoT)
- ESP32
- Wokwi
- Linguagem C/C++
- Sensores e atuadores simulados

### Ferramentas
- Visual Studio Code
- Git e GitHub
- Node.js e npm

## Funcionalidades

### Dashboard
- Visão geral da residência.
- Temperatura e umidade dos ambientes.
- Quantidade de dispositivos ligados e desligados.
- Consumo energético estimado.
- Alertas e eventos recentes.

### Gerenciamento de Ambientes
- Sala.
- Cozinha.
- Quarto.
- Banheiro.
- Garagem.

### Controle de Dispositivos
- Iluminação inteligente.
- Ventiladores.
- Ar-condicionado simulado.
- Portão eletrônico.
- Fechaduras inteligentes.
- Sistema de alarme.
- Cortinas automatizadas.

### Monitoramento de Sensores
- Temperatura e umidade.
- Luminosidade.
- Detecção de movimento.
- Detecção de fumaça e gases.
- Abertura e fechamento de portas e janelas.

### Segurança
- Monitoramento de ambientes.
- Alertas de movimentação.
- Detecção de fumaça.
- Monitoramento de portas e janelas.
- Histórico de eventos.

### Automações
- Acionamento automático da iluminação por movimento.
- Ativação de ventilação conforme temperatura.
- Alerta automático em caso de detecção de fumaça.
- Simulação de regras de segurança.
- Controle automatizado dos dispositivos.

### Histórico e Relatórios
- Registro de comandos.
- Histórico de eventos.
- Registro de leituras dos sensores.
- Estimativa de consumo energético.

## Arquitetura do Projeto

A solução é dividida em duas partes independentes:

**1. Aplicação Web**

Desenvolvida em Angular 21, responsável pela interface, gerenciamento dos ambientes, controle dos dispositivos, apresentação de dados simulados, alertas e histórico.

Os dados e estados da aplicação serão gerenciados por serviços Angular, com persistência local utilizando LocalStorage.

**2. Sistema IoT**

Desenvolvido com ESP32 e simulado no Wokwi. Responsável pela leitura dos sensores e acionamento dos atuadores, apresentando os resultados no Serial Monitor.

**Integração futura**

A comunicação entre a aplicação Web e o circuito IoT será documentada como uma evolução do projeto, podendo utilizar protocolos como MQTT ou HTTP.

Nesta versão acadêmica, a aplicação Web e o circuito IoT funcionam de forma independente. Os dados apresentados na interface são simulados e não representam leituras transmitidas diretamente pelo ESP32.

## Estrutura do Repositório

```text
HomeTech/
│
├── frontend/
│   └── hometech-frontend/
│
├── iot/
│   ├── diagram.json
│   ├── sketch.ino
│   └── README.md
│
├── documentacao/
│   ├── requisitos.md
│   ├── arquitetura.md
│   └── apresentacao.md
│
└── README.md
```

## Como Executar

### Aplicação Web

**Pré-requisitos:**
- Node.js instalado.
- npm instalado.
- Angular CLI 21.

Instale o Angular CLI:

```bash
npm install -g @angular/cli@21
```

Entre na pasta do frontend:

```bash
cd frontend/hometech-frontend
```

Instale as dependências:

```bash
npm install
```

Execute a aplicação:

```bash
ng serve
```

Acesse no navegador:

```text
http://localhost:4200
```

### Circuito IoT

1. Acesse o [Wokwi](https://wokwi.com/).
2. Abra o projeto disponibilizado na pasta `iot`.
3. Execute a simulação.
4. Consulte o Serial Monitor para visualizar as leituras dos sensores e os estados dos atuadores.

## Sensores e Atuadores

O circuito IoT poderá utilizar os seguintes componentes:

| Componente | Função |
|---|---|
| ESP32 | Unidade central de processamento |
| DHT22 | Temperatura e umidade |
| LDR | Luminosidade |
| PIR | Detecção de movimento |
| MQ-2 | Detecção de fumaça e gases |
| Reed Switch | Abertura de portas e janelas |
| LEDs | Simulação de iluminação |
| Servo Motor | Simulação de fechadura ou portão |
| Buzzer | Alarme sonoro |
| Relé | Simulação do acionamento de dispositivos |

## Escalabilidade e Evolução

A arquitetura foi organizada para permitir futuras melhorias, incluindo:

- Integração entre Angular e ESP32.
- Implementação de uma API REST.
- Comunicação via MQTT.
- Banco de dados para armazenamento permanente.
- Autenticação e gerenciamento de usuários.
- Integração com dispositivos físicos.
- Expansão para múltiplas residências.

## Equipe de Desenvolvimento

Projeto acadêmico desenvolvido em dupla.

**Repositório:** HomeTech

**Área:** Desenvolvimento Web e Internet das Coisas (IoT).

## Status do Projeto

Em desenvolvimento.

A versão atual contempla uma aplicação Web com dados simulados e um circuito IoT independente, ambos desenvolvidos para demonstrar os conceitos de automação residencial inteligente.
