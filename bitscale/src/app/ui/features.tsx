"use client"

import { IconButton1, IconButton2 } from "./icons";

export default function Features() {

  return (
    <div className="p-1 w-full h-24 bg-slate-100 text-slate-600 flex items-center">

      <div className="flex justify-start h-full w-full">
        {IconButton1 ? IconButton1.map((button, index) => (
          <div key={index} className="p-1 m-1 gap-2 h-auto w-max rounded-md flex text-slate-700 place-self-center hover:cursor-pointer hover:bg-slate-200 hover:text-slate-900">
            <div className="flex">{button.icon}</div>
            {button.label && <p className="font-semibold flex items-center ">{button.label}</p>}
          </div>
        )):"Something went wrong with IconButton1"}
      </div>

      <div className="flex justify-end h-full w-full lg:w-full lg:visible md:w-0 md:invisible sm:w-0 sm:visible">
        {IconButton2 ? IconButton2.map((icon, index) => (
          <div key={index} className="p-1 m-1 h-auto w-auto rounded-md text-slate-500 place-self-center hover:cursor-pointer">
            <div className="p-1 m-1 rounded-md">{icon.icon}</div>
          </div>
        )):"Something went wrong with IconButton2"}
      </div>
    </div>
  );
}