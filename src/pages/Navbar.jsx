// import { useState, useEffect } from "react";
// import { Link, useLocation } from "react-router-dom";
// import { Menu, X, ChevronDown } from "lucide-react";

// import logo from "../assets/images/logo/petals_logo.png";
// import gem_logo from "../assets/images/logo/petals_gem.png";
// import "../styles/Navbar.css";

// export default function Navbar() {
//   const [isScrolled, setIsScrolled] = useState(false);
//   const [isOpen, setIsOpen] = useState(false);
//   const [activeDropdown, setActiveDropdown] = useState(null);
//   const location = useLocation();

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 20);
//     };
//     window.addEventListener("scroll", handleScroll, { passive: true });
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const navLinks = [
//     { name: "HOME", type: "link", href: "/" },
//     { name: "ABOUT US", type: "link", href: "/about-us" },
//     {
//       name: "Solutions",
//       type: "dropdown",
//       items: ["Products", "SPELL IoT", "PRAMOJ", "LMS", "Code Editor"],
//     },
//     { name: "CAREER", type: "link", href: "#careers" },
//     {
//       name: "INSIGHTS",
//       type: "dropdown",
//       items: ["Blog", "Gallery"],
//     },
//     { name: "CONTACT US", type: "link", href: "/contact-us" },
//   ];

//   const isActive = (path) => location.pathname === path;

//   return (
//     <div className="fixed top-0 left-0 w-full z-50 px-3 sm:px-5 lg:px-4 pt-0 sm:pt-4 transition-all duration-300">
//       <nav
//         className={`w-full max-w-[1440px] mx-auto rounded-2xl border transition-all duration-300 ${
//           isScrolled
//             ? "ptl-glass-surface shadow-md"
//             : "bg-white/90 backdrop-blur-md shadow-sm"
//         }`}
//         style={{ borderColor: "var(--ptl-border)" }}
//       >
//         <div className="px-4 sm:px-6 lg:px-8">
//           <div className="flex items-center justify-between h-[70px] sm:h-[78px] lg:h-[88px] xl:h-[96px]">
//             <Link
//               to="/"
//               className="flex items-center gap-2 sm:gap-3 xl:gap-4 flex-shrink-0"
//             >
//               <img
//                 src={logo}
//                 alt="Petals Automation"
//                 className="ptl-logo-primary"
//               />
//               <div className="h-7 sm:h-9 lg:h-10 w-px bg-gray-200 mx-1"></div>
//               <img src={gem_logo} alt="GeM" className="ptl-logo-secondary" />
//             </Link>

//             <div className="hidden lg:flex items-center gap-6 xl:gap-10">
//               {navLinks.map((link) => {
//                 if (link.type === "dropdown") {
//                   return (
//                     <div
//                       key={link.name}
//                       className="relative ptl-dropdown-trigger py-6 group"
//                     >
//                       <button className="flex items-center text-sm font-medium tracking-wider uppercase transition-colors duration-200 gap-1 text-gray-800 hover:text-red-600">
//                         <span>{link.name}</span>
//                         <ChevronDown
//                           className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180"
//                           style={{ color: "var(--ptl-crimson)" }}
//                         />
//                       </button>
//                       <div className="absolute left-1/2 -translate-x-1/2 top-full w-48 bg-white/95 backdrop-blur-md rounded-xl shadow-xl py-2 border ptl-dropdown-menu z-50">
//                         {link.items.map((item) => (
//                           <Link
//                             key={item}
//                             to={`/${item.toLowerCase().replace(/\s+/g, "-")}`}
//                             className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 font-medium"
//                           >
//                             {item}
//                           </Link>
//                         ))}
//                       </div>
//                     </div>
//                   );
//                 }
//                 return (
//                   <Link
//                     key={link.name}
//                     to={link.href}
//                     className={`text-sm font-medium tracking-wider uppercase ${isActive(link.href) ? "ptl-nav-active" : "text-gray-800 hover:text-red-600"}`}
//                   >
//                     {link.name}
//                   </Link>
//                 );
//               })}
//             </div>

//             <div className="hidden lg:flex items-center">
//               <Link
//                 to="/book-a-demo"
//                 className="px-6 py-3 bg-red-600 text-white text-sm font-medium rounded-xl hover:bg-red-700 transition-all"
//               >
//                 BOOK A DEMO
//               </Link>
//             </div>

//             <div className="flex lg:hidden items-center">
//               <button
//                 onClick={() => setIsOpen(!isOpen)}
//                 className="p-2.5 rounded-xl text-gray-700 hover:bg-gray-100"
//               >
//                 {isOpen ? (
//                   <X className="w-6 h-6" />
//                 ) : (
//                   <Menu className="w-6 h-6" />
//                 )}
//               </button>
//             </div>
//           </div>
//         </div>

//         {isOpen && (
//           <div className="lg:hidden absolute left-0 w-full mt-2 rounded-2xl border ptl-mobile-menu ptl-mobile-blur">
//             <div className="px-5 py-5 space-y-2">
//               <Link
//                 to="/book-a-demo"
//                 onClick={() => setIsOpen(false)}
//                 className="block w-full py-3 mb-4 text-center bg-red-600 text-white text-sm font-medium rounded-xl hover:bg-red-700"
//               >
//                 BOOK A DEMO
//               </Link>
//               {navLinks.map((link) => {
//                 if (link.type === "dropdown") {
//                   return (
//                     <div
//                       key={link.name}
//                       className="border-b border-gray-100 pb-2"
//                     >
//                       <button
//                         onClick={() =>
//                           setActiveDropdown(
//                             activeDropdown === link.name ? null : link.name,
//                           )
//                         }
//                         className="w-full flex items-center justify-between py-3"
//                       >
//                         <span className="text-sm font-medium text-gray-800">
//                           {link.name}
//                         </span>
//                         <ChevronDown
//                           className={`w-4 h-4 transition-transform duration-300 ${activeDropdown === link.name ? "rotate-180" : ""}`}
//                         />
//                       </button>
//                       {activeDropdown === link.name && (
//                         <div className="mt-1 bg-gray-50 rounded-xl overflow-hidden">
//                           {link.items.map((item) => (
//                             <Link
//                               key={item}
//                               to={`/${item.toLowerCase().replace(/\s+/g, "-")}`}
//                               onClick={() => setIsOpen(false)}
//                               className="block px-4 py-3 text-sm font-medium text-gray-700 hover:text-red-600"
//                             >
//                               {item}
//                             </Link>
//                           ))}
//                         </div>
//                       )}
//                     </div>
//                   );
//                 }
//                 return (
//                   <Link
//                     key={link.name}
//                     to={link.href}
//                     onClick={() => setIsOpen(false)}
//                     className="block py-3 border-b border-gray-100 text-sm font-medium text-gray-800 uppercase"
//                   >
//                     {link.name}
//                   </Link>
//                 );
//               })}
//             </div>
//           </div>
//         )}
//       </nav>
//     </div>
//   );
// }

import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";

import logo from "../assets/images/logo/petals_logo.png";
import gem_logo from "../assets/images/logo/petals_gem.png";
import "../styles/Navbar.css";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "HOME", type: "link", href: "/" },
    { name: "ABOUT US", type: "link", href: "/about-us" },
    {
      name: "Solutions",
      type: "dropdown",
      items: ["Products", "SPELL IoT", "PRAMOJ", "LMS", "Code Editor"],
    },
    { name: "CAREER", type: "link", href: "#careers" },
    {
      name: "INSIGHTS",
      type: "dropdown",
      items: ["Blog", "Gallery"],
    },
    { name: "CONTACT US", type: "link", href: "/contact-us" },
  ];

  const isActive = (path) => location.pathname === path;

  // Unified routing handler for buttons
  const handleNavigation = (path) => {
    setIsOpen(false);
    navigate(path);
  };

  return (
    <div className="fixed top-0 left-0 w-full z-50 px-3 sm:px-5 lg:px-4 pt-0 sm:pt-4 transition-all duration-300">
      <nav
        className={`w-full max-w-[1440px] mx-auto rounded-2xl border transition-all duration-300 ${
          isScrolled
            ? "ptl-glass-surface shadow-md"
            : "bg-white/90 backdrop-blur-md shadow-sm"
        }`}
        style={{ borderColor: "var(--ptl-border)" }}
      >
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[70px] sm:h-[78px] lg:h-[88px] xl:h-[96px]">
            {/* LOGO ACTIONS */}
            <Link
              to="/"
              className="flex items-center gap-2 sm:gap-3 xl:gap-4 flex-shrink-0"
            >
              <img
                src={logo}
                alt="Petals Automation"
                className="ptl-logo-primary"
              />
              <div className="h-7 sm:h-9 lg:h-10 w-px bg-gray-200 mx-1"></div>
              <img src={gem_logo} alt="GeM" className="ptl-logo-secondary" />
            </Link>

            {/* DESKTOP NAV LINKS */}
            <div className="hidden lg:flex items-center gap-6 xl:gap-10">
              {navLinks.map((link) => {
                if (link.type === "dropdown") {
                  return (
                    <div
                      key={link.name}
                      className="relative ptl-dropdown-trigger py-6 group"
                    >
                      <button className="flex items-center text-sm font-medium tracking-wider uppercase transition-colors duration-200 gap-1 text-gray-800 hover:text-red-600">
                        <span>{link.name}</span>
                        <ChevronDown
                          className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180"
                          style={{ color: "var(--ptl-crimson)" }}
                        />
                      </button>
                      <div className="absolute left-1/2 -translate-x-1/2 top-full w-48 bg-white/95 backdrop-blur-md rounded-xl shadow-xl py-2 border ptl-dropdown-menu z-50">
                        {link.items.map((item) => (
                          <Link
                            key={item}
                            to={`/${item.toLowerCase().replace(/\s+/g, "-")}`}
                            className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 font-medium"
                          >
                            {item}
                          </Link>
                        ))}
                      </div>
                    </div>
                  );
                }
                return (
                  <Link
                    key={link.name}
                    to={link.href}
                    className={`text-sm font-medium tracking-wider uppercase ${
                      isActive(link.href)
                        ? "ptl-nav-active"
                        : "text-gray-800 hover:text-red-600"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            {/* DESKTOP DEMO BUTTON */}
            <div className="hidden lg:flex items-center">
              <button
                onClick={() => handleNavigation("/book-a-demo")}
                className="book-a-demo-btn"
              >
                BOOK A DEMO
              </button>
            </div>

            {/* MOBILE MENU TOGGLE */}
            <div className="flex lg:hidden items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2.5 rounded-xl text-gray-700 hover:bg-gray-100"
              >
                {isOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* MOBILE DROPDOWN MENUS */}
        {isOpen && (
          <div className="lg:hidden absolute left-0 w-full mt-2 rounded-2xl border ptl-mobile-menu ptl-mobile-blur">
            <div className="px-5 py-5 space-y-2">
              {/* MOBILE DEMO BUTTON */}
              <button
                onClick={() => handleNavigation("/book-a-demo")}
                className="book-a-demo-btn w-full mb-4"
              >
                BOOK A DEMO
              </button>

              {navLinks.map((link) => {
                if (link.type === "dropdown") {
                  return (
                    <div
                      key={link.name}
                      className="border-b border-gray-100 pb-2"
                    >
                      <button
                        onClick={() =>
                          setActiveDropdown(
                            activeDropdown === link.name ? null : link.name,
                          )
                        }
                        className="w-full flex items-center justify-between py-3"
                      >
                        <span className="text-sm font-medium text-gray-800">
                          {link.name}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-300 ${
                            activeDropdown === link.name ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {activeDropdown === link.name && (
                        <div className="mt-1 bg-gray-50 rounded-xl overflow-hidden">
                          {link.items.map((item) => (
                            <Link
                              key={item}
                              to={`/${item.toLowerCase().replace(/\s+/g, "-")}`}
                              onClick={() => setIsOpen(false)}
                              className="block px-4 py-3 text-sm font-medium text-gray-700 hover:text-red-600"
                            >
                              {item}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }
                return (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block py-3 border-b border-gray-100 text-sm font-medium text-gray-800 uppercase"
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </nav>
    </div>
  );
}
