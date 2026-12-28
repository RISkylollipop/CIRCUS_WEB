import React, { createElement, useState } from "react";
import styles from "./landingpage.module.css";
import { ContactCard } from "../Contact";
import {
  FaWhatsapp,
  FaLinkedin,
  FaUsers,
  FaFolderOpen,
  FaEnvelope,
} from "react-icons/fa";
import { FaTwitter, FaXTwitter } from "react-icons/fa6";

import MyCVPath from "/mycv.pdf";
import MyNewCv from "/Kelani_Yunus_Full_Stack_Web_Developer.pdf";

const downloadCV = () => {
  const link = document.createElement("a");
  link.href = MyNewCv;
  link.download = "Kelani Yunus Oluwadamilare - Full-Stack Web Dev";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

const Cards = ({ data }) => {
  return (
    <>
      {data &&
        data.map((card) => (
          <div key={card.id} className={styles.card}>
            <div className={styles.cardBody}>
              <img src={card.image} alt={card.label} />
            </div>
            <div className={styles.cardParagraph}>
              <div className={styles.cardparabody}>
                <h5>{card.label}</h5>
                <h6 style={{ color: "#00f0a8", marginTop: "5px" }}>
                  {card.category}
                </h6>
              </div>
              <div>
                <h5
                  onClick={() => {
                    (window.open(card.link), "_target");
                  }}
                  style={{ color: "#00f0a7", cursor: "pointer" }}
                >
                  Live ↗
                </h5>
              </div>
            </div>
          </div>
        ))}
    </>
  );
};

function AboutME() {
  const smallDivLists = [
    {
      id: "experience",
      year: "2+",
      justification: "years experience",
      icon: `</>`,
    },
    {
      id: "projects",
      year: "3+",
      justification: "Full-Stack Project Completed",
      icon: <FaFolderOpen fontSize="20px" />,
    },
    {
      id: "mentees",
      year: "10+",
      justification: "Happy Mentees",
      icon: <FaUsers />,
    },
  ];
  return (
    <>
      <div id="aboutme" className={styles.aboutmeContainer}>
        <div className={styles.aboutMain}>
          <div className={styles.aboutLeftLayout}>
            <h5>ABOUT ME</h5>

            <h1>Crafting digital experience</h1>
            <h2>that make an impact.</h2>
            <p>
              I'm a passionate developer who loves turning idea into beautiful,
              functional and purposeful websites. I enjoy solving problem and
              creating seamless user experience
            </p>

            <div className={styles.aboutMeLayoutbtn}>
              <button onClick={downloadCV}>Learn More &rarr;</button>
            </div>
          </div>

          <div className={styles.aboutRightLayout}>
            {smallDivLists &&
              smallDivLists.map((divlist) => (
                <div key={divlist.id} className={styles.aboutRightDiv1}>
                  <div>
                    <h3>{divlist.icon}</h3>
                  </div>
                  <h5>{divlist.year}</h5>
                  <h6>{divlist.justification}</h6>
                </div>
              ))}
          </div>
        </div>
      </div>
    </>
  );
}

const FeaturedProject = () => {
  const portfolioLink =
    "https://res.cloudinary.com/dyy43ei93/image/upload/portfolio_frontpage_dbq85x.png";

  const CircusLink =
    "https://res.cloudinary.com/dyy43ei93/image/upload/CirCus_Color_Code_Front_Page_tws3qd.png";

  const linkstyleFront =
    "https://res.cloudinary.com/dyy43ei93/image/upload/Linkstyles_frontpage_vbfvtg.png";

  const LinkstyleAdminDataAnalysis =
    "https://res.cloudinary.com/dyy43ei93/image/upload/Linkstyle_Admin_Data_Analysis_Page_y5dyju.png";

  const LinkstyleAdminOrderPage =
    "https://res.cloudinary.com/dyy43ei93/image/upload/Linkstyle_Admin_Order_Page_rsgw35.png";

  const LinkstyleMerchantDash =
    "https://res.cloudinary.com/dyy43ei93/image/upload/Linkstyles_Merchant_Dashboard_kqjtgr.png";

  const medicFrontpage = 
  "https://res.cloudinary.com/dyy43ei93/image/upload/v1778945132/medicHealth_FrontPage_ryjmmj.png"

  const careerOsPage = 'https://res.cloudinary.com/dyy43ei93/image/upload/v1787496202/career_os_landing_page_v24y7i.png'

  const AiImageGeneartorPage = 'https://res.cloudinary.com/dyy43ei93/image/upload/v1787515267/Image_Generator_Dashboard_u1tw44.png'

  const shotallyPage = 'https://res.cloudinary.com/dyy43ei93/image/upload/v1787559861/shotally_dashboard_lk6kx2.png'
  const cardData = [
    {
      id: "circus",
      category: "Web Devlopment Tool Design",
      label: "Color Generator Website",
      link: "https://riskylollipop.github.io/Color-Plates",
      image: CircusLink,
    },
    {
      id: "linkstyle front",
      category: "Full-Stack Web Development",
      label: "E-commerce Website",
      link: "https://linkstyles-project-1fnd.vercel.app/",
      image: linkstyleFront,
    },
    {
      id: "linkstyle Merchant",
      category: "Dashboard Design",
      label: "Merchant DashBoard Design",
      link: "https://linkstyles-project-1fnd.vercel.app/me/dashboard",
      image: LinkstyleMerchantDash,
    },

    {
      id: "linkstyles Admin Order",
      category: "Order Management Design",
      label: "Admin Order Management Page",
      link: "https://linkstyles-project-1fnd.vercel.app/link/admin",
      image: LinkstyleAdminOrderPage,
    },
    {
      id: "linkstyles Admin DashBoard",
      category: "Admin Web Management Design",
      label: "Admin DashBoard Design",
      link: "https://linkstyles-project-1fnd.vercel.app/link/admin",
      image: LinkstyleAdminDataAnalysis,
    },
    {
      id: "medic health",
      category: "Web Development",
      label: "Telemedicine Website",
      link: "https://medic-health.onrender.com/",
      image: medicFrontpage,
    },
    {
      id: "Portfolio",
      category: "Web Development",
      label: "Portfolio Website",
      link: "https://circusweb.vercel.app/",
      image: portfolioLink,
    },
    {
      id: "CareerOs",
      category: "Web Development",
      label: "AI-Powered Career & Job Search Website",
      link: "https://career-os-client.vercel.app/",
      image: careerOsPage,
    },
    {
      id: "AI Image Generator",
      category: "Web Development",
      label: "AI Image Generator",
      link: "https://circus-web-ai-image-generator.vercel.app/",
      image: AiImageGeneartorPage,
    },
    {
      id: "Shotally",
      category: "Web Development",
      label: "Payment Reconciliation Website",
      link: "https://shotally-beige.vercel.app",
      image: shotallyPage,
    },
  ];

  return (
    <>
      <div id="featured" className={styles.projectContainer}>
        <div className={styles.projectTopDivContainer}>
          <div className={styles.projectTopDivLeft}>
            <h5>Project</h5>
            <h1>Featured WorK</h1>
          </div>

          <div className={styles.projectTopDivRight}>
            {/* <h5>View All Projects &rarr;</h5> */}
          </div>
        </div>

        <div className={styles.projectMain}>
          <Cards data={cardData} />
        </div>
      </div>
    </>
  );
};

const Skills = () => {
  const techStack = [
    { name: "React", icon: "devicon-react-original colored" },
    { name: "Node.js", icon: "devicon-nodejs-plain colored" },
    { name: "Express", icon: "devicon-express-original" },
    { name: "MySQL", icon: "devicon-mysql-plain colored" },
    { name: "JavaScript", icon: "devicon-javascript-plain colored" },
    { name: "HTML5", icon: "devicon-html5-plain colored" },
    { name: "CSS3", icon: "devicon-css3-plain colored" },
    { name: "Git", icon: "devicon-git-plain colored" },
    { name: "GitHub", icon: "devicon-github-original" },
    { name: "Postman", icon: "devicon-postman-plain colored" },
    { name: "VSCode", icon: "devicon-vscode-plain colored" },
    { name: "Vite", icon: "devicon-vitejs-plain colored" },
  ];

  return (
    <>
      <div id="skills" className={styles.skillsContainer}>
        <div className={styles.leftminiskill}>
          <h5>SKILLS</h5>
          <h1>Technologies | Work With</h1>
        </div>
        <div className={styles.rightminiskill}>
          <div className={styles.miniskillDiv}>
            {techStack &&
              techStack.map((tech) => (
                <div className={styles.techCard}>
                  <i className={tech.icon} style={{ fontSize: "15px" }}></i>
                  <small>{tech.name}</small>
                </div>
              ))}
          </div>
        </div>
      </div>
    </>
  );
};
const Connect = () => {
  const [showContact, setShowContact] = useState(false);

  return (
    <>
      <div id="connect" className={styles.connectContainer}>
        <div className={styles.connectLeftmain}>
          <div className={styles.emailMe}>
            <FaEnvelope className={styles.emailMeitem} />
          </div>
          <div className={styles.connectMiniLeftDiv}>
            <h5>Let's work together</h5>
            <h1>Have a project in mind ?</h1>
            <p>I'm always open to discussing new project and creative idea</p>
          </div>
        </div>

        <div className={styles.connectRightmain}>
          <button
            className={styles.connectbtn}
            onClick={() => setShowContact(true)}
          >
            GET IN TOUCH <span>&rarr;</span>
          </button>
          {showContact && <ContactCard onClose={() => setShowContact(false)} />}
        </div>
      </div>
    </>
  );
};

function LandingPage() {
  const imagePath =
    "https://res.cloudinary.com/dyy43ei93/image/upload/file_00000000414c71f4aff8b15291bc8365_igg7tf.png";
  const [activeId, setActiveId] = useState("aboutme");
  const topdivList = [
    { id: "aboutme", label: "About Me" },
    { id: "featured", label: "Projects" },
    { id: "connect", label: "Let's Connect" },
    { id: "skills", label: "Skills" },
  ];

  const SocialHandle = [
    { id: "whatsapp", icon: <FaWhatsapp color="#25D366" />, link: "https://wa.me/2348032855040?text=Hello%20I%20saw%20your%20portfolio" },
    { id: "twitter", icon: <FaXTwitter color="#f3f0f0" />, link: "https://x.com/dammylahree" },
    { id: "linkedIn", icon: <FaLinkedin color="#0A66C2" />, link: "www.linkedin.com/in/kelani-yunus-oluwadamilare" },
  ];
  const SECTIONS = {
    aboutme: <AboutME />,
    featured: <FeaturedProject />,
    connect: <Connect />,
    skills: <Skills />,
  };

  const now = new Date();
  const currentYear = now.getFullYear();

  return (
    <>
      <div className={styles.headerBarContainer}>
        <div className={styles.logosection}>
          <div className={styles.logo}>
            <div className={styles.circus1}></div>
            <div className={styles.circus2}>
              <span className={styles.dotCircus}></span>
              <span className={styles.dotCircus1}></span>
              <span className={styles.dotmiddCircus}></span>
              <span className={styles.dotCircus2}></span>
              <span className={styles.dotCircus3}></span>
            </div>
            <div className={styles.circus3}></div>
          </div>

          <div></div>
        </div>

        <div className={styles.barSection}>
          {topdivList &&
            topdivList.map((list) => (
              <button
                key={list.id}
                onClick={() => {
                  setActiveId(list.id);
                  window.location.hash = list.id;
                }}
                className={
                  activeId === list.id
                    ? styles.activebtn
                    : styles.isNotActivebtn
                }
              >
                {list.label}
              </button>
            ))}
        </div>
      </div>

      {/* Whole Body Container */}
      <div className={styles.container}>
        <div className={styles.main}>
          <div className={styles.mainLeftLayout}>
            <h5>HELLO I'M</h5>
            <h1>KELANI YUNUS OLUWADAMILARE</h1>
            <h2>Full-Stack Developer</h2>
            <p>
              I built modern responsive and user friendly website with a focus
              on user experience and design
            </p>

            <div className={styles.mainLeftLayoutbtn}>
              <button
                onClick={() => {
                  // setActiveId("featured");
                  window.location.hash = "featured";
                }}
                title="View Project"
                className=""
              >
                view my work
              </button>
              <button
                onClick={() =>
                  window.open(
                    "https://wa.me/2348032855040?text=Hello%20I%20saw%20your%20portfolio",
                    "_blank",
                  )
                }
                title="Connect on Whatsapp"
              >
                contact me
              </button>
            </div>

            <div>
              {SocialHandle &&
                SocialHandle.map((social) => (
                  <div
                    key={social.id}
                    style={{
                      display: "inline-flex",
                      flexDirection: "column",
                      gap: "20px",
                      marginTop: "20px",
                      fontSize: "22px",
                    }}
                  >
                    <a
                      style={{ marginLeft: "20px" }}
                      onClick={() => {
                        window.open(social.link, "_target");
                      }}
                    >
                      {social.icon}
                    </a>
                  </div>
                ))}
            </div>
          </div>

          <div className={styles.mainRightLAyout}>
            <div className={styles.imageContainer}>
              <img src={imagePath} width="100%" height="90%" alt="" />
            </div>
          </div>
        </div>

        <div className={styles.DisplaySection}>
          {/* {SECTIONS[activeId]} */}
          <AboutME />
          <FeaturedProject />
          <Skills />
          <Connect />
        </div>
        <div className={styles.footer}>
          <p>
            &copy; {currentYear} Kelani Yunus Oluwadamilare. All rights
            reserved.
          </p>

          {/* <p 
          onClick={()=> handleScroll()}
          style={{color: "#00f0a8", cursor: "pointer"}}>Back to up &nbsp; &uarr;</p> */}
        </div>
      </div>
    </>
  );
}

export default LandingPage;
