import { useState } from 'react';
import { useTasks } from './hooks/useTasks';
import TaskList from './components/TaskList';
import TaskFormModal from './components/TaskFormModal';
import SearchBar from './components/SearchBar';

const MenuIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

const ChevronLeftIcon = ({ rotated }) => (
  <svg
    className={`w-4 h-4 transition-transform duration-500 ${rotated ? 'rotate-180' : ''}`}
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M11 19l-7-7 7-7" />
  </svg>
);

const CloseIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const AllTasksIcon = () => (
  <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h7" />
  </svg>
);

const CheckIcon = () => (
  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

const SortIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 4h13M3 8h9m-9 4h9m5-4v12m0 0l-4-4m4 4l4-4" />
  </svg>
);

export default function App() {
  const {
    filteredAndSearchedTasks,
    addTask,
    updateTask,
    deleteTask,
    filter,
    setFilter,
    searchTerm,
    setSearchTerm,
    sortBy,
    setSortBy,
  } = useTasks();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);

  const handleOpenModal = (task = null) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setEditingTask(null);
    setIsModalOpen(false);
  };

  const onSave = (data) => {
    if (editingTask) {
      updateTask({ ...editingTask, ...data });
    } else {
      addTask(data);
    }
    handleCloseModal();
  };

  const sidebarItems = [
    { id: 'All', label: 'All Tasks', icon: <AllTasksIcon /> },
    { id: 'Pending', label: 'In Progress', dot: 'bg-amber-500' },
    { id: 'Done', label: 'Completed', dot: 'bg-emerald-500' },
  ];

  const sortOptions = [
    { id: 'date', label: 'By Date' },
    { id: 'title', label: 'By Name' },
  ];

  return (
    <div className="flex h-screen bg-[#FBFBFB] text-slate-900 antialiased font-sans overflow-hidden relative">
      <style dangerouslySetInnerHTML={{ __html: `
        button:focus, button:active, button:focus-visible {
          outline: none !important;
          box-shadow: none !important;
          -webkit-tap-highlight-color: transparent;
        }
      `}} />
      
      {/* ==================== SIDEBAR ==================== */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50 bg-[#F9FAFB] border-r border-slate-100 flex flex-col 
          transition-all duration-500 ease-in-out
          md:relative md:translate-x-0 
          ${isSidebarOpen ? 'translate-x-0 w-72' : '-translate-x-full md:translate-x-0'}
          ${isMinimized ? 'md:w-20' : 'md:w-72'}
        `}
      >
        <div className={`p-6 flex items-center border-b border-slate-50 bg-white shrink-0 ${isMinimized ? 'md:justify-center' : 'justify-between'}`}>
          <div className={`flex items-center gap-3 transition-opacity duration-300 ${(isMinimized && !isSidebarOpen) ? 'md:opacity-0 md:hidden' : 'flex'}`}>
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-md shadow-blue-50">
              <CheckIcon />
            </div>
            <span className="font-semibold text-base tracking-tight text-slate-900 uppercase">TaskFlow</span>
          </div>
          
          <button
            type="button"
            onClick={() => setIsMinimized(!isMinimized)}
            className="hidden md:flex p-2 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors focus:outline-none focus:ring-0"
          >
            <ChevronLeftIcon rotated={isMinimized} />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-1.5 overflow-x-hidden">
          <div className={`text-[11px] font-bold text-slate-500 uppercase tracking-widest px-3 mb-4 transition-opacity ${(isMinimized && !isSidebarOpen) ? 'md:opacity-0' : 'opacity-100'}`}>
            Workspace
          </div>

          {sidebarItems.map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => {
                setFilter(item.id);
                setIsSidebarOpen(false);
              }}
              className={`
                w-full flex items-center rounded-xl text-[14px] font-medium transition-all duration-300 
                focus:outline-none focus:ring-0 select-none
                ${ (isMinimized && !isSidebarOpen) ? 'md:justify-center px-0 py-3' : 'px-4 py-2.5 gap-4' }
                ${filter === item.id 
                  ? 'bg-white shadow-sm border border-slate-50 text-blue-600' 
                  : 'text-slate-600 hover:bg-white hover:text-slate-900 active:bg-slate-100 border border-transparent'}
              `}
            >
              {item.icon ? (
                item.icon
              ) : (
                <div className={`w-2.5 h-2.5 rounded-full shrink-0 ${item.dot} ${filter === item.id ? 'ring-4 ring-blue-50' : ''}`} />
              )}
              <span className={`transition-opacity duration-300 whitespace-nowrap ${(isMinimized && !isSidebarOpen) ? 'md:hidden' : 'block'}`}>
                {item.label}
              </span>
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-slate-100 bg-[#F9FAFB]">
          <span className={`text-[9px] font-bold text-slate-400 block uppercase tracking-widest mb-1 ${(isMinimized && !isSidebarOpen) ? 'md:hidden' : ''}`}>
            System Architect
          </span>
          <span className={`text-sm font-semibold text-slate-800 ${(isMinimized && !isSidebarOpen) ? 'md:text-[10px] md:text-center' : ''}`}>
            {(isMinimized && !isSidebarOpen) ? 'MT' : 'Mandhoj Theeng'}
          </span>
        </div>
      </aside>

      {/* ==================== MAIN CONTENT ==================== */}
      <main className="flex-1 flex flex-col bg-white overflow-hidden w-full">
        <header className="h-20 border-b border-slate-100 flex items-center justify-between px-6 md:px-8 bg-white shrink-0">
          <div className="flex items-center gap-6 flex-1">
            <button
              type="button"
              onClick={() => setIsSidebarOpen(true)}
              className="md:hidden p-2 text-slate-500 focus:outline-none focus:ring-0"
            >
              <MenuIcon />
            </button>

            <h2 className="hidden lg:block text-xl font-light text-slate-900 tracking-tight whitespace-nowrap">
              Daily <span className="font-bold">Sprint</span>
            </h2>

            <div className="flex items-center gap-4 flex-1 max-w-2xl">
              <div className="flex-1">
                <SearchBar value={searchTerm} onChange={setSearchTerm} />
              </div>

              <div className="relative">
                <div className="flex items-center gap-2">
                  <span className="hidden sm:block text-[11px] font-bold text-slate-400 uppercase tracking-widest">Sort:</span>
                  <button
                    onClick={() => setIsSortOpen(!isSortOpen)}
                    className={`
                      flex items-center gap-2 px-4 py-2.5 rounded-xl border transition-all duration-200 focus:outline-none focus:ring-0
                      ${isSortOpen 
                        ? 'bg-white border-blue-200 shadow-sm text-blue-600' 
                        : 'bg-slate-50 border-slate-100 hover:bg-slate-100 text-slate-600'}
                    `}
                  >
                    <SortIcon />
                    <span className="text-sm font-semibold whitespace-nowrap">
                      {sortOptions.find(o => o.id === sortBy)?.label || 'By Date'}
                    </span>
                    <svg className={`w-3 h-3 transition-transform duration-300 ${isSortOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                </div>

                {isSortOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-10 bg-black/0"
                      onClick={() => setIsSortOpen(false)}
                    />
                    <div className="absolute right-0 mt-2 w-44 bg-white border border-slate-100 rounded-2xl shadow-xl z-20 overflow-hidden py-1">
                      {sortOptions.map((option) => (
                        <button
                          key={option.id}
                          onClick={() => {
                            setSortBy(option.id);
                            setIsSortOpen(false);
                          }}
                          className={`
                            w-full text-left px-4 py-3 text-sm font-medium transition-colors focus:outline-none focus:ring-0
                            ${sortBy === option.id ? 'text-blue-600 bg-blue-50/50' : 'text-slate-600 hover:bg-slate-50'}
                          `}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleOpenModal()}
            className="ml-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl text-xs font-bold transition-all shadow-lg active:scale-95 shrink-0 focus:outline-none focus:ring-0"
          >
            + Create Task
          </button>
        </header>

        <div className="flex-1 overflow-auto p-4 md:p-10 bg-[#FAFAFA]">
          <div className="max-w-5xl mx-auto h-full">
            {filteredAndSearchedTasks.length > 0 ? (
              <TaskList
                tasks={filteredAndSearchedTasks}
                onEdit={handleOpenModal}
                onDelete={deleteTask}
              />
            ) : (
              <div className="flex flex-col items-center justify-center h-full py-20 text-center">
                <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center shadow-sm border border-slate-100 mb-6">
                  <svg className="w-10 h-10 text-slate-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-light text-slate-900 mb-2">No tasks found</h3>
                <p className="text-sm font-medium text-slate-500 max-w-xs leading-relaxed mb-8">
                  {searchTerm 
                    ? `No tasks matching "${searchTerm}"`
                    : "Your list is empty for this category. Start by adding a task."}
                </p>
                {!searchTerm && (
                  <button
                    type="button"
                    onClick={() => handleOpenModal()}
                    className="group flex items-center gap-2 text-blue-600 font-bold text-[10px] uppercase tracking-[0.2em] focus:outline-none focus:ring-0"
                  >
                    <span className="w-8 h-[1px] bg-blue-200 group-hover:w-12 transition-all duration-300"></span>
                    Add First Task
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-900/10 backdrop-blur-[2px] z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-white/60 backdrop-blur-md"
          onClick={handleCloseModal} 
        >
          <div
            className="w-full max-w-xl bg-white rounded-[2rem] shadow-2xl border border-slate-100 overflow-hidden"
            onClick={(e) => e.stopPropagation()} 
          >
            <div className="px-8 py-6 border-b border-slate-50 flex justify-between items-center bg-white">
              <h3 className="font-bold text-slate-900 text-lg uppercase tracking-tight">
                {editingTask ? 'Edit Task' : 'New Entry'}
              </h3>
              <button
                type="button"
                onClick={handleCloseModal}
                className="text-slate-300 hover:text-slate-900 focus:outline-none focus:ring-0"
              >
                <CloseIcon />
              </button>
            </div>
            <div className="p-8">
              <TaskFormModal task={editingTask} onSave={onSave} onClose={handleCloseModal} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}