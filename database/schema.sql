-- Base de données pour l'application mobile de vente
-- Compatible avec IntelliDCIS

-- Table des types de clients
CREATE TABLE types_client (
    id INT PRIMARY KEY AUTO_INCREMENT,
    libelle VARCHAR(50) NOT NULL,
    remise_default DECIMAL(5,2) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table des clients
CREATE TABLE clients (
    id INT PRIMARY KEY AUTO_INCREMENT,
    code VARCHAR(20) UNIQUE NOT NULL,
    nom VARCHAR(100) NOT NULL,
    type VARCHAR(20) DEFAULT 'STANDARD',
    adresse TEXT,
    telephone VARCHAR(20),
    email VARCHAR(100),
    credit_limite DECIMAL(10,2) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Table des produits
CREATE TABLE produits (
    id INT PRIMARY KEY AUTO_INCREMENT,
    code VARCHAR(20) UNIQUE NOT NULL,
    libelle VARCHAR(100) NOT NULL,
    prix_base DECIMAL(10,2) NOT NULL,
    unite VARCHAR(10) DEFAULT 'U',
    tva DECIMAL(5,2) DEFAULT 18.00,
    stock_min INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table des barèmes de prix
CREATE TABLE baremes_prix (
    id INT PRIMARY KEY AUTO_INCREMENT,
    produit_id INT NOT NULL,
    type_client VARCHAR(20) NOT NULL,
    prix DECIMAL(10,2) NOT NULL,
    remise DECIMAL(5,2) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (produit_id) REFERENCES produits(id),
    UNIQUE KEY unique_bareme (produit_id, type_client)
);

-- Table du stock VAN
CREATE TABLE stock_van (
    id INT PRIMARY KEY AUTO_INCREMENT,
    produit_id INT NOT NULL,
    quantite INT NOT NULL,
    vendeur_id INT NOT NULL,
    date_chargement DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (produit_id) REFERENCES produits(id)
);

-- Table des vendeurs
CREATE TABLE vendeurs (
    id INT PRIMARY KEY AUTO_INCREMENT,
    code VARCHAR(20) UNIQUE NOT NULL,
    nom VARCHAR(100) NOT NULL,
    email VARCHAR(100),
    password VARCHAR(255) NOT NULL,
    actif BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table des ventes
CREATE TABLE ventes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    numero_doc VARCHAR(20) UNIQUE NOT NULL,
    client_id INT NOT NULL,
    vendeur_id INT NOT NULL,
    date DATETIME NOT NULL,
    mode_paiement VARCHAR(20) NOT NULL,
    total_ht DECIMAL(10,2) NOT NULL,
    total_ttc DECIMAL(10,2) NOT NULL,
    remise_total DECIMAL(10,2) DEFAULT 0,
    statut VARCHAR(20) DEFAULT 'VALIDEE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (client_id) REFERENCES clients(id),
    FOREIGN KEY (vendeur_id) REFERENCES vendeurs(id)
);

-- Table des détails de vente
CREATE TABLE ventes_details (
    id INT PRIMARY KEY AUTO_INCREMENT,
    vente_id INT NOT NULL,
    produit_id INT NOT NULL,
    quantite INT NOT NULL,
    prix_unitaire DECIMAL(10,2) NOT NULL,
    montant DECIMAL(10,2) NOT NULL,
    remise DECIMAL(5,2) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (vente_id) REFERENCES ventes(id) ON DELETE CASCADE,
    FOREIGN KEY (produit_id) REFERENCES produits(id)
);

-- Données de test
INSERT INTO types_client (libelle, remise_default) VALUES 
('STANDARD', 0),
('VIP', 5),
('GROSSISTE', 10);

INSERT INTO vendeurs (code, nom, email, password) VALUES 
('V001', 'Vendeur Test', 'vendeur@test.com', '$2y$10$example_hash');

INSERT INTO produits (code, libelle, prix_base, unite) VALUES 
('COCA33', 'Coca-Cola 33cl', 300, 'U'),
('FANTA33', 'Fanta Orange 33cl', 300, 'U'),
('SPRITE33', 'Sprite 33cl', 300, 'U'),
('EAU50', 'Eau minérale 50cl', 200, 'U');

INSERT INTO baremes_prix (produit_id, type_client, prix) VALUES 
(1, 'STANDARD', 300),
(1, 'VIP', 285),
(1, 'GROSSISTE', 270),
(2, 'STANDARD', 300),
(2, 'VIP', 285),
(2, 'GROSSISTE', 270),
(3, 'STANDARD', 300),
(3, 'VIP', 285),
(3, 'GROSSISTE', 270),
(4, 'STANDARD', 200),
(4, 'VIP', 190),
(4, 'GROSSISTE', 180);

INSERT INTO clients (code, nom, type, telephone) VALUES 
('C001', 'Client Test 1', 'STANDARD', '77123456'),
('C002', 'Client VIP', 'VIP', '77654321'),
('C003', 'Grossiste ABC', 'GROSSISTE', '77111222');