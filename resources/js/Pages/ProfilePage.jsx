import React, { useState } from "react";
import { useForm, usePage } from "@inertiajs/react";

// 'profiles' is the data passed from the Controller's index method
export default function ProfilePage({ profiles }) {
    const { editId, setEditId } = useState(null);

    // 1. Setup Form Handling
    const { data, setData, post, put, processing, reset, errors } = useForm({
        name: "",
        last_name: "",
    });

    console.log(
        usePage().props,
        "this is usePage props from Profile.jsx file ",
    );

    // 2. Handle Submit
    const handleSubmit = (e) => {
        e.preventDefault();

        if (editId) {
            put(`/profile/${editId}`, {
                onSuccess: () => {
                    reset();
                    setEditId(null);
                },
            });
        } else {
            // Send POST request to '/profile'
            post("/profile", {
                onSuccess: () => {
                    reset();
                },
            });
        }
    };

    const handleEdit = (profile) => {
        setEditId(profile.id);
        setData({
            name: profile.name,
            last_name: profile.last_name,
        });
    };

    const handleCancel = () => {
        reset();
        setEditId(null);
    };

    return (
        // <div style={{ padding: "40px", maxWidth: "600px", margin: "0 auto" }}>
        <div style={{ padding: "40px", maxWidth: "600px", margin: "0 auto" }}>
            <h1 className="text-2xl font-bold mb-4">Add Profile</h1>

            <form onSubmit={handleSubmit} className="mb-8 space-y-4">
                <div>
                    <input
                        type="text"
                        placeholder="Enter Name"
                        value={data.name}
                        onChange={(e) => setData("name", e.target.value)}
                        className="border p-2 w-full rounded-full"
                    />
                    {errors.name && (
                        <div style={{ color: "red" }}>{errors.name}</div>
                    )}
                </div>
                <br />
                <div>
                    <input
                        type="text"
                        placeholder="Enter Last Name"
                        value={data.last_name}
                        onChange={(e) => setData("last_name", e.target.value)}
                        className="border p-2 w-full rounded-full"
                    />
                    {errors.last_name && (
                        <div style={{ color: "red" }}>{errors.last_name}</div>
                    )}
                </div>
                <br />
                <button
                    type="submit"
                    disabled={processing}
                    className="bg-blue-500 text-black px-4 py-2 rounded-full border border-blue-900 hover:bg-blue-600 transition-colors duration-300    "
                >
                    {/* {processing ? "Saving..." : "Save Profile"} */}
                    {processing
                        ? "saving."
                        : editId
                          ? "update profile"
                          : "save profile"}
                </button>

                {editId && (
                    <button onClick={handleCancel}>
                        <b>
                            <i>Cancel</i>
                        </b>
                    </button>
                )}
            </form>

            <hr className="my-8" />

            <h2 className="text-xl font-bold mb-4">Current Profiles</h2>

            <div className="space-y-4">
                {profiles.map((profile) => (
                    <div
                        key={profile.id}
                        className="p-4 border rounded shadow bg-white"
                    >
                        <h3 className="font-bold">{profile.name}</h3>
                        <p className="text-gray-600">{profile.last_name}</p>
                        <small className="text-gray-400">
                            ID: {profile.id}
                        </small>
                        <div>
                            <button onClick={() => handleEdit(profile)}>
                                <b>
                                    <i>Edit</i>
                                </b>
                            </button>
                        </div>
                    </div>
                ))}

                {profiles.length === 0 && (
                    <p>No profiles found. Add one above!</p>
                )}
            </div>
        </div>
    );
}
