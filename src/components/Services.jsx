import { servicesData } from "../utils/services.js";
import LinkIcon from "../assets/link-icon.png";

const Services = () => {
  return (
    <section className="pt-24 pb-16 bg-white" id="services">
      <div className="max-w-7xl m-auto px-4 sm:px-6 lg:px-8">
        {/* headline and description */}
        <div className="flex flex-col xmd:flex-row gap-5 mb-12">
          <div className="bg-primary text-black py-2 px-16 rounded-md">
            <h2 className="text-2xl font-bold">Services</h2>
          </div>
          <div className="xmd:w-2/3">
            <p>
              At our digital marketing agency, we offer a range of services to
              help businesses grow and succeed online. These services include:
            </p>
          </div>
        </div>

        {/* services card */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {servicesData.map((service, index) => {
            return (
              <div
                key={index}
                className={`flex flex-col sm:flex-row md:justify-between md:items-center gap-6 p-6 rounded-3xl border border-[#191A23] ${service.backgroundColor} ${service.textColor} cursor-pointer`}
              >
                <div className="xmd:w-1/2 flex flex-col h-full justify-between">
                  <button
                    className={`text-xl py-1.5 font-semibold mb-2 rounded-sm sm:w-60 ${service.foregroundColor}`}
                  >
                    {service.title}
                  </button>
                  <a
                    href="#"
                    className="flex items-center gap-4 py-2 rounded-md text-black hover:bg-opacity-80 hover:text-black/70"
                  >
                    <img
                      src={LinkIcon}
                      alt="link-icon"
                      className="size-6 rounded-full"
                    />
                    <span className="text-lg font-medium">Learn More</span>
                  </a>
                </div>

                {/* image */}
                <div className="md:w-1/2 order-first md:order-last">
                  <img
                    src={service.image}
                    alt="image"
                    className="w-full object-cover rounded-md mb-4"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
