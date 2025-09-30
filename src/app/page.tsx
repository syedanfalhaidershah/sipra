import React from 'react'

export default function Page() {
  return (
    <main className="min-h-screen bg-pink-50">
      <nav className="flex items-center justify-between max-w-6xl mx-auto p-4">
        <div className="text-xl font-bold text-pink-700">Project 8</div>
        <div className="space-x-3">
          <a className="text-pink-600">Home</a>
        </div>
      </nav>

      <section className="max-w-5xl mx-auto p-6 grid md:grid-cols-2 gap-6 items-center">
        <div>
          <h1 className="text-3xl font-bold text-pink-800">Two-column Marketing Hero</h1>
          <p className="mt-3 text-gray-700">Simple product headline and description.</p>
          <button className="mt-4 px-4 py-2 rounded bg-pink-600 text-white">Buy Now</button>
        </div>
        <div className="h-40 rounded bg-pink-200 flex items-center justify-center">Mockup</div>
      </section>
    </main>
  )
}
