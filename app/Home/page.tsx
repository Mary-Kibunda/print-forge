"use client";
import Image from "next/image";

const HomePage = () => {
  return (
    <main className=" ">
      
      {/* Hero section */}
      <div className="flex flex-col-reverse gap-8 justify-between items-center md:flex-row px-6 py-12 mx-auto max-w-7xl mt-10 mb-20">
        <div className="flex-1 space-y-6">
          <p className=" flex-col text-sm hidden md:block text-gray-800">
            YOUR GO-TO PLATFORM FOR 3D PRINTING FILES
          </p>
          <h1 className="text-4xl text-gray-900 mt-4 md:text-5xl font-bold">
            Discover what&apos;s possible with 3D printing
          </h1>
          <p className="text-lg text-gray-800">
            Join our community of creators and explore a vast library of
            user-submitted models.
          </p>
          <div>
            <button
              className="rounded-2xl border-solid border-2 border-black bg-white text-black hover:bg-black hover:border-white
                         hover:text-white transition duration-100 px-6 py-3"
            >
              Browse Models
            </button>
          </div>
        </div>
        <div>
          <Image
            src="/hero-pic.png"
            height={500}
            width={550}
            alt="Hero section image. Picture of 3D prints"
          />
        </div>
      </div>
    </main>
  );
};
export default HomePage;
