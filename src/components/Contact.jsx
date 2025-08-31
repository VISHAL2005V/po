import React, { useState } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
  const [form, setForm] = useState({ name: "", number: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
  .send(
    "service_s1wr856",        // Your Service ID
    "template_n6z1knn",       // Your Template ID
    {
      from_name: form.name,    // Must match template variable
      from_number: form.number, // Must match template variable
      message: form.message,   // Must match template variable
      to_email: "rishivishal2005@gmail.com" // Optional if template uses it
    },
    "07Qi4700J_TqlRBnA"       // Your Public Key
  )

.then(
  (result) => {
    alert("Message sent successfully!");
    setForm({ name: "", number: "", message: "" });
    setLoading(false);
  },
  (error) => {
    alert("Something went wrong, try again.");
    setLoading(false);
  }
);

  };

  return (
    <section id="contact" className="py-16 px-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-12">Contact Me</h2>
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow space-y-6 transition-colors"
      >
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          required
        />
        <input
          type="text"
          name="number"
          placeholder="Your Number"
          value={form.number}
          onChange={handleChange}
          className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          required
        />
        <textarea
          name="message"
          placeholder="Your Message"
          value={form.message}
          onChange={handleChange}
          className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          rows="5"
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition disabled:opacity-50"
        >
          {loading ? "Sending..." : "Send Message"}
        </button>
      </form>
    </section>
  );
}

export default Contact;
