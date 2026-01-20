import { useState } from 'react';
import Page from "../components/ui/Page/Page";
import ProjectItem from "../components/ProjectItem/ProjectItem";
import Drawer from "../components/Drawer/Drawer";
import { projectDataSet } from '../utils/projectDataSet';

import poemHome from '../assets/project-haikus-highway.png';
import misfiresHome from '../assets/project-misfires.png';
import weatherHome from '../assets/project-weather-to-run.png';
import poemUsed from '../assets/project-used-poem.png';
import misfiresUsed from '../assets/project-used-misfires.png';
import weatherUsed from '../assets/project-used-weather.png';
import filtersmp4 from '../assets/filtersCropped.mp4';
import filterswebm from '../assets/filtersCropped.webm';
import filtersHome from '../assets/filters.png';
import filterUsed from '../assets/filters-poster.png';

import './ProjectPage.scss';

const ProjectPage = () => {
  const imageMap = {
    poem: { home: poemHome, used: poemUsed },
    misfires: { home: misfiresHome, used: misfiresUsed },
    weather: { home: weatherHome, used: weatherUsed },
    filters: { home: filtersHome, used: filterUsed }
  }
  const videoMap = {
    mp4: filtersmp4,
    webm: filterswebm,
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
        <Page.Content title="projects">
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
          video={selectedProject.embedVideo ? videoMap : undefined}
        />
      )}
    </>
  );
};

export default ProjectPage;