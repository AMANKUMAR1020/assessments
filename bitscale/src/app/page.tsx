import NavbarHozontal from "./ui/navbarhozontal";
import NavbarVertical from "./ui/navbarvertical";
import Body from "./ui/body";

export default function Home() {
  return (
  <div className="w-full h-max">
    <div className="h-12 w-full flex bg-slate-100 rounded-sm">{/*dark:bg-slate-800 dark:text-slate-50*/}
      <NavbarHozontal/>
    </div>
    <div className="h-full w-full flex bg-slate-100">{/*dark:bg-slate-800 dark:text-slate-50*/}
        <NavbarVertical/>
        <Body/>
    </div>
  </div>);
}
