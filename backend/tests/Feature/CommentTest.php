<?php

namespace Tests\Feature;

use App\Models\Comment;
use App\Models\Post;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CommentTest extends TestCase
{
    use RefreshDatabase;

    protected function authenticate()
    {
        $user = User::factory()->create();
        $token = auth('api')->tokenById($user->id);
        return [$user, $token];
    }

    public function test_user_can_comment_on_any_post()
    {
        [$user, $token] = $this->authenticate();
        $post = Post::factory()->create();

        $response = $this->withHeader('Authorization', "Bearer $token")
            ->postJson("/api/posts/{$post->id}/comments", [
                'body' => 'Great post!'
            ]);

        $response->assertStatus(201);
        $this->assertDatabaseHas('comments', ['body' => 'Great post!', 'user_id' => $user->id]);
    }

    public function test_user_can_only_edit_their_own_comment()
    {
        [$user1, $token1] = $this->authenticate();
        $user2 = User::factory()->create();
        $post = Post::factory()->create();
        $comment = Comment::factory()->create(['user_id' => $user2->id, 'post_id' => $post->id]);

        $response = $this->withHeader('Authorization', "Bearer $token1")
            ->putJson("/api/comments/{$comment->id}", [
                'body' => 'Updated comment'
            ]);

        $response->assertStatus(403);
    }

    public function test_user_can_delete_their_own_comment()
    {
        [$user, $token] = $this->authenticate();
        $post = Post::factory()->create();
        $comment = Comment::factory()->create(['user_id' => $user->id, 'post_id' => $post->id]);

        $response = $this->withHeader('Authorization', "Bearer $token")
            ->deleteJson("/api/comments/{$comment->id}");

        $response->assertStatus(200);
        $this->assertSoftDeleted('comments', ['id' => $comment->id]);
    }
}
