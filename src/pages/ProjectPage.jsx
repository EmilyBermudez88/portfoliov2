import { useState } from 'react';
import Page from "../components/ui/Page/Page";
import ProjectItem from "../components/ProjectItem/ProjectItem";
import Drawer from "../components/Drawer/Drawer";
import { projectDataSet } from '../utils/projectDataSet';

import gameHome from '../assets/project-game-night.png';
import poemHome from '../assets/project-haikus-highway.png';
import misfiresHome from '../assets/project-misfires.png';
import weatherHome from '../assets/project-weather-to-run.png';
import gameUsed from '../assets/project-used-game.png';
import poemUsed from '../assets/project-used-poem.png';
import misfiresUsed from '../assets/project-used-misfires.png';
import weatherUsed from '../assets/project-used-weather.png';

import './ProjectPage.scss';

const ProjectPage = () => {
  const imageMap = {
    game: { home: gameHome, used: gameUsed },
    poem: { home: poemHome, used: poemUsed },
    misfires: { home: misfiresHome, used: misfiresUsed },
    weather: { home: weatherHome, used: weatherUsed }
  }

  const [openDrawer, setOpenDrawer] = useState(false);
  const [selectedProject, setSelectedProject] = useState({});
  const selectionMade = Object.keys(selectedProject).length > 0;


  // Open drawer and track which project/button
  const openDrawerWithProject = (projectName) => {
    setSelectedProject(projectDataSet.find((project) => project.title === projectName));
    setOpenDrawer(true);
  };

  return (
    <>
      <Page>
        <Page.Header />
        <Page.Content title={'projects'}>
          <div className="project-page__list">
            {projectDataSet.map((project, idx) => (
              <ProjectItem
                key={idx}
                projectName={project.title}
                widthModifier={project.width}
                image={imageMap[project.image].home}
                openDrawerWithProject={openDrawerWithProject}
              />
            ))}
          </div>
        </Page.Content>
      </Page>
      {selectionMade && (
        <Drawer
          open={openDrawer}
          closeDrawer={() => setOpenDrawer(false)}
          project={selectedProject}
          image={imageMap[selectedProject.image]?.used}
        />
      )}
    </>
  );
};

export default ProjectPage;