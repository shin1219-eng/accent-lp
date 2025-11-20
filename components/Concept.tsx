"use client";

import { motion } from "framer-motion";

export default function Concept() {
    return (
        <section className="flex min-h-[80vh] w-full flex-col items-center justify-center bg-background px-6 py-24 text-center">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true }}
                className="max-w-3xl space-y-12"
            >
                <h2 className="text-4xl font-light leading-tight tracking-tight text-foreground md:text-6xl">
                    Don&apos;t change all.
                    <br />
                    <span className="font-bold text-foreground">Add ACCENT.</span>
                </h2>
                <p className="mx-auto max-w-xl text-sm font-light leading-relaxed tracking-wide text-foreground/70 md:text-base">
                    服を全部変える必要はない。
                    <br />
                    ただ一点、本質的なアクセントを足すだけでいい。
                    <br />
                    <br />
                    無機質な都市に溶け込む、
                    <br />
                    静かで力強い存在感。
                </p>
            </motion.div>
        </section>
    );
}
