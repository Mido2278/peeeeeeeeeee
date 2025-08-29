import { Doc } from "../../convex/_generated/dataModel";

interface TaskStatsProps {
  tasks: Doc<"tasks">[];
  todayTasks: Doc<"tasks">[];
}

export function TaskStats({ tasks, todayTasks }: TaskStatsProps) {
  const completedTasks = tasks.filter(task => task.completed).length;
  const pendingTasks = tasks.filter(task => !task.completed).length;
  const highPriorityTasks = tasks.filter(task => task.priority === "high" && !task.completed).length;
  const todayCompletedTasks = todayTasks.filter(task => task.completed).length;
  
  const overdueTasks = tasks.filter(task => {
    if (!task.dueDate || task.completed) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return new Date(task.dueDate) < today;
  }).length;

  const completionRate = tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0;
  const todayCompletionRate = todayTasks.length > 0 ? Math.round((todayCompletedTasks / todayTasks.length) * 100) : 0;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl p-4 shadow-lg">
        <div className="text-2xl font-bold">{tasks.length}</div>
        <div className="text-sm opacity-90">إجمالي المهام</div>
      </div>
      
      <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl p-4 shadow-lg">
        <div className="text-2xl font-bold">{completedTasks}</div>
        <div className="text-sm opacity-90">مكتملة</div>
      </div>
      
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl p-4 shadow-lg">
        <div className="text-2xl font-bold">{pendingTasks}</div>
        <div className="text-sm opacity-90">معلقة</div>
      </div>
      
      <div className="bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl p-4 shadow-lg">
        <div className="text-2xl font-bold">{highPriorityTasks}</div>
        <div className="text-sm opacity-90">عالية الأولوية</div>
      </div>
      
      <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl p-4 shadow-lg">
        <div className="text-2xl font-bold">{todayTasks.length}</div>
        <div className="text-sm opacity-90">مهام اليوم</div>
      </div>
      
      <div className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white rounded-xl p-4 shadow-lg">
        <div className="text-2xl font-bold">{completionRate}%</div>
        <div className="text-sm opacity-90">معدل الإنجاز</div>
      </div>
      
      {overdueTasks > 0 && (
        <div className="bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl p-4 shadow-lg md:col-span-2">
          <div className="text-2xl font-bold">{overdueTasks}</div>
          <div className="text-sm opacity-90">⚠️ مهام متأخرة</div>
        </div>
      )}
      
      {todayTasks.length > 0 && (
        <div className="bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-xl p-4 shadow-lg md:col-span-2">
          <div className="text-2xl font-bold">{todayCompletionRate}%</div>
          <div className="text-sm opacity-90">🎯 إنجاز اليوم</div>
        </div>
      )}
    </div>
  );
}
