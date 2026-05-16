import React, { useEffect, useState } from 'react';
import axios from 'axios';

const statuses = ['Pending', 'In Progress', 'Completed'];
const priorities = ['Low', 'Medium', 'High'];

const emptyTask = {
    student_id: '',
    category_id: '',
    title: '',
    description: '',
    status: 'Pending',
    priority: 'Medium',
    due_date: '',
};

const emptyStudent = {
    name: '',
    email: '',
    course: '',
};

function App() {
    const [students, setStudents] = useState([]);
    const [categories, setCategories] = useState([]);
    const [tasks, setTasks] = useState([]);
    const [taskForm, setTaskForm] = useState(emptyTask);
    const [studentForm, setStudentForm] = useState(emptyStudent);
    const [editingTask, setEditingTask] = useState(null);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [studentsRes, categoriesRes, tasksRes] = await Promise.all([
                axios.get('/api/students'),
                axios.get('/api/task-categories'),
                axios.get('/api/tasks'),
            ]);

            setStudents(studentsRes.data);
            setCategories(categoriesRes.data);
            setTasks(tasksRes.data);
            setError('');
        } catch (err) {
            setError('Unable to load tracker data. Please refresh.');
        }
    };

    const showMessage = (text) => {
        setMessage(text);
        setTimeout(() => setMessage(''), 3000);
    };

    const handleStudentSubmit = async (event) => {
        event.preventDefault();
        try {
            await axios.post('/api/students', studentForm);
            setStudentForm(emptyStudent);
            showMessage('Student added successfully.');
            fetchData();
        } catch (err) {
            const detail = err?.response?.data?.message || 'Unable to save student.';
            setError(detail);
        }
    };

    const handleTaskSubmit = async (event) => {
        event.preventDefault();

        if (!taskForm.student_id || !taskForm.category_id || !taskForm.title || !taskForm.due_date) {
            setError('Please complete all required task fields.');
            return;
        }

        try {
            if (editingTask) {
                await axios.put(`/api/tasks/${editingTask.id}`, taskForm);
                showMessage('Task updated successfully.');
            } else {
                await axios.post('/api/tasks', taskForm);
                showMessage('Task created successfully.');
            }

            setTaskForm(emptyTask);
            setEditingTask(null);
            setError('');
            fetchData();
        } catch (err) {
            const detail = err?.response?.data?.message || 'Unable to save task.';
            setError(detail);
        }
    };

    const handleEditTask = (task) => {
        setEditingTask(task);

        setTaskForm({
            student_id: task.student.id,
            category_id: task.category.id,
            title: task.title,
            description: task.description || '',
            status: task.status,
            priority: task.priority,

            due_date: task.due_date.split('T')[0],

            id: task.id,
        });

        setError('');
    };

    const handleDeleteTask = async (taskId) => {
        if (!confirm('Delete this task?')) {
            return;
        }

        try {
            await axios.delete(`/api/tasks/${taskId}`);
            showMessage('Task deleted.');
            fetchData();
        } catch (err) {
            setError('Unable to delete task.');
        }
    };

    const handleDeleteStudent = async (studentId) => {
        if (!confirm('Deleting this student will remove all tasks for them. Continue?')) {
            return;
        }

        try {
            await axios.delete(`/api/students/${studentId}`);
            showMessage('Student deleted.');
            fetchData();
        } catch (err) {
            setError('Unable to delete student.');
        }
    };

    const resetTaskForm = () => {
        setTaskForm(emptyTask);
        setEditingTask(null);
        setError('');
    };

    const taskSummary = tasks.reduce(
        (summary, task) => {
            summary.total += 1;
            summary[task.status] = (summary[task.status] || 0) + 1;
            return summary;
        },
        { total: 0, Pending: 0, 'In Progress': 0, Completed: 0 }
    );

    return (
        <div className="min-h-screen bg-slate-100 text-slate-900">
            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                <header className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <div>
                        <p className="text-sm text-slate-600">Student Task Tracker</p>
                        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">School Assignment Dashboard</h1>
                        <p className="mt-2 max-w-2xl text-sm text-slate-600">Manage student tasks, deadlines, status, and course assignments with PHP, MySQL, Laravel MVC, and React.</p>
                    </div>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        <div className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
                            <p className="text-sm text-slate-500">Students</p>
                            <p className="mt-2 text-2xl font-semibold">{students.length}</p>
                        </div>
                        <div className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
                            <p className="text-sm text-slate-500">Tasks</p>
                            <p className="mt-2 text-2xl font-semibold">{taskSummary.total}</p>
                        </div>
                        <div className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
                            <p className="text-sm text-slate-500">Completed</p>
                            <p className="mt-2 text-2xl font-semibold">{taskSummary.Completed}</p>
                        </div>
                        <div className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
                            <p className="text-sm text-slate-500">Pending</p>
                            <p className="mt-2 text-2xl font-semibold">{taskSummary.Pending}</p>
                        </div>
                    </div>
                </header>

                {message ? (
                    <div className="mb-6 rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700 ring-1 ring-emerald-200">{message}</div>
                ) : null}

                {error ? (
                    <div className="mb-6 rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700 ring-1 ring-rose-200">{error}</div>
                ) : null}

                <div className="grid gap-6 xl:grid-cols-[360px_1fr]">
                    <aside className="space-y-6">
                        <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                            <h2 className="mb-3 text-xl font-semibold">Add New Student</h2>
                            <form className="space-y-4" onSubmit={handleStudentSubmit}>
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-slate-700">Name</label>
                                    <input value={studentForm.name} onChange={(event) => setStudentForm({ ...studentForm, name: event.target.value })} className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm shadow-sm outline-none transition focus:border-slate-500" placeholder="Student name" required />
                                </div>
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-slate-700">Email</label>
                                    <input type="email" value={studentForm.email} onChange={(event) => setStudentForm({ ...studentForm, email: event.target.value })} className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm shadow-sm outline-none transition focus:border-slate-500" placeholder="student@example.com" required />
                                </div>
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-slate-700">Course</label>
                                    <input value={studentForm.course} onChange={(event) => setStudentForm({ ...studentForm, course: event.target.value })} className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm shadow-sm outline-none transition focus:border-slate-500" placeholder="e.g. Computer Science" required />
                                </div>
                                <button type="submit" className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">Save Student</button>
                            </form>
                        </section>

                        <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                            <div className="flex items-center justify-between">
                                <h2 className="text-xl font-semibold">Student List</h2>
                                <span className="text-xs text-slate-500">{students.length}</span>
                            </div>
                            <div className="mt-4 space-y-3">
                                {students.map((student) => (
                                    <div key={student.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                                        <div className="flex items-center justify-between gap-3">
                                            <div>
                                                <p className="font-semibold text-slate-900">{student.name}</p>
                                                <p className="mt-1 text-sm text-slate-600">{student.course}</p>
                                            </div>
                                            <button onClick={() => handleDeleteStudent(student.id)} className="rounded-full bg-rose-100 px-3 py-1 text-sm text-rose-700 transition hover:bg-rose-200">Delete</button>
                                        </div>
                                        <p className="mt-3 text-sm text-slate-600">{student.tasks_count} task(s)</p>
                                    </div>
                                ))}
                                {!students.length ? <p className="text-sm text-slate-500">No students yet. Add one above.</p> : null}
                            </div>
                        </section>
                    </aside>

                    <main className="space-y-6">
                        <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                                <div>
                                    <h2 className="text-xl font-semibold">Task Manager</h2>
                                    <p className="mt-1 text-sm text-slate-600">Create, update, and complete assignments for students.</p>
                                </div>
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">{editingTask ? 'Edit mode' : 'Create mode'}</span>
                                    <button onClick={resetTaskForm} className="rounded-full bg-slate-500 px-3 py-1 text-sm font-semibold text-white transition hover:bg-slate-600">Reset form</button>
                                </div>
                            </div>

                            <form id="taskForm" className="mt-6 grid gap-4 lg:grid-cols-2" onSubmit={handleTaskSubmit}>
                                <div className="space-y-4">
                                    <div>
                                        <label className="mb-1 block text-sm font-medium text-slate-700">Student</label>
                                        <select value={taskForm.student_id} onChange={(event) => setTaskForm({ ...taskForm, student_id: event.target.value })} className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm shadow-sm outline-none focus:border-slate-500" required>
                                            <option value="">Select a student</option>
                                            {students.map((student) => (
                                                <option key={student.id} value={student.id}>{student.name} — {student.course}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="mb-1 block text-sm font-medium text-slate-700">Category</label>
                                        <select value={taskForm.category_id} onChange={(event) => setTaskForm({ ...taskForm, category_id: event.target.value })} className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm shadow-sm outline-none focus:border-slate-500" required>
                                            <option value="">Select a category</option>
                                            {categories.map((category) => (
                                                <option key={category.id} value={category.id}>{category.name}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="mb-1 block text-sm font-medium text-slate-700">Title</label>
                                        <input value={taskForm.title} onChange={(event) => setTaskForm({ ...taskForm, title: event.target.value })} className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm shadow-sm outline-none focus:border-slate-500" placeholder="Assignment title" required />
                                    </div>
                                    <div>
                                        <label className="mb-1 block text-sm font-medium text-slate-700">Due date</label>
                                        <input type="date" value={taskForm.due_date} onChange={(event) => setTaskForm({ ...taskForm, due_date: event.target.value })} className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm shadow-sm outline-none focus:border-slate-500" required />
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div>
                                        <label className="mb-1 block text-sm font-medium text-slate-700">Status</label>
                                        <select value={taskForm.status} onChange={(event) => setTaskForm({ ...taskForm, status: event.target.value })} className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm shadow-sm outline-none focus:border-slate-500" required>
                                            {statuses.map((status) => (
                                                <option key={status} value={status}>{status}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="mb-1 block text-sm font-medium text-slate-700">Priority</label>
                                        <select value={taskForm.priority} onChange={(event) => setTaskForm({ ...taskForm, priority: event.target.value })} className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm shadow-sm outline-none focus:border-slate-500" required>
                                            {priorities.map((priority) => (
                                                <option key={priority} value={priority}>{priority}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="h-full">
                                        <label className="mb-1 block text-sm font-medium text-slate-700">Description</label>
                                        <textarea value={taskForm.description} onChange={(event) => setTaskForm({ ...taskForm, description: event.target.value })} rows={5} className="w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-sm shadow-sm outline-none focus:border-slate-500" placeholder="Task details" />
                                    </div>
                                    <button type="submit" className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">Save task</button>
                                </div>
                            </form>
                        </section>

                        <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                                <div>
                                    <h2 className="text-xl font-semibold">Task List</h2>
                                    <p className="mt-1 text-sm text-slate-600">All tasks are stored and retrieved from the Laravel backend.</p>
                                </div>
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">{tasks.length} items</span>
                                    <button onClick={() => { resetTaskForm(); document.getElementById('taskForm')?.scrollIntoView({ behavior: 'smooth' }); }} className="rounded-full bg-slate-900 px-3 py-1 text-sm font-semibold text-white transition hover:bg-slate-800">Create Task</button>
                                </div>
                            </div>

                            <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200">
                                <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                                    <thead className="bg-slate-50 text-slate-700">
                                        <tr>
                                            <th className="px-4 py-4 font-medium">Title</th>
                                            <th className="px-4 py-4 font-medium">Student</th>
                                            <th className="px-4 py-4 font-medium">Category</th>
                                            <th className="px-4 py-4 font-medium">Priority</th>
                                            <th className="px-4 py-4 font-medium">Status</th>
                                            <th className="px-4 py-4 font-medium">Due</th>
                                            <th className="px-4 py-4 font-medium">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-200 bg-white">
                                        {tasks.map((task) => (
                                            <tr key={task.id} className="hover:bg-slate-50">
                                                <td className="px-4 py-4">{task.title}</td>
                                                <td className="px-4 py-4">{task.student?.name || 'Unknown'}</td>
                                                <td className="px-4 py-4">{task.category?.name || 'Uncategorized'}</td>
                                                <td className="px-4 py-4">{task.priority}</td>
                                                <td className="px-4 py-4">
                                                    <span className={`inline-flex rounded-full px-3 py-1 text-[11px] font-semibold ${task.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' : task.status === 'In Progress' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-700'}`}>
                                                        {task.status}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-4">{task.due_date}</td>
                                                <td className="px-4 py-4">
                                                    <div className="flex flex-wrap gap-2">
                                                        <button onClick={() => handleEditTask(task)} className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white hover:bg-slate-800">Edit</button>
                                                        <button onClick={() => handleDeleteTask(task.id)} className="rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-200">Delete</button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                        {!tasks.length ? (
                                            <tr>
                                                <td colSpan={7} className="px-4 py-6 text-center text-sm text-slate-500">No tasks available. Add a new task to get started.</td>
                                            </tr>
                                        ) : null}
                                    </tbody>
                                </table>
                            </div>
                        </section>
                    </main>
                </div>
            </div>
        </div>
    );
}

export default App;
