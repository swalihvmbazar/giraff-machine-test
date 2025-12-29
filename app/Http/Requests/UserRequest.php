<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UserRequest extends FormRequest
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
        $userId = $this->route('user') ?? null;
        
        return [
            'prefixname' => ['nullable', 'string', 'max:10'],
            'firstname' => ['required', 'string', 'max:255'],
            'middlename' => ['nullable', 'string', 'max:255'],
            'lastname' => ['required', 'string', 'max:255'],
            'suffixname' => ['nullable', 'string', 'max:10'],
            'username' => ['required', 'string', 'max:255', 'unique:users,username' . ($userId ? ",$userId" : '')],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:users,email' . ($userId ? ",$userId" : '')],
            'password' => $userId ? ['nullable', 'string', 'min:8'] : ['required', 'string', 'min:8'],
            'photo' => ['nullable', 'image', 'max:2048'],
        ];
    }
}
