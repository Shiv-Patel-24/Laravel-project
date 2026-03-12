import React from "react";
import { Head, router, useForm } from "@inertiajs/react";
import Select from "react-select";
import { Plus, Trash2, Calendar } from "lucide-react";
import AdminLayout from "../../Layouts/AdminLayout";
import Pagination from "../../Components/Pagination";

const Projects = ({ projects, clients, employees }) => {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: "",
        description: "",
        client_id: "",
        deadline: "",
        employee_ids: [],
    });

    const employeeOptions = employees.map((emp) => ({
        value: emp.id,
        label: emp.name,
    }));

    const handleEmployeeChange = (selectedOptions) => {
        const selectedIds = selectedOptions
            ? selectedOptions.map((opt) => opt.value)
            : [];
        setData("employee_ids", selectedIds);
    };

    const submit = (e) => {
        e.preventDefault();
        post("/admin/projects", {
            onSuccess: () => reset(),
        });
    };

    const updateStatus = (id, newStatus) => {
        router.patch(
            `/admin/projects/${id}`,
            { status: newStatus },
            { preserveScroll: true },
        );
    };

    const handleDelete = (id) => {
        if (
            confirm(
                "Are you sure you want to delete this project? All associated tasks will be removed.",
            )
        ) {
            router.delete(`/admin/projects/${id}`);
        }
    };

    const customSelectStyles = {
        control: (base, state) => ({
            ...base,
            borderColor: state.isFocused ? "#111827" : "#D1D5DB",
            boxShadow: state.isFocused ? "0 0 0 1px #111827" : "none",
            "&:hover": { borderColor: state.isFocused ? "#111827" : "#9CA3AF" },
            borderRadius: "0.5rem",
            padding: "0.1rem",
        }),
        option: (base, state) => ({
            ...base,
            backgroundColor: state.isSelected
                ? "#111827"
                : state.isFocused
                  ? "#F3F4F6"
                  : "white",
            color: state.isSelected ? "white" : "#111827",
            "&:active": { backgroundColor: "#374151" },
            cursor: "pointer",
        }),
        multiValue: (base) => ({
            ...base,
            backgroundColor: "#F3F4F6",
            borderRadius: "0.375rem",
        }),
        multiValueLabel: (base) => ({
            ...base,
            color: "#374151",
            fontWeight: "500",
        }),
        multiValueRemove: (base) => ({
            ...base,
            color: "#6B7280",
            "&:hover": { backgroundColor: "#E5E7EB", color: "#111827" },
            cursor: "pointer",
        }),
    };

    return (
        <div className="w-full space-y-6">
            <Head title="Manage Projects" />

            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
                        Project Management
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">
                        Create projects, assign teams, and track progress.
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                <div className="xl:col-span-1">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <div className="flex items-center gap-2 mb-6 border-b border-gray-100 pb-4">
                            <Plus className="w-5 h-5 text-gray-800" />
                            <h2 className="text-lg font-semibold text-gray-900">
                                New Project
                            </h2>
                        </div>

                        <form onSubmit={submit} className="space-y-4">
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
                                    className="block w-full rounded-lg border-gray-300 shadow-sm focus:ring-gray-900 focus:border-gray-900 sm:text-sm transition-colors"
                                    placeholder="e.g. Website Redesign"
                                />
                                {errors.name && (
                                    <div className="text-red-500 text-xs mt-1">
                                        {errors.name}
                                    </div>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Assign Client
                                </label>
                                <select
                                    value={data.client_id}
                                    onChange={(e) =>
                                        setData("client_id", e.target.value)
                                    }
                                    className="block w-full rounded-lg border-gray-300 shadow-sm focus:ring-gray-900 focus:border-gray-900 sm:text-sm transition-colors bg-white"
                                >
                                    <option value="">
                                        -- Select a Client --
                                    </option>
                                    {clients.map((client) => (
                                        <option
                                            key={client.id}
                                            value={client.id}
                                        >
                                            {client.name}
                                        </option>
                                    ))}
                                </select>
                                {errors.client_id && (
                                    <div className="text-red-500 text-xs mt-1">
                                        {errors.client_id}
                                    </div>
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
                                    Assign Team (Employees)
                                </label>
                                <Select
                                    isMulti
                                    options={employeeOptions}
                                    styles={customSelectStyles}
                                    placeholder="Search employees..."
                                    onChange={handleEmployeeChange}
                                    value={employeeOptions.filter((opt) =>
                                        data.employee_ids.includes(opt.value),
                                    )}
                                />
                                {errors.employee_ids && (
                                    <div className="text-red-500 text-xs mt-1">
                                        {errors.employee_ids}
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
                                    rows="3"
                                    className="block w-full rounded-lg border-gray-300 shadow-sm focus:ring-gray-900 focus:border-gray-900 sm:text-sm transition-colors"
                                    placeholder="Brief project overview..."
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
                                {processing ? "Creating..." : "Create Project"}
                            </button>
                        </form>
                    </div>
                </div>

                <div className="xl:col-span-2 flex flex-col">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-x-auto scrollbar-hide flex-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                        Project
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                        Team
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
                                {projects.data.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan="4"
                                            className="px-6 py-12 text-center text-gray-500"
                                        >
                                            No projects created yet.
                                        </td>
                                    </tr>
                                ) : (
                                    projects.data.map((project) => (
                                        <tr
                                            key={project.id}
                                            className="hover:bg-gray-50 transition-colors group"
                                        >
                                            <td className="px-6 py-4">
                                                <div className="font-bold text-gray-900">
                                                    {project.name}
                                                </div>
                                                <div className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                                                    <span className="font-medium text-gray-700">
                                                        Client:
                                                    </span>
                                                    {project.client?.name ||
                                                        "Unassigned"}
                                                </div>
                                                {project.deadline && (
                                                    <div className="text-xs text-gray-400 flex items-center gap-1 mt-1">
                                                        <Calendar className="w-3 h-3" />
                                                        {new Date(
                                                            project.deadline,
                                                        ).toLocaleDateString()}
                                                    </div>
                                                )}
                                            </td>

                                            <td className="px-6 py-4">
                                                <div className="flex flex-wrap gap-1">
                                                    {project.employees.length >
                                                    0 ? (
                                                        project.employees.map(
                                                            (emp) => (
                                                                <span
                                                                    key={emp.id}
                                                                    className="bg-gray-100 text-gray-700 border border-gray-200 text-xs px-2.5 py-1 rounded-md font-medium"
                                                                >
                                                                    {emp.name}
                                                                </span>
                                                            ),
                                                        )
                                                    ) : (
                                                        <span className="text-gray-400 text-sm italic">
                                                            No team
                                                        </span>
                                                    )}
                                                </div>
                                            </td>

                                            <td className="px-6 py-4">
                                                <select
                                                    value={project.status}
                                                    onChange={(e) =>
                                                        updateStatus(
                                                            project.id,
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
                                                        handleDelete(project.id)
                                                    }
                                                    className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 hover:text-gray-900 bg-gray-50 hover:bg-gray-200 p-2 rounded-md"
                                                    title="Delete Project"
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
                    <Pagination links={projects.links} />
                </div>
            </div>
        </div>
    );
};

Projects.layout = (page) => <AdminLayout>{page}</AdminLayout>;

export default Projects;
