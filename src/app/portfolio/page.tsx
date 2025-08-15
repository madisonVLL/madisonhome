"use client";
import { useState, useRef, useEffect } from 'react';
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faArrowRight, faFileArrowDown} from "@fortawesome/free-solid-svg-icons";
import waterImage from "../images/wateronmyblock.png";
import calander from "../images/eventscalander.png";
import passiont from "../images/passiont.png";
import blokus from "../images/blokus.png"; 
import Navbar from '../navbar';


type ProjectInfo = [url: string, date: string, skills: string[], takeaway: string, image: StaticImageData];
type CSProjects = Record<string, ProjectInfo>;
type Direction = 'prev' | 'next';

const csProjects: CSProjects = {
    "Water on my Block": [
      "https://wateronmyblock.com/",
      "March 2025",
      [
        "React",
        "MAXQDA",
        "Tailwind CSS"
      ],
      "You'll do your best work when you're passionate about the cause, when you have a population to serve, when you feel close to the issue.",
      waterImage
    ],
    "Blockus": [
      "https://github.com/madisonVLL/Blokus-School-Project",
      "May 2024",
      [
        "TUI",
        "Python",
        "Github",
      ],
      "Always work through the MVP (most viable product) and then go forward from there, it's unimportant to get lost in the weeds, better to see the full picture",
      blokus
    ],
    "Passion T Plates": [
      "https://github.com/madisonVLL/resturant_sample",
      "September 2024",
      [
        "React",
        "Tailwind CSS",
        "Github"
      ],
      "You must not only think about the features of a website, but how an organization chooses to brand itself, the image must be cohesive every step of the way.",
      passiont
    ],
    "Event Planning Calander": [
      "https://github.com/madisonVLL/tensor_flow_react_calander",
      "Ongoing",
      [
        "React",
        "Tensor Flow",
        "Python"
      ],
      "Building a fullstack application is an entirely different beast, even the simplist of tasks rely on a multitude of scenarios, communication between front and backend, and sheer frustration.",
      calander
    ],
  };

