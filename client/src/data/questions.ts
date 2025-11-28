export interface Question {
  id: number;
  question: string;
  componentType: 'Button' | 'Input' | 'Select' | 'Modal' | 'Form' | 'DatePicker' | 'Table' | 'Switch' | 'Notification' | 'Tag';
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export const questions: Question[] = [
  {
    id: 1,
    question: "¿Cuál es el prop para ejecutar una función cuando se hace click en un Button?",
    componentType: "Button",
    options: ["onPress", "onClick", "handleClick", "onTap"],
    correctAnswer: 1,
    explanation: "onClick es el prop estándar de React que Ant Design utiliza para manejar eventos de click."
  },
  {
    id: 2,
    question: "¿Qué prop se usa para mostrar texto dentro de un Input cuando está vacío?",
    componentType: "Input",
    options: ["hint", "label", "placeholder", "defaultText"],
    correctAnswer: 2,
    explanation: "placeholder muestra texto de ayuda que desaparece cuando el usuario escribe."
  },
  {
    id: 3,
    question: "¿Qué prop del Select permite selección múltiple?",
    componentType: "Select",
    options: ["multiple", "multiSelect", "mode='multiple'", "allowMultiple"],
    correctAnswer: 2,
    explanation: "En Ant Design, se usa mode='multiple' para habilitar selección múltiple."
  },
  {
    id: 4,
    question: "¿Cuál prop controla si un Modal está visible o no?",
    componentType: "Modal",
    options: ["visible", "show", "open", "isOpen"],
    correctAnswer: 2,
    explanation: "A partir de Ant Design 5.x, el prop 'open' reemplazó a 'visible' para controlar la visibilidad."
  },
  {
    id: 5,
    question: "¿Qué prop de Form.Item define las reglas de validación?",
    componentType: "Form",
    options: ["validation", "rules", "validators", "validate"],
    correctAnswer: 1,
    explanation: "El prop 'rules' acepta un array de objetos con reglas de validación."
  },
  {
    id: 6,
    question: "¿Qué prop del DatePicker define el formato de fecha mostrado?",
    componentType: "DatePicker",
    options: ["dateFormat", "format", "displayFormat", "pattern"],
    correctAnswer: 1,
    explanation: "El prop 'format' acepta un string como 'YYYY-MM-DD' o 'DD/MM/YYYY'."
  },
  {
    id: 7,
    question: "¿Qué prop de Table define las columnas a mostrar?",
    componentType: "Table",
    options: ["fields", "columns", "headers", "schema"],
    correctAnswer: 1,
    explanation: "El prop 'columns' es un array de objetos que define título, dataIndex y render de cada columna."
  },
  {
    id: 8,
    question: "¿Qué prop del Switch indica si está activado por defecto?",
    componentType: "Switch",
    options: ["defaultValue", "defaultChecked", "initialValue", "checked"],
    correctAnswer: 1,
    explanation: "defaultChecked establece el estado inicial, mientras que 'checked' lo controla de forma controlada."
  },
  {
    id: 9,
    question: "¿Qué método se usa para mostrar una notificación en Ant Design?",
    componentType: "Notification",
    options: ["notification.show()", "notification.open()", "notification.display()", "notification.alert()"],
    correctAnswer: 1,
    explanation: "notification.open() es el método principal, también existen notification.success(), error(), info(), warning()."
  },
  {
    id: 10,
    question: "¿Qué prop del Tag lo hace eliminable con una X?",
    componentType: "Tag",
    options: ["removable", "deletable", "closable", "dismissible"],
    correctAnswer: 2,
    explanation: "El prop 'closable' añade un icono X que permite cerrar/eliminar el Tag."
  }
];
