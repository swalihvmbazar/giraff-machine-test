<?php

namespace App\Services;

use App\Models\User;

class UserService implements UserServiceInterface
{
    public function hash(string $password): string
    {
        return bcrypt($password);
    }

    public function getUsersPaginated($perPage = 10)
    {
        return $users = User::paginate(10);
    }

    public function getTrashedUsersPaginated($perPage = 10)
    {
        return $users = User::onlyTrashed()->paginate(10);
    }

    public function store(array $data): User
    {
        $data['password'] = $this->hash($data['password']);
        return User::create($data);
    }
}
