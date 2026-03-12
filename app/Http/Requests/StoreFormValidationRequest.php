<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreFormValidationRequest extends FormRequest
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
            'name' => 'required|string|max:50',
            "last_name" => 'required|string|max:50',
            'email' => 'required|email|unique:form_validations,email',
            'website' => 'required|url',
            'password' => 'required|string|min:8',
            'description' => 'nullable|string|max:255',
        ];
    }

    public function message() {
        return [
            'name.required' => 'Name is required',
            'last_name.required' => 'Last Name is required',
            'email.required' => 'Email is required',
            'email.email' => 'Email must be a valid email address',
            'email.unique' => 'Email already exists',
            'website.url' => 'Website must be a valid URL',
            'password.required' => 'Password is required',
            'password.min' => 'Password must be at least 8 characters', 
        ];
    }
}
