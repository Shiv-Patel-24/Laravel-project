import React from "react";
import { Head, router, useForm } from "@inertiajs/react";
import { Plus, Trash2, Calendar, User as UserIcon } from "lucide-react";
import AdminLayout from "../../Layouts/AdminLayout";
import Pagination from "../../Components/Pagination";

const Tasks = ({ tasks, projects, employees }) => {
    const { data, setData, post, processing, errors, reset } = useForm({
        title: "",
        description: "",
        Responsible: "",
        tool: "",
        skill: "",
        assigned_to: "",
        status: "pending",
        deadline: "",
        project_id: "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post("/tasks", {
            onSuccess: () => reset(),
        });
    };

    const updateStatus = (id, newStatus) => {
        router.patch(
            `/admin/tasks/${id}`,
            { status: newStatus },
            { preserveScroll: true },
        );
    };

    const handleDelete = (id) => {
        if (confirm("Are you sure you want to delete this task?")) {
            router.delete(`/admin/tasks/${id}`);
        }
    };

    return (
        <div className="w-full space-y-6">
            <Head title="Task Management" />

            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
                        Task Management
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">
                        Create, assign, and track individual tasks.
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Form Section */}
                <div className="xl:col-span-1">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <div className="flex items-center gap-2 mb-6 border-b border-gray-100 pb-4">
                            <Plus className="w-5 h-5 text-gray-800" />
                            <h2 className="text-lg font-semibold text-gray-900">
                                New Task
                            </h2>
                        </div>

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
                                    className="block w-full rounded-lg border-gray-300 shadow-sm focus:ring-gray-900 focus:border-gray-900 sm:text-sm transition-colors"
                                    placeholder="e.g. Design Homepage UI"
                                />
                                {errors.title && (
                                    <div className="text-red-500 text-xs mt-1">
                                        {errors.title}
                                    </div>
                                )}
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Project
                                    </label>
                                    <select
                                        value={data.project_id}
                                        onChange={(e) =>
                                            setData(
                                                "project_id",
                                                e.target.value,
                                            )
                                        }
                                        className="block w-full rounded-lg border-gray-300 shadow-sm focus:ring-gray-900 focus:border-gray-900 sm:text-sm transition-colors bg-white"
                                    >
                                        <option value="">-- Select --</option>
                                        {projects &&
                                            projects.map((project) => (
                                                <option
                                                    key={project.id}
                                                    value={project.id}
                                                >
                                                    {project.name}
                                                </option>
                                            ))}
                                    </select>
                                    {errors.project_id && (
                                        <div className="text-red-500 text-xs mt-1">
                                            {errors.project_id}
                                        </div>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Assign To
                                    </label>
                                    <select
                                        value={data.assigned_to}
                                        onChange={(e) =>
                                            setData(
                                                "assigned_to",
                                                e.target.value,
                                            )
                                        }
                                        className="block w-full rounded-lg border-gray-300 shadow-sm focus:ring-gray-900 focus:border-gray-900 sm:text-sm transition-colors bg-white"
                                    >
                                        <option value="">-- Employee --</option>
                                        {employees &&
                                            employees.map((emp) => (
                                                <option
                                                    key={emp.id}
                                                    value={emp.id}
                                                >
                                                    {emp.name}
                                                </option>
                                            ))}
                                    </select>
                                    {errors.assigned_to && (
                                        <div className="text-red-500 text-xs mt-1">
                                            {errors.assigned_to}
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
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
                                        className="block w-full rounded-lg border-gray-300 shadow-sm focus:ring-gray-900 focus:border-gray-900 sm:text-sm transition-colors"
                                    />
                                    {errors.deadline && (
                                        <div className="text-red-500 text-xs mt-1">
                                            {errors.deadline}
                                        </div>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Status
                                    </label>
                                    <select
                                        value={data.status}
                                        onChange={(e) =>
                                            setData("status", e.target.value)
                                        }
                                        className="block w-full rounded-lg border-gray-300 shadow-sm focus:ring-gray-900 focus:border-gray-900 sm:text-sm transition-colors bg-white"
                                    >
                                        <option value="pending">Pending</option>
                                        <option value="in_progress">
                                            In Progress
                                        </option>
                                        <option value="completed">
                                            Completed
                                        </option>
                                    </select>
                                    {errors.status && (
                                        <div className="text-red-500 text-xs mt-1">
                                            {errors.status}
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Responsible
                                    </label>
                                    <input
                                        type="text"
                                        value={data.Responsible}
                                        onChange={(e) =>
                                            setData(
                                                "Responsible",
                                                e.target.value,
                                            )
                                        }
                                        className="block w-full rounded-lg border-gray-300 shadow-sm focus:ring-gray-900 focus:border-gray-900 sm:text-sm transition-colors"
                                    />
                                    {errors.Responsible && (
                                        <div className="text-red-500 text-xs mt-1">
                                            {errors.Responsible}
                                        </div>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Tool
                                    </label>
                                    <input
                                        type="text"
                                        value={data.tool}
                                        onChange={(e) =>
                                            setData("tool", e.target.value)
                                        }
                                        className="block w-full rounded-lg border-gray-300 shadow-sm focus:ring-gray-900 focus:border-gray-900 sm:text-sm transition-colors"
                                    />
                                    {errors.tool && (
                                        <div className="text-red-500 text-xs mt-1">
                                            {errors.tool}
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Skill
                                </label>
                                <input
                                    type="text"
                                    value={data.skill}
                                    onChange={(e) =>
                                        setData("skill", e.target.value)
                                    }
                                    className="block w-full rounded-lg border-gray-300 shadow-sm focus:ring-gray-900 focus:border-gray-900 sm:text-sm transition-colors"
                                />
                                {errors.skill && (
                                    <div className="text-red-500 text-xs mt-1">
                                        {errors.skill}
                                    </div>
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
                                    rows="2"
                                    className="block w-full rounded-lg border-gray-300 shadow-sm focus:ring-gray-900 focus:border-gray-900 sm:text-sm transition-colors"
                                ></textarea>
                                {errors.description && (
                                    <div className="text-red-500 text-xs mt-1">
                                        {errors.description}
                                    </div>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full mt-4 bg-gray-900 hover:bg-black text-white font-medium py-2.5 px-4 rounded-lg transition-colors shadow-sm disabled:opacity-50"
                            >
                                {processing ? "Saving..." : "Create Task"}
                            </button>
                        </form>
                    </div>
                </div>

                {/* Table Section */}
                <div className="xl:col-span-2 flex flex-col">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-x-auto scrollbar-hide flex-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                        Task
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                        Assignment
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                        Status
                                    </th>
                                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {tasks.data.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan="4"
                                            className="px-6 py-12 text-center text-gray-500"
                                        >
                                            No tasks assigned yet.
                                        </td>
                                    </tr>
                                ) : (
                                    tasks.data.map((task) => (
                                        <tr
                                            key={task.id}
                                            className="hover:bg-gray-50 transition-colors group"
                                        >
                                            <td className="px-6 py-4">
                                                <div className="font-bold text-gray-900">
                                                    {task.title}
                                                </div>
                                                <div
                                                    className="text-xs text-gray-500 mt-1 max-w-xs truncate"
                                                    title={task.description}
                                                >
                                                    {task.description}
                                                </div>
                                                {task.deadline && (
                                                    <div className="text-xs text-gray-400 flex items-center gap-1 mt-2">
                                                        <Calendar className="w-3 h-3" />
                                                        {new Date(
                                                            task.deadline,
                                                        ).toLocaleDateString()}
                                                    </div>
                                                )}
                                            </td>

                                            <td className="px-6 py-4">
                                                <div className="flex flex-col gap-2">
                                                    <div className="flex items-center gap-1.5 text-sm">
                                                        <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-xs font-medium border border-gray-200">
                                                            PROJ
                                                        </span>
                                                        <span className="font-medium text-gray-800">
                                                            {task.project
                                                                ?.name ||
                                                                "None"}
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center gap-1.5 text-sm">
                                                        <UserIcon className="w-3.5 h-3.5 text-gray-400" />
                                                        <span className="text-gray-600">
                                                            {task
                                                                .assignedEmployee
                                                                ?.name ||
                                                                task
                                                                    .assigned_employee
                                                                    ?.name ||
                                                                "Unassigned"}
                                                        </span>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="px-6 py-4">
                                                <select
                                                    value={task.status}
                                                    onChange={(e) =>
                                                        updateStatus(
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
                                                <button
                                                    onClick={() =>
                                                        handleDelete(task.id)
                                                    }
                                                    className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 hover:text-gray-900 bg-gray-50 hover:bg-gray-200 p-2 rounded-md"
                                                    title="Delete Task"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                    <Pagination links={tasks.links} />
                </div>
            </div>
        </div>
    );
};

Tasks.layout = (page) => <AdminLayout>{page}</AdminLayout>;

export default Tasks;
