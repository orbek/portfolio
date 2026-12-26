// Central registry of blog posts.
// To add a post: create a file in src/posts/, then import it and add it below.
import beautyOfLearning from '../posts/beauty-of-learning-begins-with-why.jsx';
import ticketRouting from '../posts/ticket-routing-frontier-models.jsx';
import portalsToAgents from '../posts/from-portals-to-agents.js';
import agenticForEveryone from '../posts/agentic-ai-for-everyone.jsx';

// Newest first.
// A post with `href` is a standalone page in public/ and is linked directly.
export const posts = [beautyOfLearning, ticketRouting, portalsToAgents, agenticForEveryone].sort(
    (a, b) => new Date(b.date) - new Date(a.date),
);

export function getPostBySlug(slug) {
    return posts.find((p) => p.slug === slug);
}

// Render an ISO date (e.g. "2026-07-26") as "July 26, 2026".
export function formatDate(iso) {
    return new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
}
