import React, { useEffect, useState, useCallback } from "react";

import { supabase } from "../supabase"; 

import PropTypes from "prop-types";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@mui/material/styles";
import AppBar from "@mui/material/AppBar";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import CardProject from "../components/CardProject";
import TechStackIcon from "../components/TechStackIcon";
import AOS from "aos";
import "aos/dist/aos.css";
import Certificate from "../components/Certificate";
import { Code, Award, Boxes, Monitor, Camera } from "lucide-react";


const ToggleButton = ({ onClick, isShowingMore }) => (
  <button
    onClick={onClick}
    className="
      px-3 py-1.5
      text-slate-300 
      hover:text-white 
      text-sm 
      font-medium 
      transition-all 
      duration-300 
      ease-in-out
      flex 
      items-center 
      gap-2
      bg-white/5 
      hover:bg-white/10
      rounded-md
      border 
      border-white/10
      hover:border-white/20
      backdrop-blur-sm
      group
      relative
      overflow-hidden
    "
  >
    <span className="relative z-10 flex items-center gap-2">
      {isShowingMore ? "See Less" : "See More"}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`
          transition-transform 
          duration-300 
          ${isShowingMore ? "group-hover:-translate-y-0.5" : "group-hover:translate-y-0.5"}
        `}
      >
        <polyline points={isShowingMore ? "18 15 12 9 6 15" : "6 9 12 15 18 9"}></polyline>
      </svg>
    </span>
    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-500/40 transition-all duration-300 group-hover:w-full"></span>
  </button>
);


