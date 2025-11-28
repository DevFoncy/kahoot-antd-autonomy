# Ant Design Quiz - Juego Educativo

## Descripción
Juego interactivo estilo Kahoot para aprender los componentes de Ant Design. Diseñado para equipos de desarrollo que están adoptando Ant Design como librería de componentes.

## Características
- 10 preguntas sobre componentes de Ant Design (Button, Input, Select, Modal, Form, DatePicker, Table, Switch, Notification, Tag)
- Temporizador de 10 segundos por pregunta
- Visualización de componentes Ant Design funcionando en vivo
- Sistema de puntuación con bonificación por velocidad
- Pantalla de resultados con detalle de cada respuesta
- Animaciones suaves con Framer Motion
- Confetti al obtener buena puntuación

## Arquitectura

### Frontend (client/src/)
- `App.tsx` - Punto de entrada, configura providers
- `components/AntDesignQuiz.tsx` - Lógica principal del juego
- `components/StartScreen.tsx` - Pantalla de inicio
- `components/QuestionScreen.tsx` - Pantalla de preguntas
- `components/ResultsScreen.tsx` - Pantalla de resultados
- `components/Timer.tsx` - Componente de temporizador circular
- `components/ComponentDemo.tsx` - Renderiza demos de componentes Ant Design
- `components/AnswerOption.tsx` - Opciones de respuesta estilo Kahoot
- `data/questions.ts` - Banco de 10 preguntas

### Tecnologías
- React + TypeScript
- Ant Design (antd) - Componentes UI
- Framer Motion - Animaciones
- Tailwind CSS - Estilos adicionales
- canvas-confetti - Efecto de celebración

## Cómo Funciona
1. El usuario inicia el quiz desde la pantalla de bienvenida
2. Se muestran 10 preguntas aleatorias sobre props de componentes Ant Design
3. Cada pregunta muestra el componente funcionando en vivo
4. 10 segundos para responder cada pregunta
5. Respuestas rápidas dan más puntos (hasta 150 pts por pregunta)
6. Al final se muestra puntuación y detalle de respuestas

## Ejecutar el Proyecto
El workflow "Start application" ejecuta `npm run dev` que inicia el servidor Express y Vite.
