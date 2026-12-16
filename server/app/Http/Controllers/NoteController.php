<?php

namespace App\Http\Controllers;

use App\Models\Note;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class NoteController extends Controller
{
    public function index(): JsonResponse
    {
        $notes = Note::orderByDesc('id')->get();
        return response()->json($notes);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'text' => 'nullable|string',
            'category' => 'nullable|string|max:100',
            'priority' => 'nullable|string|max:50',
            'tags' => 'nullable|array',
            'pinned' => 'boolean',
            'done' => 'boolean',
        ]);

        $note = Note::create([
            'title' => trim($validated['title']),
            'text' => trim($validated['text'] ?? ''),
            'category' => $validated['category'] ?? 'Учеба',
            'priority' => $validated['priority'] ?? 'Средний',
            'tags' => $validated['tags'] ?? [],
            'pinned' => (bool) ($validated['pinned'] ?? false),
            'done' => (bool) ($validated['done'] ?? false),
        ]);

        return response()->json($note, 201);
    }

    public function update(Request $request, Note $note): JsonResponse
    {
        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'text' => 'nullable|string',
            'category' => 'nullable|string|max:100',
            'priority' => 'nullable|string|max:50',
            'tags' => 'nullable|array',
            'pinned' => 'boolean',
            'done' => 'boolean',
        ]);

        if (array_key_exists('title', $validated)) {
            $validated['title'] = trim($validated['title']);
        }
        if (array_key_exists('text', $validated)) {
            $validated['text'] = trim($validated['text'] ?? '');
        }

        $note->update($validated);

        return response()->json($note);
    }

    public function destroy(Note $note): JsonResponse
    {
        $note->delete();
        return response()->json(['success' => true]);
    }
}
