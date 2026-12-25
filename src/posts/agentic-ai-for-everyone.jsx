// One post per file. Exports metadata + the essay as semantic JSX.
// Typography comes from the scoped `.post-body` styles in index.css.

const PORTALS = '/blog/from-portals-to-agents/';
const INSTINCT_C =
    'https://www.businesswire.com/news/home/20260928153437/en/Instinct-Raises-$1-Billion-in-Series-C-Funding-from-Sequoia-Benchmark-and-Coatue-at-$10-Billion-Valuation';
const INSTINCT_B =
    'https://finance.yahoo.com/technology/ai/articles/instinct-ai-assistant-raises-250-173454497.html';
const INSTINCT_APP =
    'https://techinasia.com/news/ai-assistant-startup-instinct-launches-standalone-app';
const MUSE_TC =
    'https://techcrunch.com/2026/09/08/meta-debuts-its-muse-ai-agent-will-consumers-trust-it/';
const MUSE_WIKI = 'https://en.wikipedia.org/wiki/Muse_(AI_agent)';
const MUSE_EU = 'https://www.online-tech-tips.com/meta-muse-personal-ai-agent-eu-launch/';
const DOTS_TC =
    'https://techcrunch.com/2026/09/29/openai-launches-dots-its-bubbly-agentic-avatar/';
const DOTS_VB =
    'https://venturebeat.com/technology/openai-launches-dots-always-on-ai-agent-coworkers-and-chatgpt-space-where-they-can-collaborate-with-human-teams';
const DOTS_VS_MUSE =
    'https://finance.yahoo.com/technology/article/openai-debuts-dots-ai-agents-in-challenge-to-metas-popular-muse-agent-174616593.html';
const DUET = 'https://claude.com/resources/articles/claude-duet';
const DUET_GA =
    'https://siliconangle.com/2026/12/10/anthropics-claude-duet-ai-agent-for-work-leaves-research-preview-and-drops-its-waitlist/';

function Ext({ href, children }) {
    return (
        <a href={href} target="_blank" rel="noopener noreferrer">
            {children}
        </a>
    );
}

