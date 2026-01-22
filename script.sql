-- CRIAÇÃO DO BANCO
CREATE DATABASE salao;
\c salao;

DROP TABLE IF EXISTS cliente CASCADE;

CREATE TABLE cliente (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100),
    telefone VARCHAR(20)
);


-- TABELA SERVIÇO
CREATE TABLE servico (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    preco NUMERIC(10,2) NOT NULL
);

DROP TABLE IF EXISTS agendamento CASCADE;

CREATE TABLE agendamento (
    id SERIAL PRIMARY KEY,
    cliente_id INT REFERENCES cliente(id),
    servico_id INT REFERENCES servico(id),
    data DATE NOT NULL,
    horario TIME NOT NULL
);

CREATE OR REPLACE FUNCTION total_agendamentos()
RETURNS INT AS $$
DECLARE
    total INT;
BEGIN
    SELECT COUNT(*) INTO total FROM agendamento;
    RETURN total;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE PROCEDURE inserir_cliente(
    p_nome VARCHAR,
    p_telefone VARCHAR
)
LANGUAGE plpgsql
AS $$
BEGIN
    INSERT INTO cliente(nome, telefone)
    VALUES (p_nome, p_telefone);
END;
$$;

CREATE OR REPLACE FUNCTION validar_horario()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.data_hora < NOW() THEN
        RAISE EXCEPTION 'Não é permitido agendar no passado';
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_validar_horario
BEFORE INSERT ON agendamento
FOR EACH ROW
EXECUTE FUNCTION validar_horario();


