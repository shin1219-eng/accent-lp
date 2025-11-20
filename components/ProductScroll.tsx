"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const products = [
    {
        id: "ring",
        name: "Silver Ring 925",
        price: "¥18,000",
        image: "/images/accent_product_ring.png",
    },
    {
        id: "necklace",
        name: "Chain Necklace",
        price: "¥24,000",
        image: "/images/accent_product_necklace.png",
    },
    {
        id: "cap",
        name: "Logo Cap",
        price: "¥8,500",
        image: "/images/accent_product_cap.png",
    },
    {
        id: "box",
        name: "Gift Packaging",
        price: "Included",
        image: "/images/accent_packaging_box.png",
    },
];

export default function ProductScroll() {
    const scrollRef = useRef(null);

    return (
        <section className="w-full bg-background py-24">
            <div className="mb-12 px-6 md:px-12">
                <h3 className="text-xs font-bold tracking-[0.2em] text-foreground/50 uppercase">
                    Collection
                </h3>
            </div>

            <div
                ref={scrollRef}
                className="scrollbar-hide flex w-full snap-x snap-mandatory overflow-x-auto px-6 pb-12 md:px-12"
            >
                <div className="flex gap-8 md:gap-12">
                    {products.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group relative w-[80vw] flex-none snap-center md:w-[30vw]"
                        >
                            <div className="relative aspect-[4/5] w-full overflow-hidden bg-accent">
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            </div>
                            <div className="mt-4 flex items-baseline justify-between">
                                <h4 className="text-lg font-medium tracking-tight text-foreground">
                                    {product.name}
                                </h4>
                                <span className="text-sm font-light text-foreground/70">
                                    {product.price}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
