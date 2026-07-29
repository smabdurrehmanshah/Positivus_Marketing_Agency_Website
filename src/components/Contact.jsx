import contactImg from '../assets/contact.png';

const Contact = () => {
  return (
    <section className="pt-24 pb-12 bg-white" id="contact">
      <div className="max-w-6xl m-auto px-4 sm:px-6 lg:px-8">
        {/* headline and description */}
        <div className="flex flex-col xmd:flex-row gap-5 mb-12">
          <div className="bg-primary text-black py-2 px-8 rounded-md">
            <h2 className="text-2xl font-bold">Contact Us</h2>
          </div>
          <div className="xmd:w-1/3">
            <p>Connect with Us: Let's Discuss Your Digital Marketing Needs</p>
          </div>
        </div>

        {/* contact form */}
        <div className="flex flex-col md:flex-row justify-between bg-tertiary rounded-3xl md:p-8 p-4 ">
          <div className="w-full md:w-1/2 p-4">
            <form className="space-y-4">
              {/* radio input */}
              <div className="flex flex-col md:flex-row md:space-x-4 items-start justify-start ">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="contact-type"
                    value="hi"
                    className="mr-2"
                  />
                  Say Hi
                </label>
                <label className="flex items-center mt-2 md:mt-0">
                  <input
                    type="radio"
                    name="contact-type"
                    value="quote"
                    className="mr-2"
                  />
                  Get a quote
                </label>
              </div>

              {/* name input */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700"
                >
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  className="mt-2 py-2.5 px-4 block w-full rounded-lg shadow-sm focus:outline-none focus:ring focus:ring-primary"
                  placeholder="Enter your name"
                />
              </div>

              {/* email input */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700"
                >
                  Email*
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  className="mt-2 py-2.5 px-4 block w-full rounded-lg shadow-sm focus:outline-none focus:ring focus:ring-primary"
                  placeholder="hello@example.com"
                />
              </div>

              {/* text area */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700"
                >
                  Email*
                </label>
                <textarea
                  rows="6"
                  name="message"
                  id="message"
                  className="mt-2 py-2.5 px-4 block w-full rounded-lg shadow-sm focus:outline-none focus:ring focus:ring-primary"
                  placeholder="Enter your message..."
                />
              </div>
              <button className="inline-block px-6 py-3 bg-black text-white font-semibold rounded-md hover:bg-primary hover:text-black transition-all duration-300">
                Send Message
              </button>
            </form>
          </div>

          {/* image */}
          <div className='relative md:flex justify-end items-center md:w-1/2'>
            <img src={contactImg} alt="contact image" className='md:absolute md:block hidden top-0 bottom-0 -right-8 h-full'/>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
