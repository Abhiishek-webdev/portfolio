export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6">
      <h2 className="text-3xl font-bold mb-10 text-center">Contact Me</h2>
      <form className="max-w-xl mx-auto space-y-6">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full px-4 py-3 rounded bg-gray-800 text-white focus:outline-none"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full px-4 py-3 rounded bg-gray-800 text-white focus:outline-none"
        />
        <textarea
          placeholder="Your Message"
          rows="5"
          className="w-full px-4 py-3 rounded bg-gray-800 text-white focus:outline-none"
        />
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
