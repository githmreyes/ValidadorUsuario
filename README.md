# Validador de Formularios Dinámico – Registro de Usuario

## 📌 Descripción del Proyecto
Este proyecto implementa un **validador de formularios dinámico del lado del cliente**, correspondiente a la **Tarea 3** del curso **CSE6042 – Programación de Internet**.  
El caso de uso es un formulario de **registro de nuevo usuario** que valida en tiempo real varios campos (nombre, correo, contraseña, fecha de nacimiento, cantidad, teléfono y aceptación de términos).  

La aplicación se desarrolló utilizando:
- **React + Vite** como framework y entorno de desarrollo.  
- **TypeScript** para tipado estático y mayor robustez.  
- **React Hook Form** para gestión del estado del formulario.  
- **Zod** para definir esquemas de validación y reglas personalizadas.  
- **Tailwind CSS** para estilos y retroalimentación visual.  

Este entregable cumple con los objetivos de la Semana 3 del curso, aplicando **JavaScript ES6+**, **TypeScript** y **frameworks modernos**.

---

## 🎯 Funcionalidades Implementadas
- Validación en tiempo real (onChange).  
- Reglas personalizadas:  
  - **Nombre:** obligatorio, mínimo 3 caracteres.  
  - **Correo:** formato válido (`usuario@dominio.com`).  
  - **Contraseña:** mínimo 8 caracteres, medidor de fortaleza (débil, media, buena, fuerte).  
  - **Confirmación de contraseña:** debe coincidir.  
  - **Fecha de nacimiento:** usuario mayor de 18 años.  
  - **Cantidad:** valor numérico entero entre 1 y 100.  
  - **Teléfono:** opcional, con validación de formato internacional.  
  - **Términos y condiciones:** obligatorio.  
- Mensajes de error claros y específicos por campo.  
- Resumen de errores global en la parte superior del formulario.  
- Accesibilidad: etiquetas asociadas (`label`), mensajes próximos a cada campo, foco visible.

---

## ⚙️ Instalación y Ejecución

### 1. Clonar repositorio
```bash
git clone https://github.com/<TU-USUARIO>/<TU-REPO>.git
cd <TU-REPO>