function Content() {
    return (
        <>
            <p>
                In my <a href={PORTALS}>last post</a> I wrote about how I stopped
                opening portals. I pull data through MCP, and when a service has no
                MCP server, I point a coding agent at it with Playwright. It works,
                but it asks for a terminal, an API key and a fair amount of patience.
            </p>

            <p>
                Between September and December 2026, four products shipped that ask
                for none of that: Instinct, OpenAI’s dots, Meta’s Muse and
                Anthropic’s Claude Duet. You text them or chat with them like a
                person, and they go do the work on their own computer while you do
                something else.
            </p>

            <p>
                That is the shift I want to talk about. Agentic AI is no longer
                something you build. It is something you hire.
            </p>

            <h2>What agentic AI actually is</h2>

            <p>
                A chatbot answers. An agent acts. You give it a goal, and it plans the
                steps, uses tools to carry them out, checks the result and keeps going
                until the job is done or it needs you.
            </p>

            <p>
                Under the hood, the four tools in this post share the same five
                building blocks:
            </p>

            <ul>
                <li>
                    <strong>Its own computer.</strong> Each one runs on a cloud machine
                    with its own browser, so your laptop can be closed while it works.
                </li>
                <li>
                    <strong>Connectors to your apps.</strong> Email, calendar, Slack,
                    payments, shopping. Where no connector exists, it falls back to the
                    browser, the same trick I use with Playwright.
                </li>
                <li>
                    <strong>Memory.</strong> It learns who you are and how you like
                    things done.
                </li>
                <li>
                    <strong>Initiative.</strong> It checks your world on its own and
                    tells you when something needs you, instead of waiting for a prompt.
                </li>
                <li>
                    <strong>Rules about permission.</strong> It asks before it sends,
                    buys or deletes, and some things it will not do at all.
                </li>
            </ul>

            <p>
                None of these pieces is new. What is new is that someone packaged all
                five behind a text thread or a chat window. That packaging is already
                showing up in four different products.
            </p>

            <h2>Four doors into the same room</h2>

            <p>
                Each company picked a different front door. Instinct went for the text
                thread, Meta went for WhatsApp, OpenAI went for the workplace chat and
                Anthropic went for the chief of staff.
            </p>

            <div className="table-wrap">
                <table>
                    <thead>
                        <tr>
                            <th>Tool</th>
                            <th>Maker</th>
                            <th>How you reach it</th>
                            <th>When it shipped</th>
                            <th>Who can use it</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><Ext href={INSTINCT_C}>Instinct</Ext></td>
                            <td>Instinct, a San Francisco startup</td>
                            <td>Text or call it; iMessage, now Android messaging and a standalone app</td>
                            <td>Private beta in 2026; standalone app reported Dec 2026</td>
                            <td>Invite only, free</td>
                        </tr>
                        <tr>
                            <td><Ext href={MUSE_TC}>Muse</Ext></td>
                            <td>Meta</td>
                            <td>iOS and Android app, the web and WhatsApp</td>
                            <td>US Sep 8, UK Nov 24, EU Dec 7, 2026</td>
                            <td>Free tier, plus $20 and $100 a month plans</td>
                        </tr>
                        <tr>
                            <td><Ext href={DOTS_VB}>dots</Ext></td>
                            <td>OpenAI</td>
                            <td>ChatGPT, Codex, Slack and Teams</td>
                            <td>Sep 29, 2026 (DevDay)</td>
                            <td>First dot included with Pro and Business Premium; Enterprise and Edu in beta</td>
                        </tr>
                        <tr>
                            <td><Ext href={DUET}>Claude Duet</Ext></td>
                            <td>Anthropic</td>
                            <td>iOS, Android, Mac and web, one ongoing conversation</td>
                            <td>Preview Oct 21, out of preview Dec 10, 2026</td>
                            <td>Included in Pro, Max, Ultra and Team; not yet in the EEA, UK or Switzerland</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <p>
                The money says this is not a niche. Instinct raised a{' '}
                <Ext href={INSTINCT_C}>$1 billion Series C at a $10 billion valuation</Ext>{' '}
                in September, only a month after a{' '}
                <Ext href={INSTINCT_B}>$2.5 billion round</Ext>. Muse went to the top
                of the App Store and Google Play{' '}
                <Ext href={DOTS_VS_MUSE}>within weeks</Ext>.
            </p>

            <h2>What you can hand off today, no code required</h2>

            <p>
                The launch examples are telling, because almost none of them are about
                software.
            </p>

            <p>
                Instinct is built for life admin. The company says people use it to
                cancel forgotten subscriptions, get on a dentist’s cancellation list
                and book a restaurant that only takes phone calls. You text it the
                errand, and it works through it.
            </p>

            <p>
                Muse is aimed at home and family. Meta shows it turning a recipe reel
                into a grocery list, sending party invitations, filling out forms and
                working to lower bills.
            </p>

            <p>
                dots is aimed at work that keeps moving. In OpenAI’s examples, a dot
                keeps a sales proposal current as the product docs change, or turns an
                interview transcript into show notes and social posts.
            </p>

            <p>
                Claude Duet leans toward running a small business. Anthropic describes
                it catching a property showing booked on the wrong day, preparing a
                client brief before a flight and working through a restaurant owner’s
                invoices across several stores.
            </p>

            <h3>The part that struck me</h3>

            <p>
                Six months ago, getting an agent to watch my inbox and flag what
                mattered meant wiring up MCP servers myself. I set up the connectors,
                managed the API keys and pointed a coding agent with Playwright at the
                sites that had no API.
            </p>

            <p>
                Today a broker, a strategist or a restaurant owner gets the same
                result by signing in and connecting Gmail.
            </p>

            <p>
                The building blocks are the ones I wrote about last time. The
                difference is who gets to use them. That is what democratizing access
                looks like in practice: not a smarter model, but a much shorter path
                from “I wish someone would handle this” to someone handling it.
            </p>

            <h2>Limits and trust</h2>

            <p>
                An agent that can act for you can also act wrongly for you. The first
                few months already gave us examples.
            </p>

            <ul>
                <li>
                    <strong>It misreads you.</strong> One early Instinct user asked it
                    only to find reservations, and it booked a table with a{' '}
                    <Ext href={INSTINCT_B}>$200 cancellation fee</Ext>. Anthropic says
                    plainly that Claude Duet may misread a thread or misjudge urgency.
                </li>
                <li>
                    <strong>Your data goes somewhere.</strong> Muse uses your queries for
                    training <Ext href={MUSE_WIKI}>by default</Ext> unless you turn it
                    off, and Meta suspended Muse’s chat sharing in October after shared
                    chats turned out to be discoverable. Instinct’s terms gave the
                    company <Ext href={INSTINCT_B}>broad rights to keep user data</Ext>.
                </li>
                <li>
                    <strong>Websites push back.</strong> Amazon{' '}
                    <Ext href={MUSE_WIKI}>blocked Muse</Ext> from its store in
                    September, while Shopify let it in. Your agent can only go where it
                    is welcome.
                </li>
            </ul>

            <p>
                The good news is that the guardrails are getting real. Muse, dots and
                Claude Duet all ask before important steps like sending an email or
                making a purchase. OpenAI lets you set rules that allow, require
                approval for or block specific actions. Claude Duet lets you set
                standing rules, but payments and deletions still need your yes, and
                some things, like trading stocks, are off the table even if you say
                yes. Muse and Duet both check out through Stripe’s Link wallet, and
                Duet pays with a one-time virtual card instead of yours.
            </p>

            <p>
                Before you connect your inbox to any of them, I would ask the same
                questions from my <a href={PORTALS}>governance checklist</a>, in a
                lighter form:
            </p>

            <ol>
                <li>Which of my apps can it read, and which can it change?</li>
                <li>What will it do without asking me first?</li>
                <li>Is my data used to train the model, and can I turn that off?</li>
                <li>Can I see what it did, and stop it mid-task?</li>
            </ol>

            <h2>What I expect in 2027</h2>

            <p>
                Those questions only get more important as agents take on more of our
                work and our lives. Here is where I think that goes next. These are my
                bets, not announcements, and each one starts from something that
                already shipped.
            </p>

            <ol>
                <li>
                    <strong>Agents will talk to agents.</strong> Instinct already lets
                    two people’s agents coordinate plans and share files. Next year, I
                    expect your agent to settle a meeting time with your colleague’s
                    agent before either of you looks at a calendar.
                </li>
                <li>
                    <strong>The agent leaves the phone.</strong> Meta has shown Muse on
                    its glasses with a wake word and a palm-sized device called Muse
                    Charm. OpenAI says text messaging for dots is coming. The interface
                    will be wherever you already are.
                </li>
                <li>
                    <strong>Shopping gets an agent checkout.</strong> Stripe Link and
                    Shop Pay are already inside these agents, and Meta says it plans to
                    earn from small transaction fees rather than ads. Expect stores to
                    compete on how easy they are for an agent to buy from, and expect
                    more fights like Amazon’s.
                </li>
                <li>
                    <strong>Work and personal agents collide.</strong> dots lives in
                    Slack and Teams, with Microsoft security controls on the way.
                    Companies will need a policy for the agent an employee brings to
                    work, the same way they once needed one for personal phones.
                </li>
                <li>
                    <strong>Delegation becomes the skill.</strong> When anyone can hire
                    an agent, the advantage moves to people who can describe a task
                    clearly, set the right limits and check the result. That is a
                    management skill, not a technical one.
                </li>
            </ol>

            <h2>Closing</h2>

            <p>
                A year ago the question was whether you could build an agent. Now the
                question is what you will hand to one, and what you will keep for
                yourself.
            </p>

            <p>
                I use one of these every day, and the most useful thing it does is not
                a big task. It is the small one I would have forgotten. So start
                small. Pick one errand that eats ten minutes of your week, hand it off
                and watch what the agent does with it.
            </p>

            <p>What would you hand off first?</p>

            <h2>Sources</h2>

            <ul>
                <li><a href={PORTALS}>From portals to agents</a>, databarbosa.com, Dec 16, 2026</li>
                <li><Ext href={INSTINCT_C}>Instinct raises $1 billion Series C</Ext>, Business Wire, Sep 28, 2026</li>
                <li><Ext href={INSTINCT_B}>Instinct AI assistant raises $250 million Series B</Ext>, Yahoo Finance, Aug 27, 2026</li>
                <li><Ext href={INSTINCT_APP}>Instinct launches standalone app</Ext>, Tech in Asia, Dec 12, 2026</li>
                <li><Ext href={MUSE_TC}>Meta debuts its Muse AI agent. Will consumers trust it?</Ext>, TechCrunch, Sep 8, 2026</li>
                <li><Ext href={MUSE_WIKI}>Muse (AI agent)</Ext>, Wikipedia</li>
                <li><Ext href={MUSE_EU}>Meta rolls out Muse in the European Union</Ext>, Online Tech Tips, Dec 2026</li>
                <li><Ext href={DOTS_TC}>OpenAI launches dots, its bubbly agentic avatar</Ext>, TechCrunch, Sep 29, 2026</li>
                <li><Ext href={DOTS_VB}>OpenAI launches Dots and ChatGPT Space</Ext>, VentureBeat</li>
                <li><Ext href={DOTS_VS_MUSE}>OpenAI debuts Dots in challenge to Meta’s Muse</Ext>, Yahoo Finance, Sep 29, 2026</li>
                <li><Ext href={DUET}>Introducing Claude Duet</Ext>, Anthropic</li>
                <li><Ext href={DUET_GA}>Claude Duet leaves research preview</Ext>, SiliconANGLE, Dec 10, 2026</li>
            </ul>
        </>
    );
}

const post = {
    slug: 'agentic-ai-for-everyone',
    title: 'Agentic AI for everyone',
    excerpt:
        'Agentic AI is no longer something you build. It is something you hire.',
    date: '2026-12-25',
    readTime: '6 min read',
    Content,
};

export default post;
