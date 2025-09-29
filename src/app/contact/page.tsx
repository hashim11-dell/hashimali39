export default function ContactPage() {
  return (
    <section className="space-y-6">
      <h2 className="text-3xl font-bold text-amber-900">Contact Us</h2>
      <p className="text-gray-700">We would love to hear from you! Reach out to us:</p>
      <form className="space-y-4 max-w-md mx-auto bg-white shadow-lg rounded-lg p-6">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-2 border rounded-lg"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-2 border rounded-lg"
        />
        <textarea
          placeholder="Your Message"
          className="w-full p-2 border rounded-lg"
          rows={4}
        />
        <button
          type="submit"
          className="w-full bg-amber-800 text-white py-2 rounded-lg hover:bg-amber-900"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