const Portfolio = () => {
  const totalItems = Object.keys(csProjects).length;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerScreen, setItemsPerScreen] = useState(1);
  const carousel = useRef<HTMLDivElement | null>(null);
  const itemWidthRef = useRef(0);

  // Touch state
  const touchStartX = useRef<number | null>(null);
  const swipeThreshold = 50;

  const updateLayout = () => {
    if (carousel.current) {
      const containerWidth = carousel.current.offsetWidth;
      const firstItem = carousel.current.querySelector('.carousel-item') as HTMLDivElement;
      if (firstItem) {
        const itemWidth = firstItem.offsetWidth;
        itemWidthRef.current = itemWidth;
        const newItemsPerScreen = Math.floor(containerWidth / itemWidth);
        setItemsPerScreen(newItemsPerScreen || 1);
      }
    }
  };

  useEffect(() => {
    updateLayout();
    window.addEventListener('resize', updateLayout);
    return () => window.removeEventListener('resize', updateLayout);
  }, []);

  const movePrev = () => {
    if (currentIndex > 0 && carousel.current) {
      setCurrentIndex((prev) => prev - 1);
      carousel.current.scrollBy({
        left: -itemWidthRef.current,
        behavior: 'smooth',
      });
    }
  };

  const moveNext = () => {
    const maxIndex = totalItems - itemsPerScreen;
    if (currentIndex < maxIndex && carousel.current) {
      setCurrentIndex((prev) => prev + 1);
      carousel.current.scrollBy({
        left: itemWidthRef.current,
        behavior: 'smooth',
      });
    }
  };

  const isDisabled = (direction: Direction) => {
    const maxIndex = totalItems - itemsPerScreen;
    if (direction === 'prev') return currentIndex <= 0;
    if (direction === 'next') return currentIndex >= maxIndex;
    return false;
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (deltaX > swipeThreshold) movePrev();
    else if (deltaX < -swipeThreshold) moveNext();
    touchStartX.current = null;
  };

  const screenCount = Math.ceil(totalItems / itemsPerScreen);

  return (
    <div>
        <Navbar />
        <div className="carousel my-12 mx-auto px-4">
        <button className="btn relative inline-flex items-center justify-start overflow-hidden font-medium transition-all bg-lily rounded-3xl hover:bg-white group py-1.5 px-2.5">
            <span className="w-56 h-48 rounded bg-white absolute bottom-0 left-0 translate-x-full ease-out duration-500 transition-all translate-y-full mb-9 ml-9 group-hover:ml-0 group-hover:mb-32 group-hover:translate-x-0"></span>
            <span className="w-full relative text-left text-white transition-colors duration-200 ease-in-out group-hover:text-lily"><Link href="https://drive.google.com/file/d/1NCgmH9CVog3JLs6auwiSe1nq5w8ETEAT/view?usp=drive_link"> <FontAwesomeIcon icon={faFileArrowDown} /> Download Resume </Link></span>
        </button>
      <h2 className="text-4xl leading-8 font-semibold mb-8 text-barbie">
        Computer Science Projects
      </h2>

      <div className="relative overflow-hidden">
        <div className="flex justify-between absolute top-0 left-0 w-full h-[50vh] pointer-events-none">
          <button
            onClick={movePrev}
            className="pointer-events-auto text-white w-10 h-full text-center opacity-75 hover:opacity-100 disabled:opacity-25 disabled:cursor-not-allowed z-10 transition-all ease-in-out duration-300"
            disabled={isDisabled('prev')}
          >
            <FontAwesomeIcon icon={faArrowLeft} className='rounded-full p-2 m-1 mr-3 text-2xl transition-colors duration-300 hover:bg-barbie bg-transparent'/>
          </button>
          <button
            onClick={moveNext}
            className="pointer-events-auto text-white w-10 h-fix text-center opacity-75 hover:opacity-100 disabled:opacity-25 disabled:cursor-not-allowed z-10 transition-all ease-in-out duration-300"
            disabled={isDisabled('next')}
          >
            <FontAwesomeIcon icon={faArrowRight} className='rounded-full p-2 mr-100 text-2xl transition-colors duration-300 hover:bg-barbie bg-transparent'/>
          </button>
        </div>

        <div
          ref={carousel}
          className="carousel-container relative flex overflow-x-scroll scroll-smooth snap-x snap-mandatory touch-pan-x gap-4 z-0"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {Object.entries(csProjects).map(([title, [link, date, skills, takeaway, image]]) => (
            <div key={title} className="carousel-item snap-start flex-shrink-0 shadow-xl w-full md:w-full lg:w-1/2">
              <div className="relative group">
                <a href={link} className="block w-full overflow-hidden rounded-lg">
                <div className="relative h-[50vh] lg:h-[50vh] w-full">
                    <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105 group-hover:grayscale"
                    />
                </div>
                </a>
                <a
                  href={link}
                  className="absolute inset-0 bg-lily opacity-0 group-hover:opacity-90 transition-opacity duration-300 flex items-center justify-center text-white text-3xl font-semibold"
                >
                  {title}
                </a>
              </div>
              <div className='relative shadow-2xl flex flex-row items-center justify-center h-[30vh] lg:h-[20vh] w-full bg-lily mt-2 text-md md:text-lg  rounded-xl'>
              <div className='basis-1/3 items-center justify-between text-center grid grid-cols-1 gap-4 m-2'>
                    <button className="btn relative inline-flex items-center justify-start overflow-hidden font-medium transition-all bg-lily text-center rounded-3xl border-2 border-white shadow-xl hover:bg-white group py-1.5 px-2.5">
                        <span className="w-56 h-48 rounded bg-white absolute bottom-0 left-0 translate-x-full ease-out duration-500 transition-all translate-y-full mb-9 ml-9 group-hover:ml-0 group-hover:mb-32 group-hover:translate-x-0"></span>
                        <span className="w-full relative text-left text-center hidden text-white transition-colors duration-300 ease-in-out group-hover:text-lily group-hover:block">{date}</span>
                        <span className="w-full relative text-left block text-white text-center transition-colors duration-300 ease-in-out group-hover:text-lily group-hover:hidden">Date</span>
                    </button>
                    <button className="btn relative text-center inline-flex items-center justify-start overflow-hidden font-medium transition-all bg-lily text-center  rounded-3xl border-2 border-white shadow-xl hover:bg-white group py-1.5 px-2.5">
                        <span className="w-56 h-48 rounded bg-white absolute bottom-0 left-0 translate-x-full ease-out duration-500 transition-all translate-y-full mb-9 ml-9 group-hover:ml-0 group-hover:mb-32 group-hover:translate-x-0"></span>
                        <span className="w-full relative text-left hidden text-white text-center transition-colors duration-300 ease-in-out content-evenly group-hover:text-lily group-hover:block">{skills.map((item, index) => (
                        <div key={index}>{item}</div>))}</span>
                        <span className="w-full relative text-left block text-white text-center transition-colors duration-300 ease-in-out group-hover:text-lily group-hover:hidden">Skills</span>
                    </button>

                    </div>
                <div className='basis-2/3 lg:text-[1.5vw] md:text-xl italic mx-5 transition-transform duration-700 hover:scale-105 hover:text-barbie'>"{takeaway}"</div>

              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-center mt-4 gap-2">
                {Array.from({ length: screenCount }).map((_, i) => (
                    <button
                    key={i}
                    onClick={() => {
                        if (carousel.current) {
                        carousel.current.scrollTo({
                            left: i * itemWidthRef.current,
                            behavior: 'smooth',
                        });
                        setCurrentIndex(i);
                        }
                    }}
                    className={`w-3 h-3 rounded-full ${i === currentIndex ? 'bg-barbie' : 'bg-babe'} transition-colors`}
                    />
                ))}
            </div>
      </div>
    </div>

    </div>
    
  );
};

export default Portfolio;
