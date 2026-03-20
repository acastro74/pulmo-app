import { Technique } from '../types';
import { Colors } from './colors';

export const techniques: Technique[] = [
  {
    id: 'coherent',
    name: 'Respiración Coherente',
    purposeLabel: 'Equilibrio y calma',
    description:
      'Sincroniza tu respiración a 6 ciclos por minuto para activar el equilibrio del sistema nervioso.',
    whatIsIt:
      'La respiración coherente es una técnica que consiste en respirar a un ritmo constante de aproximadamente 6 respiraciones por minuto. Este patrón específico ha sido estudiado extensamente y se ha demostrado que optimiza la variabilidad de la frecuencia cardíaca (VFC).',
    whatIsItFor:
      'Es ideal para reducir el estrés diario, mejorar la concentración y crear una sensación general de calma. Se puede practicar en cualquier momento del día.',
    howItWorks:
      'Al respirar a este ritmo específico, se activa la respuesta de relajación del sistema nervioso parasimpático, reduciendo el cortisol y la frecuencia cardíaca.',
    pattern: [
      { type: 'inhale', duration: 5, label: 'Inhala' },
      { type: 'exhale', duration: 5, label: 'Exhala' },
    ],
    iconName: 'leaf-outline',
    iconColor: Colors.teal,
    duration: 5,
    isFree: true,
    isAdvanced: false,
    category: 'relaxation',
  },
  {
    id: 'box',
    name: 'Respiración Cuadrada',
    purposeLabel: 'Control y enfoque',
    description:
      'Técnica militar de 4 tiempos iguales usada por Navy SEALs para mantener la calma bajo presión.',
    whatIsIt:
      'También conocida como "Box Breathing", es una técnica utilizada por los Navy SEALs y fuerzas especiales. Consiste en cuatro fases iguales de 4 segundos cada una, formando un "cuadrado" de respiración.',
    whatIsItFor:
      'Perfecta para momentos de alta presión, antes de presentaciones, exámenes o situaciones estresantes. Ayuda a mantener el enfoque mental.',
    howItWorks:
      'Las retenciones de aire estimulan el nervio vago y aumentan los niveles de CO2 brevemente, lo que paradójicamente calma el sistema nervioso y mejora la concentración.',
    pattern: [
      { type: 'inhale', duration: 4, label: 'Inhala' },
      { type: 'hold', duration: 4, label: 'Retén' },
      { type: 'exhale', duration: 4, label: 'Exhala' },
      { type: 'holdEmpty', duration: 4, label: 'Retén vacío' },
    ],
    iconName: 'square-outline',
    iconColor: Colors.lavender,
    duration: 5,
    isFree: true,
    isAdvanced: false,
    contraindication:
      'No recomendada para personas con hipertensión no controlada o durante el embarazo.',
    category: 'focus',
  },
  {
    id: 'foursevenate',
    name: 'Método 4-7-8',
    purposeLabel: 'Sueño profundo',
    description:
      'Creada por el Dr. Andrew Weil, esta técnica es conocida como el "tranquilizante natural" del cuerpo.',
    whatIsIt:
      'Desarrollada por el Dr. Andrew Weil basándose en la antigua práctica pranayama, esta técnica sigue un patrón asimétrico de 4-7-8 que activa profundamente el sistema nervioso parasimpático.',
    whatIsItFor:
      'Especialmente efectiva para conciliar el sueño, reducir la ansiedad y calmar ataques de pánico. Muchos usuarios reportan dormirse en menos de 60 segundos después de practicarla regularmente.',
    howItWorks:
      'La exhalación prolongada (el doble de la inhalación) y la retención extendida fuerzan al cuerpo a entrar en modo de descanso, reduciendo la frecuencia cardíaca y preparando el cuerpo para dormir.',
    pattern: [
      { type: 'inhale', duration: 4, label: 'Inhala' },
      { type: 'hold', duration: 7, label: 'Retén' },
      { type: 'exhale', duration: 8, label: 'Exhala' },
    ],
    iconName: 'moon-outline',
    iconColor: '#5B7FFF',
    duration: 10,
    isFree: true,
    isAdvanced: false,
    category: 'sleep',
  },
  {
    id: 'cyclic',
    name: 'Suspiro Cíclico',
    purposeLabel: 'Alivio rápido del estrés',
    description:
      'Validado por Stanford, el suspiro cíclico es la forma más rápida de reducir el estrés en tiempo real.',
    whatIsIt:
      'El suspiro cíclico (cyclic sighing) fue validado por un estudio de la Universidad de Stanford en 2023. Es una técnica que enfatiza exhalaciones prolongadas para activar rápidamente la calma.',
    whatIsItFor:
      'La herramienta más rápida para reducir el estrés en tiempo real. Ideal para usar en cualquier momento que sientas ansiedad o tensión.',
    howItWorks:
      'La exhalación prolongada activa directamente el sistema nervioso parasimpático. A diferencia de otras técnicas, muestra resultados desde la primera respiración.',
    pattern: [
      { type: 'inhale', duration: 4, label: 'Inhala' },
      { type: 'exhale', duration: 8, label: 'Exhala' },
    ],
    iconName: 'trending-down-outline',
    iconColor: Colors.amber,
    duration: 5,
    isFree: true,
    isAdvanced: false,
    category: 'relaxation',
  },
  {
    id: 'wim_hof',
    name: 'Método Wim Hof',
    purposeLabel: 'Energía y vitalidad',
    description:
      'Técnica de respiración intensa que combina hiperventilación controlada con retención para aumentar la energía y fortalecer el sistema inmune.',
    whatIsIt:
      'Creado por el atleta extremo Wim Hof, este método combina 30 respiraciones rápidas y profundas seguidas de una retención prolongada. Es una de las técnicas más intensas y energizantes.',
    whatIsItFor:
      'Para aumentar la energía, mejorar la resistencia al frío, fortalecer el sistema inmunológico y aumentar la claridad mental. Ideal para las mañanas.',
    howItWorks:
      'La hiperventilación controlada altera temporalmente el pH sanguíneo y los niveles de CO2, activando la respuesta simpática. La retención posterior genera una profunda relajación por contraste.',
    pattern: [
      { type: 'inhale', duration: 2, label: 'Inhala' },
      { type: 'exhale', duration: 1.5, label: 'Exhala' },
    ],
    iconName: 'flame-outline',
    iconColor: Colors.coral,
    duration: 10,
    isFree: true,
    isAdvanced: true,
    contraindication:
      'No practicar en el agua, conduciendo o durante el embarazo. No recomendada para personas con epilepsia o problemas cardíacos.',
    category: 'energy',
  },
  {
    id: 'pranayama',
    name: 'Respiración Alterna',
    purposeLabel: 'Balance mental',
    description:
      'Antigua técnica yogui que equilibra los hemisferios cerebrales alternando la respiración entre fosas nasales.',
    whatIsIt:
      'Nadi Shodhana o respiración alterna es una técnica milenaria del yoga que consiste en alternar la respiración entre la fosa nasal izquierda y derecha. Es una de las prácticas de pranayama más importantes.',
    whatIsItFor:
      'Ideal para equilibrar la mente, mejorar la concentración y prepararse para la meditación. Ayuda a armonizar los hemisferios cerebrales.',
    howItWorks:
      'Al alternar las fosas nasales, se equilibra la actividad entre los hemisferios cerebrales izquierdo (lógico) y derecho (creativo), creando un estado de balance mental óptimo.',
    pattern: [
      { type: 'inhale', duration: 4, label: 'Inhala' },
      { type: 'hold', duration: 2, label: 'Retén' },
      { type: 'exhale', duration: 4, label: 'Exhala' },
      { type: 'holdEmpty', duration: 2, label: 'Retén vacío' },
    ],
    iconName: 'sync-outline',
    iconColor: '#E091C9',
    duration: 10,
    isFree: true,
    isAdvanced: false,
    category: 'focus',
  },
];

export function getTechniqueById(id: string): Technique | undefined {
  return techniques.find((t) => t.id === id);
}
