import ServiceCard from "./servicesCard";

const services = [
  {
    id: 1,
    title: "Office cleaning",
    image: "/office-cleaning.webp",
    description:
      "Keep your workplace fresh and organised with regular cleaning of desks, floors, restrooms and shared areas.",
  },
  {
    id: 2,
    title: "Commercial cleaning",
    image: "/commercial-cleaning.webp",
    description:
      "Reliable cleaning for shops, business centres and commercial buildings, so customers and staff feel welcome.",
  },
  {
    id: 3,
    title: "School cleaning",
    image: "/school-cleaning.webp",
    description:
      "Safe, hygienic classrooms, corridors, restrooms and dining areas that support a healthy learning environment.",
  },
  {
    id: 4,
    title: "Healthcare facility cleaning",
    image: "/health-care.webp",
    description:
      "Careful cleaning and disinfection of clinics and hospital areas, with close attention to high-touch surfaces.",
  },
  {
    id: 5,
    title: "Deep cleaning",
    image: "/deep-cleaning.webp",
    description:
      "A thorough, top-to-bottom clean that reaches hidden dirt, stains and build-up that routine cleaning can miss.",
  },
];
function ServicesGrid() {
  return (
    <section className="w-full pb-20">
      <div className="w-full max-w-7xl mx-auto px-5 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              image={service.image}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesGrid;