function TabPanel({ children, value, index, ...other }) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`full-width-tabpanel-${index}`}
      aria-labelledby={`full-width-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: { xs: 1, sm: 3 } }}>
          <Typography component="div">{children}</Typography>
        </Box>
      )}
    </div>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

// Software tools
const softwareTools = [
  {
    name: "CapCut",
    color: "#000000",
    bgColor: "#1a1a1a",
    svg: (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
        <rect width="100" height="100" rx="20" fill="#000"/>
        <path d="M25 50 L50 25 L75 50 L50 75 Z" fill="white"/>
        <circle cx="50" cy="50" r="10" fill="black"/>
      </svg>
    ),
  },
  {
    name: "Adobe Photoshop",
    color: "#31A8FF",
    bgColor: "#001e36",
    svg: (
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
        <rect width="100" height="100" rx="12" fill="#001e36"/>
        <text x="50" y="62" textAnchor="middle" fill="#31A8FF" fontSize="42" fontWeight="bold" fontFamily="Arial">Ps</text>
      </svg>
    ),
  },
  {
    name: "Adobe Premiere Pro",
    color: "#9999FF",
    bgColor: "#0a0025",
    svg: (
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
        <rect width="100" height="100" rx="12" fill="#0a0025"/>
        <text x="50" y="62" textAnchor="middle" fill="#9999FF" fontSize="38" fontWeight="bold" fontFamily="Arial">Pr</text>
      </svg>
    ),
  },
  {
    name: "DaVinci Resolve",
    color: "#FFA500",
    bgColor: "#1a1000",
    svg: (
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
        <rect width="100" height="100" rx="12" fill="#1a1200"/>
        <circle cx="50" cy="50" r="30" fill="none" stroke="#FFA500" strokeWidth="6"/>
        <circle cx="50" cy="50" r="14" fill="#FFA500"/>
      </svg>
    ),
  },
  {
    name: "Filmora",
    color: "#FFDD00",
    bgColor: "#1a1500",
    svg: (
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
        <rect width="100" height="100" rx="12" fill="#1a1500"/>
        <polygon points="30,25 75,50 30,75" fill="#FFDD00"/>
        <rect x="20" y="22" width="8" height="56" rx="4" fill="#FFDD00"/>
      </svg>
    ),
  },
  {
    name: "Canva",
    color: "#00C4CC",
    bgColor: "#00191a",
    svg: (
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
        <rect width="100" height="100" rx="50" fill="#7D2AE7"/>
        <text x="50" y="65" textAnchor="middle" fill="white" fontSize="44" fontWeight="bold" fontFamily="Georgia">C</text>
      </svg>
    ),
  },
  {
    name: "PicsArt",
    color: "#FF5C8D",
    bgColor: "#1a0010",
    svg: (
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
        <rect width="100" height="100" rx="20" fill="#05182C"/>
        <circle cx="50" cy="42" r="20" fill="none" stroke="#FF5C8D" strokeWidth="6"/>
        <line x1="50" y1="62" x2="50" y2="82" stroke="#FF5C8D" strokeWidth="6" strokeLinecap="round"/>
        <circle cx="50" cy="42" r="8" fill="#FF5C8D"/>
      </svg>
    ),
  },
  {
    name: "Editing Apps Lainnya",
    color: "#aaaaaa",
    bgColor: "#111",
    svg: (
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
        <rect width="100" height="100" rx="20" fill="#1a1a1a"/>
        <text x="50" y="58" textAnchor="middle" fill="#aaa" fontSize="44" fontFamily="Arial">···</text>
      </svg>
    ),
  },
];

// Gear items
const gearItems = [
  {
    name: "Canon 600D",
    type: "DSLR Camera",
    color: "#CC0000",
    svg: (
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
        <rect width="100" height="100" rx="12" fill="#1a0000"/>
        <text x="50" y="42" textAnchor="middle" fill="#CC0000" fontSize="14" fontWeight="bold" fontFamily="Arial">CANON</text>
        <rect x="20" y="48" width="60" height="35" rx="6" fill="#CC0000" opacity="0.15" stroke="#CC0000" strokeWidth="1.5"/>
        <circle cx="50" cy="65" r="10" fill="none" stroke="#CC0000" strokeWidth="2"/>
        <circle cx="50" cy="65" r="4" fill="#CC0000"/>
        <rect x="30" y="44" width="18" height="8" rx="3" fill="#CC0000" opacity="0.6"/>
      </svg>
    ),
  },
  {
    name: "Nikon D7000",
    type: "DSLR Camera",
    color: "#FFD700",
    svg: (
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
        <rect width="100" height="100" rx="12" fill="#0d0d00"/>
        <text x="50" y="42" textAnchor="middle" fill="#FFD700" fontSize="14" fontWeight="bold" fontFamily="Arial">NIKON</text>
        <rect x="20" y="48" width="60" height="35" rx="6" fill="#FFD700" opacity="0.1" stroke="#FFD700" strokeWidth="1.5"/>
        <circle cx="50" cy="65" r="10" fill="none" stroke="#FFD700" strokeWidth="2"/>
        <circle cx="50" cy="65" r="4" fill="#FFD700"/>
        <rect x="30" y="44" width="18" height="8" rx="3" fill="#FFD700" opacity="0.5"/>
      </svg>
    ),
  },
  {
    name: "iPhone 13 Pro",
    type: "Smartphone",
    color: "#aaaaaa",
    svg: (
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
        <rect width="100" height="100" rx="12" fill="#111"/>
        <rect x="32" y="15" width="36" height="70" rx="8" fill="none" stroke="#aaa" strokeWidth="2"/>
        <rect x="40" y="12" width="20" height="6" rx="3" fill="#aaa" opacity="0.5"/>
        <circle cx="44" cy="32" r="5" fill="none" stroke="#aaa" strokeWidth="1.5"/>
        <circle cx="56" cy="32" r="5" fill="none" stroke="#aaa" strokeWidth="1.5"/>
        <circle cx="50" cy="42" r="5" fill="none" stroke="#aaa" strokeWidth="1.5"/>
        <rect x="38" y="70" width="24" height="8" rx="4" fill="#aaa" opacity="0.2"/>
      </svg>
    ),
  },
  {
    name: "Lensa Canon 35-135mm",
    type: "Camera Lens",
    color: "#CC0000",
    svg: (
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
        <rect width="100" height="100" rx="12" fill="#1a0000"/>
        <ellipse cx="50" cy="50" rx="28" ry="38" fill="none" stroke="#CC0000" strokeWidth="2"/>
        <ellipse cx="50" cy="50" rx="20" ry="30" fill="none" stroke="#CC0000" strokeWidth="1.5" opacity="0.6"/>
        <ellipse cx="50" cy="50" rx="12" ry="18" fill="#CC0000" opacity="0.15"/>
        <circle cx="50" cy="50" r="6" fill="#CC0000" opacity="0.8"/>
        <text x="50" y="96" textAnchor="middle" fill="#CC0000" fontSize="8" fontFamily="Arial">35-135mm</text>
      </svg>
    ),
  },
  {
    name: "Lensa Nikon 18-55mm",
    type: "Camera Lens",
    color: "#FFD700",
    svg: (
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
        <rect width="100" height="100" rx="12" fill="#0d0d00"/>
        <ellipse cx="50" cy="50" rx="28" ry="38" fill="none" stroke="#FFD700" strokeWidth="2"/>
        <ellipse cx="50" cy="50" rx="20" ry="30" fill="none" stroke="#FFD700" strokeWidth="1.5" opacity="0.6"/>
        <ellipse cx="50" cy="50" rx="12" ry="18" fill="#FFD700" opacity="0.1"/>
        <circle cx="50" cy="50" r="6" fill="#FFD700" opacity="0.8"/>
        <text x="50" y="96" textAnchor="middle" fill="#FFD700" fontSize="8" fontFamily="Arial">18-55mm</text>
      </svg>
    ),
  },
];

export default function FullWidthTabs() {
  const theme = useTheme();
  const [value, setValue] = useState(0);
  const [subTab, setSubTab] = useState("software");
  const [projects, setProjects] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [showAllCertificates, setShowAllCertificates] = useState(false);
  const isMobile = window.innerWidth < 768;
  const initialItems = isMobile ? 4 : 6;

  useEffect(() => {
    AOS.init({
      once: false,
    });
  }, []);


  const fetchData = useCallback(async () => {
    try {
      // Mengambil data dari Supabase secara paralel
      const [projectsResponse, certificatesResponse] = await Promise.all([
        supabase.from("projects").select("*").order('id', { ascending: false }),
        supabase.from("certificates").select("*").order('id', { ascending: false }), 
      ]);

      // Error handling untuk setiap request
      if (projectsResponse.error) throw projectsResponse.error;
      if (certificatesResponse.error) throw certificatesResponse.error;

      // Supabase mengembalikan data dalam properti 'data'
      const projectData = projectsResponse.data || [];
      const certificateData = certificatesResponse.data || [];

      setProjects(projectData);
      setCertificates(certificateData);

      // Store in localStorage (fungsionalitas ini tetap dipertahankan)
      localStorage.setItem("projects", JSON.stringify(projectData));
      localStorage.setItem("certificates", JSON.stringify(certificateData));
    } catch (error) {
      console.error("Error fetching data from Supabase:", error.message);
    }
  }, []);



  useEffect(() => {
    // Coba ambil dari localStorage dulu untuk laod lebih cepat
    const cachedProjects = localStorage.getItem('projects');
    const cachedCertificates = localStorage.getItem('certificates');

    if (cachedProjects && cachedCertificates) {
        setProjects(JSON.parse(cachedProjects));
        setCertificates(JSON.parse(cachedCertificates));
    }
    
    fetchData(); // Tetap panggil fetchData untuk sinkronisasi data terbaru
  }, [fetchData]);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const toggleShowMore = useCallback((type) => {
    if (type === 'projects') {
      setShowAllProjects(prev => !prev);
    } else {
      setShowAllCertificates(prev => !prev);
    }
  }, []);

  const displayedProjects = showAllProjects ? projects : projects.slice(0, initialItems);
  const displayedCertificates = showAllCertificates ? certificates : certificates.slice(0, initialItems);

  // Sisa dari komponen (return statement) tidak ada perubahan
  return (
    <div
      className="relative md:px-[10%] px-[5%] w-full sm:mt-0 mt-[3rem] overflow-hidden"
      id="Portofolio"
    >
      {/* Header section - unchanged */}
      <div className="text-center pb-10" data-aos="fade-up" data-aos-duration="1000">
        <h2 className="inline-block text-3xl md:text-5xl font-bold text-center mx-auto"
        >
          <span style={{ background: 'linear-gradient(90deg, #ffffff 0%, #fbbf24 60%, #d97706 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Gallery</span>
        </h2>
        <p className="text-white/35 max-w-2xl mx-auto text-sm md:text-base mt-2">
          Explore our photography portfolio — moments frozen in time, stories told through light and lens.
        </p>
      </div>

      <Box sx={{ width: "100%" }}>
        {/* AppBar and Tabs section - unchanged */}
        <AppBar
          position="static"
          elevation={0}
          sx={{
            bgcolor: "transparent",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            borderRadius: "20px",
            position: "relative",
            overflow: "hidden",
            "&::before": {
              content: '""',
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "linear-gradient(180deg, rgba(180, 100, 20, 0.03) 0%, rgba(120, 70, 10, 0.03) 100%)",
              backdropFilter: "blur(10px)",
              zIndex: 0,
            },
          }}
          className="md:px-4"
        >
          {/* Tabs remain unchanged */}
          <Tabs
            value={value}
            onChange={handleChange}
            textColor="secondary"
            indicatorColor="secondary"
            variant="fullWidth"
            sx={{
              minHeight: "70px",
              "& .MuiTab-root": {
                fontSize: { xs: "0.9rem", md: "1rem" },
                fontWeight: "600",
                color: "#94a3b8",
                textTransform: "none",
                transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                padding: "20px 0",
                zIndex: 1,
                margin: "8px",
                borderRadius: "12px",
                "&:hover": {
                  color: "#ffffff",
                  backgroundColor: "rgba(180, 100, 20, 0.1)",
                  transform: "translateY(-2px)",
                  "& .lucide": {
                    transform: "scale(1.1) rotate(5deg)",
                  },
                },
                "&.Mui-selected": {
                  color: "#fff",
                  background: "linear-gradient(135deg, rgba(180, 100, 20, 0.2), rgba(120, 70, 10, 0.2))",
                  boxShadow: "0 4px 15px -3px rgba(180, 100, 20, 0.2)",
                  "& .lucide": {
                    color: "#fbbf24",
                  },
                },
              },
              "& .MuiTabs-indicator": {
                height: 0,
              },
              "& .MuiTabs-flexContainer": {
                gap: "8px",
              },
            }}
          >
            <Tab
              icon={<Code className="mb-2 w-5 h-5 transition-all duration-300" />}
              label="Projects"
              {...a11yProps(0)}
            />
            <Tab
              icon={<Award className="mb-2 w-5 h-5 transition-all duration-300" />}
              label="Certificates"
              {...a11yProps(1)}
            />
            <Tab
              icon={<Boxes className="mb-2 w-5 h-5 transition-all duration-300" />}
              label="Production Tools"
              {...a11yProps(2)}
            />
          </Tabs>
        </AppBar>

        <div className="mt-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={value}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              {value === 0 && (
                <TabPanel value={value} index={0} dir={theme.direction}>
                  <div className="container mx-auto flex justify-center items-center overflow-hidden">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 2xl:grid-cols-3 gap-5">
                      {displayedProjects.map((project, index) => (
                        <div
                          key={project.id || index}
                          data-aos={index % 3 === 0 ? "fade-up-right" : index % 3 === 1 ? "fade-up" : "fade-up-left"}
                          data-aos-duration={index % 3 === 0 ? "1000" : index % 3 === 1 ? "1200" : "1000"}
                        >
                          <CardProject
                            Img={project.Img}
                            Title={project.Title}
                            Description={project.Description}
                            Link={project.Link}
                            id={project.id}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                  {projects.length > initialItems && (
                    <div className="mt-6 w-full flex justify-start">
                      <ToggleButton
                        onClick={() => toggleShowMore('projects')}
                        isShowingMore={showAllProjects}
                      />
                    </div>
                  )}
                </TabPanel>
              )}

              {value === 1 && (
                <TabPanel value={value} index={1} dir={theme.direction}>
                  <div className="container mx-auto flex justify-center items-center overflow-hidden">
                    <div className="grid grid-cols-1 md:grid-cols-3 md:gap-5 gap-4">
                      {displayedCertificates.map((certificate, index) => (
                        <div
                          key={certificate.id || index}
                          data-aos={index % 3 === 0 ? "fade-up-right" : index % 3 === 1 ? "fade-up" : "fade-up-left"}
                          data-aos-duration={index % 3 === 0 ? "1000" : index % 3 === 1 ? "1200" : "1000"}
                        >
                          <Certificate ImgSertif={certificate.Img} />
                        </div>
                      ))}
                    </div>
                  </div>
                  {certificates.length > initialItems && (
                    <div className="mt-6 w-full flex justify-start">
                      <ToggleButton
                        onClick={() => toggleShowMore('certificates')}
                        isShowingMore={showAllCertificates}
                      />
                    </div>
                  )}
                </TabPanel>
              )}

              {value === 2 && (
                <TabPanel value={value} index={2} dir={theme.direction}>
                  <div className="pb-[5%]">
                    {/* Sub-tab buttons */}
                    <div className="flex gap-3 mb-8 justify-center">
                      <button
                        onClick={() => setSubTab("software")}
                        className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 border ${
                          subTab === "software"
                            ? "bg-amber-500/20 border-amber-500/50 text-amber-300"
                            : "bg-white/5 border-white/10 text-slate-400 hover:text-white hover:border-white/20"
                        }`}
                      >
                        <Monitor className="w-4 h-4" /> Software
                      </button>
                      <button
                        onClick={() => setSubTab("gear")}
                        className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 border ${
                          subTab === "gear"
                            ? "bg-amber-500/20 border-amber-500/50 text-amber-300"
                            : "bg-white/5 border-white/10 text-slate-400 hover:text-white hover:border-white/20"
                        }`}
                      >
                        <Camera className="w-4 h-4" /> Gear
                      </button>
                    </div>

                    {/* Software sub-tab */}
                    {subTab === "software" && (
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
                        {softwareTools.map((tool, index) => (
                          <div
                            key={index}
                            data-aos="fade-up"
                            data-aos-delay={index * 60}
                            className="group p-5 rounded-2xl border border-white/10 hover:border-amber-500/30 bg-black/30 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(180,100,20,0.1)] flex flex-col items-center gap-3 cursor-pointer"
                          >
                            <div className="relative">
                              <div
                                className="absolute -inset-2 rounded-2xl blur-lg opacity-0 group-hover:opacity-40 transition-opacity duration-300"
                                style={{ background: tool.color }}
                              />
                              <div className="relative">{tool.svg}</div>
                            </div>
                            <span className="text-sm font-semibold text-slate-300 group-hover:text-white transition-colors text-center leading-tight">
                              {tool.name}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Gear sub-tab */}
                    {subTab === "gear" && (
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
                        {gearItems.map((gear, index) => (
                          <div
                            key={index}
                            data-aos="fade-up"
                            data-aos-delay={index * 80}
                            className="group p-5 rounded-2xl border border-white/10 hover:border-amber-500/30 bg-black/30 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(180,100,20,0.1)] flex flex-col items-center gap-3 cursor-pointer"
                          >
                            <div className="relative">
                              <div
                                className="absolute -inset-2 rounded-2xl blur-lg opacity-0 group-hover:opacity-40 transition-opacity duration-300"
                                style={{ background: gear.color }}
                              />
                              <div className="relative">{gear.svg}</div>
                            </div>
                            <div className="text-center">
                              <p className="text-sm font-semibold text-slate-300 group-hover:text-white transition-colors leading-tight">{gear.name}</p>
                              <p className="text-xs text-amber-400/60 mt-0.5">{gear.type}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </TabPanel>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </Box>
    </div>
  );
}