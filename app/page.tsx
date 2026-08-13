import { TaskForm } from "@/components/TaskForm";

export default function Home() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-zinc-950 p-4 font-sans selection:bg-indigo-500/30">
      {/* Background gradients */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] h-[40%] w-[40%] rounded-full bg-indigo-600/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] h-[40%] w-[40%] rounded-full bg-violet-600/20 blur-[120px]" />
      </div>

      <main className="relative z-10 w-full flex justify-center perspective-1000">
        <TaskForm />
      </main>
    </div>
  );
}
