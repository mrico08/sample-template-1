<?php

namespace Database\Seeders;

use App\Models\Task;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     *
     * Uses plain data (no factories) so it also runs in a --no-dev container.
     */
    public function run(): void
    {
        if (Task::exists()) {
            return;
        }

        collect([
            ['title' => 'Write the Dockerfiles', 'completed' => true],
            ['title' => 'Add docker-compose.yml', 'completed' => true],
            ['title' => 'Run docker compose up', 'completed' => false],
            ['title' => 'Check /api/health from the frontend', 'completed' => false],
            ['title' => 'Scale the backend service', 'completed' => false],
        ])->each(fn (array $task) => Task::create($task));
    }
}
