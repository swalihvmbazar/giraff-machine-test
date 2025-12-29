<?php

namespace App\Http\Controllers;

use App\Http\Requests\UserRequest;
use App\Models\User;
use Exception;
use Inertia\Inertia;

class UserController extends Controller
{
    /**
     * Display a listing of the resource.
     */

    
    public function index()
    {
        $users = User::paginate(10);
        return Inertia::render('users/index', ['users' => $users]);
    }

    public function trashedUsers(){
        $users = User::onlyTrashed()->paginate(10);
        return Inertia::render('users/trashed', ['users' => $users]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('users/create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(UserRequest $request)
    {
        try{
            $validated = $request->validated();

            if ($request->hasFile('photo')) {
                $path = $request->file('photo')->store('photos', 'public');
                $validated['photo'] = $path;
            }
            $validated['password'] = bcrypt($validated['password']);

           User::create($validated);

            return redirect()->route('users.index')->with('success', 'User created successfully.');

        }catch(Exception $e){
            return redirect()->back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $user = User::findOrFail($id);
        return Inertia::render('users/show', ['user' => $user]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $user = User::findOrFail($id);
        return Inertia::render('users/edit', ['user' => $user]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UserRequest $request, string $id)
    {
        try{
            $user = User::findOrFail($id);
            $validated = $request->validated();
                
            if ($request->hasFile('photo')) {
                $path = $request->file('photo')->store('photos', 'public');
                $validated['photo'] = $path;
            }else{
                unset($validated['photo']);
            }

            if(!empty($validated['password'])){
                $validated['password'] = bcrypt($validated['password']);
            }else{
                unset($validated['password']);
            }

            $user->update($validated);

            return redirect()->route('users.index')->with('success', 'User updated successfully.');
        }
        catch(Exception $e){
            return redirect()->back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        try{
            $user = User::findOrFail($id);
            $user->delete();

            return redirect()->route('users.index')->with('success', 'User trashed successfully.');
        }
        catch(Exception $e){
            return redirect()->back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    public function restore(string $id)  {
        try{
            $user = User::withTrashed()->findOrFail($id);
            $user->restore();

            return redirect()->route('users.trashed')->with('success', 'User restored successfully.');
        }
        catch(Exception $e){
            return redirect()->back()->withErrors(['error' => $e->getMessage()]);
        }
        
    }

    public function deletePermanently(string $id)  {
        try{
            $user = User::withTrashed()->findOrFail($id);
            $user->forceDelete();

            return redirect()->route('users.trashed')->with('success', 'User permanently deleted successfully.');
        }
        catch(Exception $e){
            return redirect()->back()->withErrors(['error' => $e->getMessage()]);
        }
        
    }
}
