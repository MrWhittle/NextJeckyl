import siteConfig from '@/config/site.json'

export const metadata = {
  title: `${siteConfig.title} - Portfolio`,
  description: 'Showcase of our recent projects',
}

export default function Portfolio() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="max-w-2xl w-full">
        <section className="mb-12">
          <h1 className="text-4xl font-bold mb-4">Portfolio</h1>
          <p className="text-xl text-gray-600 mb-8">
            Showcase of our recent projects and case studies
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Featured Projects</h2>
          
          <div className="space-y-8">
            <div className="p-6 border rounded-lg">
              <h3 className="text-xl font-bold mb-2">TechStart Platform</h3>
              <p className="text-gray-700 mb-2">
                A comprehensive web application for startup management and collaboration.
              </p>
              <p className="text-sm text-gray-600">
                <strong>Technologies:</strong> Next.js, TypeScript, React, Node.js
              </p>
            </div>

            <div className="p-6 border rounded-lg">
              <h3 className="text-xl font-bold mb-2">E-Commerce Solution</h3>
              <p className="text-gray-700 mb-2">
                Full-featured e-commerce platform with payment integration.
              </p>
              <p className="text-sm text-gray-600">
                <strong>Technologies:</strong> React, Node.js, MongoDB, Stripe
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">By Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-gray-50 rounded">
              <h4 className="font-bold mb-2">Web Applications</h4>
              <p className="text-sm text-gray-600">5 projects</p>
            </div>
            <div className="p-4 bg-gray-50 rounded">
              <h4 className="font-bold mb-2">E-Commerce</h4>
              <p className="text-sm text-gray-600">3 projects</p>
            </div>
            <div className="p-4 bg-gray-50 rounded">
              <h4 className="font-bold mb-2">Mobile Apps</h4>
              <p className="text-sm text-gray-600">2 projects</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
