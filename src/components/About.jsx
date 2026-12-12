import { motion } from 'framer-motion';

const About = () => {
    const capabilities = [
        { area: 'AI systems', tools: 'LLM applications, workflow orchestration with LangChain, retrieval with LangGraph, and MCP servers' },
        { area: 'Evaluation and oversight', tools: 'Model benchmarks, tests that observe a workflow without acting, and human review for uncertain decisions' },
        { area: 'Backend and deployment', tools: 'Python, FastAPI, SQL, and AWS including Bedrock' },
    ];

    return (
        <section id="about" className="py-24 md:py-32 border-t border-neutral-200">
            <div className="max-w-6xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
                    {/* Left column */}
                    <motion.div
                        className="md:col-span-5"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <p className="font-mono text-xs text-accent-dark tracking-[0.3em] uppercase mb-4">About</p>
                        <h2 className="font-display text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight mb-8">
                            From the first
                            <br />
                            conversation
                            <br />
                            <span className="text-accent">to rollout.</span>
                        </h2>
                    </motion.div>

                    {/* Right column */}
                    <motion.div
                        className="md:col-span-7"
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <div className="space-y-6 mb-12">
                            <p className="text-lg text-neutral-700 leading-relaxed">
                                I started at Harvard Maintenance as an AI Business Analyst, moved into
                                architecture, and now lead the AI portfolio. I work with business teams
                                to find where AI can help, set the roadmap, and build the systems with
                                the people who will use them. When the decision still needs a person, I
                                design the system to hand it back with the context they need.
                            </p>
                            <p className="text-neutral-500 leading-relaxed">
                                Before Harvard Maintenance, I worked in data and reporting at Miami Dade
                                College and taught AI and machine learning there. I later consulted for
                                its School of Science. I also founded Kojo Analytics, where I build data
                                and AI products, including GrantLens for nonprofits.
                            </p>
                        </div>

                        {/* Capabilities */}
                        <p className="font-mono text-xs text-accent-dark tracking-[0.3em] uppercase mb-6">
                            What I work with
                        </p>
                        <div className="space-y-0">
                            {capabilities.map((cap, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.3 + index * 0.1 }}
                                    className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 py-4 border-b border-neutral-200/80"
                                >
                                    <span className="font-display text-sm font-semibold text-neutral-800 shrink-0 sm:w-48">
                                        {cap.area}
                                    </span>
                                    <span className="font-mono text-xs text-neutral-500">
                                        {cap.tools}
                                    </span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
