import {
  Atom,
  BookOpen,
  Code2,
  Cpu,
  Database,
  Globe2,
  Sigma,
} from 'lucide-react';

interface CategoryIconProps {
  name: string;
  size?: number;
  color?: string;
}

export function CategoryIcon({ name, size = 22, color }: CategoryIconProps) {
  const props = { size, color };
  switch (name) {
    case 'Code2':
      return <Code2 {...props} />;
    case 'Cpu':
      return <Cpu {...props} />;
    case 'Database':
      return <Database {...props} />;
    case 'Sigma':
      return <Sigma {...props} />;
    case 'Atom':
      return <Atom {...props} />;
    case 'Globe2':
      return <Globe2 {...props} />;
    default:
      return <BookOpen {...props} />;
  }
}
