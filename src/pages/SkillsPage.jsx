/*
JOSEPH P. PASAOA
SkillsPage Component | Portfolio Site
*/


/* IMPORTS */
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Fade from 'react-reveal/Fade';

import PageHeader from '../components/PageHeader';

import iconJs from '../assets/images/icons/js.svg';
import iconHtml from '../assets/images/icons/html5.png';
import iconCss from '../assets/images/icons/css3.png';
import iconScss from '../assets/images/icons/scss.png';
import iconPsql from '../assets/images/icons/postgresql.png';
import iconHeroku from '../assets/images/icons/heroku.svg';
import iconNetlify from '../assets/images/icons/netlify.png';
import iconFirebase from '../assets/images/icons/firebase-logo.svg';

import iconReact from '../assets/images/icons/react.svg';
import iconRedux from '../assets/images/icons/redux.svg';
import iconRouter from '../assets/images/icons/react router.png';
import iconExpress from '../assets/images/icons/express-original.svg';
import iconNode from '../assets/images/icons/nodejs color.svg';
import iconGatsby from '../assets/images/icons/gatsbyjs.svg';

import iconGit from '../assets/images/icons/git.png';
import iconGithub from '../assets/images/icons/github.svg';
import iconJest from '../assets/images/icons/jestjs.svg';
import iconChromeDT from '../assets/images/icons/chrome devtools.png';
import iconFFDeveloper from '../assets/images/icons/firefox developer.png';
import iconVSCode from '../assets/images/icons/vscode.svg';
import iconNpm from '../assets/images/icons/npm.svg';
import iconPostman from '../assets/images/icons/postman.svg';

import iconFigma from '../assets/images/icons/figma.png';
import iconPhotoshop from '../assets/images/icons/photoshop.svg';
import iconDrawio from '../assets/images/icons/drawio.png';
import iconXD from '../assets/images/icons/exp design.svg';

// import iconPremierePro from '../assets/images/icons/premiere pro.svg';
// import iconLightroom from '../assets/images/icons/lightroom.svg';
// import iconBridge from '../assets/images/icons/bridge.svg';
// import iconInDesign from '../assets/images/icons/indesign.svg';

import iconTrello from '../assets/images/icons/trello.svg';
import iconBasecamp from '../assets/images/icons/basecamp.png';


