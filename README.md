# 💇 Sistema de Agendamento de Salão de Beleza

## 📌 Descrição
Este projeto consiste no desenvolvimento de uma aplicação web para gerenciamento de agendamentos de um salão de beleza.  
A aplicação permite o cadastro de clientes, serviços e agendamentos, utilizando um banco de dados PostgreSQL e fazendo uso de **CRUD**, **Procedures**, **Functions** e **Triggers**, conforme solicitado na disciplina.

---

## 🎯 Objetivo
Desenvolver uma aplicação funcional que se comunique com um banco de dados PostgreSQL, aplicando os principais conceitos de:
- Linguagem SQL
- Procedimentos armazenados (Procedures)
- Funções (Functions)
- Gatilhos (Triggers)
- Operações CRUD

---

## 🧱 Tecnologias Utilizadas
- **Frontend:** HTML, CSS e JavaScript
- **Backend:** Node.js com Express
- **Banco de Dados:** PostgreSQL
- **Versionamento:** Git e GitHub

---

## 📂 Estrutura do Projeto

---

## 🗄️ Banco de Dados
O banco de dados foi desenvolvido em PostgreSQL e contém as seguintes tabelas:
- **cliente**: armazena os dados dos clientes
- **servico**: armazena os serviços oferecidos pelo salão
- **agendamento**: registra os agendamentos realizados

O arquivo `script.sql` contém:
- Criação do banco de dados
- Criação das tabelas
- Function
- Procedure
- Trigger

---

## ⚙️ Procedure
Foi criada uma **Procedure** para inserção de clientes no banco de dados, facilitando a padronização e reutilização do código SQL.

---

## 🧠 Function
Foi criada uma **Function** responsável por retornar o total de agendamentos cadastrados no sistema, permitindo consultas e relatórios simples.

---

## 🔔 Trigger
Foi implementado um **Trigger** para validar a data e hora do agendamento, impedindo que sejam registrados agendamentos em datas passadas.

---

## 🔄 Operações CRUD
A aplicação realiza as seguintes operações:
- **Create:** cadastro de clientes, serviços e agendamentos
- **Read:** listagem de agendamentos
- **Update:** atualização de dados cadastrados
- **Delete:** exclusão de registros

