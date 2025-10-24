# 🔎 Detalhes do Acesso do Visitante (Versão Simples)

Este projeto é uma aplicação web simples (frontend puro: HTML, CSS e JavaScript) projetada para detectar e exibir informações detalhadas sobre o acesso de um visitante, incluindo endereço IP, localização geográfica, fuso horário, sistema operacional e detalhes do dispositivo.

Esta é a **versão simples**, que apenas exibe os dados no navegador, sem armazená-los em um banco de dados.

## ✨ Funcionalidades

O site coleta e exibe as seguintes informações sobre o usuário:

### 🌐 Geolocalização e Rede (Via API Externa)
* **Endereço IP:** O endereço IP público do visitante.
* **Localização:** Cidade, Estado/Região e País estimados pelo IP.
* **Provedor (ISP):** Nome da empresa fornecedora de internet.
* **Fuso Horário:** O fuso horário da localização detectada.

### 🕰️ Horários
* **Horário Atual (Local):** Hora em tempo real baseada no fuso horário do IP.
* **Horário do Servidor (UTC):** Hora Universal Coordenada.

### 💻 Cliente (Navegador/Dispositivo)
* **Sistema Operacional:** SO do dispositivo (Ex: Windows, macOS, Android, iOS).
* **Navegador:** Nome do navegador utilizado (Ex: Chrome, Firefox, Safari).
* **Tipo de Dispositivo:** Classificação do dispositivo (Ex: Desktop/Laptop, Celular, Tablet).
* **Resolução da Tela:** Dimensões atuais da tela do dispositivo.

## 🛠️ Tecnologias Utilizadas

* **HTML5:** Estrutura básica da página.
* **CSS3:** Estilização e layout responsivo.
* **JavaScript (ES6+):** Lógica de coleta de dados e exibição.
* **IP-API.com:** Serviço externo de geolocalização por IP (usado via `fetch()` no JavaScript).