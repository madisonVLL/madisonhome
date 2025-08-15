"use client"
import React, {useState, useEffect} from "react";
import { usePathname, useRouter } from 'next/navigation';

import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFolder, faComments, faDesktop, faEnvelope, faHome } from '@fortawesome/free-solid-svg-icons'
import { faYoutube, faLinkedin } from '@fortawesome/free-brands-svg-icons'
import logo from "../app/images/purple_logo.png";
import detectScreenSize from "./files/checkScreensize";
export default function Navbar() {
  const [menuVisible, setMenuVisible] = useState(false)
  const [connectVisible, setConnectVisible] = useState(false)

  function toggleMenu() {
    setMenuVisible(!menuVisible)
  }

  function toggleConnect() {
    setConnectVisible(!connectVisible)
  }

  function toggledConnect() {
    if (connectVisible) {
      return (
        <div className="gap-4 py-1 px-2 mx-2 flex flex-row md:flex-col">
          <Link href="https://www.linkedin.com/in/madison-vanderbilt-180692227/">
            <FontAwesomeIcon icon={faLinkedin} /> LinkedIn
          </Link>
          <Link href="mailto:madison@landlocket.com">
            <FontAwesomeIcon icon={faEnvelope} /> Email
          </Link>
        </div>
      );
    } else {
      return (
        <span><FontAwesomeIcon icon={faComments} /> Connect</span>
      );
    }
  }

  
  
  function imageDisplay() {
    if (detectScreenSize() > 914) {
      return (
        <Link href="/">
        <Image
          src={logo}
          className="flex max-w-30 left-0 top-0 hover:rotate-90"
          alt="link to navigation bar"
        />
      </Link>
      )
    }
    else {
      return (
        <Link href="">
        <Image
          src={logo}
          className="max-w-30 left-0 top-0 hover:rotate-90"
          alt="link to navigation bar"
          onClick={toggleMenu}
        />
      </Link>
      )
    }
  }

  return (
    <div className="bg-lily grid grid-cols-1 z-1 md:grid-cols-2 w-full sticky top-0 shadow-xl">
      {imageDisplay()}
      {menuVisible && 
        <div className="flex flex-col w-full h-screen items-center text-center gap-5 text-2xl p-10 lg:hidden">
          <button className="btn relative inline-flex items-center justify-start overflow-hidden font-medium transition-all bg-lily rounded-3xl hover:bg-white group py-1.5 px-2.5">
            <span className="w-56 h-48 rounded bg-white absolute bottom-0 left-0 translate-x-full ease-out duration-500 transition-all translate-y-full mb-9 ml-9 group-hover:ml-0 group-hover:mb-32 group-hover:translate-x-0"></span>
            <span className="relative w-full text-left text-white transition-colors duration-200 ease-in-out group-hover:text-lily">
              <Link href="/" className="hover:rotate-25">
                <FontAwesomeIcon icon={faHome} /> Home
              </Link>
            </span>
          </button>
          <button className="btn relative inline-flex items-center justify-start overflow-hidden font-medium transition-all bg-lily rounded-3xl hover:bg-white group py-1.5 px-2.5">
            <span className="w-56 h-48 rounded bg-white absolute bottom-0 left-0 translate-x-full ease-out duration-500 transition-all translate-y-full mb-9 ml-9 group-hover:ml-0 group-hover:mb-32 group-hover:translate-x-0"></span>
            <span className="relative w-full text-left text-white transition-colors duration-200 ease-in-out group-hover:text-lily">
              <Link href="https://www.youtube.com/@forlockets7930" className="hover:rotate-25">
                <FontAwesomeIcon icon={faYoutube} /> YouTube
              </Link>
            </span>
          </button>

          <button className="btn relative inline-flex items-center justify-start overflow-hidden font-medium transition-all bg-lily rounded-3xl hover:bg-white group py-1.5 px-2.5">
            <span className="w-56 h-48 rounded bg-white absolute bottom-0 left-0 translate-x-full ease-out duration-500 transition-all translate-y-full mb-9 ml-9 group-hover:ml-0 group-hover:mb-32 group-hover:translate-x-0"></span>
            <span className="relative w-full text-left text-white transition-colors duration-200 ease-in-out group-hover:text-lily">
              <Link href="/portfolio"><FontAwesomeIcon icon={faFolder} /> Portfolio</Link>
            </span>
          </button>

          <button className="btn relative inline-flex items-center justify-start overflow-hidden font-medium transition-all bg-lily rounded-3xl hover:bg-white group py-1.5 px-2.5">
            <span className="w-56 h-48 rounded bg-white absolute bottom-0 left-0 translate-x-full ease-out duration-500 transition-all translate-y-full mb-9 ml-9 group-hover:ml-0 group-hover:mb-32 group-hover:translate-x-0"></span>
            <span className="relative w-full text-left text-white transition-colors duration-200 ease-in-out group-hover:text-lily">
              <Link href="/websites"><FontAwesomeIcon icon={faDesktop} /> Websites</Link>
            </span>
          </button>

          <button className="btn relative inline-flex items-center justify-start overflow-hidden font-medium transition-all bg-lily rounded-3xl hover:bg-white group py-1.5 px-2.5">
            <span className="w-56 h-48 rounded bg-white absolute bottom-0 left-0 translate-x-full ease-out duration-500 transition-all translate-y-full mb-9 ml-9 group-hover:ml-0 group-hover:mb-32 group-hover:translate-x-0"></span>
            <span className="relative w-full text-left text-white transition-colors duration-200 ease-in-out group-hover:text-lily">
              <span onClick={toggleConnect} onMouseLeave={toggleConnect}>{toggledConnect()}</span>
            </span>
          </button>
        </div>
      }

      <div className="hidden fullnav:flex gap-4 items-center justify-right text-medium justify-self-end lrg:text-xl">
        <button className="btn relative inline-flex items-center justify-start overflow-hidden font-medium transition-all bg-lily rounded-3xl hover:bg-white group py-1.5 px-2.5">
          <span className="w-56 h-48 rounded bg-white absolute bottom-0 left-0 translate-x-full ease-out duration-500 transition-all translate-y-full mb-9 ml-9 group-hover:ml-0 group-hover:mb-32 group-hover:translate-x-0"></span>
          <span className="relative w-full text-left text-white transition-colors duration-200 ease-in-out group-hover:text-lily">
            <Link href="https://www.youtube.com/@forlockets7930" className="hover:rotate-25">
              <FontAwesomeIcon icon={faYoutube} /> YouTube
            </Link>
          </span>
        </button>

        <button className="btn relative inline-flex items-center justify-start overflow-hidden font-medium transition-all bg-lily rounded-3xl hover:bg-white group py-1.5 px-2.5">
          <span className="w-56 h-48 rounded bg-white absolute bottom-0 left-0 translate-x-full ease-out duration-500 transition-all translate-y-full mb-9 ml-9 group-hover:ml-0 group-hover:mb-32 group-hover:translate-x-0"></span>
          <span className="relative w-full text-left text-white transition-colors duration-200 ease-in-out group-hover:text-lily">
            <Link href="/portfolio"><FontAwesomeIcon icon={faFolder} /> Portfolio</Link>
          </span>
        </button>

        <button className="btn relative inline-flex items-center justify-start overflow-hidden font-medium transition-all bg-lily rounded-3xl hover:bg-white group py-1.5 px-2.5">
          <span className="w-56 h-48 rounded bg-white absolute bottom-0 left-0 translate-x-full ease-out duration-500 transition-all translate-y-full mb-9 ml-9 group-hover:ml-0 group-hover:mb-32 group-hover:translate-x-0"></span>
          <span className="relative w-full text-left text-white transition-colors duration-200 ease-in-out group-hover:text-lily">
            <Link href=""><FontAwesomeIcon icon={faDesktop} /> Websites</Link>
          </span>
        </button>

        <button className="btn relative inline-flex items-center justify-start overflow-hidden font-medium transition-all bg-lily rounded-3xl mr-3 hover:bg-white group py-1.5 px-2.5">
          <span className="w-56 h-48 rounded bg-white absolute bottom-0 left-0 translate-x-full ease-out duration-500 transition-all translate-y-full mb-9 ml-9 group-hover:ml-0 group-hover:mb-32 group-hover:translate-x-0"></span>
          <span className="relative w-full text-left text-white transition-colors duration-200 ease-in-out group-hover:text-lily">
            <span onClick={toggleConnect} onMouseLeave={toggleConnect}>{toggledConnect()}</span>
          </span>
        </button>
      </div>
    </div>
  )
}