import { Header } from "@/components/Header";
import { RandomPicker } from "@/components/RandomPicker";

export default function HomePage() {
  return (
    <main className="relative z-10 mx-auto flex min-h-screen max-w-2xl flex-col px-4 py-8 sm:px-6 sm:py-12">
      <Header />
      <section className="mt-10 flex-1">
        <RandomPicker />
      </section>
      <footer className="mt-12 text-center text-xs text-muted-foreground">
        <p>今天整点啥 · 随机不背锅 · 选了别后悔</p>
        <p className="mt-1 opacity-60">Powered by 命运 + AI 毒舌</p>
        <p className="mt-2 text-neon-pink/70">最终解释权归活着哥哥所有</p>
      </footer>
    </main>
  );
}
