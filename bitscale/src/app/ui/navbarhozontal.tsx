'use client';
import { useState } from 'react';
import { ArrowLeftIcon,UserIcon } from '@heroicons/react/24/outline';
import { ToggleSVG } from './icons';

export default function NavbarHozontal() {
  const [isOn, setIsOn] = useState(true);

  const handleToggleChange = () => {setIsOn(!isOn);};

  return (<div className="p-1 w-full flex justify-between border border-slate-400 ">{/*dark:bg-slate-800 dark:text-slate-50*/}
          <div className="p-1 m-1 text-base flex items-center gap-4">
            <div><ArrowLeftIcon className="h-5 w-5 text-gray-500" /></div>
            <p className=' text-slate-500'>Name of the file</p>
          </div>

          <div className="p-1 m-1 gap-4 flex">
            <div className=' text-green-500 gap-2 flex items-center'>
              <ToggleSVG isOn={isOn} onChange={handleToggleChange} /> Auto Save
            </div>
            <UserIcon className='h-6 w-6 text-red-500 bg-red-100 rounded-xl'/>
          </div>
    </div>);
}








