import { AboutUs } from "../Layout/AboutUs";
import Navbar from "../Layout/Navbar";
import rectangle from "@/assets/Images/Rectangle.png";
export const Home = () => {
  return (
    <>
      <div
        style={{ backgroundImage: `url(${rectangle})` }}
        className="bg-cover bg-center "id="Home"
      >
        <Navbar></Navbar>
        <div className="pt-32 sm:py-40 text-center text-white px-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-bold max-w-2xl mx-auto">
            Drive Your Journey Your Way
          </h1>
          <p className="font-normal text-base sm:text-lg md:text-xl mt-4 max-w-xl mx-auto">
            Rent the perfect car at the best price—fast, easy, and hassle-free
          </p>
          <div className="pt-6 flex flex-col sm:flex-row justify-center gap-4 sm:gap-10 max-w-md mx-auto">
            <button className="bg-[#FF3600] text-white px-5 py-2 border border-transparent hover:text-[#FF3600] hover:bg-transparent hover:border-white rounded transition w-full sm:w-auto">
              Rent a Car
            </button>
            <button className="bg-[#FF3600] text-white px-5 py-2 border border-transparent hover:text-[#FF3600] hover:bg-transparent hover:border-white rounded transition w-full sm:w-auto">
              Explore More
            </button>
          </div>
        </div>
      </div>
      <div>
        <AboutUs></AboutUs>
      </div>
    </>
  );
};
