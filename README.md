# HomeTech Smart Living

**Automação, segurança e praticidade em um só lugar.**

O HomeTech Smart Living é uma plataforma de automação residencial inteligente desenvolvida para centralizar o monitoramento, gerenciamento e controle de dispositivos de uma residência.

A solução integra uma aplicação Web, uma API REST, banco de dados relacional e um circuito IoT simulado, permitindo acompanhar sensores, controlar equipamentos e monitorar diferentes ambientes residenciais.

## Sobre o Projeto

O objetivo do HomeTech é oferecer uma solução tecnológica que proporcione mais praticidade, segurança e eficiência energética por meio da automação residencial.

A plataforma permite monitorar informações como temperatura, umidade, luminosidade, presença e fumaça, além de controlar dispositivos como lâmpadas, ventiladores, fechaduras eletrônicas e alarmes.

O projeto foi desenvolvido com uma arquitetura preparada para integração entre o sistema Web e dispositivos físicos por meio de comunicação IoT.

## Tecnologias Utilizadas

### Frontend
- Angular
- TypeScript
- HTML5
- CSS3
- RxJS

### Backend
- Java 21
- Spring Boot
- Spring Data JPA
- Spring Web
- Maven

### Banco de Dados
- MySQL

### Internet das Coisas (IoT)
- ESP32
- C++
- Wokwi
- Sensores e atuadores eletrônicos

### Ferramentas
- Visual Studio Code
- IntelliJ IDEA
- MySQL Workbench
- Git
- GitHub

## Funcionalidades

### Sistema Web
- Dashboard com indicadores da residência.
- Gerenciamento de ambientes.
- Monitoramento de sensores.
- Controle de iluminação e ventilação.
- Gerenciamento de fechaduras e alarmes.
- Sistema de alertas e notificações.
- Histórico de eventos e comandos.
- Gráficos de monitoramento e consumo energético.
- Interface responsiva.

### Backend
- API REST para comunicação com o frontend.
- Gerenciamento de usuários.
- Gerenciamento de ambientes.
- Cadastro e controle de dispositivos.
- Registro de leituras dos sensores.
- Processamento de comandos.
- Gerenciamento de alertas e automações.
- Persistência de dados no MySQL.

### Circuito IoT
- Monitoramento de temperatura e umidade.
- Detecção de luminosidade.
- Detecção de movimento.
- Simulação de detecção de fumaça.
- Monitoramento de portas e janelas.
- Controle de iluminação.
- Acionamento de ventilação.
- Controle de fechadura eletrônica.
- Emissão de alertas sonoros.

## Arquitetura do Projeto

A solução é dividida em três componentes principais:

1. **Frontend:** responsável pela interface de interação com o usuário, visualização de dados e envio de comandos.
2. **Backend:** responsável pelas regras de negócio, processamento de requisições e armazenamento das informações.
3. **IoT:** responsável pela simulação de sensores e atuadores utilizando ESP32.

A comunicação entre frontend e backend será realizada por meio de uma API REST.

A integração com o circuito IoT será demonstrada separadamente, com mensagens no Serial Monitor do Wokwi. A arquitetura será preparada para uma futura comunicação utilizando MQTT ou HTTP.

## Estrutura do Repositório

```text
HomeTech/
│
├── frontend/
│   └── hometech-frontend/
│       ├── public/
│       ├── src/
│       ├── angular.json
│       └── package.json
│
├── backend/
│   └── hometech-backend/
│       ├── src/
│       └── pom.xml
│
├── iot/
│   ├── diagram.json
│   ├── sketch.ino
│   └── README.md
│
├── documentacao/
│   ├── requisitos.md
│   ├── arquitetura.md
│   ├── banco-de-dados.md
│   └── apresentacao.md
│
└── README.md
```

## Pré-requisitos

Para executar o projeto, serão necessárias as seguintes ferramentas:

- Node.js e npm.
- Angular CLI.
- Java Development Kit (JDK) 21.
- Maven.
- MySQL Server.
- Visual Studio Code ou IntelliJ IDEA.

## Instalação e Execução

### 1. Clonar o repositório

```bash
git clone URL_DO_REPOSITORIO
```

Entre na pasta:

```bash
cd HomeTech
```

### 2. Executar o Backend

Acesse a pasta:

```bash
cd backend/hometech-backend
```

Configure as credenciais do MySQL no arquivo `application.properties`.

Crie o banco de dados:

```sql
CREATE DATABASE db_hometech;
```

Execute a aplicação:

```bash
mvn spring-boot:run
```

### 3. Executar o Frontend

Em outro terminal, acesse:

```bash
cd frontend/hometech-frontend
```

Instale as dependências:

```bash
npm install
```

Execute:

```bash
ng serve
```

Acesse:

```text
http://localhost:4200
```

### 4. Executar o Circuito IoT

1. Acesse o projeto no Wokwi.
2. Abra o circuito disponibilizado na pasta `iot`.
3. Inicie a simulação.
4. Abra o Serial Monitor.
5. Acompanhe as leituras dos sensores e os comandos executados pelos atuadores.

## Banco de Dados

O projeto utiliza MySQL para armazenar informações relacionadas a:

- Usuários.
- Ambientes.
- Dispositivos.
- Sensores.
- Leituras dos sensores.
- Comandos.
- Alertas.
- Automações.
- Histórico de eventos.

Banco de dados: `db_hometech`.

## Integração IoT

O circuito utiliza ESP32 para simular o funcionamento de uma residência inteligente.

Os dados dos sensores serão apresentados no Serial Monitor, enquanto os comandos dos atuadores serão demonstrados por mensagens de execução.

A arquitetura prevê futura integração utilizando protocolos de comunicação como MQTT e HTTP.

## Equipe de Desenvolvimento

Projeto desenvolvido em dupla como atividade acadêmica envolvendo desenvolvimento Web, programação Java, banco de dados e Internet das Coisas (IoT).

## Status do Projeto

Em desenvolvimento.

---

**HomeTech Smart Living**

*Uma residência mais inteligente, segura e conectada.*
