import bannerImg from "../assets/banner.png";
import LogoCarousel from "../assets/LogoCarousel";

const Hero = () => {
  return (
    <section className="bg-white pt-12" id="about">
      <div className="max-w-7xl m-auto px-4 sm:px-6 lg:px-8 py-12 md:py24">
        <div className="flex flex-col xmd:flex-row items-center gap-6">
          {/* left side */}
          <div className="md:w-1/2">
            <div className="w-2/3">
              <h1 className="text-4xl font-bold text-secondary mb-4">
                Navigating the digital landscape for success
              </h1>
              <p className="text-green-700 mb-6">
                Our digital marketing agency helps businesses grow and succeed
                online through a range of services including SEO, PPC, social
                media marketing, and content creation.
              </p>
              <button className="inline-block px-6 py-3 bg-black text-white font-semibold rounded-md hover:bg-primary hover:text-black transition-all duration-300">
                Book a consultation
              </button>
            </div>
          </div>

          {/* right side */}
          <div className="xmd:w-1/2 order-first xmd:order-last">
            <img
              src={bannerImg}
              alt="bannerImage"
              className="w-full h-auto rounded-md"
            />
          </div>
        </div>

        {/* brand logos */}
        <LogoCarousel></LogoCarousel>
      </div>
    </section>
  );
};

export default Hero;
