# 💳 AlkaWallet — Billetera Digital Web

![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![jQuery](https://img.shields.io/badge/jQuery-3.7-blue?style=for-the-badge&logo=jquery)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5-purple?style=for-the-badge&logo=bootstrap)
![Status](https://img.shields.io/badge/Estado-Funcional-success?style=for-the-badge)

---

## 📌 Descripción

**AlkaWallet** es una billetera digital web desarrollada como proyecto académico de **Fundamentos del Desarrollo Frontend**.

La aplicación simula un sistema financiero básico permitiendo:

- autenticación de usuario
- gestión de saldo
- depósitos
- transferencias
- agenda de contactos
- historial de movimientos

Toda la información se almacena utilizando **LocalStorage**, simulando persistencia de datos sin backend.

---

## 🔐 Credenciales de acceso
Usuario: admin
Contraseña: 12345


---

## 🚀 Funcionalidades

### ✅ Login (`login.html`)
- Autenticación con jQuery
- Validación de campos
- Alertas Bootstrap dinámicas
- Redirección automática tras login
- Manejo de sesión con LocalStorage

---

### ✅ Menú Principal (`menu.html`)
- Saldo dinámico actualizado
- Navegación interactiva
- Alertas antes de redirección
- Cierre de sesión

---

### ✅ Depósitos (`deposit.html`)
- Visualización del saldo actual
- Validación de monto
- Actualización automática del balance
- Registro de transacción
- Confirmación visual del depósito
- Redirección automática (2 segundos)

---

### ✅ Enviar Dinero (`sendmoney.html`)
- Agenda de contactos persistente
- Agregar nuevos contactos
- Validación de formularios
- Búsqueda en tiempo real
- Selección visual de contacto
- Botón enviar dinámico
- Control de saldo (no permite negativo)
- Registro automático de transferencias

---

### ✅ Historial (`transactions.html`)
- Lista dinámica de movimientos
- Máximo 10 transacciones almacenadas
- Orden cronológico inverso (nuevo → antiguo)
- Eliminación automática de movimientos antiguos
- Filtro por tipo:
  - Todos
  - Depósitos
  - Transferencias enviadas
  - Transferencias recibidas
  - Compras

---

## 🧠 Tecnologías utilizadas

- HTML5
- CSS3
- Bootstrap 5
- JavaScript ES6
- jQuery 3.7
- LocalStorage API

---

## 💾 Persistencia de Datos

El sistema almacena:

- balance del usuario
- contactos
- movimientos
- sesión activa

usando:
localStorage

---

## 📁 Estructura del Proyecto
L4-Mi-wallet/
│
├── index.html
├── login.html
├── menu.html
├── deposit.html
├── sendmoney.html
├── transactions.html
│
├── styles.css
└── main.js

---

## ⚙️ Cómo ejecutar el proyecto

1️⃣ Clonar repositorio:

```bash
git clone https://github.com/nicoavi-1/L4-Mi-wallet.git

2️⃣ Abrir carpeta en VS Code.

3️⃣ Ejecutar con Live Server:
Click derecho → Open with Live Server

4️⃣ Iniciar sesión con:
admin / 12345

🎯 Objetivos Académicos Cumplidos
✔ Uso de jQuery para manipulación DOM
✔ Eventos dinámicos en formularios
✔ Validaciones frontend
✔ Persistencia cliente
✔ Interfaz responsive
✔ Navegación entre vistas
✔ Gestión dinámica del estado de la aplicación

👨‍💻 Autor

Nicolás Avi
Proyecto académico — Desarrollo Frontend
2026

🎨 Experiencia de Usuario
Alertas Bootstrap personalizadas
Feedback visual inmediato
Interacciones suaves con jQuery
Prevención de errores del usuario
Flujo de navegación intuitivo

🔒 Seguridad (nivel frontend)
Control de sesión mediante LocalStorage
Protección básica de rutas
Validaciones antes de operaciones financieras
(Simulación académica — no backend real)