/* MAIN */
const SkillsPage = () => {
  const [ delayFinished, setDelayFinished ] = useState(false);
  const refStageTop = React.createRef();


  useEffect(() => {
    const delay = () => {
      setTimeout(() => {
        setDelayFinished(true);
      }, 1100);
    }
    const resetToTop = () => {
      refStageTop.current.scrollIntoView({
            behaviour: 'auto',
            block: 'start',
            inline: 'start',
      });
    }
    delay();
    resetToTop();
  }, [refStageTop]);

  const handleReturnToTop = () => {
    refStageTop.current.scrollIntoView({
          behaviour: 'smooth',
          block: 'start',
          inline: 'start',
      });
  }


  return (
    <div className="page page--skills" ref={refStageTop}>
      <PageHeader pagename="Skills" />
      <Fade bottom cascade when={delayFinished}>

        <ul className="section">
          <li><h4 className="header-section">Development</h4></li>
          <li data-skill="Javascript (ES5+)">
            <img
              src={iconJs}
              className="icon-skill"
              alt="Javascript (ES5+)"
            />
          </li>
          <li data-skill="HTML5">
            <img
              src={iconHtml}
              className="icon-skill"
              alt="HTML5"
            />
          </li>
          <li data-skill="CSS3">
            <img
              src={iconCss}
              className="icon-skill"
              alt="CSS3"
            />
          </li>
          <li data-skill="SCSS">
            <img
              src={iconScss}
              className="icon-skill"
              alt="SCSS"
            />
          </li>
          <li data-skill="PostgreSQL">
            <img
              src={iconPsql}
              className="icon-skill"
              alt="PostgreSQL"
            />
          </li>
          <li data-skill="Heroku">
            <img
              src={iconHeroku}
              className="icon-skill"
              alt="Heroku"
            />
          </li>
          <li data-skill="Netlify">
            <img
              src={iconNetlify}
              className="icon-skill"
              alt="Netlify"
            />
          </li>
          <li data-skill="Firebase">
            <img
              src={iconFirebase}
              className="icon-skill"
              alt="Firebase"
            />
          </li>
          <li data-skill="Gatsby">
            <img
              src={iconGatsby}
              className="icon-skill"
              alt="GatsbyJS"
            />
          </li>
        </ul>

        <ul className="section">
          <li><h4 className="header-section">Frameworks, Libraries, Runtimes</h4></li>
          <li data-skill="ReactJS">
            <img
              src={iconReact}
              className="icon-skill react"
              alt="ReactJS"
            />
          </li>
          <li data-skill="React Redux">
            <img
              src={iconRedux}
              className="icon-skill"
              alt="React Redux"
            />
          </li>
          <li data-skill="React Router">
            <img
              src={iconRouter}
              className="icon-skill"
              alt="React Router"
            />
          </li>
          <li data-skill="ExpressJS">
            <img
              src={iconExpress}
              className="icon-skill expressjs"
              alt="ExpressJS"
            />
          </li>
          <li data-skill="NodeJS">
            <img
              src={iconNode}
              className="icon-skill"
              alt="NodeJS"
            />
          </li>
        </ul>

        <ul className="section">
          <li><h4 className="header-section">Tools</h4></li>
          <li data-skill="Git">
            <img
              src={iconGit}
              className="icon-skill"
              alt="Git"
            />
          </li>
          <li data-skill="Github">
            <img
              src={iconGithub}
              className="icon-skill github"
              alt="Github"
            />
          </li>
          <li data-skill="Jest">
            <img
              src={iconJest}
              className="icon-skill"
              alt="Jest"
            />
          </li>
          <li data-skill="Chrome DevTools">
            <img
              src={iconChromeDT}
              className="icon-skill"
              alt="Chrome DevTools"
            />
          </li>
          <li data-skill="Firefox Developer">
            <img
              src={iconFFDeveloper}
              className="icon-skill"
              alt="Firefox Developer"
            />
          </li>
          <li data-skill="VS Code">
            <img
              src={iconVSCode}
              className="icon-skill"
              alt="VS Code"
            />
          </li>
          <li data-skill="Npm">
            <img
              src={iconNpm}
              className="icon-skill"
              alt="Npm"
            />
          </li>
          <li data-skill="Postman">
            <img
              src={iconPostman}
              className="icon-skill"
              alt="Postman"
            />
          </li>
        </ul>

        <ul className="section">
          <li><h4 className="header-section">Design</h4></li>
          <li data-skill="Figma">
            <img
              src={iconFigma}
              className="icon-skill"
              alt="Figma"
            />
          </li>
          <li data-skill="Diagrams.net (Draw.io)">
            <img
              src={iconDrawio}
              className="icon-skill drawio"
              alt="Diagrams.net (Draw.io)"
            />
          </li>
          <li data-skill="Adobe XD">
            <img
              src={iconXD}
              className="icon-skill"
              alt="Adobe XD"
            />
          </li>
          <li data-skill="Adobe Photoshop">
            <img
              src={iconPhotoshop}
              className="icon-skill"
              alt="Adobe Photoshop"
            />
          </li>
        </ul>

        {/* <ul className="section">
          <li><h4 className="header-section">Create</h4></li>
          <li>Adobe Premiere Pro</li>
          <li data-skill="Adobe Premiere Pro">
            <img
              src={iconPremierePro}
              className="icon-skill"
              alt="Adobe Premiere Pro"
            />
          </li>
          <li data-skill="Adobe Lightroom">
            <img
              src={iconLightroom}
              className="icon-skill"
              alt="Adobe Lightroom"
            />
          </li>
          <li data-skill="Adobe Bridge">
            <img
              src={iconBridge}
              className="icon-skill"
              alt="Adobe Bridge"
            />
          </li>
          <li data-skill="Adobe InDesign">
            <img
              src={iconInDesign}
              className="icon-skill"
              alt="Adobe InDesign"
            />
          </li>
        </ul> */}

        <ul className="section">
          <li><h4 className="header-section">Productivity</h4></li>
          <li data-skill="Trello">
            <img
              src={iconTrello}
              className="icon-skill"
              alt="Trello"
            />
          </li>
          <li data-skill="Basecamp">
            <img
              src={iconBasecamp}
              className="icon-skill basecamp"
              alt="Basecamp"
            />
          </li>
        </ul>

        {/* <ul className="section">
          <li><h4 className="header-section">Methods</h4></li>
          <li>Git flow</li>
          <li>Pair programming</li>
          <li>Whiteboarding</li>
          <li>Wireframing</li>
        </ul> */}
        <Link
          to={() => false}
          className="link--topreturn"
          onClick={(e) => {
              handleReturnToTop();
          }}
        >
          Return to top
        </Link>

      </Fade>
    </div>
  );
}


export default SkillsPage;
