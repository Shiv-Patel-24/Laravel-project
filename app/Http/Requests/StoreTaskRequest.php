<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreTaskRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'project_id' => 'nullable|exists:projects,id', 
            'title' => 'required|string|max:255',
            'description' => 'required|string', 
            'deadline' => 'nullable|date',
            'skill' => 'nullable|string|max:255',
            'tool' => 'nullable|string|max:255',
            'Responsible' => 'nullable|string|max:255',
        ];
    }

    public function message() {
        return [
            'title.required' => "Title is required",
            'title.unique' => "Title must be unique",
            "description.required" => "Description is required",
            "Responsible.required" => "resonsible person is required",
            "tool.required" => "tool is required",
            "skill.required" => "skill is required",
            'deadline.required' => 'deadline is required',
        ];
    }
}
