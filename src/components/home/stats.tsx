import { Building, Map, BedDouble } from 'lucide-react';

const stats = [
  {
    icon: <Map className="h-8 w-8 text-primary" />,
    value: '15+',
    label: 'Cities',
  },
  {
    icon: <Building className="h-8 w-8 text-primary" />,
    value: '450+',
    label: 'Residences',
  },
  {
    icon: <BedDouble className="h-8 w-8 text-primary" />,
    value: '50,000+',
    label: 'Beds',
  },
];

export function Stats() {
  return (
    <div className="bg-secondary">
      <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-3 gap-8 text-center">
          {stats.map(stat => (
            <div key={stat.label} className="flex items-center justify-center gap-4">
              <div className="flex-shrink-0">{stat.icon}</div>
              <div className="text-left">
                <p className="text-2xl font-bold font-headline text-primary">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
