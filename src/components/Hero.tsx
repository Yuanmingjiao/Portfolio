import { motion } from 'framer-motion';

// Hero 组件 - 首页主展示区
export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-dark-background text-white pt-20">
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* 头像 */}
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-4xl">
              👨‍💻
            </div>
          </div>

          {/* 大标题 */}
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            你好，我是芭蕉叶
          </h1>

          {/* 简介描述 */}
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto">
            一名热爱技术的全栈开发者，专注于构建优雅、高效的 Web 应用
          </p>

          {/* CTA 按钮 */}
          <div className="flex justify-center space-x-4">
            <a
              href="#projects"
              className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full text-white font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300"
            >
              查看项目
            </a>
            <a
              href="#contact"
              className="px-8 py-3 border-2 border-white rounded-full text-white font-semibold hover:bg-white hover:text-dark-background transition-all duration-300"
            >
              联系我
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
