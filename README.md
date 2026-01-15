# Smart Text Classifier API

API REST para clasificación automática de texto utilizando reglas heurísticas, orientada a automatización y bases conceptuales de inteligencia artificial.

## 🧠 Descripción
El sistema analiza texto libre y determina automáticamente:
- Categoría
- Prioridad
- Nivel de confianza (confidence)

La lógica está basada en reglas explicables, lo que permite trazabilidad y comprensión completa del proceso de decisión.

## 🚀 Características
- Clasificación automática de texto
- Priorización basada en score
- Confidence dinámico
- API REST simple y extensible
- Arquitectura por capas

## 🛠️ Tecnologías
- Node.js
- Express
- JavaScript
- Git / GitHub

## 📦 Endpoint

### Clasificar texto
**POST** `/api/classify`

```json
{
  "text": "Urgent payment error, user cannot login"
}

```
### Respuesta

```json
{
  "category": "incident",
  "priority": "high",
  "confidence": 0.9
}
```

## Ejecución local

npm install
npm run dev

## Enfoque

Proyecto orientado a automatización de decisiones y procesamiento de texto como base para sistemas de IA a nivel junior.

## 👤 Autor

**Maiky Andres Cardona Londoñoa**