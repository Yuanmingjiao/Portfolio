import { motion } from 'framer-motion';
import { skills } from '../data/skills';

// About 组件 - 关于我
export default function About() {
  return (
    <section id="about" className="py-20 bg-dark-card">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          {/* 标题 */}
          <h2 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            关于我
          </h2>

          {/* 介绍内容 */}
          <div className="text-gray-300 text-lg leading-relaxed mb-12 space-y-4">
            <p>
              我是一名充满热情的全栈开发者，拥有丰富的前端和后端开发经验。
              我专注于创建高质量、高性能的 Web 应用程序，并且始终关注用户体验和代码质量。
            </p>
            <p>
              在过去的几年里，我参与了多个大型项目的开发，积累了丰富的实践经验。
              我热衷于学习新技术，并将其应用到实际项目中，以创造更好的用户体验。
            </p>
          </div>

          {/* 技能列表 */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 text-center">技能专长</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-dark-background p-4 rounded-lg"
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold">{skill.name}</span>
                    <span className="text-gray-400">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
