import Counter  from "./Counter";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold mb-8">Welcome to my Next.js App</h1>
      <Counter />
    </main>
  );
}