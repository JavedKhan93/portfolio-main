import React, { useEffect, memo } from "react";
import { FileText, Code, Sparkles, Calendar, Eye, GraduationCap, Award, MapPin } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

const certifications = [
  {
    title: "Computational Theory",
    provider: "Infosys Springboard",
    date: "August 2025",
    image: "/certificates/infosys.png",
    borderStyle: "border-blue-500",
    bgStyle: "bg-blue-500/20",
    textStyle: "text-blue-400",
    shadowStyle: "hover:shadow-blue-500/30",
  },
  {
    title: "Cloud Computing",
    provider: "NPTEL - IIT",
    date: "June 2025",
    image: "/certificates/nptel.png",
    borderStyle: "border-yellow-500",
    bgStyle: "bg-yellow-500/20",
    textStyle: "text-yellow-400",
    shadowStyle: "hover:shadow-yellow-500/30",
  },
  {
    title: "Responsive Web Design",
    provider: "freeCodeCamp",
    date: "October 2023",
    image: "/certificates/freecodecamp.png",
    borderStyle: "border-green-500",
    bgStyle: "bg-green-500/20",
    textStyle: "text-green-400",
    shadowStyle: "hover:shadow-green-500/30",
  },
  {
    title: "Programming in Python, Java, C++",
    provider: "NeoColab",
    date: "June 2025",
    image: "/certificates/neocolab.png",
    borderStyle: "border-purple-500",
    bgStyle: "bg-purple-500/20",
    textStyle: "text-purple-400",
    shadowStyle: "hover:shadow-purple-500/30",
  }
];

const Header = memo(() => (
  <div className="text-center lg:mb-8 mb-2 px-[5%]">
    <h2
      className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#a855f7]"
      data-aos="zoom-in-up"
      data-aos-duration="600"
    >
      About Me
    </h2>
    <p
      className="mt-2 text-gray-400 max-w-2xl mx-auto text-base sm:text-lg flex items-center justify-center gap-2"
      data-aos="zoom-in-up"
      data-aos-duration="800"
    >
      <Sparkles className="w-5 h-5 text-purple-400" />
      Transforming ideas into digital experiences
      <Sparkles className="w-5 h-5 text-purple-400" />
    </p>
  </div>
));

const ProfileImage = memo(() => (
  <div className="flex justify-end items-center sm:p-12 p-0 py-2">
    <div className="relative group" data-aos="fade-up" data-aos-duration="1000">
      <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-full overflow-hidden shadow-lg">
        <img
          src="/logo/me.png"
          alt="Profile"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
      </div>
    </div>
  </div>
));

