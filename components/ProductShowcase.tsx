"use client"

import React from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { useLocale } from "next-intl"

interface Product {
  id: string
  title: string
  titleEn: string
  description: string
  descriptionEn: string
  image: string
  link: string
  isHot?: boolean
  priceType?: string
  priceTypeEn?: string
}

const products: Product[] = [
  {
    id: "wooden-fish",
    title: "敲木鱼",
    titleEn: "Wooden Fish",
    description: "将世间万物化作电子木鱼",
    descriptionEn: "Transform everything into electronic wooden fish",
    image: "/敲木鱼.webp",
    link: "https://blog.zhheo.com/p/671f98c8.html",
    isHot: true,
    priceType: "买断制",
    priceTypeEn: "One-time"
  },
  {
    id: "light-diet",
    title: "轻节食",
    titleEn: "Light Fasting",
    description: "科学制定断食计划",
    descriptionEn: "Scientific fasting plan",
    image: "/轻节食.webp",
    link: "https://blog.zhheo.com/p/4db484b3.html",
    priceType: "买断制",
    priceTypeEn: "One-time"
  },
  {
    id: "proportion-calculator",
    title: "比例计",
    titleEn: "Proportion Calculator",
    description: "设计师的高效比例计算工具",
    descriptionEn: "Efficient proportion calculator for designers",
    image: "/比例计.webp",
    link: "https://blog.zhheo.com/p/9df485ea.html",
    priceType: "买断制",
    priceTypeEn: "One-time"
  },
  {
    id: "delspace3",
    title: "DelSpace3",
    titleEn: "DelSpace3",
    description: "文本自动化处理工具",
    descriptionEn: "Text automation processing tool",
    image: "/DelSpace3.webp",
    link: "https://blog.zhheo.com/p/a170ac02.html",
    priceType: "买断制",
    priceTypeEn: "One-time"
  },
  {
    id: "moyu",
    title: "摸鱼",
    titleEn: "Slacking",
    description: "可自定义的屏幕保护动画工具",
    descriptionEn: "Customizable screensaver animation tool",
    image: "/摸鱼.webp",
    link: "https://blog.zhheo.com/p/1b0d95ef.html"
  }
]

export default function ProductShowcase() {
  const activeLocale = useLocale()
  
  return (
    <div className="w-full max-w-[45rem] mx-auto mt-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
      <div className="flex flex-col sm:flex-row sm:flex-wrap mt-12 sm:gap-x-6">
        {products.map((product, index) => (
          <div
            key={product.id}
            className="flex w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1rem)] mb-6 sm:mb-12 relative"
          >
            {/* Mobile divider line */}
            {index > 0 && (
              <div className="absolute left-0 right-0 -top-3 border-t border-gray-200 dark:border-gray-700 sm:hidden" />
            )}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              style={{ display: 'flex', width: '100%' }}
            >
            {/* Product Icon */}
            <a
              href={product.link}
              target="_blank"
              rel="noopener noreferrer"
              className="w-16 h-16 sm:w-18 sm:h-18 flex-shrink-0"
            >
              <Image
                src={product.image}
                alt={product.title}
                width={100}
                height={100}
                className="w-full h-full rounded-xl object-cover"
              />
            </a>

            {/* Product Info */}
            <div className="ml-4 flex justify-between items-center flex-1">
              <div className="flex flex-col flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <a
                    href={product.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base sm:text-base font-bold text-gray-900 dark:text-gray-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors w-fit"
                  >
                    {activeLocale === "zh" ? product.title : product.titleEn}
                  </a>
                  {product.isHot && (
                    <span className="text-xs bg-red-500 text-white px-1.5 py-0.5 rounded whitespace-nowrap">
                      {activeLocale === "zh" ? "热门" : "Hot"}
                    </span>
                  )}
                </div>
                
                <a
                  href={product.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-gray-600 dark:text-gray-400 max-w-[200px] sm:max-w-[160px] line-clamp-1 overflow-hidden text-ellipsis"
                >
                  {activeLocale === "zh" ? product.description : product.descriptionEn}
                </a>
              </div>

              {/* Buttons on the right */}
              <div className="flex flex-col gap-1 ml-4">
                <a
                  href={product.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 text-xs rounded-lg hover:brightness-110 active:brightness-90 transition-all duration-300 whitespace-nowrap text-center"
                >
                  {activeLocale === "zh" ? "访问" : "Access"}
                </a>
                {product.priceType && (
                  <span className="text-xs text-gray-500 dark:text-gray-400 text-center">
                    {activeLocale === "zh" ? product.priceType : product.priceTypeEn}
                  </span>
                )}
              </div>
            </div>
            </motion.div>
          </div>
        ))}
      </div>
      </motion.div>
    </div>
  )
}
