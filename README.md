# 📦 Projeto: Servidores Express Independentes

## 🧾 Descrição

Este repositório contém três aplicações independentes desenvolvidas com **Node.js** e **Express.js**, cada uma representando um servidor com responsabilidade específica:

* Servidor de Usuários
* Servidor de Produtos
* Servidor de Pedidos

Cada projeto foi criado de forma totalmente independente, com sua própria configuração e execução.

---

## 🎯 Objetivo

O objetivo deste projeto é demonstrar a criação de múltiplos servidores utilizando o framework Express, garantindo:

* Separação de responsabilidades
* Estrutura organizada
* Execução simultânea em diferentes portas
* Inicialização independente

---

## 🛠️ Tecnologias Utilizadas

* Node.js
* Express.js
* Visual Studio Code
* Git e GitHub

---

## 📁 Estrutura de Diretórios

```
projeto-servidores/
│
├── Usuarios/
│   ├── usuarios.json
│   └── usuarios.js
│
├── Produtos/
│   ├── produtos.json
│   └── produtos.js
│
├── Pedidos-server/
│   ├── pedidos.json
│   └── pedidos.js
│
├── respostas.md
└── README.md
```

---

### ▶️ Executar os servidores

Abra três terminais diferentes e execute cada servidor:

---

### 👤 Servidor de Usuários

```bash
cd usuarios-server
node server.js
```

* Porta: **3001**
* URL: http://localhost:3001

---

### 📦 Servidor de Produtos

```bash
cd produtos-server
node server.js
```

* Porta: **3002**
* URL: http://localhost:3002

---

### 🧾 Servidor de Pedidos

```bash
cd pedidos-server
node server.js
```

* Porta: **3003**
* URL: http://localhost:3003

---

## 📡 Rotas Básicas

Cada servidor possui uma rota inicial (`/`) que retorna uma mensagem simples:

* Usuários → "Servidor de Usuários ativo"
* Produtos → "Servidor de Produtos ativo"
* Pedidos → "Servidor de Pedidos ativo"

---

## 🖥️ Saída no Console

Ao iniciar cada servidor, será exibida uma mensagem indicando que ele está rodando:

```
Servidor de Usuários rodando na porta 3001
Servidor de Produtos rodando na porta 3002
Servidor de Pedidos rodando na porta 3003
```

---

## 📄 Arquivo respostas.md

O arquivo `respostas.md` contém a resposta para a seguinte pergunta:

**Qual a diferença entre biblioteca e framework?**

---

## 📦 Requisitos Atendidos

✔ Servidores independentes com Express

✔ Estrutura organizada por projeto

✔ Portas diferentes para execução simultânea

✔ Identificação no console ao iniciar

✔ Arquivo de resposta teórica incluído

✔ Pronto para versionamento no GitHub

Desenvolvido para fins acadêmicos com foco em aprendizado de Node.js e Express.js.
