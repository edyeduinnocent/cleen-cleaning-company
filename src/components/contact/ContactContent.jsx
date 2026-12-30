import ContactDetails from "./ContactDetails";
import ContactMap from "./ContactMap";
import ContactForm from "./ContactForm";

function ContactContent() {
  return (
    <section className="w-full pb-20">
      <div className="w-full max-w-7xl mx-auto px-5 lg:px-12">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">

          {/* LEFT COLUMN */}
          <div className="flex flex-col gap-8">
            <ContactDetails />
            <ContactMap />
          </div>

          {/* RIGHT COLUMN */}
          <div>
            <ContactForm />
          </div>

        </div>

      </div>
    </section>
  );
}

export default ContactContent;