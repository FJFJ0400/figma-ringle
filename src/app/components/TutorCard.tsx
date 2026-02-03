interface TutorCardProps {
  name: string;
  description: string;
  initial: string;
  color?: string;
}

export function TutorCard({ name, description, initial, color = 'bg-purple-500' }: TutorCardProps) {
  return (
    <div className="bg-purple-50 rounded-3xl p-6 min-w-[85%] border-2 border-purple-600">
      <div className="flex flex-col items-start">
        <div className={`w-16 h-16 ${color} rounded-full flex items-center justify-center text-white text-2xl mb-4`}>
          {initial}
        </div>
        <h3 className="text-2xl mb-2">{name}</h3>
        <p className="text-gray-500">{description}</p>
      </div>
    </div>
  );
}
