// Footer 组件 - 页脚
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-background border-t border-gray-800 py-8">
      <div className="container mx-auto px-4">
        <div className="text-center">
          {/* 版权信息 */}
          <p className="text-gray-400">
            © {currentYear} 芭蕉叶. All rights reserved.
          </p>
          <p className="text-gray-500 mt-2">
            使用 React + TypeScript + Vite + Tailwind CSS 构建
          </p>
        </div>
      </div>
    </footer>
  );
}
