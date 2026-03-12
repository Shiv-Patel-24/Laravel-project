<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateTaksRequest extends FormRequest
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
            //
            "title" => "required|string|max:35|unique:tasks,title,".$this->id,
            'description' => "required|string|max:100",
            'deadline' => 'nullable|date',
            'status' => 'sometimes|required|string|in:pending,in_progress,completed',
            "Responsible" => "required|string|max:55",
            "tool" => "required|string|max:55",
            "skill" => "required|string|max:75",
        ];
    }

    public function message() {
        return [
            'title.required' => "Title is required",
            'description.required' => "Description is required",
            "Responsible.required" => "resonsible person is required",
            "tool.required" => "tool is required",
            "skill.required" => "skill is required"
        ];
    }
}
