import { GoArrowUpRight } from "react-icons/go";
import type { FC } from "react";
import vector from "../../assets/Images/downarrow.png";
import search from "../../assets/Images/Vector.png";
import car from "../../assets/Images/car.png";
import caricon from "../../assets/Images/_x31_7._booking.png";
import Group from "../../assets/Images/Group.png";
import manicon from "../../assets/Images/Frame.png";
import carrental from "../../assets/Images/Car Signal.png";
import airport from "../../assets/Images/Layer_1.png";
import manpilot from "../../assets/Images/man-pilot-medium-skin-tone 1.png";
import image3 from "../../assets/Images/image 3.png";
import image5 from "../../assets/Images/image 5.png";
import image6 from "../../assets/Images/image 6.png";
import middelmainpic from "../../assets/Images/Rectangle 28.png";
import middlecarpic from "../../assets/Images/image 11.png";
import Sidepic from "../../assets/Images/Rectangle 26.png";
import bgcar from "../../assets/Images/Rectangle 27.png";
import avaterpic from "../../assets/Images/Ellipse 27 (1).png";
import avaterpic1 from "../../assets/Images/woman.png";
import avaterpic2 from "../../assets/Images/men.png";
import star from "../../assets/Images/Vector (3).png";
import whitecar from "../../assets/Images/image 13.png";
import svgicon from "../../assets/Images/Voyager Hybrid.svg";
import svgicon2 from "../../assets/Images/Vector (1).svg";
import svgcar from "../../assets/Images/Frame.svg";
import svglocation from "../../assets/Images/Frame (1).svg";
import svgsales from "../../assets/Images/1.svg";
import svgright from "../../assets/Images/Icons.svg";
import { SlArrowDown, SlArrowLeft, SlArrowRight } from "react-icons/sl";
import { IoPlay } from "react-icons/io5";
import { BiLogoFacebook } from "react-icons/bi";
import { FaInstagram, FaPlay } from "react-icons/fa";
import { RiLinkedinFill } from "react-icons/ri";

interface Service {
  img: string;
  title: string;
}
interface AboutUs {
  description: string;
  Avaterpic: string;
  AvaterName: string;
  AvaterTitle: string;
  star: string;
}

interface Car {
  img: string;
  title: string;
  type: string;
  door: number;
  passengers: number;
  Price: number;
  svgicon?: string; // optional svg icon path
  svgicon2?: string; // optional svg icon path
}

