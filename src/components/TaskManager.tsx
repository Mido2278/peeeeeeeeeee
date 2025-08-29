import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { TaskForm } from "./TaskForm";
import { TaskList } from "./TaskList";
import { TaskStats } from "./TaskStats";
import { toast } from "sonner";

export function TaskManager() {
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState<"all" | "completed" | "pending">("all");
  const [selectedDate, setSelectedDate] = useState<string>("");

  const tasks = useQuery(api.tasks.getTasks, {
    filter,
    date: selectedDate ? new Date(selectedDate).getTime() : undefined,
  });
  
  const todayTasks = useQuery(api.tasks.getTodayTasks);
  const toggleTask = useMutation(api.tasks.toggleTask);
  const deleteTask = useMutation(api.tasks.deleteTask);

  const handleToggleTask = async (taskId: string) => {
    try {
      await toggleTask({ taskId: taskId as any });
      toast.success("تم تحديث المهمة بنجاح!");
    } catch (error) {
      toast.error("حدث خطأ في تحديث المهمة");
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    try {
      await deleteTask({ taskId: taskId as any });
      toast.success("تم حذف المهمة بنجاح!");
    } catch (error) {
      toast.error("حدث خطأ في حذف المهمة");
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="space-y-6">
      {/* Stats */}
      <TaskStats tasks={tasks || []} todayTasks={todayTasks || []} />

      {/* Controls */}
      <div className="bg-white rounded-xl shadow-sm border p-6">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setShowForm(!showForm)}
              className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg"
            >
              {showForm ? "إلغاء" : "➕ إضافة مهمة جديدة"}
            </button>
            
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as any)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">جميع المهام</option>
              <option value="pending">المهام المعلقة</option>
              <option value="completed">المهام المكتملة</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700">التاريخ:</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            {selectedDate && (
              <button
                onClick={() => setSelectedDate("")}
                className="text-gray-500 hover:text-gray-700 px-2"
                title="مسح التاريخ"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {showForm && (
          <div className="mt-6 pt-6 border-t">
            <TaskForm onSuccess={() => setShowForm(false)} />
          </div>
        )}
      </div>

      {/* Today's Tasks Highlight */}
      {!selectedDate && todayTasks && todayTasks.length > 0 && (
        <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl shadow-sm border border-orange-200 p-6">
          <h3 className="text-xl font-bold text-orange-800 mb-4 flex items-center gap-2">
            🔥 مهام اليوم ({todayTasks.length})
          </h3>
          <div className="grid gap-3">
            {todayTasks.map((task) => (
              <div
                key={task._id}
                className={`flex items-center gap-3 p-3 rounded-lg border ${
                  task.completed
                    ? "bg-green-50 border-green-200"
                    : "bg-white border-orange-200"
                }`}
              >
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggleTask(task._id)}
                  className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                />
                <div className="flex-1">
                  <span
                    className={`font-medium ${
                      task.completed
                        ? "line-through text-gray-500"
                        : "text-gray-800"
                    }`}
                  >
                    {task.title}
                  </span>
                  {task.reminderTime && (
                    <span className="text-sm text-orange-600 mr-2">
                      ⏰ {task.reminderTime}
                    </span>
                  )}
                </div>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    task.priority === "high"
                      ? "bg-red-100 text-red-800"
                      : task.priority === "medium"
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-green-100 text-green-800"
                  }`}
                >
                  {task.priority === "high"
                    ? "عالية"
                    : task.priority === "medium"
                    ? "متوسطة"
                    : "منخفضة"}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Task List */}
      <TaskList
        tasks={tasks || []}
        onToggle={handleToggleTask}
        onDelete={handleDeleteTask}
      />
    </div>
  );
}
