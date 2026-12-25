import { motion } from 'framer-motion';

const Approach = () => {
    const principles = [
        {
            title: 'Choose what is worth building',
            detail: 'I start with the business team and the problem, then compare building with buying and advise on vendor selection. On the AI decision layer, that review moved the design in-house.',
        },
        {
            title: 'Make AI earn its autonomy',
            detail: 'The decision layer ran in observe-only mode before we allowed it to act. Its actions stay within set limits, and uncertain cases go to a person.',
        },
        {
            title: 'Roll out with the people who use it',
            detail: 'We piloted the time and attendance platform with corporate staff and tested the workflow before expanding to branch locations.',
        },
        {
            title: 'Build the team and stay hands-on',
            detail: 'I hired the AI team and manage it directly. I coach engineers on building with AI, and still design and build alongside them. I also taught AI and machine learning at Miami Dade College.',
        },
    ];

    return (
        <section id="approach" className="py-24 md:py-32 border-t border-neutral-200">
            <div className="max-w-6xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-12 md:mb-16"
                >
                    <p className="font-mono text-xs text-accent-dark tracking-[0.3em] uppercase mb-4">Approach</p>
                    <h2 className="font-display text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight">
                        How I lead
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
                    {principles.map((principle, index) => (
                        <motion.div
                            key={principle.title}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="border-t border-neutral-200 pt-6"
                        >
                            <h3 className="font-display text-lg font-semibold text-neutral-900 mb-3">
                                {principle.title}
                            </h3>
                            <p className="text-neutral-500 leading-relaxed">{principle.detail}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Approach;