export const AboutUs: FC = () => {
  const services: Service[] = [
    { img: manicon, title: "Car Rental With Driver" },
    { img: carrental, title: "Business Car Rental" },
    { img: airport, title: "Airport Transfer" },
    { img: manpilot, title: "Chauffeur Services" },
  ];

  const aboutus: AboutUs[] = [
    {
      description: `"Excellent service! The booking process was smooth, and the car was in perfect condition. The pick-up and drop-off were super convenient, and the staff was very helpful. I highly recommend them for a hassle-free car rental experience!"`,
      Avaterpic: avaterpic,
      AvaterName: "John Parker",
      AvaterTitle: "Project Manager",
      star: star,
    },
    {
      description: `I rented a car for a weekend trip, and everything went perfectly. The vehicle was clean, well-maintained, and fuel-efficient. Customer service was outstanding, and I felt safe throughout my journey. Will definitely use their service again`,
      Avaterpic: avaterpic1,
      AvaterName: "Liza Parker",
      AvaterTitle: "Project Manager",
      star: star,
    },
    {
      description: `Best car rental experience I've had! The prices were fair, the car selection was great, and their support team was available whenever I needed assistance. Highly recommended for anyone looking for reliable rentals`,
      Avaterpic: avaterpic2,
      AvaterName: "Mikel Jack",
      AvaterTitle: "Project Manager",
      star: star,
    },
  ];

  const Cars: Car[] = [
    {
      img: image3,
      type: "Electric Car",
      title: "Voyager Hybrid",
      door: 4,
      passengers: 2,
      Price: 140,
      svgicon: svgicon,
      svgicon2: svgicon2,
    },
    {
      img: image5,
      type: "Coupe Car",
      title: "Sapphire Convertible",
      door: 4,
      passengers: 2,
      Price: 140,
      svgicon: svgicon,
      svgicon2: svgicon2,
    },
    {
      img: image6,
      type: "Coupe Car",
      title: "Harrier Wagon",
      door: 4,
      passengers: 2,
      Price: 140,
      svgicon: svgicon,
      svgicon2: svgicon2,
    },
  ];

  return (
    <div>
      <div className="py-20 bg-[#252525] " id="AboutUs">
        <div className="grid grid-cols-1 md:grid-cols-4 w-[90%] mx-auto gap-4">
          <div className="bg-white flex items-center justify-between px-4 py-4">
            <p className="text-[#585757]">Brand</p>
            <p className="text-[#585757]">
              <img src={vector} alt="" />
            </p>
          </div>
          <div className="bg-white flex items-center justify-between px-4 py-4">
            <p className="text-[#585757]">Type</p>
            <p className="text-[#585757]">
              <img src={vector} alt="" />
            </p>
          </div>
          <div className="bg-white flex items-center justify-between px-4 py-4">
            <p className="text-[#585757]">Price</p>
            <p className="text-[#585757] hover:text-white ">
              <img src={vector} alt="" />
            </p>
          </div>
          <div className="bg-[#FF3600] flex items-center justify-between px-4 py-4">
            <p className="text-white hover:text-white">Search</p>
            <p className="hover:text-white">
              <img src={search} alt="" />
            </p>
          </div>
        </div>
        <div className="w-[90%] mx-auto py-10 md:py-20 flex flex-col md:flex-row items-center gap-10 md:gap-40">
          {/* Left image */}
          <div className="w-full md:w-1/2">
            <img
              className="border-none object-cover w-full h-auto"
              src={car}
              alt="Car"
            />
          </div>

          {/* Right content */}
          <div className="w-full md:w-1/2">
            <p className="text-lg md:text-2xl font-medium text-start text-[#FF4B1B]">
              About Us
            </p>
            <h1 className="text-2xl md:text-5xl text-white font-semibold max-w-md md:max-w-xl mt-2">
              Your trusted partner in reliable car rental
            </h1>

            {/* First feature */}
            <div className="flex items-start gap-4 mt-8">
              <img
                className="p-2 bg-white rounded-full w-12 h-12"
                src={caricon}
                alt="Car icon"
              />
              <div>
                <h2 className="text-white text-xl md:text-2xl font-medium">
                  Easy Booking Process
                </h2>
                <p className="text-[#BCBCBC] text-sm md:text-base mt-1">
                  We have optimized the booking process so that our clients can
                  experience the easiest and safest service.
                </p>
              </div>
            </div>

            {/* Second feature */}
            <div className="flex items-start gap-4 mt-6">
              <img
                className="p-2 bg-white rounded-full w-12 h-12"
                src={Group}
                alt="Group icon"
              />
              <div>
                <h2 className="text-white text-xl md:text-2xl font-medium">
                  Easy Booking Process
                </h2>
                <p className="text-[#BCBCBC] text-sm md:text-base mt-1">
                  We have optimized the booking process so that our clients can
                  experience the easiest and safest service.
                </p>
              </div>
            </div>

            {/* Button */}
            <button className="mt-6 text-white bg-[#FF4B1B] px-5 py-2 text-base md:text-lg rounded-md">
              Contact Us
            </button>
          </div>
        </div>
      </div>

      <section className="bg-[#191919]" id="Services">
        <div className="text-center py-10">
          <p className="hero_p">Our Service</p>
          <h1 className="hero_h">Explore our wide range of rental service</h1>
        </div>
        <div className="text-white grid grid-cols-1 md:grid-cols-4 w-[90%] mx-auto gap-5">
          {services.map((item, idx) => (
            <div
              key={idx}
              className="bg-black rounded-xl p-4 max-w-xs flex flex-col"
            >
              <img
                className="w-[35px] h-[35px] p-2 bg-white rounded-full my-4"
                src={item.img}
                alt=""
              />
              <h1 className="text-[30px] leading-snug">{item.title}</h1>
              <p className="text-gray-400 text-[20px] py-4">
                Enhance your rental experience with additional options.
              </p>
              <div className="sidearrow_btn">
                <GoArrowUpRight className="text-white text-xl" />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 text-center text-wrap" id="Car">
        <h1 className="font-[20px] font-400 text-light-gray md:max-w-xl mx-auto">
          Discover our range of car rental services designed to meet all your
          travel needs. From a diverse fleet of vehicles to flexible rental
          plans.
        </h1>
        <button className="btn-primary rounded-none my-10">
          View All Services
        </button>
      </section>

      <section id="Car">
        <div>
          <div className="text-center">
            <p className="hero_p">Our fleets</p>
            <h1 className="hero_h">Explore our perfect and expensive fleets</h1>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 w-[90%] mx-auto gap-5">
          {Cars.map((c, idx) => (
            <div key={idx} className="bg-black py-10 my-10 rounded-md">
              {/* Car Image */}
              <div className="text-white flex-col px-4 max-w-xs md:max-w-md">
                <div className="flex justify-center items-center">
                  <img
                    className="max-w-full max-h-[150px] w-auto h-auto"
                    src={c.img}
                    alt={c.title}
                  />
                </div>

                {/* Car Type Tag */}
                <div className="bg-[#3A3A3A] px-[20px] py-[6px] inline-flex rounded-4xl text-[20px] mt-4">
                  <p>{c.type}</p>
                </div>

                {/* Car Title */}
                <p className="text-[24px] text-[#FFFFFF] font-semibold leading-snug py-4">
                  {c.title}
                </p>
              </div>

              {/* Door Row */}
              <div className="flex items-center justify-between px-4 mt-4">
                <div className="flex items-center gap-3">
                  <img
                    src={c.svgicon}
                    alt={`${c.title} icon`}
                    className="w-6 h-12 object-contain"
                  />
                  <p className="text-white">Door</p>
                </div>
                <p className="text-red-500">{c.door}</p>
              </div>

              {/* Passengers Row with Border */}
              <div className="flex items-center justify-between px-4 border-b border-gray-600 mt-3 pb-3">
                <div className="flex items-center gap-3">
                  <img
                    src={c.svgicon2}
                    alt={`${c.title} icon`}
                    className="w-6 h-12 object-contain"
                  />
                  <p className="text-white">Passengers</p>
                </div>
                <p className="text-red-500">{c.passengers}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center flex gap-3 items-center justify-center ">
          <div className="sidearrow_btn">
            <SlArrowRight />
          </div>
          <div className="sidearrow_btn bg-red-700">
            <SlArrowLeft />
          </div>
        </div>
      </section>

     <section className="py-10">
  <div className="flex flex-col md:flex-row items-center md:items-start w-full md:w-[90%] mx-auto gap-6 px-4">
    
    {/* Left Content */}
    <div className="w-full md:w-1/2">
      <p className="text-red-500 text-sm sm:text-base mb-2">How It Works</p>
      <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-white max-w-xl leading-snug">
        Streamlined process for a hassle free experience
      </h1>
      <p className="text-white text-base sm:text-lg mt-4">
        Our streamlined process ensures a seamless car rental experience from start to finish. 
        With easy online booking, flexible pick-up and drop-off options.
      </p>

      <ol className="py-8 space-y-4">
        <li className="text-white flex items-center justify-between text-lg sm:text-xl md:text-2xl">
          Browse and select
          <span className="text-right text-sm sm:text-base md:text-lg">
            <SlArrowDown />
          </span>
        </li>
        <li className="text-white flex items-center justify-between text-lg sm:text-xl md:text-2xl">
          Book and confirm
          <span className="text-right text-sm sm:text-base md:text-lg">
            <SlArrowDown />
          </span>
        </li>
        <li className="text-white flex items-center justify-between text-lg sm:text-xl md:text-2xl">
          Ride and enjoy
          <span className="text-right text-sm sm:text-base md:text-lg">
            <SlArrowDown />
          </span>
        </li>
      </ol>
    </div>

    {/* Right Image */}
    <div className="w-full md:w-1/2 flex justify-center md:justify-end">
      <img 
        src={Sidepic} 
        alt="Process Illustration" 
        className="w-full max-w-sm sm:max-w-md md:max-w-lg object-contain" 
      />
    </div>

  </div>
</section>


      <section>
        <div className="relative">
          <img className="w-full object-cover" src={bgcar} alt="" />

          <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
            <p className="text-red text-center py-2 text-lg sm:text-xl md:text-2xl">
              Watch Full Video
            </p>

            <h1 className="text-white text-center max-w-2xl pb-6 text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
              Discover the ease and convenience of renting with us
            </h1>

            <div className="rounded-full border-none bg-red flex items-center justify-center p-6 sm:p-8 md:p-10 lg:p-12 my-3">
              <IoPlay className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-8xl" />
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20 ">
        <div className=" inset-0 flex flex-col items-center justify-center px-4 py-10">
          <p className="text-red text-center py-2 text-lg sm:text-xl md:text-2xl">
            Watch Full Video
          </p>

          <h1 className="text-white text-center max-w-2xl pb-6 text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
            Discover the ease and convenience of renting with us
          </h1>
        </div>

        {/* content part  */}
        <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-8  ">
          {/* left side */}
          <div className="w-[90%] mx-auto flex flex-col">
            <div className="flex gap-6 pb:10 md:pb-40">
              <img
                className="bg-white rounded-full p-2 
             w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-16 lg:h-16 
             my-4"
                src={svgcar}
                alt="Car Icon"
              />

              <div className="px-4 sm:px-6 md:px-0">
                <h1 className="text-white text-[14px] sm:text-[18px] md:text-[24px] lg:text-[32px] pt-1 pb-4 md:max-w-xs">
                  Extensive Fleet Options
                </h1>
                <p className="text-[#BCBCBC] text-[12px] sm:text-[14px] md:text-[16px] lg:text-[18px] font-normal pb-4">
                  Our diverse fleet ensures you find the perfect ride for any
                  occasion, all at competitive rates and with flexible rental
                  terms. Rent with confidence and enjoy a seamless driving
                  experience!
                </p>
              </div>
            </div>
            <div className="flex gap-6 ">
              <img
                className="bg-white rounded-full p-3 
             w-12 h-12 sm:w-14 sm:h-14 md:w-14 md:h-14
             my-4"
                src={svgsales}
                alt="Man Icon"
              />

              <div className="px-4 sm:px-6 md:px-0">
                <h1 className="text-white text-[14px] sm:text-[18px] md:text-[24px] lg:text-[32px] pt-1 pb-4 md:max-w-xs">
                  Exceptional Customer Service
                </h1>
                <p className="text-[#BCBCBC] text-[12px] sm:text-[14px] md:text-[16px] lg:text-[18px] font-normal pb-4">
                  Your satisfaction is our priority! Our dedicated support team
                  is available 24/7 to assist you with bookings, inquiries, and
                  any on-road assistance you may need
                </p>
              </div>
            </div>
          </div>
          {/* picture section */}

          <div className="relative w-full">
            {/* Background / Main Image */}
            <img
              className="max-w-full mx-auto max-h-[620px] "
              src={middelmainpic}
              alt="Main"
            />

            {/* Overlay / Second Image */}
            <img
              className="absolute  max-w-[320px]  top-2/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
              src={middlecarpic}
              alt="Car"
            />
          </div>

          {/* right side */}
          <div className="relative -top-10 ">
            <div className="w-[90%] mx-auto flex flex-col ">
              <div className="flex gap-6 pt-10 md:pt-0 md:pb-40">
                <img
                  className="bg-white rounded-full p-3 
             w-12 h-12 sm:w-14 sm:h-14 md:w-14 md:h-14 lg:w-14 lg:h-14 
             my-4"
                  src={svglocation}
                  alt="Car Icon"
                />

                <div className="px-4 sm:px-6 md:px-0 ">
                  <h1 className="text-white text-[14px] sm:text-[18px] md:text-[24px] lg:text-[32px] pt-1 pb-4 md:max-w-xs">
                    Convenient Locations
                  </h1>
                  <p className="text-[#BCBCBC] text-[12px] sm:text-[14px] md:text-[16px] lg:text-[18px] font-normal pb-4">
                    Easily pick up and drop off your rental car at multiple
                    locations across the city, airports, and key destinations.
                  </p>
                </div>
              </div>
              <div className="flex gap-6 relative -bottom-10 md:-bottom-26 ">
                <img
                  className="bg-white rounded-full p-3 
             w-12 h-12 sm:w-14 sm:h-14 md:w-14 md:h-14 lg:w-14 lg:h-14 
             my-4"
                  src={svgright}
                  alt="Car Icon"
                />

                <div className="px-4 sm:px-6 md:px-0">
                  <h1 className="text-white text-[14px] sm:text-[18px] md:text-[24px] lg:text-[32px] pt-1 pb-4 md:max-w-xs">
                    Reliability And Safety
                  </h1>
                  <p className="text-[#BCBCBC] text-[12px] sm:text-[14px] md:text-[16px] lg:text-[18px] font-normal pb-4">
                    We prioritize your safety and peace of mind. Our fleet is
                    regularly maintained, thoroughly inspected, and equipped
                    with the latest safety features to ensure a smooth and
                    secure driving experience.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div>
          <div className="grid grid-cols-1 md:grid-cols-3 w-[90%] mx-auto gap-5">
            {aboutus.map((item, idx) => (
              <div key={idx} className="bg-black py-10 my-10 rounded-md">
                {/* Star Rating */}
                <div className="text-white flex-col px-4 max-w-xs md:max-w-md">
                  <div className="flex justify-start items-center gap-1 mb-4">
                    {[...Array(5)].map((_, index) => (
                      <img
                        key={index}
                        className="w-6 h-6"
                        src={item.star}
                        alt="star"
                      />
                    ))}
                  </div>

                  {/* Description */}
                  <div className="b-4 py-[6px] inline-flex rounded-4xl text-[20px] text-center text-wrap md:max-w-sm mt-4">
                    <p>{item.description}</p>
                  </div>
                </div>

                {/* Avatar Row with shorter border */}
                <div className="relative mt-3 pb-3">
                  <div className="flex items-center gap-3 px-4 pb-3">
                    <img
                      src={item.Avaterpic}
                      alt={`${item.AvaterName} icon`}
                      className="w-12 h-12 object-contain"
                    />
                    <div className="">
                      <p className="text-white">{item.AvaterName}</p>
                      <p className="text-white ">{item.AvaterTitle}</p>
                    </div>
                  </div>
                  {/* Shortened horizontal line */}
                  <div className="h-px bg-gray-600 mt-2 mx-4 "></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="my-20" id="booking">
        <div className="flex items-center justify-between w-[90%] mx-auto bg-[#141414] px-4 py-28 ">
          <div>
            <h1 className="text-[48px] text-white font-500 ">
              Ready to hit the road? Book your car today!
            </h1>
            <p className="text-[#BCBCBC] text-[20px] max-w-md ">
              Our friendly customer service team is here to help. Contact us
              anytime for support and inquiries.
            </p>
            <button className="btn-primary my-3 rounded-sm">Contact Us</button>
          </div>
          <div>
            <img src={whitecar} alt="" />
          </div>
        </div>
      </section>
      <section className="w-[90%] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 text-center border-b  py-8">
          <div>
            <div className="flex-shrink-0">
              <a href="#" className="flex items-center gap-2">
                <p className="text-3xl font-extrabold text-[#FF8A00] dark:text-white uppercase  italic ">
                  Cargus
                </p>
              </a>
            </div>
            <p className="text-[#BCBCBC] max-w-xs text-start text-[20px] text-wrap">
              Experience the ease and convenience of renting a car with Cargus.
            </p>
          </div>
          <div>
            <ul className="text-white">
              <li className="font-bold text-[24px] pb-2">Legal Policy</li>
              <li className="text-[#BCBCBC] text-[20px] font-normal ">
                Term & Condition
              </li>
              <li className="text-[#BCBCBC] text-[20px] font-normal ">
                Privacy Policy
              </li>
              <li className="text-[#BCBCBC] text-[20px] font-normal ">
                Legal Notice
              </li>
              <li className="text-[#BCBCBC] text-[20px] font-normal ">
                Accessibility
              </li>
            </ul>
          </div>
          <div>
            <ul className="text-white">
              <li className="font-bold text-[24px] pb-2">Quick Link</li>
              <li className="text-[#BCBCBC] text-[20px] font-normal ">Home</li>
              <li className="text-[#BCBCBC] text-[20px] font-normal ">
                About Us
              </li>
              <li className="text-[#BCBCBC] text-[20px] font-normal ">Car</li>
              <li className="text-[#BCBCBC] text-[20px] font-normal ">
                Service
              </li>
              <li className="text-[#BCBCBC] text-[20px] font-normal ">Car</li>
              <li className="text-[#BCBCBC] text-[20px] font-normal ">
                booking{" "}
              </li>
            </ul>
          </div>
          <div className="">
            <ul className="text-white ">
              <li className="font-bold text-[24px] pb-2">
                Subscribe for newslatters
              </li>
              <div className="flex items-center justify-center gap-2  ">
                <input
                  className="bg-black px-2 py-2 rounded-lg "
                  type="text"
                  name="text"
                  placeholder="Enter Your email"
                  id=""
                />
                <span className="sidearrow_btn ">
                  <GoArrowUpRight className="text-white text-xl " />
                </span>
              </div>
            </ul>
          </div>
        </div>
      </section>
      <section className="w-[90%] mx-auto pt-8">
  <div className="flex justify-end items-center gap-2 sm:gap-3 md:gap-4">
    <span className="sidearrow_btn flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12">
      <BiLogoFacebook className="text-black text-lg sm:text-xl md:text-2xl" />
    </span>

    <span className="sidearrow_btn flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12">
      <FaPlay className="text-black text-lg sm:text-xl md:text-2xl" />
    </span>

    <span className="sidearrow_btn flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12">
      <FaInstagram className="text-black text-lg sm:text-xl md:text-2xl" />
    </span>

    <span className="sidearrow_btn flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12">
      <RiLinkedinFill className="text-black text-lg sm:text-xl md:text-2xl" />
    </span>
  </div>
</section>


    </div>
  );
};
