import siteConfig from '@/config/site.json'

export const metadata = {
  title: `${siteConfig.title} - Home`,
  description: siteConfig.description,
}

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="max-w-2xl w-full">
        <section className="mb-12">
          <h1 className="text-4xl font-bold mb-4">Welcome to Our Multi-Page Site</h1>
          <p className="text-xl text-gray-600 mb-8">
            A modern responsive website built with Next.js and TypeScript
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Quick Navigation</h2>
          <nav className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <a href="/about" className="p-4 border rounded-lg hover:shadow-lg transition">
              <h3 className="font-bold mb-2">About Us</h3>
              <p className="text-gray-600">Learn more about our organization</p>
            </a>
            <a href="/services" className="p-4 border rounded-lg hover:shadow-lg transition">
              <h3 className="font-bold mb-2">Services</h3>
              <p className="text-gray-600">Explore our comprehensive offerings</p>
            </a>
            <a href="/portfolio" className="p-4 border rounded-lg hover:shadow-lg transition">
              <h3 className="font-bold mb-2">Portfolio</h3>
              <p className="text-gray-600">See our recent projects</p>
            </a>
            <a href="/contact" className="p-4 border rounded-lg hover:shadow-lg transition">
              <h3 className="font-bold mb-2">Contact</h3>
              <p className="text-gray-600">Get in touch with our team</p>
            </a>
          </nav>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">About This Site</h2>
          <p className="text-gray-700 mb-4">
            This site demonstrates how to create a professional, multi-page website with Next.js, TypeScript, 
            and Tailwind CSS.
          </p>
          <p className="text-gray-700">
            Each page maintains a consistent design and navigation structure, making it easy to manage and update content.
          </p>
        </section>
      </div>
    </main>
  )
}
