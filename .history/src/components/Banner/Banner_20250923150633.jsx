import React from "react";

const Banner = ({Image, title, subtitle, link}) => {
  return (
    <div className="container">
      <div className="grid grid-cols-1 md:grid-cols-2 space-y-6 md:space-y-0 py-14">

        {/*Banner Image Section */}
        <div></div>
        <img src={BannerImg} alt="" />
        {/*Banner Image Section */}

      </div>
    </div>)
;
};

export default Banner;
 