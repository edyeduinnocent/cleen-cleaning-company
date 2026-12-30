
function ServiceCard({ title, image, description }) {
  return (
    <div className="w-full h-fit min-w-0 overflow-hidden rounded-xl border border-gray-200 transition-transform duration-300 ease-out hover:translate-y-2">

      {/* SERVICE IMAGE */}
      <div className="w-full aspect-[4/3] bg-gray-200">
        {image && (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover hover:scale-105"
          />
        )}
      </div>

      {/* SERVICE DETAILS */}
      <div className="bg-[#E8F5EE] p-6">

        <h3 className="text-xl font-bold text-[#26352D]">
          {title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-gray-600">
          {description}
        </p>

       
        

        {/* ENQUIRE BUTTON */}
        <button
          className="mt-6 w-full rounded-lg bg-[#176B45] py-3 font-semibold text-white transition-colors hover:bg-[#125638]"
        >
          Enquire
        </button>

      </div>
    </div>
  );
}

export default ServiceCard;
