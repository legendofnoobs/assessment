<?php

namespace Tests\Feature;

use App\Models\Post;
use App\Models\Tag;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PostTest extends TestCase
{
    use RefreshDatabase;

    protected function authenticate()
    {
        $user = User::factory()->create();
        $token = auth('api')->tokenById($user->id);
        return [$user, $token];
    }

    public function test_user_can_create_post_with_tags()
    {
        [$user, $token] = $this->authenticate();

        $response = $this->withHeader('Authorization', "Bearer $token")
            ->postJson('/api/posts', [
                'title' => 'My First Post',
                'body' => 'This is the content',
                'tags' => ['tech', 'laravel']
            ]);

        $response->assertStatus(201)
            ->assertJsonPath('title', 'My First Post');

        $this->assertDatabaseHas('posts', ['title' => 'My First Post']);
        $this->assertDatabaseHas('tags', ['name' => 'tech']);
    }

    public function test_post_creation_requires_at_least_one_tag()
    {
        [$user, $token] = $this->authenticate();

        $response = $this->withHeader('Authorization', "Bearer $token")
            ->postJson('/api/posts', [
                'title' => 'No Tags',
                'body' => 'Content',
                'tags' => []
            ]);

        $response->assertStatus(400)
            ->assertJsonValidationErrors(['tags']);
    }

    public function test_user_can_only_edit_their_own_post()
    {
        [$user1, $token1] = $this->authenticate();
        $user2 = User::factory()->create();
        $post = Post::factory()->create(['user_id' => $user2->id]);

        $response = $this->withHeader('Authorization', "Bearer $token1")
            ->putJson("/api/posts/{$post->id}", [
                'title' => 'Updated Title'
            ]);

        $response->assertStatus(403);
    }

    public function test_user_can_delete_their_own_post()
    {
        [$user, $token] = $this->authenticate();
        $post = Post::factory()->create(['user_id' => $user->id]);

        $response = $this->withHeader('Authorization', "Bearer $token")
            ->deleteJson("/api/posts/{$post->id}");

        $response->assertStatus(200);
        $this->assertSoftDeleted('posts', ['id' => $post->id]);
    }
}
