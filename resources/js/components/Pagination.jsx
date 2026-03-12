import React from "react";
import { Link } from "@inertiajs/react";

export default function Pagination({ links }) {
    if (links.length <= 3) return null;

    return (
        <div className="flex flex-wrap justify-center items-center gap-1 mt-6 mb-4">
            {links.map((link, index) => {
                const label = link.label
                    .replace("&laquo;", "«")
                    .replace("&raquo;", "»");

                return link.url === null ? (
                    <div
                        key={index}
                        className="px-4 py-2 text-sm text-gray-400 bg-white border border-gray-200 rounded-md cursor-not-allowed"
                    >
                        {label}
                    </div>
                ) : (
                    <Link
                        key={index}
                        href={link.url}
                        className={`px-4 py-2 text-sm rounded-md border transition-colors ${
                            link.active
                                ? "bg-gray-900 text-white border-gray-900 font-medium shadow-sm"
                                : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
                        }`}
                    >
                        {label}
                    </Link>
                );
            })}
        </div>
    );
}
