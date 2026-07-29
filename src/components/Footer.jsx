import { FaFacebook, FaLinkedin, FaTwitter } from 'react-icons/fa';
import footerLogo from '../assets/footer-logo.png';
import FooterContact from './FooterContact';

const Footer = () => {
  return (
    <footer className='max-w-7xl m-auto sm:px-6 lg:px-8'>
      <div className='bg-secondary rounded-t-3xl'>
        {/* first section */}
        <div className='flex flex-col md:flex-row md:justify-between md:items-center px-4 sm:px-6 lg:px-8 py-12'>
          {/* logo */}
          <div>
            <img src={footerLogo} alt="logo image" className='h-8 object-cover pb-1'/>
          </div>

          {/* menu items */}
          <div className='flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-8'>
            <a href="#about" className='text-white hover:text-gray-400'>Home</a>
            <a href="#services" className='text-white hover:text-gray-400'>Services</a>
            <a href="#use-cases" className='text-white hover:text-gray-400'>Use Cases</a>
            <a href="#contact" className='text-white hover:text-gray-400 '>Contact</a>
          </div>

          {/* social icons */}
          <div className='flex md:justify-end space-x-4 py-1'>
            <a href="#" className='text-black bg-white p-1.5 rounded-full hover:bg-gray-400'>
              <FaFacebook />
            </a>
            <a href="#" className='text-black bg-white p-1.5 rounded-full hover:bg-gray-400'>
              <FaTwitter />
            </a>
            <a href="#" className='text-black bg-white rounded-full p-1.5 hover:bg-gray-400'>
              <FaLinkedin />
            </a>
          </div>
        </div>

        {/* contact and newsletter */}
        <FooterContact></FooterContact>

        <hr className='my-4 border-white mx-4 sm:px-6 lg:px-8'/>
        <div className='flex flex-wrap md:gap-8 text-white px-4 sm:px-6 lg:px-8 py-5'>
          <p>© 2024 Positivus. All Rights Reserved.</p>
          <p className='underline underline-offset-4'>Privacy Policy</p>
        </div>
      </div>
    </footer>
  )
};

export default Footer;