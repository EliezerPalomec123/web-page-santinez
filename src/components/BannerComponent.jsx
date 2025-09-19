// import React from 'react'
// // import video from '../assets/video/planeta.mp4'
// import video from '../assets/video/soldadura.mp4'
// import { TextBannerComponent } from './TextBannerComponent'


// export const BannerComponent = () => {
//   return (
//     <section className='mb-20' id='init'>
//       {/* Div que encierra a toda la sección */}
//       <div className='relative w-full h-[35rem] overflow-hidden lg:h-screen'>
//         <video
//           className="absolute top-0 left-0 w-full h-full object-cover"
//           src = { video }
//           autoPlay
//           loop
//           muted
//         />
//         <div className='absolute text-center top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full sm:w-[35rem] md:w-[40rem] lg:top-1/2 lg:left-1/4 lg:-translate-y-1/2 lg:-translate-x-1/4 lg:text-start'>
//           <TextBannerComponent/>
//         </div>
//       </div>
//     </section>
//   )
// }


import React from 'react'
// import video from '../assets/video/planeta.mp4'
import soldadura from "../assets/images/soldadura.jpg"
import aluminio from "../assets/images/aluminio.jpg"
import video from '../assets/video/soldadura.mp4'
import { TextBannerComponent } from './TextBannerComponent'


import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/autoplay'
import { Autoplay } from 'swiper/modules'

export const BannerComponent = () => {
  const images = [soldadura, aluminio]

  return (
    <section className='mb-20' id='init'>
      <div className='relative w-full h-[35rem] overflow-hidden lg:h-screen'>
        
        {/* Swiper Carousel */}
        <Swiper
          modules={[Autoplay]}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          loop={true}
          className='absolute top-0 left-0 w-full h-full'
        >
          {images.map((src, index) => (
            <SwiperSlide key={index}>
              <img
                src={src}
                alt={`Banner ${index + 1}`}
                className='w-full h-full object-cover scale-animation'
              />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Texto encima del carrusel */}
        <div className='absolute text-center top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full sm:w-[35rem] md:w-[40rem] lg:top-1/2 lg:left-1/4 lg:-translate-y-1/2 lg:-translate-x-1/4 lg:text-start z-20'>
          <TextBannerComponent />
        </div>
      </div>
    </section>
  )
}