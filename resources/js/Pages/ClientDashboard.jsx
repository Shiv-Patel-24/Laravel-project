import React, { useState } from "react";
import { Head, Link, useForm, router } from "@inertiajs/react";
import {
    LogOut,
    FolderKanban,
    ListTodo,
    CheckCircle2,
    Plus,
    Pencil,
    Trash2,
    X,
} from "lucide-react";

export default function ClientDashboard({ auth, projects }) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProject, setEditingProject] = useState(null);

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
        name: "",
        description: "",
        deadline: "",
    });

    const totalProjects = projects.length;
    const totalTasks = projects.reduce((count, p) => count + p.tasks.length, 0);
    const completedTasks = projects.reduce(
        (count, p) =>
            count + p.tasks.filter((t) => t.status === "completed").length,
        0,
    );

    const openCreateModal = () => {
        setEditingProject(null);
        reset();
        clearErrors();
        setIsModalOpen(true);
    };

    const openEditModal = (project) => {
        setEditingProject(project);
        setData({
            name: project.name,
            description: project.description || "",
            deadline: project.deadline || "",
        });
        clearErrors();
        setIsModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingProject) {
            patch(`/client/projects/${editingProject.id}`, {
                onSuccess: () => setIsModalOpen(false),
            });
        } else {
            post("/client/projects", {
                onSuccess: () => setIsModalOpen(false),
            });
        }
    };

    const handleDelete = (id) => {
        if (confirm("Delete this project? All tasks inside will be lost.")) {
            router.delete(`/client/projects/${id}`);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 font-sans relative">
            <Head title="Client Dashboard" />

            <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="text-xl font-bold tracking-wider text-gray-900">
                        TASK<span className="text-gray-400">PRO</span>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-3">
                            <div className="h-8 w-8 rounded-full bg-gray-900 text-white flex items-center justify-center text-sm font-bold">
                                {auth.user.name.charAt(0).toUpperCase()}
                            </div>
                            <span className="text-sm font-medium text-gray-700">
                                {auth.user.name}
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

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
                <div className="flex justify-between items-end">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">
                            Welcome back, {auth.user.name}
                        </h1>
                        <p className="text-sm text-gray-500 mt-1">
                            Manage your requests and track progress.
                        </p>
                    </div>
                    <button
                        onClick={openCreateModal}
                        className="bg-gray-900 hover:bg-black text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-colors shadow-sm"
                    >
                        <Plus className="w-4 h-4" /> Request Project
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex items-center gap-4">
                        <div className="h-12 w-12 rounded-lg bg-gray-100 flex items-center justify-center">
                            <FolderKanban className="w-6 h-6 text-gray-700" />
                        </div>
                        <div>
                            <h3 className="text-gray-500 text-xs uppercase font-semibold tracking-wider">
                                Your Projects
                            </h3>
                            <div className="text-2xl font-bold text-gray-900">
                                {totalProjects}
                            </div>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex items-center gap-4">
                        <div className="h-12 w-12 rounded-lg bg-gray-100 flex items-center justify-center">
                            <ListTodo className="w-6 h-6 text-gray-700" />
                        </div>
                        <div>
                            <h3 className="text-gray-500 text-xs uppercase font-semibold tracking-wider">
                                Total Tasks
                            </h3>
                            <div className="text-2xl font-bold text-gray-900">
                                {totalTasks}
                            </div>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex items-center gap-4">
                        <div className="h-12 w-12 rounded-lg bg-gray-900 flex items-center justify-center">
                            <CheckCircle2 className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h3 className="text-gray-500 text-xs uppercase font-semibold tracking-wider">
                                Completed
                            </h3>
                            <div className="text-2xl font-bold text-gray-900">
                                {completedTasks}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-6 pt-4">
                    {projects.length === 0 ? (
                        <div className="bg-white p-12 rounded-xl shadow-sm border border-gray-200 text-center">
                            <FolderKanban className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                            <h3 className="text-lg font-medium text-gray-900">
                                No Projects Yet
                            </h3>
                            <p className="text-gray-500 mt-1 mb-4">
                                Click the button above to request your first
                                project.
                            </p>
                        </div>
                    ) : (
                        projects.map((project) => (
                            <div
                                key={project.id}
                                className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
                            >
                                <div className="bg-gray-50 px-6 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-200">
                                    <div>
                                        <div className="flex items-center gap-3">
                                            <h3 className="text-lg font-bold text-gray-900">
                                                {project.name}
                                            </h3>
                                            <span
                                                className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border
                                                ${
                                                    project.status ===
                                                    "completed"
                                                        ? "bg-green-50 text-green-700 border-green-200"
                                                        : project.status ===
                                                            "in_progress"
                                                          ? "bg-yellow-50 text-yellow-700 border-yellow-200"
                                                          : "bg-white text-gray-700 border-gray-300"
                                                }`}
                                            >
                                                {project.status.replace(
                                                    "_",
                                                    " ",
                                                )}
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-500 mt-1">
                                            {project.description ||
                                                "No description provided."}
                                        </p>
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() =>
                                                openEditModal(project)
                                            }
                                            className="p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-200 rounded-md transition"
                                        >
                                            <Pencil className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={() =>
                                                handleDelete(project.id)
                                            }
                                            className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-md transition"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>

                                <div className="overflow-x-auto">
                                    <table className="min-w-full divide-y divide-gray-100">
                                        <thead className="bg-white">
                                            <tr>
                                                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                                                    Task Title
                                                </th>
                                                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                                                    Status
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-50">
                                            {project.tasks.length === 0 ? (
                                                <tr>
                                                    <td
                                                        colSpan="2"
                                                        className="px-6 py-6 text-center text-gray-500 text-sm italic"
                                                    >
                                                        No tasks added yet.
                                                    </td>
                                                </tr>
                                            ) : (
                                                project.tasks.map((task) => (
                                                    <tr
                                                        key={task.id}
                                                        className="hover:bg-gray-50/50"
                                                    >
                                                        <td className="px-6 py-3 text-sm font-medium text-gray-800">
                                                            {task.title}
                                                        </td>
                                                        <td className="px-6 py-3 text-sm">
                                                            <span className="px-2 py-1 rounded-md text-xs font-medium border bg-gray-50 text-gray-700 border-gray-200">
                                                                {task.status.replace(
                                                                    "_",
                                                                    " ",
                                                                )}
                                                            </span>
                                                        </td>
                                                    </tr>
                                                ))
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </main>

            {isModalOpen && (
                <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold text-gray-900">
                                {editingProject
                                    ? "Edit Project"
                                    : "Request New Project"}
                            </h3>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="text-gray-400 hover:text-gray-600"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Project Name
                                </label>
                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={(e) =>
                                        setData("name", e.target.value)
                                    }
                                    className="block w-full rounded-lg border-gray-300 shadow-sm focus:ring-gray-900 focus:border-gray-900 sm:text-sm"
                                />
                                {errors.name && (
                                    <p className="text-red-500 text-xs mt-1">
                                        {errors.name}
                                    </p>
                                )}
                            </div>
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
                                    className="block w-full rounded-lg border-gray-300 shadow-sm focus:ring-gray-900 focus:border-gray-900 sm:text-sm"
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
                                    className="block w-full rounded-lg border-gray-300 shadow-sm focus:ring-gray-900 focus:border-gray-900 sm:text-sm"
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
                                    Save Project
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
