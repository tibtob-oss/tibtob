"use client"

import React, { useState, useEffect } from "react"
import { headerLanguageMap, competenciesData } from "@/lib/data"
import { useSectionInView } from "@/lib/hooks"
import { motion } from "framer-motion"
import SectionHeading from "./SectionHeading"
import { useLocale } from "next-intl"

const fadeInAnimationVariants = {
  initial: {
    opacity: 0,
    y: 100,
  },
  animate: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.05 * index,
    },
  }),
}

export default function Skills() {
  const { ref } = useSectionInView("Competencies", 0.5)
  const activeLocale = useLocale()
  const [isVisible, setIsVisible] = useState(false)
  
  useEffect(() => {
    // 延迟显示组件，避免页面加载时的滚动问题
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 500) // 延迟500ms显示
    return () => clearTimeout(timer)
  }, [])
  
  if (!isVisible) {
    return <div className="h-32"></div> // 占位符，保持布局
  }
  
  return (
    <section
      id="competencies"
      ref={ref}
      className=" max-w-[53rem] scroll-mt-28 text-center mb-28"
    >
      <SectionHeading>
        {" "}
        {activeLocale === "zh"
          ? headerLanguageMap["Competencies"]
          : "My Skills"}
      </SectionHeading>
      <ul className="flex flex-wrap justify-center gap-2 text-lg text-gray-800">
        {competenciesData.map((skill, index) => (
          <motion.li
            className="bg-[#edefef] borderBlack rounded-xl px-5 py-3 dark:bg-white/10 dark:text-white/80"
            key={index}
            variants={fadeInAnimationVariants}
            initial="initial"
            whileInView="animate"
            viewport={{
              once: true,
            }}
            custom={index}
          >
            {skill}
          </motion.li>
        ))}
      </ul>
    </section>
  )
}
