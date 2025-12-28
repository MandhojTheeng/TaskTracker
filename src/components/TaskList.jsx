import React from 'react';

const formatDate = (dateString) => {
  if (!dateString) return <span className="text-slate-400">No due date</span>;

  const date = new Date(dateString);
  if (isNaN(date.getTime())) return <span className="text-slate-400">Invalid date</span>;

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

const formatDateMobile = (dateString) => {
  if (!dateString) return 'No due date';

  const date = new Date(dateString);
  if (isNaN(date.getTime())) return 'Invalid date';

  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
};

export default function TaskList({ tasks, onEdit, onDelete }) {
  if (tasks.length === 0) return null;

  return (
    <div className="w-full">
      {/* Desktop Table View - PERFECT ALIGNMENT + NO FLASH */}
      <div className="hidden md:block bg-white rounded-[2rem] overflow-hidden border border-slate-100 shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-50 bg-[#FBFBFB]">
              <th className="px-8 py-5 text-[11px] font-bold text-slate-500 uppercase tracking-normal">
                Description
              </th>
              <th className="px-8 py-5 text-[11px] font-bold text-slate-500 uppercase tracking-normal">
                Status
              </th>
              <th className="px-8 py-5 text-[11px] font-bold text-slate-500 uppercase tracking-normal">
                Deadline
              </th>
              <th className="px-8 py-5 text-[11px] font-bold text-slate-500 uppercase tracking-normal text-right">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task, index) => (
              <tr
                key={task.id}
                className="hover:bg-slate-50/50 transition-all duration-300 ease-out border-b border-slate-50 last:border-b-0"
              >
                <td className="px-8 py-6">
                  <div
                    className={`text-[15px] font-medium transition-colors duration-300 ${
                      task.status === 'Done' ? 'text-slate-300 line-through' : 'text-slate-900'
                    }`}
                  >
                    {task.title}
                  </div>
                </td>

                <td className="px-8 py-6">
                  <span
                    className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold border transition-all duration-300 ${
                      task.status === 'Done'
                        ? 'bg-emerald-50 text-emerald-600 border-emerald-100'
                        : 'bg-amber-50 text-amber-600 border-amber-100'
                    }`}
                  >
                    <div
                      className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
                        task.status === 'Done' ? 'bg-emerald-500' : 'bg-amber-500'
                      }`}
                    />
                    {task.status === 'Done' ? 'Completed' : 'In Progress'}
                  </span>
                </td>

                <td className="px-8 py-6">
                  <span className="text-[13px] text-slate-500 font-medium">
                    {formatDate(task.dueDate)}
                  </span>
                </td>

                <td className="px-8 py-6 text-right">
                  <div className="flex justify-end items-center gap-2">
                    <button
                      onClick={() => onEdit(task)}
                      className="p-2 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors duration-200 focus:outline-none"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                        <path d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => onDelete(task.id)}
                      className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors duration-200 focus:outline-none"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                        <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View - unchanged and smooth */}
      <div className="md:hidden space-y-4">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300"
          >
            <div className="flex justify-between items-start mb-3">
              <span
                className={`px-2.5 py-1 rounded-full text-[10px] font-bold border transition-all duration-300 ${
                  task.status === 'Done'
                    ? 'bg-emerald-50 text-emerald-600 border-emerald-100'
                    : 'bg-amber-50 text-amber-600 border-amber-100'
                }`}
              >
                {task.status === 'Done' ? 'Completed' : 'In Progress'}
              </span>
              <div className="flex gap-1">
                <button
                  onClick={() => onEdit(task)}
                  className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors focus:outline-none"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                </button>
                <button
                  onClick={() => onDelete(task.id)}
                  className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors focus:outline-none"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>

            <h3
              className={`text-[16px] font-semibold mb-3 transition-colors duration-300 ${
                task.status === 'Done' ? 'text-slate-300 line-through' : 'text-slate-900'
              }`}
            >
              {task.title}
            </h3>

            <div className="flex items-center gap-2 text-slate-500 text-[12px] font-medium border-t border-slate-50 pt-3">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {formatDateMobile(task.dueDate)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}