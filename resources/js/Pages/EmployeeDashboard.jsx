import React, { useState } from "react";
import { Head, router, Link, usePage, useForm } from "@inertiajs/react";
import {
    LogOut,
    Calendar,
    CheckSquare,
    Plus,
    Pencil,
    Trash2,
    X,
} from "lucide-react";

const EmployeeDashboard = ({ tasks, projects }) => {
    const { auth } = usePage().props;
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState(null);

    const {
        data,
        setData,
        post,
        patch,
        processing,
        errors,
        reset,
        clearErrors,
    } = useForm({
        title: "",
        description: "",
        project_id: "",
        deadline: "",
        status: "pending",
        tool: "",
        skill: "",
        Responsible: "",
    });

    const openCreateModal = () => {
        setEditingTask(null);
        reset();
        clearErrors();
        setIsModalOpen(true);
    };

    const openEditModal = (task) => {
        setEditingTask(task);
        setData({
            title: task.title,
            description: task.description || "",
            project_id: task.project_id || "",
            deadline: task.deadline || "",
            status: task.status,
            tool: task.tool || "",
            skill: task.skill || "",
            Responsible: task.Responsible || "",
        });
        clearErrors();
        setIsModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingTask) {
            patch(`/employee/tasks/${editingTask.id}`, {
                onSuccess: () => setIsModalOpen(false),
            });
        } else {
            post("/employee/tasks", { onSuccess: () => setIsModalOpen(false) });
        }
    };

    const handleDelete = (id) => {
        if (confirm("Are you sure you want to delete this task?")) {
            router.delete(`/employee/tasks/${id}`);
        }
    };

    const handleStatusChange = (taskId, newStatus) => {
        router.patch(
            `/employee/tasks/${taskId}/status`,
            { status: newStatus },
            { preserveScroll: true },
        );
    };

    return (
        <div className="min-h-screen bg-gray-50 font-sans flex flex-col">
            <Head title="Employee Dashboard" />

            <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="text-xl font-bold tracking-wider text-gray-900 flex items-center gap-2">
                        <CheckSquare className="w-5 h-5 text-gray-900" />
                        TASK<span className="text-gray-400">PRO</span>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-3">
                            <div className="h-8 w-8 rounded-full bg-gray-900 text-white flex items-center justify-center text-sm font-bold">
                                {auth?.user?.name?.charAt(0).toUpperCase()}
                            </div>
                            <span className="text-sm font-medium text-gray-700">
                                {auth?.user?.name}
                            </span>
                        </div>
                        <div className="h-6 w-px bg-gray-200"></div>
                        <Link
                            href="/logout"
                            method="post"
                            as="button"
                            className="text-sm font-medium text-gray-500 hover:text-gray-900 flex items-center gap-2"
                        >
                            <LogOut className="w-4 h-4" /> Logout
                        </Link>
                    </div>
                </div>
            </header>

            <main className="flex-1 max-w-6xl w-full mx-auto p-6 lg:p-8">
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">
                            My Workspace
                        </h1>
                        <p className="text-sm text-gray-500 mt-1">
                            Manage, create, and update the status of your
                            assigned tasks.
                        </p>
                    </div>
                    <button
                        onClick={openCreateModal}
                        className="bg-gray-900 hover:bg-black text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-colors shadow-sm"
                    >
                        <Plus className="w-4 h-4" /> Add Task
                    </button>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase">
                                        Task Details
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase">
                                        Project
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase">
                                        Update Status
                                    </th>
                                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-100">
                                {tasks.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan="4"
                                            className="px-6 py-16 text-center"
                                        >
                                            <CheckSquare className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                                            <p className="text-gray-500 font-medium">
                                                You have no tasks right now!
                                            </p>
                                        </td>
                                    </tr>
                                ) : (
                                    tasks.map((task) => (
                                        <tr
                                            key={task.id}
                                            className="hover:bg-gray-50 group"
                                        >
                                            <td className="px-6 py-4">
                                                <div className="font-bold text-gray-900">
                                                    {task.title}
                                                </div>
                                                <div className="text-sm text-gray-500 mt-1 max-w-xs truncate">
                                                    {task.description}
                                                </div>
                                                {task.deadline && (
                                                    <div className="text-xs text-gray-400 flex items-center gap-1 mt-2">
                                                        <Calendar className="w-3 h-3" />{" "}
                                                        {new Date(
                                                            task.deadline,
                                                        ).toLocaleDateString()}
                                                    </div>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 text-sm font-medium text-gray-700">
                                                {task.project?.name ||
                                                    "Independent Task"}
                                            </td>
                                            <td className="px-6 py-4">
                                                <select
                                                    value={task.status}
                                                    onChange={(e) =>
                                                        handleStatusChange(
                                                            task.id,
                                                            e.target.value,
                                                        )
                                                    }
                                                    className="text-sm font-medium rounded-lg border-gray-300 shadow-sm focus:ring-gray-900 focus:border-gray-900 text-gray-700 bg-white"
                                                >
                                                    <option value="pending">
                                                        Pending
                                                    </option>
                                                    <option value="in_progress">
                                                        In Progress
                                                    </option>
                                                    <option value="completed">
                                                        Completed
                                                    </option>
                                                </select>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button
                                                        onClick={() =>
                                                            openEditModal(task)
                                                        }
                                                        className="text-gray-500 hover:text-gray-900 hover:bg-gray-200 p-2 rounded-md"
                                                    >
                                                        <Pencil className="w-4 h-4" />
                                                    </button>
                                                    <button
                                                        onClick={() =>
                                                            handleDelete(
                                                                task.id,
                                                            )
                                                        }
                                                        className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-md"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>

            {isModalOpen && (
                <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold text-gray-900">
                                {editingTask ? "Edit Task" : "Create New Task"}
                            </h3>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="text-gray-400 hover:text-gray-600"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        {/* <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Task Title
                                </label>
                                <input
                                    type="text"
                                    value={data.title}
                                    onChange={(e) =>
                                        setData("title", e.target.value)
                                    }
                                    className="block w-full rounded-lg border-gray-300 sm:text-sm"
                                />
                                {errors.title && (
                                    <p className="text-red-500 text-xs mt-1">
                                        {errors.title}
                                    </p>
                                )}
                            </div>

                            {!editingTask && projects.length > 0 && (
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Link to Project (Optional)
                                    </label>
                                    <select
                                        value={data.project_id}
                                        onChange={(e) =>
                                            setData(
                                                "project_id",
                                                e.target.value,
                                            )
                                        }
                                        className="block w-full rounded-lg border-gray-300 sm:text-sm"
                                    >
                                        <option value="">-- None --</option>
                                        {projects.map((p) => (
                                            <option key={p.id} value={p.id}>
                                                {p.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            )}

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Deadline
                                </label>
                                <input
                                    type="date"
                                    value={data.deadline}
                                    onChange={(e) =>
                                        setData("deadline", e.target.value)
                                    }
                                    className="block w-full rounded-lg border-gray-300 sm:text-sm"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Description
                                </label>
                                <textarea
                                    value={data.description}
                                    onChange={(e) =>
                                        setData("description", e.target.value)
                                    }
                                    rows="3"
                                    className="block w-full rounded-lg border-gray-300 sm:text-sm"
                                ></textarea>
                            </div>

                            <div className="pt-4 flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="px-4 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-black disabled:opacity-50"
                                >
                                    Save Task
                                </button>
                            </div>
                        </form> */}
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Task Title
                                </label>
                                <input
                                    type="text"
                                    value={data.title}
                                    onChange={(e) =>
                                        setData("title", e.target.value)
                                    }
                                    className="block w-full rounded-lg border-gray-300 sm:text-sm"
                                />
                                {errors.title && (
                                    <p className="text-red-500 text-xs mt-1">
                                        {errors.title}
                                    </p>
                                )}
                            </div>

                            {!editingTask && projects.length > 0 && (
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Link to Project (Optional)
                                    </label>
                                    <select
                                        value={data.project_id}
                                        onChange={(e) =>
                                            setData(
                                                "project_id",
                                                e.target.value,
                                            )
                                        }
                                        className="block w-full rounded-lg border-gray-300 sm:text-sm"
                                    >
                                        <option value="">-- None --</option>
                                        {projects.map((p) => (
                                            <option key={p.id} value={p.id}>
                                                {p.name}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.project_id && (
                                        <p className="text-red-500 text-xs mt-1">
                                            {errors.project_id}
                                        </p>
                                    )}
                                </div>
                            )}

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Deadline
                                </label>
                                <input
                                    type="date"
                                    value={data.deadline}
                                    onChange={(e) =>
                                        setData("deadline", e.target.value)
                                    }
                                    className="block w-full rounded-lg border-gray-300 sm:text-sm"
                                />
                                {errors.deadline && (
                                    <p className="text-red-500 text-xs mt-1">
                                        {errors.deadline}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Description
                                </label>
                                <textarea
                                    value={data.description}
                                    onChange={(e) =>
                                        setData("description", e.target.value)
                                    }
                                    rows="3"
                                    className="block w-full rounded-lg border-gray-300 sm:text-sm"
                                ></textarea>
                                {errors.description && (
                                    <p className="text-red-500 text-xs mt-1">
                                        {errors.description}
                                    </p>
                                )}
                            </div>

                            <div className="pt-4 flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="px-4 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-black disabled:opacity-50"
                                >
                                    Save Task
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default EmployeeDashboard;
