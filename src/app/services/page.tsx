import siteConfig from '@/config/site.json'

export const metadata = {
  title: `${siteConfig.title} - Services`,
  description: 'Our comprehensive service offerings',
}

export default function Services() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="max-w-2xl w-full">
        <section className="mb-12">
          <h1 className="text-4xl font-bold mb-4">Our Services</h1>
          <p className="text-xl text-gray-600 mb-8">
            Comprehensive solutions tailored to your needs
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Web Design</h2>
          <p className="text-gray-700 mb-4">
            Our web design services create stunning, user-friendly websites that convert visitors into customers.
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>UI/UX Design</li>
            <li>Responsive Design</li>
            <li>Brand Development</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Web Development</h2>
          <p className="text-gray-700 mb-4">
            We build robust, scalable applications using modern technologies and best practices.
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Full-Stack Development</li>
            <li>Frontend Development</li>
            <li>Backend Development</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Consulting</h2>
          <p className="text-gray-700">
            Strategic guidance and technical expertise to help you navigate digital transformation.
          </p>
        </section>
      </div>
    </main>
  )
}
