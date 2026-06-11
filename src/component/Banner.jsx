import React from 'react';

const Banner = () => {
    return (
        <div className=' className="relative min-h-162.5 flex items-center overflow-hidden"'>
           <div  className=" mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center relative z-10">
             <div>
                {/* Left content */}
                <div className=''>
                    <div>
                        <button className='btn bg-red-200 rounded-full'>✨ Frontier AI Models</button>
                    </div>
                    <div>
                        <div className='font-bold text-5xl'>
                            <h2><span className='text-red-500'>One Subscription. <br /> </span> <span className='text-yellow-500'>All the AIs You Need</span></h2>
                        </div>

                        <p className='text-lg text-zinc-700 max-w-lg'> Experience the full spectrum of frontier intelligence — all the most
                            advanced AI models, unified under a single, powerful subscription.</p>
                        <div className="flex flex-wrap gap-4 pt-4">
                            <button className="bg-red-600 hover:bg-red-500 transition-all px-8 py-4 rounded-2xl font-semibold text-lg shadow-xl shadow-red-500/30 flex items-center gap-3 group text-white">
                                Get Unlimited Access
                                <span className="group-hover:translate-x-1 transition">→</span>
                            </button>
                        </div>
                        <div className="flex items-center gap-8 text-sm text-zinc-600 pt-6">
                            <div>✓ 50+ Frontier Models</div>
                            <div>✓ No Usage Limits</div>
                            <div>✓ Cancel Anytime</div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Right img */}
           <div className="relative flex justify-center lg:justify-end">
             <div className="relative">
                <img  className="relative h-130 w-auto object-contain drop-shadow-2xl rounded-3xl animate-pulse" src="/src/assets/banner.png" alt="" />
            </div>
           </div>
           </div>
        </div>

    );
};

export default Banner;