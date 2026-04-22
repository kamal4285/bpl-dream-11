import React from 'react';
import BgShadow from '../../../assets/bg-shadow.png'
import BannerLogo from '../../../assets/banner-main.png'
const Banner = () => {
    return (
        <div className="min-h-[60vh] container mx-auto bg-cover flex justify-center items-center"
        style={{ backgroundImage: `url(${BgShadow})` }}>
            <div className='flex flex-col justify-center items-center'>
                <img src={BannerLogo} alt="" />
                <h1 className='text-3xl font-bold'>Assemble Your Ultimate Dream 11 Cricket Team</h1>
                <p className='text-xl font-bold'>Beyond Boundaries Beyond Limits</p>
                <button className='bg-blue-500  btn px-4 py-2 rounded-lg text-xl font-bold'>Claim free credit</button>
            </div>
        </div>
    );
};

export default Banner;