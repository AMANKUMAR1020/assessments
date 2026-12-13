'use client';
import { CreditCardIcon, CircleStackIcon} from "@heroicons/react/24/outline";
import { IconButton } from "./icons";


export default function NavbarVertical() {
  return (<div className="h-auto w-16 bg-slate-100 border border-slate-300 border-y-0 flex flex-col justify-between lg:visible lg:w-16 md:invisible md:w-0 sm:invisible sm:w-0">
            <div className="flex flex-col">
              {IconButton.map((icon, index) => (
                <div key={index} className="p-1 m-1 place-self-center hover:bg-slate-300 hover:rounded-md">
                  <div>{icon.icon}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-col">
              <div className="p-1 m-1 place-self-center hover:bg-slate-300 hover:rounded-md">
                  <CreditCardIcon className='box-border h-8 w-8 text-gray-800' />
              </div>
              <div className="p-1 m-1 place-self-center hover:bg-red-200 hover:rounded-md">
                  <CircleStackIcon className='box-border h-8 w-8 text-red-500' />
              </div>
            </div>
    </div>
  );
}
