import siteConfig from '@/config/site.json'

export const metadata = {
  title: `${siteConfig.title} - Contact`,
  description: 'Get in touch with our team',
}

export default function Contact() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="max-w-2xl w-full">
        <section className="mb-12">
          <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl text-gray-600 mb-8">
            We'd love to hear from you. Get in touch with us today.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 border rounded">
              <h3 className="font-bold mb-2">📧 Email</h3>
              <a href={`mailto:${siteConfig.email}`} className="text-blue-600 hover:underline">
                {siteConfig.email}
              </a>
              <p className="text-sm text-gray-600 mt-2">We typically respond within 24 hours</p>
            </div>
            <div className="p-4 border rounded">
              <h3 className="font-bold mb-2">🌐 Social</h3>
              <div className="space-y-1 text-sm">
                <p>
                  <a href={`https://twitter.com/${siteConfig.social.twitter}`} target="_blank" className="text-blue-600 hover:underline">
                    Twitter
                  </a>
                </p>
                <p>
                  <a href={`https://github.com/${siteConfig.social.github}`} target="_blank" className="text-blue-600 hover:underline">
                    GitHub
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <input type="text" className="w-full px-4 py-2 border rounded" placeholder="Your name" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input type="email" className="w-full px-4 py-2 border rounded" placeholder="your@email.com" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Message</label>
              <textarea className="w-full px-4 py-2 border rounded" rows={5} placeholder="Your message"></textarea>
            </div>
            <button type="submit" className="w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
              Send Message
            </button>
          </form>
        </section>
      </div>
    </main>
  )
}
