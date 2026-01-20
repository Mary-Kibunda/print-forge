"use client";
import Image from "next/image";
import { Layers, Globe, Flag } from "lucide-react"

const AboutUS = () => {
  return (
    <main id="about">
      <section className="container max-w-4xl space-y-8 justify-center items-center bg-white px-6 py-12 mx-auto -mt-10 mb-10">
        <h1 className="mb-6 text-4xl font-bold text-center">
          About PrintForge
        </h1>
        <div className="grid md:grid-cols-2 mb-12 gap-8">
          <div className="relative h-[300px] w-full px-6 py-12 mx-auto max-w-7xl mt-10 mb-20 rounded-4xl">
            <Image
            className="absolute inset-0 h-full w-full object-cover rounded-lg"
              src="/about.png"
              width={742}
              height={742}
              style={{ objectFit: "cover" }}
              alt="About us image showing 3D printed items"
            />
          </div>
          <div className="gap-6 flex-1 px-6 py-12 mx-auto max-w-7xl mt-10 mb-20 space-y-6 md:space-y-2">
            <p
              className=" text-gray-800 text-sm mb-4 uppercase"
              aria-hidden="true"
            >
              About printforge
            </p>
            <h2 className="text-2xl text-gray-900 mt-4 font-semibold">
              Empowering Makers Worldwide
            </h2>
            <p className="mb-4 text-gray-800">
              Founded in 2023, PrintForge has quickly become the go-to platform
              for 3D printing enthusiasts, makers, and professional designers to
              share and discover amazing STL files for 3D printing.
            </p>
            <p className="text-gray-800">
              Our mission is to foster a vibrant community where creativity
              meets technology, enabling anyone to bring their ideas to life
              through 3D printing.
            </p>
          </div>
        </div>
      </section>
      <hr className="border-gray-800 my-8 " />
      <section className="py-12" aria-labelledby="key-features">
        <div className="px-6 py-12 mx-auto max-w-7xl mt-2 mb-5 space-y-6 md:space-y-2 flex flex-row justify-center items-center">
          <h2 id="key-features" className="sr-only">
            Key Features
          </h2>
          <div className="grid gap-6  md:gap-0 md:grid-cols-3 ">
            <article className="bg-white p-6 ">
              <h3 className="font-semibold text-center text-xl">
                <Layers className="mx-auto mb-4" size={38} />
                100K+ Models
              </h3>
              <p>
                Access our vast library of community-created 3D models, from
                practical tools to artistic creations
              </p>
            </article>
            <article className=" p-6 bg-white border-gray-400 md:border-x">
              <h3 className="text-center font-semibold mb-3 text-xl">
                <Globe className="mx-auto mb-4" size={38} />
                Active Community
              </h3>
              <p className="">
                Join thousands of makers who share tips, provide feedback, and
                collaborate on projects.
              </p>
            </article>
            <article className="p-6 bg-white">
              <h3 className="text-center font-semibold mb-3">
                <Flag className="mx-auto mb-4" size={38} />
                Free To Use
              </h3>
              <p>
                Most models are free to download, with optional premium features
                for power users.
              </p>
            </article>
          </div>
        </div>
      </section>
      <hr className="border-gray-800 my-8" />
      <section className="container max-w-3xl px-4 py-8 mx-auto">
        <div className="prose max-w-none">
          <h2 className="text-2xl font-semibold mb-4 text-center">Our Vision</h2>
            <p className="mb-4">
              At PrintForge, we believe that 3D printing is revolutionizing the
              way we create, prototype, and manufacture. Our platform serves as
              a bridge between designers and makers, enabling the sharing of
              knowledge and creativity that pushes the boundaries of what&apos;s
              possible with 3D printing.
            </p>
            <p>
              Whether you&apos;re a hobbyist looking for your next weekend
              project, an educator seeking teaching materials, or a professional
              designer wanting to share your creations, PrintForge provides the
              tools and community to support your journey in 3D printing.
            </p>
          </div>
          <div className=" ml-70 mt-10 mr-70">
            <Image
              src="/Logo.png"
              alt="Print Forge logo"
              width={135}
              height={135}
            />
          </div>
      </section>
    </main>
  );
};
export default AboutUS;
