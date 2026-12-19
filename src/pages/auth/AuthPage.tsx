export default function AuthPage({ title }: { title: string }) {
  return (
    <main className="grid min-h-dvh place-items-center bg-slate-50 p-6">
      <h1 className="text-xl font-semibold">{title}</h1>
    </main>
  )
}
