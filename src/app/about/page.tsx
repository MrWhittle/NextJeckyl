import siteConfig from '@/config/site.json'

export const metadata = {
  title: `${siteConfig.title} - About`,
  description: 'Learn more about our organization',
}

export default function About() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="max-w-2xl w-full">
        <section className="mb-12">
          <h1 className="text-4xl font-bold mb-4">About Us</h1>
          <p className="text-xl text-gray-600 mb-8">
            Learn more about our organization and mission
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Our Story</h2>
          <p className="text-gray-700 mb-4">
            Our journey began with a vision to create exceptional digital experiences. Since then, 
            we've grown to serve clients across various industries, from startups to established enterprises.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
          <p className="text-gray-700 mb-4">
            We are committed to delivering high-quality solutions that help our clients achieve their goals. 
            Our team brings together diverse expertise and perspectives to solve complex problems.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Core Values</h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>Excellence in everything we do</li>
            <li>Client-focused approach</li>
            <li>Innovation and continuous improvement</li>
            <li>Transparency and honesty</li>
          </ul>
        </section>
      </div>
    </main>
  )
}
