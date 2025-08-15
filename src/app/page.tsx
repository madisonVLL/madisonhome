"use client"
import React, {useState, useEffect} from "react";
import Image from "next/image";
import Link from "next/link";
import coverImage from "../app/images/cover_photo.png";
import Navbar from "./navbar";
import { faFlaskVial, faUtensils, faCode, faPersonRunning, faPlane, faVirus, IconDefinition, faHelmetSafety, faCakeCandles} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinkedin } from "@fortawesome/free-brands-svg-icons";
import CrossFadeText from "./files/crossfadeText";
import detectScreenSize from "./files/checkScreensize";



export default function Home() {
  const hobbies: Record<string, IconDefinition> = {"traveling": faPlane, "running": faPersonRunning, "cooking": faUtensils, "entertaining": faCakeCandles}
  const professional: Record<string, IconDefinition> = {"chemistry": faFlaskVial, "programming": faCode, "engineering": faHelmetSafety, "immunology": faVirus}

  return (
    <div>
      <Navbar/>
     <main className="flex flex-wrap justify-center m-10">
      <div className="basis-full lg:basis-2/3 md:basis-1/2 md:pr-10">
        <p className="text-barbie text-3xl text-left">Hi, I'm{CrossFadeText()}</p>
        <p className="text-barbie">{detectScreenSize()}</p>
        <div className="group relative text-xl flex justify-center md:hidden px-4 py-4">
        <Image
          className="rounded-full h-auto w-full shadow-xl transition duration-700 ease-in-out group-hover:grayscale group-hover:scale-105"
          src={coverImage}
          alt="my image"
        />
        <div className="absolute bottom-[10px] left-1/2 transform -translate-x-1/2 opacity-0 transition duration-700 group-hover:opacity-100 text-center text-2xl lg:text-xl bg-black/40 text-white px-3 py-2 rounded-full">
          <p>Miss Ko</p>
          <p>Paris, France</p>
          <p>March 2025</p>
        </div>
      </div>
        <p className="text-barbie text-2xl md:text-xl">My professional interests include:</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-2xl md:text-md fullhome:text-lg">
          {Object.entries(professional).map(([name, data]) => (
            <span className="group rounded-full md:rounded-3xl bg-lily px-3 py-2 items-center text-center transition duration-300 ease-in-out hover:scale-120" key={name}><FontAwesomeIcon icon={data} className="mx-3 transition duration-300 ease-in-out group-hover:scale-150 group-hover:rotate-25 group-hover:text-barbie"/><p className="transition duration-300 ease-in-out group-hover:scale-125 group-hover:text-barbie bold">{name}</p></span>
        ))}
        </div>
        <p className="text-barbie text-2xl md:text-xl">Outside of my 9-5, I like: </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-2xl md:text-lg fullnav:text-xl">{Object.entries(hobbies).map(([name, data]) => (
          <span className="group rounded-full md:rounded-3xl bg-lily px-3 py-2 items-center text-center transition duration-300 ease-in-out hover:scale-120" key={name}><FontAwesomeIcon icon={data} className="md:mx-3 transition duration-300 ease-in-out group-hover:scale-150 group-hover:rotate-25 group-hover:text-barbie"/><p className="transition duration-300 ease-in-out group-hover:scale-125 group-hover:text-barbie bold">{name}</p></span>
        ))}</div>
        <br></br>
        <p className="text-barbie text-2xl md:text-xl">If you need help crafting a website or planning the perfect party, I'm so your girl! Feel free to contact me through email (madison@landlocket.com) or via <Link className="underline" href="https://www.linkedin.com/in/madison-vanderbilt-180692227/"><FontAwesomeIcon icon={faLinkedin} className="text-2xl"/> LinkedIn.</Link></p>
      </div>
      <div className="group relative text-xl justify-center hidden md:flex md:basis-1/2 lg:basis-1/3 px-4 sm:px-12 md:px-0 py-4">
        <Image
          className="rounded-full h-auto w-full shadow-xl transition duration-700 ease-in-out group-hover:grayscale group-hover:scale-105"
          src={coverImage}
          alt="my image"
        />
        <div className="absolute bottom-[10px] left-1/2 transform -translate-x-1/2 opacity-0 transition duration-700 group-hover:opacity-100 text-center text-2xl lg:text-xl bg-black/40 text-white px-3 py-2 rounded-full">
          <p>Miss Ko</p>
          <p>Paris, France</p>
          <p>March 2025</p>
        </div>
      </div>
</main>


    
    </div>
  );
}
