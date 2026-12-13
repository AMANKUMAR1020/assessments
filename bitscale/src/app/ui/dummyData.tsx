import { ArrowPathIcon, ExclamationTriangleIcon, BuildingLibraryIcon, PlayCircleIcon, PlayIcon, PlusIcon } from "@heroicons/react/24/outline";
import { ChatGPTLogo, Alogo } from "./icons";

export const DataColumn = [
  { logostart: "", heading: "", logoend: "", width: "w-8" },
  { logostart: "", heading: "", logoend: "", width: "w-8" },
  { logostart: <Alogo />, heading: "Input Column", logoend: "", width: "w-52" },
  { logostart: <ChatGPTLogo />, heading: "Action Column", logoend: "", width: "w-52" },
  {
    logostart: <BuildingLibraryIcon className="h-6 w-6 text-gray-500" />,
    heading: "Enrich Company",
    logoend: <PlayIcon className="h-6 w-6 text-gray-500" />,
    width: "w-52",
  },
  { logostart: <PlusIcon className="h-6 w-6 text-gray-500" />, heading: "Add Column", logoend: "", width: "w-max" },
];

export const DataRow = [
  {
    index: 1,
    play: <PlayCircleIcon className=" text-blue-500"/>,
    date: "Oct 12, 2024 at 14:08 PM",
    status: "",
    action: "Bitscale Evaluation Account relev....",
    logo: <BuildingLibraryIcon className="h-6 w-6 text-blue-500" />,
    enrich: "Bitscale Evaluation Account r...",
    addSection: "",
  },
  {
    index: 2,
    play: <PlayCircleIcon className=" text-blue-500"/>,
    date: "Oct 12, 2024 at 14:08 PM",
    status: <ExclamationTriangleIcon className="h-6 w-6 text-red-500" />,
    action: "Bitscale Evaluation Account relev....",
    logo: <BuildingLibraryIcon className="h-6 w-6 text-blue-500" />,
    enrich: "Bitscale Evaluation Account r...",
    addSection: "",
  },
  {
    index: 3,
    play: <PlayCircleIcon className=" text-blue-500"/>,
    date: "Oct 12, 2024 at 14:08 PM",
    status: <ArrowPathIcon className="h-6 w-6 text-blue-500" />,
    action: "Bitscale Evaluation Account relev....",
    logo: <BuildingLibraryIcon className="h-6 w-6 text-yellow-500" />,
    enrich: "Bitscale Evaluation Account r...",
    addSection: "",
  },
  {
    index: 4,
    play: <PlayCircleIcon className=" text-blue-500"/>,
    date: "Oct 12, 2024 at 14:08 PM",
    status: <ArrowPathIcon className="h-6 w-6 text-gray-300" />,
    action: "Bitscale Evaluation Account relev....",
    logo: <BuildingLibraryIcon className="h-6 w-6 text-violet-500" />,
    enrich: "Bitscale Evaluation Account r...",
    addSection: "",
  },
  {
    index: 5,
    play: <PlayCircleIcon className=" text-blue-500"/>,
    date: "Oct 12, 2024 at 14:08 PM",
    status: <ArrowPathIcon className="h-6 w-6 text-gray-300" />,
    action: "Bitscale Evaluation Account relev....",
    logo: <BuildingLibraryIcon className="h-6 w-6 text-violet-500" />,
    enrich: "Bitscale Evaluation Account r...",
    addSection: "",
  },
];

export const EmptyDataRow = [
  {index: null,play: "",date: "",status: <PlusIcon className="h-6 w-6 text-gray-500" />,action: "Add Column",logo: "",enrich: "",addSection: "",},
  {index: null,play: "",date: "",status: "",action: "",logo: "",enrich: "",addSection: "",},
  {index: null,play: "",date: "",status: "",action: "",logo: "",enrich: "",addSection: "",},
  {index: null,play: "",date: "",status: "",action: "",logo: "",enrich: "",addSection: "",},
  {index: null,play: "",date: "",status: "",action: "",logo: "",enrich: "",addSection: "",},
  {index: null,play: "",date: "",status: "",action: "",logo: "",enrich: "",addSection: "",},
  {index: null,play: "",date: "",status: "",action: "",logo: "",enrich: "",addSection: "",},
  {index: null,play: "",date: "",status: "",action: "",logo: "",enrich: "",addSection: "",},
  {index: null,play: "",date: "",status: "",action: "",logo: "",enrich: "",addSection: "",},
  {index: null,play: "",date: "",status: "",action: "",logo: "",enrich: "",addSection: "",},
  {index: null,play: "",date: "",status: "",action: "",logo: "",enrich: "",addSection: "",},
  {index: null,play: "",date: "",status: "",action: "",logo: "",enrich: "",addSection: "",},
  {index: null,play: "",date: "",status: "",action: "",logo: "",enrich: "",addSection: "",},
]