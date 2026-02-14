interface Props {
  completed: number;
  total: number;
}

export const TodoProgress = ({ completed, total }: Props) => {
  if (total === 0) return null;

  const percent = Math.round((completed / total) * 100);

  return (
    <div className="mb-6 bg-white/80 backdrop-blur-sm rounded-lg shadow-lg p-4">
      <div className="flex justify-between text-sm text-slate-600 mb-2">
        <span>{completed} de {total} completadas</span>
        <span>{percent}%</span>
      </div>

      <div className="w-full bg-slate-200 rounded-full h-2">
        <div
          className="bg-gradient-to-r from-green-400 to-green-500 h-2 rounded-full transition-all"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
};
