// This post is a standalone interactive page, not a JSX essay. Its HTML lives
// in public/blog/from-portals-to-agents/index.html and is served as is, so this
// entry carries only the metadata the Writing list needs plus `href`.
// Posts with `href` are left out of prerendering (entry-server.jsx), so the
// build never overwrites that file.
const post = {
    slug: 'from-portals-to-agents',
    href: '/blog/from-portals-to-agents/',
    title: 'From portals to agents',
    excerpt:
        'A year ago, I’d copy my work into a chat window. This year, I started asking AI agents to work directly in the tools I already use.',
    date: '2026-12-16',
    readTime: '9 min read',
};

export default post;
