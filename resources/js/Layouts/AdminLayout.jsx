import React from "react";
import { Link, usePage } from "@inertiajs/react";
import {
    Users,
    FolderKanban,
    CheckSquare,
    LayoutDashboard,
    LogOut,
} from "lucide-react";

export default function AdminLayout({ children }) {
    const { auth } = usePage().props;
    const { url } = usePage();

    const navLinks = [
        { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
        { name: "Clients", href: "/admin/clients", icon: Users },
        { name: "Projects", href: "/admin/projects", icon: FolderKanban },
        { name: "Tasks", href: "/tasks", icon: CheckSquare },
    ];

    const currentYear = new Date().getFullYear();

    return (
        <div className="flex h-screen bg-gray-50">
            <aside className="w-64 flex-shrink-0 bg-gray-900 text-white flex flex-col">
                <div className="px-6 py-5 text-2xl font-bold tracking-wider border-b border-gray-800 flex items-center">
                    TASK<span className="text-green-500">PRO</span>
                </div>

                <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
                    {navLinks.map((link) => {
                        const Icon = link.icon;
                        const isActive = url.startsWith(link.href);
                        return (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group font-medium ${
                                    isActive
                                        ? "bg-green-600 text-white shadow-md"
                                        : "text-gray-400 hover:bg-gray-800 hover:text-white"
                                }`}
                            >
                                <Icon
                                    className={`w-5 h-5 ${isActive ? "text-white" : "text-gray-500 group-hover:text-white"}`}
                                />
                                {link.name}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-gray-800">
                    <Link
                        href="/logout"
                        method="post"
                        as="button"
                        className="flex items-center gap-3 px-4 py-3 w-full text-left text-gray-400 hover:bg-gray-800 hover:text-white rounded-lg transition-colors font-medium"
                    >
                        <LogOut className="w-5 h-5 text-gray-500 group-hover:text-white" />
                        Logout
                    </Link>
                </div>
            </aside>

            <div className="flex-1 flex flex-col overflow-hidden">
                <header className="bg-white shadow-sm border-b border-gray-200 px-8 py-4 flex items-center justify-between z-10">
                    <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                        {navLinks.find((link) => url.startsWith(link.href))
                            ?.name || "Admin Section"}
                    </h2>
                    <div className="flex items-center gap-4">
                        <div className="text-right">
                            <div className="text-sm font-medium text-gray-900">
                                {auth?.user?.name || "Administrator"}
                            </div>
                            <div className="text-xs text-gray-500 capitalize">
                                {auth?.user?.role || "admin"}
                            </div>
                        </div>
                        <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold border-2 border-white shadow-sm">
                            {auth?.user?.name?.charAt(0).toUpperCase() || "A"}
                        </div>
                    </div>
                </header>

                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-8">
                    <div className="mx-auto max-w-7xl h-full flex flex-col">
                        {children}
                    </div>
                </main>

                <footer className="bg-white border-t border-gray-200 px-8 py-4 flex items-center justify-between text-sm text-gray-500">
                    <p>
                        &copy; {currentYear} TaskPro System. All rights
                        reserved.
                    </p>
                    <p>Version Vardaam</p>
                </footer>
            </div>
        </div>
    );
}
