import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Autoplay } from "swiper/modules";
import { ItemServices } from "./ItemServices";

// Images
import imgActuDatos from "../assets/images/actu-datos.jpg";
import imgDevApi from "../assets/images/desarrollo-API.jpg";
import imgDevApliPerso from "../assets/images/dev-apli-perso.jpg";
import imgDisenioUx from "../assets/images/disenio-ux.jpg";
import imgDisenioWeb from "../assets/images/disenio-Web.jpg";
import imgImpleDes from "../assets/images/imple-desplie.jpg";
import imgInteSis from "../assets/images/integracion-sistemas.jpg";
import imgManteApli from "../assets/images/mante-apli.jpg";

import imgStructures from "../assets/images/structures.jpg";
import imgSport from "../assets/images/deporte.jpg";
import imgDoors from "../assets/images/doors.jpg";
import imgStairs from "../assets/images/stairs.jpg";
import imgSoldadura from "../assets/images/soldadura.jpg";

export const ServiciosComponent = () => {
  return (
    <section id="services" className="mt-16">
      <h1 className="text-2xl text-blue-bg font-bold sm:text-3xl py-12 md:text-4xl text-center">
        Nuestros Servicios
      </h1>
      <div className="h-[26rem] md:h-[28rem] lg:h-[30rem] flex justify-center relative">
        <div className="h-full relative w-9/10 sm:w-8/10 lg:w-9/10">
          <Swiper
            navigation={true}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            modules={[Navigation, Autoplay]}
            slidesPerView={3}
            loop={true}
            spaceBetween={30}
            breakpoints={{
              0: {
                slidesPerView: 1,
                spaceBetween: 0,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 30,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
              1280: {
                slidesPerView: 4,
                spaceBetween: 30,
              },
            }}
            className="mySwiper h-full w-full"
          >
            <SwiperSlide className="relative rounded-3xl overflow-hidden">
              <ItemServices
                image={imgStructures}
                title="Estructuras metálicas y techados"
                text="Diseñamos y construimos techados y estructuras metálicas reforzadas que garantizan resistencia, funcionalidad y una larga durabilidad en cualquier tipo de espacio."
              />
            </SwiperSlide>

            <SwiperSlide className="relative rounded-3xl overflow-hidden">
              <ItemServices
                image={imgSport}
                title="Elementos deportivos y estructuras especiales"
                text="Fabricamos estructuras especializadas como tableros móviles y tragatormentas, brindando soluciones confiables para instalaciones deportivas y urbanas."
              />
            </SwiperSlide>

            <SwiperSlide className="relative rounded-3xl overflow-hidden">
              <ItemServices
                image={imgDoors}
                title="Puertas residenciales y automáticas"
                text="Ofrecemos puertas de acceso manuales y automáticas, ideales para casas y cocheras, combinando seguridad, estilo y tecnología adaptada a tus necesidades."
              />
            </SwiperSlide>

            <SwiperSlide className="relative rounded-3xl overflow-hidden">
              <ItemServices
                image={imgSoldadura}
                title="Ventanas, canceles y protecciones"
                text="Instalamos ventanas de aluminio, canceles de baño, protecciones y cerramientos personalizados, que mejoran la estética, seguridad y funcionalidad del hogar."
              />
            </SwiperSlide>

            <SwiperSlide className="relative rounded-3xl overflow-hidden">
              <ItemServices
                image={imgStairs}
                title="Escaleras metálicas y barandales"
                text="Diseñamos escaleras metálicas de caracol o rectas con barandales, perfectas para interiores y exteriores, uniendo diseño, resistencia y aprovechamiento del espacio."
              />
            </SwiperSlide>

            <SwiperSlide className="relative rounded-3xl overflow-hidden">
              <ItemServices
                image={imgSoldadura}
                title="Cortinas metálicas"
                text="Fabricamos e instalamos cortinas metálicas europeas y planas, ideales para locales, cocheras y áreas industriales que requieren máxima seguridad y durabilidad."
              />
            </SwiperSlide>

            <SwiperSlide className="relative rounded-3xl overflow-hidden">
              <ItemServices
                image={imgSoldadura}
                title="Acabados y servicios complementarios"
                text="Confiamos en nuestra experiencia tecnológica en varias industrias para ofrecer aplicaciones web, móviles, de escritorio e híbridas altamente escalables, flexibles e interoperables."
              />
            </SwiperSlide>

            {/* <SwiperSlide className="relative rounded-3xl overflow-hidden">
              <ItemServices
                image={imgManteApli}
                title="Mantenimiento de aplicaciones"
                text="También realizamos trabajos de pintura, plomería, electricidad y colocación de loseta, ofreciendo soluciones completas para acabados residenciales y comerciales."
              />
            </SwiperSlide> */}
          </Swiper>
        </div>
      </div>
    </section>
  );
};
