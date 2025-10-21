DROP DATABASE IF EXISTS spese;

CREATE DATABASE spese;

USE spese;

CREATE TABLE utente (
    id INT NOT NULL AUTO_INCREMENT UNIQUE,
    username VARCHAR(20) NOT NULL,
    password VARCHAR(100) NOT NULL,
    nome VARCHAR(50) NOT NULL,
    cognome VARCHAR(50) NOT NULL,
    data_nascita DATE NOT NULL,
    email VARCHAR(100) NOT NULL,
    PRIMARY KEY (id)
);

CREATE TABLE spese (
    id INT NOT NULL AUTO_INCREMENT,
    data_scadenza DATE NOT NULL,
    importo DECIMAL(10, 2) NOT NULL,
    utente_id INT NOT NULL,
    categoria VARCHAR(50) NOT NULL,
    PRIMARY KEY (id),
    FOREIGN KEY (utente_id) REFERENCES utente (id)
);

CREATE TABLE token (
    id INT NOT NULL AUTO_INCREMENT,
    token VARCHAR(100) NOT NULL,
    utente_id INT NOT NULL,
    PRIMARY KEY (id),
    FOREIGN KEY (utente_id) REFERENCES utente (id)
);
