import { MdOutlineArrowOutward } from 'react-icons/md';
import caseStudies from '../utils/caseStudies.js';

const CaseStudies = () => {
  return (
    <section className="pt-24 pb-16 bg-white" id="use-cases">
      <div className="max-w-7xl m-auto px-4 sm:px-6 lg:px-8">
        {/* headline and description */}
        <div className="flex flex-col xmd:flex-row gap-5 mb-12">
          <div className="bg-primary text-black py-2 px-8 rounded-md">
            <h2 className="text-2xl font-bold">Case Studies</h2>
          </div>
          <div className="xmd:w-1/3">
            <p>
              Explore Real-Life Examples of Our Proven Digital Marketing Success
              through Our Case Studies
            </p>
          </div>
        </div>

        {/* caseStudy cards */}
        <div className="bg-black text-white p-8 rounded-3xl">
          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
            {
              caseStudies.map((study,index) => {
                return <div key={index} className="p-4 border border-gray-700 rounded-md">
                  <h3 className='text-xl font-semibold mb-2'>{study.title}</h3>
                  <p className='mb-4'>{study.description}</p>
                  <a href="#" className='text-primary flex items-center hover:underline'>Learn More <MdOutlineArrowOutward className='ml-2'/></a>
                </div>
              })
            }
          </div>

        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
