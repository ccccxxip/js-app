<?php

namespace Database\Seeders;

use App\Models\Note;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        if (Note::count() > 0) {
            return;
        }

        Note::create([
            'title' => 'Подготовить лабораторную по Vue.js',
            'text' => 'Проверить работу компонентов, реактивных форм и отправку запросов на сервер.',
            'category' => 'Учеба',
            'priority' => 'Высокий',
            'tags' => ['Важное', 'Срочно'],
            'pinned' => true,
            'done' => false,
        ]);

        Note::create([
            'title' => 'Купить продукты на неделю',
            'text' => 'Молоко, хлеб, макароны, сыр, яблоки и чай.',
            'category' => 'Покупки',
            'priority' => 'Средний',
            'tags' => [],
            'pinned' => false,
            'done' => false,
        ]);

        Note::create([
            'title' => 'Идея для курсового проекта',
            'text' => 'Сделать веб-приложение с фильтрацией и сохранением заметок.',
            'category' => 'Личное',
            'priority' => 'Низкий',
            'tags' => ['Идея'],
            'pinned' => false,
            'done' => true,
        ]);
    }
}
