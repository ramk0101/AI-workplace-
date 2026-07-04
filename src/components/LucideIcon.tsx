import * as Icons from 'lucide-react';

interface LucideIconProps {
  name: string;
  className?: string;
  size?: number;
}

export function LucideIcon({ name, className = '', size = 20 }: LucideIconProps) {
  // Safe cast to index the icon map
  const IconComponent = (Icons as any)[name];

  if (!IconComponent) {
    // Return a default sparkle/activity fallback if the icon name is missing
    const DefaultIcon = Icons.Sparkles;
    return <DefaultIcon className={className} size={size} />;
  }

  return <IconComponent className={className} size={size} />;
}
