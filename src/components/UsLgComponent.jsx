import React from "react";
import { ItemUsLgRightComponent } from "./ItemUsLgRightComponent";
import { CircleTitleUsLgComponent } from "./CircleTitleUsLgComponent";
import { ItemUsLgLeftComponent } from "./ItemUsLgLeftComponent";
import imageMision from "../assets/images/mision.jpg";
import imageVision from "../assets/images/vision.jpg";
import imageValores from "../assets/images/valores2.jpg";
import imgSoldador from "../assets/images/soldadores.jpg";

export const UsLgComponent = () => {
  return (
    <section className="hidden xl:block" id="us-lg">
      <h1 className="text-2xl text-blue-bg font-bold sm:text-3xl py-12 md:text-4xl text-center">
        ¿Quienes somos?
      </h1>
      {/* Contenedor para la sección */}
      <div className=" w-[67rem] mx-auto 2xl:w-[80rem]  flex">
        <div className=" w-[50%] flex items-center justify-center p-5">
          <p className="text-[1.1rem]">
            Somos una empresa oaxaqueña con experiencia, apasionada por importar
            y comercializar productos de acero, aluminio y cristal para
            fortalecer el desarrollo y progreso de nuestro estado y país.
            <br />
            <br />
            Nuestra propuesta para las diferentes áreas consiste en ser un socio
            estratégico de confianza que promueva soluciones inmediatas para los
            proyectos más exigentes de nuestros clientes y llegar a las
            satisfacciones de cada una de sus expectativas.
            <br />
            <br />
            Cada proyecto que ofrecemos lleva consigo nuestro compromiso y
            responsabilidad en la calidad y el deseo de ver las ideas de
            nuestros clientes, hechas realidad en colaboración con nuestra
            empresa.
          </p>
        </div>
        <div className="w-[50%] h-[28rem] p-5 overflow-hidden">
          <img
            className="object-cover w-full h-full rounded-lg"
            src={imgSoldador}
            alt=""
          />
        </div>

        {/* <ItemUsLgRightComponent
          image={imageMision}
          letter="M"
          restText="isión"
          description="Contribuir y dotar a PyMES de herramientas y soluciones tecnológicas de software a la medida que logren impulsar su gestión empresarial."
        />
        <ItemUsLgLeftComponent
          image={imageVision}
          letter="n"
          restText="Visió"
          description="Ser la empresa líder de consultoría de Software Innovadora y rentable, ofreciendo soluciones que destaquen y se adapten a las necesidades del cliente. Ofreciendo siempre las herramientas de software más actuales del mercado."
        />

        <ItemUsLgRightComponent
          image={imageValores}
          letter="V"
          restText="alores"
          description="Contribuir y dotar a PyMES de herramientas y soluciones tecnológicas de software a la medida que logren impulsar su gestión empresarial."
        /> */}
      </div>

      <div class="grid gap-8 md:grid-cols-3 max-w-7xl mx-auto mt-20">
        <div class="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
          <h3 class="text-2xl font-semibold text-blue-900 mb-2">🎯 Misión</h3>
          <p class="text-gray-700">
            Brindar soluciones estructurales metálicas confiables y duraderas,
            diseñadas a medida para cada cliente, con altos estándares de
            calidad, seguridad e innovación.
          </p>
        </div>

        <div class="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
          <h3 class="text-2xl font-semibold text-blue-900 mb-2">🚀 Visión</h3>
          <p class="text-gray-700">
            Ser reconocidos como la empresa líder en estructuras metálicas a
            nivel nacional, destacando por nuestra responsabilidad,
            profesionalismo y excelencia en cada proyecto.
          </p>
        </div>

        <div class="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
          <h3 class="text-2xl font-semibold text-blue-900 mb-2">💎 Valores</h3>
          <ul class="list-disc list-inside text-gray-700">
            <li>
              <strong>Compromiso</strong> con nuestros clientes.
            </li>
            <li>
              <strong>Calidad</strong> en cada detalle.
            </li>
            <li>
              <strong>Honestidad</strong> en nuestros procesos.
            </li>
            <li>
              <strong>Puntualidad</strong> en entregas.
            </li>
            <li>
              <strong>Innovación</strong> constante.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};