const AboutPage = () => {
  useEffect(() => {
    AOS.init({ once: false });
  }, []);

  return (
    <div
      className="h-auto pb-[10%] text-white overflow-hidden px-[5%] sm:px-[5%] lg:px-[10%] mt-10 sm-mt-0"
      id="About"
    >
      <Header />

      <div className="w-full mx-auto pt-8 sm:pt-12 relative">
        <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="space-y-6 text-center lg:text-left">
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold"
              data-aos="fade-right"
              data-aos-duration="1000"
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#a855f7]">
                Hello, I'm
              </span>
              <span
                className="block mt-2 text-gray-200"
                data-aos="fade-right"
                data-aos-duration="1300"
              >
                Javed Ahmed Khan
              </span>
            </h2>

            <p
              className="text-base sm:text-lg lg:text-xl text-gray-400 leading-relaxed text-justify pb-4 sm:pb-0"
              data-aos="fade-right"
              data-aos-duration="1500"
            >
              A passionate Computer Science student specializing in Data Science
              and Android Development. I focus on crafting seamless and interactive user
              experiences with modern data techniques and web technologies. Constantly learning and
              improving, I strive to create clean, efficient, and innovative
              solutions.
            </p>

            <div className="flex flex-col lg:flex-row items-center gap-4">
              <a
                href="https://drive.google.com/file/d/11cG_7WbTThOStUvaOq2xLCmQkfoPb8R4/view?usp=drive_link"
                className="w-full lg:w-auto"
                target="_blank"
              >
                <button
                  data-aos="fade-up"
                  data-aos-duration="800"
                  className="w-full lg:w-auto px-6 py-3 rounded-lg bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white font-medium transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 shadow-lg"
                >
                  <FileText className="w-5 h-5" /> Download CV
                </button>
              </a>
              <a href="#Portfolio" className="w-full lg:w-auto">
                <button
                  data-aos="fade-up"
                  data-aos-duration="1000"
                  className="w-full lg:w-auto px-6 py-3 rounded-lg border border-[#a855f7]/50 text-[#a855f7] font-medium transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 hover:bg-[#a855f7]/10"
                >
                  <Code className="w-5 h-5" /> View Projects
                </button>
              </a>
            </div>
          </div>

          <ProfileImage />
        </div>

        {/* Education Section */}
        <div className="mt-16" data-aos="fade-up" data-aos-duration="1000">
          <h3 className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#a855f7] mb-8 text-center sm:text-left">
            Education
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:-translate-y-2 hover:shadow-xl hover:shadow-purple-500/20 transition-all duration-300">
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mb-4 border border-purple-500/30">
                <GraduationCap className="w-6 h-6 text-purple-400" />
              </div>
              <h4 className="text-xl font-bold text-gray-200">Lovely Professional University</h4>
              <p className="text-gray-400 text-sm mt-1 flex items-center gap-1">
                <MapPin className="w-4 h-4 text-purple-400" /> Phagwara, Punjab
              </p>
              <p className="text-purple-400 mt-3">B.Tech - Computer Science and Engineering<br/>CGPA: 7.1</p>
              <p className="text-sm text-gray-400 mt-4 flex items-center gap-2">
                <Calendar className="w-4 h-4" /> Aug 2023 - Present
              </p>
            </div>
            
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-300">
              <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mb-4 border border-blue-500/30">
                <GraduationCap className="w-6 h-6 text-blue-400" />
              </div>
              <h4 className="text-xl font-bold text-gray-200">Patuck Technical High School & Junior College</h4>
              <p className="text-gray-400 text-sm mt-1 flex items-center gap-1">
                <MapPin className="w-4 h-4 text-blue-400" /> Mumbai, Maharashtra
              </p>
              <p className="text-blue-400 mt-3">High School<br/><br/></p>
              <p className="text-sm text-gray-400 mt-4 flex items-center gap-2">
                <Calendar className="w-4 h-4" /> Jun 2020 - May 2022
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:-translate-y-2 hover:shadow-xl hover:shadow-green-500/20 transition-all duration-300">
              <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center mb-4 border border-green-500/30">
                <GraduationCap className="w-6 h-6 text-green-400" />
              </div>
              <h4 className="text-xl font-bold text-gray-200">Air India Modern School</h4>
              <p className="text-gray-400 text-sm mt-1 flex items-center gap-1">
                <MapPin className="w-4 h-4 text-green-400" /> Mumbai, Maharashtra
              </p>
              <p className="text-green-400 mt-3">Secondary School<br/><br/></p>
              <p className="text-sm text-gray-400 mt-4 flex items-center gap-2">
                <Calendar className="w-4 h-4" /> Jun 2019 - Mar 2020
              </p>
            </div>
          </div>
        </div>

        {/* Extra-Curricular Section */}
        <div className="mt-20" data-aos="fade-up" data-aos-duration="1200">
          <h3 className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#a855f7] mb-8 text-center sm:text-left">
            Extra-Curricular Activities
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:-translate-y-2 hover:shadow-xl hover:shadow-pink-500/20 transition-all duration-300 flex items-start gap-4">
              <div className="w-12 h-12 bg-pink-500/20 rounded-xl flex items-center justify-center shrink-0 border border-pink-500/30">
                <Sparkles className="w-6 h-6 text-pink-400" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-gray-200">Event Manager</h4>
                <p className="text-pink-400 text-sm mt-1">Code Breaker Tech Club, LPU</p>
                <p className="text-gray-400 text-sm mt-2 leading-relaxed">Organized and managed technical events, coordinating with team members to ensure seamless execution and student engagement.</p>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:-translate-y-2 hover:shadow-xl hover:shadow-yellow-500/20 transition-all duration-300 flex items-start gap-4">
              <div className="w-12 h-12 bg-yellow-500/20 rounded-xl flex items-center justify-center shrink-0 border border-yellow-500/30">
                <Award className="w-6 h-6 text-yellow-400" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-gray-200">Hackathon Participation</h4>
                <p className="text-yellow-400 text-sm mt-1">Student Organization, LPU</p>
                <p className="text-gray-400 text-sm mt-2 leading-relaxed">Actively participated in university-level hackathons, collaborating with peers to develop innovative software solutions under strict deadlines.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Certifications Card View */}
        <div className="mt-20" data-aos="fade-up" data-aos-duration="1400">
          <h3 className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#a855f7] mb-8 text-center sm:text-left">
            Certifications
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <div 
                key={index} 
                className={`group bg-white/5 border border-white/10 rounded-2xl overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${cert.shadowStyle}`}
              >
                {/* Image Section */}
                <div className={`relative h-48 border-t-4 border-solid ${cert.borderStyle} overflow-hidden`}>
                  <img 
                    src={cert.image} 
                    alt={cert.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4 bg-green-500/90 text-white text-xs font-bold px-2 py-1 rounded">
                    ACTIVE
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-5 space-y-3">
                  <div>
                    <h4 className="text-lg font-bold text-gray-200 line-clamp-1">{cert.title}</h4>
                    <p className="text-sm text-gray-400">{cert.provider}</p>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Calendar className={`w-4 h-4 ${cert.textStyle}`} />
                    <span className={`text-sm ${cert.textStyle}`}>{cert.date}</span>
                  </div>
                  
                  <a href={cert.image} target="_blank" rel="noopener noreferrer" className={`w-full py-2.5 mt-2 rounded-lg font-medium text-sm flex items-center justify-center gap-2 border transition-colors ${cert.bgStyle} ${cert.borderStyle} ${cert.textStyle} hover:bg-opacity-40`}>
                    <Eye className="w-4 h-4" /> View Certificate
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(AboutPage);
