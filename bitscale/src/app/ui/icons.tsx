"use client";

import { PuzzlePieceIcon, TableCellsIcon,FunnelIcon, ViewColumnsIcon, ArrowsUpDownIcon, SparklesIcon, ShareIcon, ArrowDownTrayIcon, TrashIcon } from "@heroicons/react/24/outline";

export function Button() {
  return (
    <button className="inline-flex items-center py-2.5 px-3 ms-2 text-sm font-medium text-white bg-black rounded-lg hover:bg-slate-800">
      <SparklesIcon className="w-4 h-4 me-2" />
      Enrich
    </button>
  );
}

export function Search() {
  return (
    <div className="relative">
      <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
        <svg
          className="w-4 h-4 text-slate-500 "
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 20 20"
        >
          <path
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
          />
        </svg>
      </div>
      <input
        type="search"
        className="block w-72 p-2 ps-10 text-base
        bg-slate-200 text-slate-500 border border-gray-300 rounded-lg focus:ring-slate-400 focus:border-slate-400 
        outline-none"
        placeholder="Search"
        required
      />
    </div>
  );
}


export const IconButton1: { icon: React.ReactNode; label: string }[] = [
  { icon: <Search />, label: "" },
  { icon: <ViewColumnsIcon className="box-border h-6 w-6 text-gray-700 rotate-90 " />, label: "1/1 Row" },
  { icon: <ViewColumnsIcon className="box-border h-6 w-6 text-gray-700" />, label: "3/3 Column" },
  { icon: <FunnelIcon className="box-border h-6 w-6 text-gray-700" />, label: "0 filter" },
  { icon: <ArrowsUpDownIcon className="box-border h-6 w-6 text-gray-700" />, label: "Sort" },
];

export const IconButton2: {icon : React.ReactNode}[] = [
  {icon : <Button />},
  {icon : <ShareIcon className="h-6 w-6 text-gray-700 hover:text-slate-950" />},
  {icon : <ArrowDownTrayIcon className="h-6 w-6 text-gray-700 hover:text-slate-950" />},
  {icon : <TrashIcon className="h-6 w-6 text-red-500 hover:text-red-800" />},
];



export const IconButton: {icon : React.ReactElement}[] = [
  {icon : <PuzzlePieceIcon className="box-border h-8 w-8 text-gray-800" />},
  {icon : <TableCellsIcon className="box-border h-8 w-8 text-gray-800" />},
  {icon : <TwoCircle />}
];


export function TwoCircle(): React.ReactElement {
  return (<div>
      <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="-20 -10 100 100">
        <circle cx="25" cy="30" r="25" fill="#00000" opacity="0.6" />
        <circle cx="40" cy="45" r="25" fill="gray" opacity="0.6" />
      </svg>
    </div>);
}


interface ToggleSVGProps {
  isOn: boolean;
  onChange: () => void;
}
export function ToggleSVG({ isOn, onChange }: ToggleSVGProps) {
  return (
    <svg
      width="40"
      height="20"
      viewBox="0 0 100 50"
      xmlns="http://www.w3.org/2000/svg"
      onClick={onChange}
      className="cursor-pointer"
    >
      <rect
        x="1"
        y="1"
        width="98"
        height="48"
        rx="24"
        fill={isOn ? '#4ade80' : '#e5e7eb'}
      />
      <circle
        cx={isOn ? 75 : 25}
        cy="25"
        r="20"
        fill="white"
        stroke={isOn ? '#4ade80' : '#e5e7eb'}
        strokeWidth="2"
      />
      <text
        x="15"
        y="30"
        fontFamily="Arial, sans-serif"
        fontSize="16"
        fill={isOn ? '#4ade80' : '#e5e7eb'}
      >
        {isOn ? 'ON' : 'OFF'}
      </text>
    </svg>
  );
}


export function Alogo(){
    return (<>
      {/* <text className="w-10 h-6 bg-black text-white border border-black p-1 rounded-md">A</text> */}
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="20" height="20">
        <rect width="100%" height="100%" fill="black" />
        <text x="50%" y="50%" fontSize="100" fill="white" textAnchor="middle" alignmentBaseline="middle">
          A
        </text>
      </svg>
    </>);
};



