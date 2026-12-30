import {
  IconPhone,
  IconMail,
  IconMapPin,
  IconBrandWhatsapp,
} from "@tabler/icons-react";

function ContactDetails() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

      {/* PHONE */}
      <div className="flex items-start gap-4">
        <div className="bg-[#E8F5EE] text-[#176B45] p-3 rounded-lg">
          <IconPhone size={24} />
        </div>
        <div>
          <h3 className="font-semibold text-[#26352D]">Phone</h3>
          <p className="text-gray-500 text-sm mt-1">
            +256 701161836
          </p>
        </div>
      </div>

      {/* EMAIL */}
      <div className="flex items-start gap-4">
        <div className="bg-[#E8F5EE] text-[#176B45] p-3 rounded-lg">
          <IconMail size={24} />
        </div>
        <div>
          <h3 className="font-semibold text-[#26352D]">Email</h3>
          <p className="text-gray-500 text-sm mt-1">
            radical@123gmail.com
          </p>
        </div>
      </div>

      {/* LOCATION */}
      <div className="flex items-start gap-4">
        <div className="bg-[#E8F5EE] text-[#176B45] p-3 rounded-lg">
          <IconMapPin size={24} />
        </div>
        <div>
          <h3 className="font-semibold text-[#26352D]">Location</h3>
          <p className="text-gray-500 text-sm mt-1">
            Makerere, Kavule, Kampala
          </p>
        </div>
      </div>

      {/* WHATSAPP */}
      <div className="flex items-start gap-4">
        <div className="bg-[#E8F5EE] text-[#176B45] p-3 rounded-lg">
          <IconBrandWhatsapp size={24} />
        </div>
        <div>
          <h3 className="font-semibold text-[#26352D]">WhatsApp</h3>
          <p className="text-gray-500 text-sm mt-1">
            +256 701161836
          </p>
        </div>
      </div>

    </div>
  );
}

export default ContactDetails;