const FooterContact = () => {
  return (
    <>
      <div className="flex flex-col md:flex-row py-8 px-4 lg:px-8 sm:px-6 gap-8">
        <div className="flex-1 space-y-4">
          <button className="bg-primary hover:bg-green-500 text-black px-6 py-2 rounded-md font-medium">
            Contact
          </button>
          <div className="text-white space-y-2">
            <p>
              <strong>Email:</strong> hello@example.com
            </p>
            <p>
              <strong>Phone:</strong> +123 456 7890
            </p>
            <p>
              <strong>Address:</strong> 1234 Example 51, City, Country
            </p>
          </div>
        </div>

        <div className="flex-1 bg-[#292A32] justify-center items-center p-8 rounded-3xl">
          <form className="flex flex-col md:flex-row justify-center items-center h-20 gap-4">
            <input type="email" placeholder="hello@example.com" className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"/>
            <button className="bg-primary hover:bg-green-500 text-black px-6 py-2 rounded-md font-medium">
            Subscribe to news
          </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default FooterContact;
