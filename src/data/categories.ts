import { Category } from '../types/quiz';

export const CATEGORIES: Category[] = [
  {
    id: 'web-react',
    name: 'Desenvolvimento Web & React',
    shortName: 'Web & React',
    description:
      'DOM, TypeScript, hooks do React, gerenciamento de estado, acessibilidade e arquitetura front-end moderna.',
    icon: 'Code2',
    accentColor: '#3b82f6',
    gradient: 'linear-gradient(135deg, rgba(59,130,246,0.22), rgba(99,102,241,0.12))',
    tags: ['React', 'TypeScript', 'CSS', 'Web APIs'],
  },
  {
    id: 'algoritmos',
    name: 'Algoritmos & Estruturas',
    shortName: 'Algoritmos',
    description:
      'Complexidade assintótica (Big O), árvores, grafos, ordenação, recursão e programação dinâmica.',
    icon: 'Cpu',
    accentColor: '#8b5cf6',
    gradient: 'linear-gradient(135deg, rgba(139,92,246,0.22), rgba(168,85,247,0.12))',
    tags: ['Big O', 'Grafos', 'Árvores', 'Lógica'],
  },
  {
    id: 'banco-dados',
    name: 'Banco de Dados & SQL',
    shortName: 'Banco de Dados',
    description:
      'Modelagem relacional, normalização, índices, transações ACID, consultas SQL e bancos NoSQL.',
    icon: 'Database',
    accentColor: '#06b6d4',
    gradient: 'linear-gradient(135deg, rgba(6,182,212,0.22), rgba(59,130,246,0.12))',
    tags: ['SQL', 'ACID', 'Índices', 'Modelagem'],
  },
  {
    id: 'matematica',
    name: 'Matemática & Lógica',
    shortName: 'Matemática',
    description:
      'Álgebra linear, probabilidade, estatística, cálculo, combinatória e raciocínio lógico-dedutivo.',
    icon: 'Sigma',
    accentColor: '#6366f1',
    gradient: 'linear-gradient(135deg, rgba(99,102,241,0.22), rgba(139,92,246,0.12))',
    tags: ['Probabilidade', 'Álgebra', 'Lógica', 'Cálculo'],
  },
  {
    id: 'ciencias',
    name: 'Ciências & Física',
    shortName: 'Ciências',
    description:
      'Mecânica clássica, termodinâmica, eletromagnetismo, biologia celular e química fundamental.',
    icon: 'Atom',
    accentColor: '#a855f7',
    gradient: 'linear-gradient(135deg, rgba(168,85,247,0.22), rgba(236,72,153,0.12))',
    tags: ['Física', 'Química', 'Biologia', 'Energia'],
  },
  {
    id: 'historia',
    name: 'História & Geopolítica',
    shortName: 'História',
    description:
      'Revoluções industriais, história do Brasil, geopolítica contemporânea e grandes marcos da humanidade.',
    icon: 'Globe2',
    accentColor: '#38bdf8',
    gradient: 'linear-gradient(135deg, rgba(56,189,248,0.22), rgba(99,102,241,0.12))',
    tags: ['Brasil', 'Contemporânea', 'Geopolítica'],
  },
];

export function getCategoryById(id: string): Category | undefined {
  return CATEGORIES.find((cat) => cat.id === id);
}
