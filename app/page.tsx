export default function LandingPage() {
  return (
    <main className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-xl text-center">
        <h1 className="text-4xl font-bold mb-4">
          Website Demo Interaktif
        </h1>

        <p className="text-lg mb-6">
          Coba website sebelum kamu memutuskan membeli.
        </p>

        <a
          href="/alpha-bakery"
          className="inline-block px-6 py-3 bg-white text-black"
        >
          Coba Demo
        </a>
      </div>
    </main>
  )
}
