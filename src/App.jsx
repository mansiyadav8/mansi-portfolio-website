import React, { useState, useEffect } from 'react';
import CoverImage from '../public/dev.png';
import Profile from '../public/profile.jpg';
import { 
  Github, 
  Linkedin, 
  Twitter, 
  Youtube, 
  MapPin, 
  Phone, 
  Mail, 
  Globe,
  MoveUpRight,
  Award,
  Calendar,
  Users,
  Code,
  Palette,
  Monitor,
  Smartphone,
  GraduationCap,
  Search,
  Sun,
  Venus
} from 'lucide-react';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState(0);

  const socialLinks = [
    { name: 'LinkedIn', handle: 'mansi-yadav-dev', icon: Linkedin, color: 'bg-blue-600', url: 'https://www.linkedin.com/in/mansi-yadav-dev/' },
    { name: 'GitHub', handle: 'mansiyadav8', icon: Github, color: 'bg-gray-800' ,url:'https://github.com/mansiyadav8'},
    { name: 'Medium', handle: 'devmansi', icon: Code, color: 'bg-gray-900' , url:'https://medium.com/@devmansi'},
  ];

  const techStack = [
    { name: 'JavaScript', icon: '../public/js.png' },
    { name: 'React', icon: '../public/react.png' },
    { name: 'OpenAI', icon: '../public/chatgpt.png' },
    { name: 'Figma', icon: '../public/figma.png' },
    { name: 'HTML', icon: '../public/html.png' }
  ];


  const experiences = [
    {
      company: 'Simplamo Enterprise JSC',
      role: 'Senior Frontend Developer',
      type: 'Full-time',
      period: '10.2022—∞',
      responsibilities: [
        'Develop AI Chat and AI Assistant features.',
        'Develop Whiteboards with real-time collaboration.',
        'Build and maintain the Zalo Mini App for Simplamo with seamless integration.',
        'Develop interactive chart and analytics widgets for the Dashboard to enhance data visualization.',
        'Develop and maintain core features to enhance functionality and user experience.',
        'Ensure UI/UX consistency and adherence to standards.',
        'Implement robust frontend solutions for web and mobile platforms.',
        'Analyze technical capabilities and provide optimal solutions.'
      ],
      skills: ['TypeScript', 'Next.js', 'React Native', 'MobX', 'MobX-State-Tree', 'Tailwind CSS', 'Dify', 'Zalo Mini App', 'Agile', 'Teamwork', 'Research', 'Problem-solving']
    }
  ];

  const awards = [
    {
      title: 'Vercel Open Source Program',
      type: 'Summer 2025 Cohort',
      date: '07.2025',
      category: 'Personal Project'
    },
    {
      title: '10th Design, Manufacturing, and Application Award 2022',
      type: 'Bronze Medal',
      date: '11.2022',
      category: 'University'
    },
    {
      title: 'Business Startup Competition 2019',
      type: '2nd Prize',
      date: '05.2019',
      category: 'University'
    },
    {
      title: "Can Tho City Youth and Children's Creativity Contest 2018",
      type: '2nd Prize',
      date: '08.2018',
      category: 'Grade 12'
    },
    {
      title: 'National Young Informatics Contest 2018',
      type: '3rd Prize',
      date: '08.2018',
      category: 'Grade 12'
    },
    {
      title: 'Can Tho City Young Informatics Contest 2018',
      type: '3rd Prize',
      date: '04.2018',
      category: 'Grade 12'
    },
    {
      title: 'National Science and Engineering Fair 2018 (ViSEF)',
      type: '3rd Prize',
      date: '03.2018',
      category: 'Grade 12'
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      const newSection = Math.floor(scrollPosition / windowHeight);
      setActiveSection(newSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-white font-mono text-sm min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200">
        <div className="max-w-3xl mx-auto py-3 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-black text-white flex items-center justify-center font-bold text-sm">
              MY
            </div>
          </div>
          <div className="flex items-center space-x-3 text-sm">
            <a href="#portfolio" className="text-black font-medium">Portfolio</a>
            <a href="#blog" className="text-gray-500 hover:text-black">Blog</a>
            <a href="#components" className="text-gray-500 hover:text-black">Components</a>
            <button className="text-gray-500 hover:text-black flex items-center space-x-1">
              <Search className="w-3 h-3" />
              <span>Ctrl K</span>
            </button>
            <Github className="w-6 h-6 p-1 text-black-500 border rounded-full border-gray-400 hover:text-black cursor-pointer" />
            <button className="w-6 h-6 border border-gray-400 rounded-full flex items-center justify-center">
              <Sun className="w-6 h-6 p-1 rounded-full"></Sun>
            </button>
          </div>
        </div>
      </nav>

      <div className="pt-16">
        {/* Main Content Container */}
        <div className="max-w-3xl mx-auto border-x border-[#d3d3d3]">
          
          {/* Hero Section */}
          <section className="text-center">
            {/* Logo */}
            <img 
              src={CoverImage} 
              alt="Mansi Yadav Profile" 
              className="w-full h-full object-cover border-b border-[#d3d3d3]"
            />

            {/* Profile Section */}
            <div className="flex items-start mb-8">
              <div className="relative border-b border-r border-[#d3d3d3]">
                <div className="w-40 h-40 rounded-full overflow-hidden">
                  <img 
                    src={Profile} 
                    alt="Mansi Yadav Profile" 
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Indian flag */}
                <svg class="absolute top-0 -left-px h-8 sm:h-9" viewBox="0 0 30 20" xmlns="http://www.w3.org/2000/svg">
                  <rect width="30" height="6.67" y="0" fill="#FF9933"/>
                  
                  <rect width="30" height="6.67" y="6.67" fill="#FFFFFF"/>
                  
                  <rect width="30" height="6.67" y="13.33" fill="#138808"/>
                  
                  <circle cx="15" cy="10" r="3" fill="none" stroke="#000080" stroke-width="0.4"/>
                  
                  <g stroke="#000080" stroke-width="0.3">
                    <line x1="15" y1="10" x2="15" y2="7"/>
                     <g transform="rotate(15,15,10)">
                      <line x1="15" y1="10" x2="15" y2="7"/>
                    </g>
                    <g transform="rotate(30,15,10)">
                      <line x1="15" y1="10" x2="15" y2="7"/>
                    </g>
                    <g transform="rotate(45,15,10)">
                      <line x1="15" y1="10" x2="15" y2="7"/>
                    </g>
                    <g transform="rotate(60,15,10)">
                      <line x1="15" y1="10" x2="15" y2="7"/>
                    </g>
                    <g transform="rotate(75,15,10)">
                      <line x1="15" y1="10" x2="15" y2="7"/>
                    </g>
                    <g transform="rotate(90,15,10)">
                      <line x1="15" y1="10" x2="15" y2="7"/>
                    </g>
                    <g transform="rotate(105,15,10)">
                      <line x1="15" y1="10" x2="15" y2="7"/>
                    </g>
                    <g transform="rotate(120,15,10)">
                      <line x1="15" y1="10" x2="15" y2="7"/>
                    </g>
                    <g transform="rotate(135,15,10)">
                      <line x1="15" y1="10" x2="15" y2="7"/>
                    </g>
                    <g transform="rotate(150,15,10)">
                      <line x1="15" y1="10" x2="15" y2="7"/>
                    </g>
                    <g transform="rotate(165,15,10)">
                      <line x1="15" y1="10" x2="15" y2="7"/>
                    </g>
                    <g transform="rotate(180,15,10)">
                      <line x1="15" y1="10" x2="15" y2="7"/>
                    </g>
                    <g transform="rotate(195,15,10)">
                      <line x1="15" y1="10" x2="15" y2="7"/>
                    </g>
                    <g transform="rotate(210,15,10)">
                      <line x1="15" y1="10" x2="15" y2="7"/>
                    </g>
                    <g transform="rotate(225,15,10)">
                      <line x1="15" y1="10" x2="15" y2="7"/>
                    </g>
                    <g transform="rotate(240,15,10)">
                      <line x1="15" y1="10" x2="15" y2="7"/>
                    </g>
                    <g transform="rotate(255,15,10)">
                      <line x1="15" y1="10" x2="15" y2="7"/>
                    </g>
                    <g transform="rotate(270,15,10)">
                      <line x1="15" y1="10" x2="15" y2="7"/>
                    </g>
                    <g transform="rotate(285,15,10)">
                      <line x1="15" y1="10" x2="15" y2="7"/>
                    </g>
                    <g transform="rotate(300,15,10)">
                      <line x1="15" y1="10" x2="15" y2="7"/>
                    </g>
                    <g transform="rotate(315,15,10)">
                      <line x1="15" y1="10" x2="15" y2="7"/>
                    </g>
                    <g transform="rotate(330,15,10)">
                      <line x1="15" y1="10" x2="15" y2="7"/>
                    </g>
                    <g transform="rotate(345,15,10)">
                      <line x1="15" y1="10" x2="15" y2="7"/>
                    </g>
                  </g>
                  
                  <circle cx="15" cy="10" r="0.5" fill="#000080"/>
                </svg>
              </div>     
              <div class="flex flex-1 flex-col">
                <div class="flex border-b border-[#d3d3d3] h-20 grow items-end pb-1 pl-4 bg-[repeating-linear-gradient(315deg,#f1f1f1_0,#f1f1f1_1px,transparent_0,transparent_50%)] [background-size:10px_10px]">
              </div>
              <div className="text-left border-b border-[#d3d3d3]">
                <div className="flex items-baseline mb-2">
                  <h1 className="text-3xl pl-3 font-extrabold text-zinc mr-3 mt-3">Mansi Yadav</h1>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" role="img" aria-labelledby="verifiedTitle" width="20" height="20">
                    <title id="verifiedTitle">Verified</title>
                    <circle cx="12" cy="12" r="11" fill="#3897f0"/>
                    <path d="M7.8 12.2l2.2 2.2L16.3 8.3" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </div>
                <p className="text-gray-600 pl-3 text-sm mb-1">Creating with code. Small details matter.</p>
              </div>
              </div>         
            </div>
          </section>

        <section className='p-3'>
          {/* Contact Info */}
          <div className="space-y-2 text-sm text-black-600 mb-5 pl-3">
            <div className="flex items-center">
              <Code className="w-4 h-4 mr-3" />
              Software Engineer @<a class="ml-0.5 font-bold underline-offset-4 hover:underline" href="https://www.dronahq.com/" target="_blank" rel="noopener">DronaHQ</a>
            </div>
            <div className="flex items-center">
              <MapPin className="w-4 h-4 mr-3" />
              Pune, Maharastra
            </div>
            <div className="flex items-center">
              <Phone className="w-4 h-4 mr-3" />
              +91 9119324990
            </div>
            <div className="flex items-center">
              <Mail className="w-4 h-4 mr-3" />
              mansiyadav.yadav3@gmail.com
            </div>
            <div className="flex items-center">
              <Venus className="w-4 h-4 mr-3" />
              she/her
            </div>
          </div>
        </section>
          {/* Social Links Grid */}
          <section className="mb-8">
            <div className="grid grid-cols-2 border-y border-[#d3d3d3] overflow-hidden">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`
                    bg-white p-4 hover:shadow-sm transition-shadow cursor-pointer block
                    ${index === 0 ? 'border-b border-[#d3d3d3]' : ''}
                    ${index % 2 === 1 ? 'border-b border-[#d3d3d3]' : ''}
                    ${index % 2 === 0 ? 'border-r border-[#d3d3d3]' : ''}
                  `}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div
                        className={`w-9 h-9 ${social.color} rounded-md flex items-center justify-center mr-3`}
                      >
                        <social.icon className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <h3 className="font-medium text-black text-sm">{social.name}</h3>
                        <p className="text-gray-500 text-sm">{social.handle}</p>
                      </div>
                    </div>
                    <MoveUpRight className="w-3 h-3 text-black-400" />
                  </div>
                </a>
              ))}
            </div>
          </section>

          {/* About Section */}
          <section className="mb-8 p-3">
            <h2 className="text-2xl font-bold mb-4 pl-3">About</h2>
            <div className="bg-white p-6">
              <p className="text-gray-700 text-sm leading-relaxed mb-4">
                Hello, World! I’m Mansi Yadav, a Software Engineer with 2+ years of experience building scalable, user-focused applications. Currently, I work at Deltecs Infotech Pvt. Ltd. and DronaHQ as a Product Developer, specializing in front-end architecture, API integrations, and customizable theme applications.
              </p>
              <p className="text-gray-700 text-sm leading-relaxed mb-4">
                I have worked end-to-end on Table Grid, the most-used control on our platform (used by 90%+ of users), and I also guide juniors across 125+ other controls — giving me a deep, system-wide understanding of the product.
              </p>
              <p className="text-gray-700 text-sm leading-relaxed">
                Beyond my core role, I’ve contributed to open source <span className="font-medium underline">Zettlr</span>, developed a Legal Document Summarizer powered by OpenAI as my final-year project, and completed an internship in React.js development. With a keen interest in design, I enjoy creating clean, intuitive digital experiences that merge creativity with technical depth.
              </p>
            </div>
          </section>

          {/* Stack Section */}
          <section className="mb-8 p-3">
            <h2 className="text-lg font-bold mb-4 ml-3">Stack</h2>
            <div className="flex flex-wrap gap-4 pl-6">
              {techStack.map((tech, index) => (
                <div 
                  key={index} 
                  className="relative group w-12 h-12 flex items-center justify-center rounded-md border border-gray-200 bg-white hover:shadow-md transition"
                >
                  {/* Icon */}
                  <img 
                    src={tech.icon} 
                    alt={tech.name} 
                    className="w-8 h-8 object-contain" 
                  />

                  {/* Tooltip (name on hover) */}
                  <span className="absolute bottom-full mb-2 px-2 py-1 text-xs rounded bg-black text-white opacity-0 group-hover:opacity-100 transition">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </section>


          {/* Blog Section */}
          <section className="mb-8 p-3">
            <h2 className="text-lg font-bold mb-4 p-3">Blogs</h2>
            <div className="grid grid-cols-2 gap-4">
              <a href='https://medium.com/@devmansi/getting-started-with-mcp-servers-2ccc1aebb648' target="_blank" rel="noopener noreferrer">
                <div className="bg-black rounded-lg overflow-hidden relative cursor-pointer h-50">
                  <div className="absolute top-3 right-3 bg-blue-500 text-white px-2 py-1 rounded text-sm font-medium z-10">
                    New
                  </div>
                  <div className="h-34 bg-gradient-to-br from-gray-800 to-black flex items-center justify-center">
                    <img className='h-full w-full' src='../public/mcp.png' alt='MCP blog'/>
                  </div>
                  <div className="p-2">
                    <h3 className="text-white font-medium text-sm mb-1">Getting Started with MCP Servers</h3>
                    <p className="text-gray-400 text-sm">17.09.2025</p>
                  </div>
                </div>
              </a>
              <a href='https://medium.com/@devmansi/nodejs-api-endpoint-14dbec5202c6' target="_blank" rel="noopener noreferrer">
                <div className="bg-black rounded-lg overflow-hidden relative cursor-pointer h-50">
                  <div className="h-34 bg-gradient-to-br from-gray-800 to-black flex items-center justify-center">
                    <img className='h-full w-full' src='../public/api-endpoint.png' alt='MCP blog'/>
                  </div>
                  <div className="p-2">
                    <h3 className="text-white font-medium text-sm mb-1">NodeJS API endpoint</h3>
                    <p className="text-gray-400 text-sm">05.07.2025</p>
                  </div>
                </div>
              </a>
            </div>
          </section>

          {/* Experience Section */}
          <section className="mb-8 p-3">
            <h2 className="text-lg font-bold mb-4 p-3">Experience</h2>
            
            {/* DronaHQ */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 mb-4">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-orange-500 rounded-full mr-3"><img className='h-full w-full' src='../public/dronahq.jfif' alt='Deltecs Infotech Pvt Ltd'/></div>
                  <h3 className="font-medium text-sm">Deltecs Infotech Pvt Ltd</h3>
                  <div className="w-2 h-2 bg-blue-500 rounded-full ml-2"></div>
                </div>
              </div>
              
              <div className="ml-11 space-y-6">
                {/* Senior Frontend Developer */}
                <div className="border-l-2 border-gray-200 pl-6">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center">
                      <Code className="w-4 h-4 mr-2 text-gray-600" />
                      <span className="font-medium text-sm">Software Engineer</span>
                    </div>
                    <MoveUpRight className="w-3 h-3 text-gray-400" />
                  </div>
                  <p className="text-gray-500 text-sm mb-4">Full-time | 07.2023—∞</p>
                  
                  <ul className="space-y-2 mb-4">
                    {experiences[0].responsibilities.map((resp, i) => (
                      <li key={i} className="flex items-start text-sm text-gray-700">
                        <div className="w-1 h-1 bg-gray-400 rounded-full mt-1.5 mr-3 flex-shrink-0"></div>
                        {resp}
                      </li>
                    ))}
                  </ul>
                  
                  <div className="flex flex-wrap gap-1">
                    {experiences[0].skills.map((skill, i) => (
                      <span key={i} className="bg-gray-100 px-2 py-0.5 rounded text-sm text-gray-600">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                
              </div>
            </div>

            {/* Quaric */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-gray-600 rounded-full mr-3"></div>
                  <h3 className="font-medium text-sm">Quaric Co., Ltd.</h3>
                  <div className="w-2 h-2 bg-blue-500 rounded-full ml-2"></div>
                </div>
              </div>
              
              <div className="ml-11">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center">
                    <Code className="w-4 h-4 mr-2 text-gray-600" />
                    <span className="font-medium text-sm">Design Engineer</span>
                  </div>
                  <MoveUpRight className="w-3 h-3 text-gray-400" />
                </div>
                <p className="text-gray-500 text-sm">Full-time | 2020—2022</p>
              </div>
            </div>

            {/* Freelance */}
            <div className="mb-6">
              <div className="flex items-center mb-4">
                <div className="w-3 h-3 bg-gray-400 rounded-full mr-3"></div>
                <h3 className="font-medium text-sm">Freelance</h3>
              </div>
              
              <div className="ml-6 space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center">
                      <Code className="w-4 h-4 mr-2 text-gray-600" />
                      <span className="font-medium text-sm">Full-stack Developer</span>
                    </div>
                    <MoveUpRight className="w-3 h-3 text-gray-400" />
                  </div>
                  <p className="text-gray-500 text-sm">Part-time | 2018—2020</p>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center">
                      <Palette className="w-4 h-4 mr-2 text-gray-600" />
                      <span className="font-medium text-sm">Graphic & UI/UX Designer</span>
                    </div>
                    <MoveUpRight className="w-3 h-3 text-gray-400" />
                  </div>
                  <p className="text-gray-500 text-sm">Part-time | 2018—2019</p>
                </div>
              </div>
            </div>

            {/* Education */}
            <div>
              <div className="flex items-center mb-4">
                <div className="w-3 h-3 bg-gray-400 rounded-full mr-3"></div>
                <h3 className="font-medium text-sm">Education</h3>
              </div>
              
              <div className="ml-6 space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center">
                      <GraduationCap className="w-4 h-4 mr-2 text-gray-600" />
                      <span className="font-medium text-sm">University of Science — VNUHCM</span>
                    </div>
                    <MoveUpRight className="w-3 h-3 text-gray-400" />
                  </div>
                  <p className="text-gray-500 text-sm">08.2018—2026</p>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center">
                      <GraduationCap className="w-4 h-4 mr-2 text-gray-600" />
                      <span className="font-medium text-sm">Ly Tu Trong High School for the Gifted — Can Tho City</span>
                    </div>
                    <MoveUpRight className="w-3 h-3 text-gray-400" />
                  </div>
                  <p className="text-gray-500 text-sm">08.2015—06.2018</p>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center">
                      <GraduationCap className="w-4 h-4 mr-2 text-gray-600" />
                      <span className="font-medium text-sm">Thuan Hung Secondary School</span>
                    </div>
                    <MoveUpRight className="w-3 h-3 text-gray-400" />
                  </div>
                  <p className="text-gray-500 text-sm">08.2011—06.2015</p>
                </div>
              </div>
            </div>
          </section>

          {/* Projects Section */}
          <section className="mb-16">
            <h2 className="text-lg font-bold mb-4">Projects (12)</h2>
            
            {/* React Wheel Picker */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 mb-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-black rounded-md flex items-center justify-center mr-3">
                    <div className="w-4 h-4 bg-white rounded-sm"></div>
                  </div>
                  <div>
                    <h3 className="font-medium text-sm">React Wheel Picker</h3>
                    <p className="text-gray-500 text-sm">05.2025—∞</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <MoveUpRight className="w-3 h-3 text-gray-400" />
                  <button className="text-gray-400 text-sm">×</button>
                </div>
              </div>
              
              <p className="text-gray-700 text-sm mb-4">iOS-like wheel picker for React with smooth inertia scrolling and infinite loop support.</p>
              
              <ul className="space-y-1 mb-4">
                <li className="flex items-start text-sm text-gray-700">
                  <div className="w-1 h-1 bg-gray-400 rounded-full mt-1.5 mr-3 flex-shrink-0"></div>
                  Natural touch scrolling with smooth inertia effect
                </li>
                <li className="flex items-start text-sm text-gray-700">
                  <div className="w-1 h-1 bg-gray-400 rounded-full mt-1.5 mr-3 flex-shrink-0"></div>
                  Mouse drag and scroll support for desktop
                </li>
                <li className="flex items-start text-sm text-gray-700">
                  <div className="w-1 h-1 bg-gray-400 rounded-full mt-1.5 mr-3 flex-shrink-0"></div>
                  Infinite loop scrolling
                </li>
                <li className="flex items-start text-sm text-gray-700">
                  <div className="w-1 h-1 bg-gray-400 rounded-full mt-1.5 mr-3 flex-shrink-0"></div>
                  Unstyled components for complete style customization
                </li>
                <li className="flex items-start text-sm text-gray-700">
                  <div className="w-1 h-1 bg-gray-400 rounded-full mt-1.5 mr-3 flex-shrink-0"></div>
                  Easy installation via shadcn CLI
                </li>
              </ul>
              
              <p className="text-sm text-gray-500 mb-4">This project is proudly supported by:</p>
              
              <div className="bg-black text-white p-3 rounded-md mb-4">
                <div className="flex items-center text-sm">
                  <div className="mr-2">▲</div>
                  <span>VERCEL INC. // 2025</span>
                </div>
                <div className="text-sm">OPEN SOURCE SOFTWARE PROGRAM</div>
              </div>
              
              <div className="flex flex-wrap gap-1">
                {['Open Source', 'React', 'TypeScript', 'Monorepo', 'Turborepo', 'pnpm-workspace', 'Package Publishing', 'NPM Registry', 'GitHub Actions'].map((tag, i) => (
                  <span key={i} className="bg-gray-100 px-2 py-0.5 rounded text-sm text-gray-600">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* chanhdai.com */}
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-black rounded-md flex items-center justify-center mr-3 text-white text-sm font-bold">
                    CD
                  </div>
                  <div>
                    <h3 className="font-medium text-sm">chanhdai.com</h3>
                    <p className="text-gray-500 text-sm">01.2025—∞</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <MoveUpRight className="w-3 h-3 text-gray-400" />
                  <MoveUpRight className="w-3 h-3 text-gray-400" />
                </div>
              </div>
            </div>
          </section>

          {/* Awards Section */}
          <section className="mb-16">
            <h2 className="text-lg font-bold mb-4">Honors & Awards (26)</h2>
            
            <div className="space-y-3">
              {awards.map((award, index) => (
                <div key={index} className="bg-white border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Award className="w-5 h-5 text-yellow-600 mr-3" />
                      <div>
                        <h3 className="font-medium text-sm">{award.title}</h3>
                        <div className="flex items-center space-x-3 text-sm text-gray-500 mt-1">
                          <span>{award.type}</span>
                          <span>{award.date}</span>
                          <span>{award.category}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MoveUpRight className="w-3 h-3 text-gray-400" />
                      <MoveUpRight className="w-3 h-3 text-gray-400" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Brand Section */}
          <section className="mb-16 text-center">
            <h2 className="text-lg font-bold mb-8">Brand</h2>
            
            <div className="w-16 h-16 bg-black mx-auto mb-6 flex items-center justify-center text-white text-xl font-bold">
              CD
            </div>
            
            <h3 className="text-2xl font-bold mb-2">CD CháhĐại</h3>
            
            <div className="inline-block bg-black text-white px-4 py-2 rounded-md text-sm font-mono mb-8">
              Design Engineer
            </div>
            
            <p className="text-sm text-gray-500 max-w-md mx-auto leading-relaxed">
              This brand represents my identity as a Design Engineer, combining technical expertise with creative vision to build exceptional digital experiences.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
};

export default Portfolio;