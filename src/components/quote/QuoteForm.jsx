import { useState } from "react";
import emailjs from "@emailjs/browser";

function QuoteForm() {
  const [formData, setFormData] = useState({
    name: "",
    organisation: "",
    email: "",
    phone: "",
    facilityType: "",
    service: "",
    facilitySize: "",
    frequency: "",
    requirements: "",
  });
  const [error, setError] = useState({});
  const [success, setSuccess] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError((prev) => ({ ...prev, [name]: "" }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = "Name required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email required";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }
    if (!formData.organisation.trim()) {
      newErrors.organisation = "Organisation required";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone required";
    }
    if (!formData.facilityType.trim()) {
      newErrors.facilityType = "FacilityType required";
    }
    if (!formData.service.trim()) {
      newErrors.service = "Service required";
    }
    if (!formData.facilitySize.trim()) {
      newErrors.facilitySize = "FacilitySize required";
    }
    if (!formData.frequency.trim()) {
      newErrors.frequency = "Frequency required";
    }
    if (!formData.requirements.trim()) {
      newErrors.requirements = "Requirements required";
    }
    setError(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess("");
    setSubmitError("");
    if (!validateForm()) return;

    setSending(true);
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        "template_id8mqyp",
        formData,
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY },
      );
      setSuccess("Your request has been sent successfully!");
      setFormData({
        name: "",
        organisation: "",
        email: "",
        phone: "",
        facilityType: "",
        service: "",
        facilitySize: "",
        frequency: "",
        requirements: "",
      });
      setError({});
    } catch (err) {
      console.error("Quote request failed to send:", err);
      setSubmitError("Sorry, your request could not be sent. Please try again.");
    } finally {
      setSending(false);
    }
  };
  return (
    <section className="w-full pb-20">
      <div className="w-full max-w-7xl mx-auto px-5 lg:px-12">
        {/* FORM CONTAINER */}

        <form
          onSubmit={handleSubmit}
          noValidate
          className="w-full max-w-4xl mx-auto bg-white border border-gray-200 rounded-xl p-6 md:p-10"
        >
          {/* PERSONAL DETAILS */}
          <div className="mb-10">
            <h2 className="text-xl font-bold text-[#26352D] mb-6">
              Personal details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Full name
                </label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#176B45]"
                />
                {error.name && (
                  <p className="mt-1 text-sm text-red-600">{error.name}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Organisation name
                </label>
                <input
                  type="text"
                  placeholder="Enter organisation name"
                  name="organisation"
                  value={formData.organisation}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#176B45]"
                />
                {error.organisation && (
                  <p className="mt-1 text-sm text-red-600">
                    {error.organisation}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Email address
                </label>
                <input
                  type="email"
                  placeholder="Enter email address"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#176B45]"
                />
                {error.email && (
                  <p className="mt-1 text-sm text-red-600">{error.email}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Telephone
                </label>
                <input
                  type="tel"
                  placeholder="Enter phone number"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#176B45]"
                />
                {error.phone && (
                  <p className="mt-1 text-sm text-red-600">{error.phone}</p>
                )}
              </div>
            </div>
          </div>

          {/* FACILITY DETAILS */}
          <div className="mb-10">
            <h2 className="text-xl font-bold text-[#26352D] mb-6">
              Facility details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Facility type
                </label>
                <input
                  type="text"
                  placeholder="e.g. Office, school, hospital"
                  name="facilityType"
                  value={formData.facilityType}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#176B45]"
                />
                {error.facilityType && (
                  <p className="mt-1 text-sm text-red-600">
                    {error.facilityType}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Cleaning service required
                </label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#176B45]"
                >
                  <option value="">Select a service</option>
                  <option value="Office cleaning">Office cleaning</option>
                  <option value="Commercial cleaning">
                    Commercial cleaning
                  </option>
                  <option value="School cleaning">School cleaning</option>
                  <option value="Healthcare facility cleaning">
                    Healthcare facility cleaning
                  </option>
                  <option value="Deep cleaning">Deep cleaning</option>
                </select>
                {error.service && (
                  <p className="mt-1 text-sm text-red-600">{error.service}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Facility size
                </label>
                <input
                  type="text"
                  placeholder="Enter facility size"
                  name="facilitySize"
                  value={formData.facilitySize}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#176B45]"
                />
                {error.facilitySize && (
                  <p className="mt-1 text-sm text-red-600">
                    {error.facilitySize}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Cleaning frequency
                </label>
                <select
                  name="frequency"
                  value={formData.frequency}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#176B45]"
                >
                  <option value="">Select frequency</option>
                  <option value="Daily">Daily</option>
                  <option value="Weekly">Weekly</option>
                  <option value="Monthly">Monthly</option>
                  <option value="One-time service">One-time service</option>
                </select>
                {error.frequency && (
                  <p className="mt-1 text-sm text-red-600">{error.frequency}</p>
                )}
              </div>
            </div>
          </div>

          {/* ADDITIONAL REQUIREMENTS */}
          <div className="mb-8">
            <label className="block text-sm font-medium mb-2">
              Additional requirements
            </label>
            <textarea
              rows="5"
              placeholder="Tell us more about your cleaning requirements..."
              name="requirements"
              value={formData.requirements}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none resize-y focus:border-[#176B45]"
            />
            {error.requirements && (
              <p className="mt-1 text-sm text-red-600">{error.requirements}</p>
            )}
          </div>
          {success && (
            <p className="mb-5 rounded-lg bg-green-50 p-4 text-sm text-green-700">
              {success}
            </p>
          )}
          {submitError && (
            <p
              className="mb-5 rounded-lg bg-red-50 p-4 text-sm text-red-700"
              role="alert"
            >
              {submitError}
            </p>
          )}
          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            disabled={sending}
            className="w-full bg-[#176B45] text-white font-semibold py-3 rounded-lg hover:bg-[#125638] transition-colors"
          >
            {sending ? "Sending..." : "Request a Quote"}
          </button>
        </form>
      </div>
    </section>
  );
}

export default QuoteForm;
