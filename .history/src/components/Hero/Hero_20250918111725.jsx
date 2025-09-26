import React from 'react'

const Hero = () => {
  return (
    <>
      <section>
        <div className="container grid grid-cols-1 md:grid-cols-2 min-h-[650px] relative">
           {/* Brand Info*/}
           <div className='flex flex-col justify-center py-14 md:py-0'>
            <h1 >
                Gym give you the perfect <span className='text-orange-400'>Health</span>{" "}
            </h1>
            <p>
                It is a long establish
            </p>
            </div>
           {/* Hero Image */}

        </div>
      </section>
    </>
  );
};
export default Hero
