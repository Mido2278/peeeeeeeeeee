import { useState } from "react";
import { Doc } from "../../convex/_generated/dataModel";

interface TaskListProps {
  tasks: Doc<"tasks">[];
  onToggle: (taskId: string) => void;
  onDelete: (taskId: string) => void;
}

export function TaskList({ tasks, onToggle, onDelete }: TaskListProps) {
  const [expandedTask, setExpandedTask] = useState<string | null>(null);

  if (tasks.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border p-8 text-center">
        <div className="text-6xl mb-4">📝</div>
        <h3 className="text-xl font-semibold text-gray-600 mb-2">
          لا توجد مهام حالياً
        </h3>
        <p className="text-gray-500">
          ابدأ بإضافة مهمة جديدة لتنظيم يومك
        </p>
      </div>
    );
  }

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('ar-SA', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const isOverdue = (dueDate: number) => {
    return new Date(dueDate) < new Date() && new Date(dueDate).toDateString() !== new Date().toDateString();
  };

  const isToday = (dueDate: number) => {
    return new Date(dueDate).toDateString() === new Date().toDateString();
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
        📋 قائمة المهام ({tasks.length})
      </h2>
      
      <div className="grid gap-4">
        {tasks.map((task) => (
          <div
            key={task._id}
            className={`bg-white rounded-xl shadow-sm border transition-all duration-200 hover:shadow-md ${
              task.completed ? "opacity-75" : ""
            } ${
              task.dueDate && isOverdue(task.dueDate) && !task.completed
                ? "border-red-300 bg-red-50"
                : task.dueDate && isToday(task.dueDate) && !task.completed
                ? "border-orange-300 bg-orange-50"
                : "border-gray-200"
            }`}
          >
            <div className="p-4">
              <div className="flex items-start gap-4">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => onToggle(task._id)}
                  className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500 mt-1"
                />
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3
                        className={`text-lg font-semibold ${
                          task.completed
                            ? "line-through text-gray-500"
                            : "text-gray-800"
                        }`}
                      >
                        {task.title}
                      </h3>
                      
                      {task.description && (
                        <p className="text-gray-600 mt-1 text-sm">
                          {task.description}
                        </p>
                      )}
                      
                      <div className="flex flex-wrap items-center gap-3 mt-3">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            task.priority === "high"
                              ? "bg-red-100 text-red-800"
                              : task.priority === "medium"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-green-100 text-green-800"
                          }`}
                        >
                          {task.priority === "high"
                            ? "🔴 عالية"
                            : task.priority === "medium"
                            ? "🟡 متوسطة"
                            : "🟢 منخفضة"}
                        </span>
                        
                        {task.category && (
                          <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                            📁 {task.category}
                          </span>
                        )}
                        
                        {task.recurring && (
                          <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-xs font-medium">
                            🔄 {task.recurringType === "daily" ? "يومياً" : 
                                task.recurringType === "weekly" ? "أسبوعياً" : "شهرياً"}
                          </span>
                        )}
                        
                        {task.dueDate && (
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                              isOverdue(task.dueDate) && !task.completed
                                ? "bg-red-100 text-red-800"
                                : isToday(task.dueDate)
                                ? "bg-orange-100 text-orange-800"
                                : "bg-gray-100 text-gray-800"
                            }`}
                          >
                            📅 {formatDate(task.dueDate)}
                            {isOverdue(task.dueDate) && !task.completed && " (متأخر)"}
                            {isToday(task.dueDate) && " (اليوم)"}
                          </span>
                        )}
                        
                        {task.reminderTime && (
                          <span className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-xs font-medium">
                            ⏰ {task.reminderTime}
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setExpandedTask(
                          expandedTask === task._id ? null : task._id
                        )}
                        className="text-gray-400 hover:text-gray-600 p-1"
                        title="تفاصيل أكثر"
                      >
                        {expandedTask === task._id ? "▼" : "▶"}
                      </button>
                      <button
                        onClick={() => onDelete(task._id)}
                        className="text-red-400 hover:text-red-600 p-1"
                        title="حذف المهمة"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                  
                  {expandedTask === task._id && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                        <div>
                          <strong>تاريخ الإنشاء:</strong><br />
                          {new Date(task._creationTime).toLocaleString('ar-SA')}
                        </div>
                        {task.dueDate && (
                          <div>
                            <strong>تاريخ الاستحقاق:</strong><br />
                            {new Date(task.dueDate).toLocaleString('ar-SA')}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
