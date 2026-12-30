import { useState } from "react";
import emailjs from "@emailjs/browser";
function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError((prev) => ({ ...prev, [name]: "" }));
  };
  const [error, setError] = useState({});
  const [success, setSuccess] = useState("");
  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone Number required";
    }
    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required";
    }
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }
    setError(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess("");
    const isValid = validateForm();
    if (!isValid) {
      return;
    }
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formData,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );

      setSuccess("Your message has been sent successfully!");

      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("Email sending failed:", error);
      setSuccess("Sorry, your message could not be sent. Please try again.");
    }
  };
  return (
    <div className="w-full bg-white shadow-sm rounded-xl border border-gray-200 p-6 md:p-8">
      {/* FORM HEADING */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-[#26352D]">Send us a message</h2>
        <p className="mt-2 text-gray-500">
          Fill in the form below and we'll get back to you.
        </p>
      </div>

      {/* FORM FIELDS */}

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-2">
            Full name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#176B45] focus:ring-1 focus:ring-[#176B45]"
          />
          {error.name && (
            <p className="text-red-500 text-sm mt-2">{error.name}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-2">
            Email address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#176B45] focus:ring-1 focus:ring-[#176B45]"
          />
          {error.email && (
            <p className="text-red-500 text-sm mt-2">{error.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium mb-2">
            Phone number
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            placeholder="Enter your phone number"
            value={formData.phone}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#176B45] focus:ring-1 focus:ring-[#176B45]"
          />
          {error.phone && (
            <p className="text-red-500 text-sm mt-2">{error.phone}</p>
          )}
        </div>

        <div>
          <label htmlFor="subject" className="block text-sm font-medium mb-2">
            Subject
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            placeholder="Enter subject"
            value={formData.subject}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#176B45] focus:ring-1 focus:ring-[#176B45]"
          />
          {error.subject && (
            <p className="text-red-500 text-sm mt-2">{error.subject}</p>
          )}
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium mb-2">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows="5"
            placeholder="Write your message"
            value={formData.message}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none resize-y focus:border-[#176B45] focus:ring-1 focus:ring-[#176B45]"
          />
          {error.message && (
            <p className="text-red-500 text-sm mt-2">{error.message}</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-[#176B45] text-white font-semibold py-3 rounded-lg hover:bg-[#125638] transition-colors"
        >
          Send Message
        </button>
        {success && (
          <p
            className={`mt-5 rounded-lg p-4 text-sm ${
              success.startsWith("Sorry")
                ? "bg-red-50 text-red-700"
                : "bg-green-50 text-green-700"
            }`}
          >
            {success}
          </p>
        )}
      </form>
    </div>
  );
}

export default ContactForm;