export function ChatGPTLogo(){
    return (<div className=" w-6 h-6">
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        shapeRendering="geometricPrecision" 
        textRendering="geometricPrecision" 
        imageRendering="optimizeQuality" 
        fillRule="evenodd" 
        clipRule="evenodd" 
        viewBox="0 0 512 512">
          <rect fill="#00000"  
          width="512" 
          height="512" 
          rx="104.187" 
          ry="105.042"/>
          <path fill="#fff" 
          fillRule="nonzero" 
          d="M378.68 230.011a71.432 71.432 0 003.654-22.541 71.383 71.383 0 00-9.783-36.064c-12.871-22.404-36.747-36.236-62.587-36.236a72.31 72.31 0 00-15.145 1.604 71.362 71.362 0 00-53.37-23.991h-.453l-.17.001c-31.297 0-59.052 20.195-68.673 49.967a71.372 71.372 0 00-47.709 34.618 72.224 72.224 0 00-9.755 36.226 72.204 72.204 0 0018.628 48.395 71.395 71.395 0 00-3.655 22.541 71.388 71.388 0 009.783 36.064 72.187 72.187 0 0077.728 34.631 71.375 71.375 0 0053.374 23.992H271l.184-.001c31.314 0 59.06-20.196 68.681-49.995a71.384 71.384 0 0047.71-34.619 72.107 72.107 0 009.736-36.194 72.201 72.201 0 00-18.628-48.394l-.003-.004zM271.018 380.492h-.074a53.576 53.576 0 01-34.287-12.423 44.928 44.928 0 001.694-.96l57.032-32.943a9.278 9.278 0 004.688-8.06v-80.459l24.106 13.919a.859.859 0 01.469.661v66.586c-.033 29.604-24.022 53.619-53.628 53.679zm-115.329-49.257a53.563 53.563 0 01-7.196-26.798c0-3.069.268-6.146.79-9.17.424.254 1.164.706 1.695 1.011l57.032 32.943a9.289 9.289 0 009.37-.002l69.63-40.205v27.839l.001.048a.864.864 0 01-.345.691l-57.654 33.288a53.791 53.791 0 01-26.817 7.17 53.746 53.746 0 01-46.506-26.818v.003zm-15.004-124.506a53.5 53.5 0 0127.941-23.534c0 .491-.028 1.361-.028 1.965v65.887l-.001.054a9.27 9.27 0 004.681 8.053l69.63 40.199-24.105 13.919a.864.864 0 01-.813.074l-57.66-33.316a53.746 53.746 0 01-26.805-46.5 53.787 53.787 0 017.163-26.798l-.003-.003zm198.055 46.089l-69.63-40.204 24.106-13.914a.863.863 0 01.813-.074l57.659 33.288a53.71 53.71 0 0126.835 46.491c0 22.489-14.033 42.612-35.133 50.379v-67.857c.003-.025.003-.051.003-.076a9.265 9.265 0 00-4.653-8.033zm23.993-36.111a81.919 81.919 0 00-1.694-1.01l-57.032-32.944a9.31 9.31 0 00-4.684-1.266 9.31 9.31 0 00-4.684 1.266l-69.631 40.205v-27.839l-.001-.048c0-.272.129-.528.346-.691l57.654-33.26a53.696 53.696 0 0126.816-7.177c29.644 0 53.684 24.04 53.684 53.684a53.91 53.91 0 01-.774 9.077v.003zm-150.831 49.618l-24.111-13.919a.859.859 0 01-.469-.661v-66.587c.013-29.628 24.053-53.648 53.684-53.648a53.719 53.719 0 0134.349 12.426c-.434.237-1.191.655-1.694.96l-57.032 32.943a9.272 9.272 0 00-4.687 8.057v.053l-.04 80.376zm13.095-28.233l31.012-17.912 31.012 17.9v35.812l-31.012 17.901-31.012-17.901v-35.8z"/>
      </svg>
    </div>);
  };