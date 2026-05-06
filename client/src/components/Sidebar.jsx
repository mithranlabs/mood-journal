import {
  NotebookPen,
  History,
  BarChart3,
} from "lucide-react";

import { Link, useLocation } from "react-router-dom";

function Sidebar() {

  const location = useLocation();

  const links = [
    {
      path: "/",
      label: "Journal",
      icon: <NotebookPen size={20} />,
    },
    {
      path: "/history",
      label: "History",
      icon: <History size={20} />,
    },
    {
      path: "/stats",
      label: "Stats",
      icon: <BarChart3 size={20} />,
    },
  ];

  return (
    <div className="hidden lg:flex flex-col w-[230px] min-h-screen border-r border-white/10 bg-white/5 backdrop-blur-xl p-6">

      <h1 className="text-3xl font-bold mb-10">
        Mood Journal
      </h1>

      <div className="space-y-3">

        {links.map((link) => (

          <Link
            key={link.path}
            to={link.path}
            className={`
              p-4 rounded-2xl flex items-center gap-3 transition

              ${
                location.pathname === link.path
                  ? "bg-purple-500/20"
                  : "hover:bg-white/10"
              }
            `}
          >
            {link.icon}
            {link.label}
          </Link>

        ))}

      </div>

    </div>
  );
}

export default Sidebar;