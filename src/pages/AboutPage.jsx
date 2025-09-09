import Page from '../components/ui/Page/Page';
import Text from '../components/ui/Text/Text';
import Link from '../components/ui/Link/Link'
import TechnologyGroup from '../components/TechnologyGroup/TechnologyGroup';
import { faReact, faW3c } from '@fortawesome/free-brands-svg-icons';
import { faBug, faLaptopCode,faCameraRetro, faHandshake, faDownload } from '@fortawesome/free-solid-svg-icons';
// import portrait from '../assets/portrait1.jpg';
import './AboutPage.scss';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const AboutPage = () => {
  return (
    <Page>
      <Page.Header/>
      <Page.Content title="let me introduce myself...">
        {/* <div className="about__img-container">
          <img className="about__img" src={portrait} alt="picture of Emily"/>
        </div> */}
        {/* <div className="about__info">
          <div className="about__bio">
            <Text size={26} weight={300} family="allura">I'm Emily, a front end developer </Text>
            <Text>
              <span className="about__name">I'm Emily, a front end developer</span> passionate about channeling my creativity into building innovative,
              accessible, and well-crafted interfaces that are not only visually appealing but also provide an exceptional
              and seamless user experience. My keen eye for detail and love for storytelling, cultivated in my previous
              career as a photographer, naturally transitioned into my love for web development and continuous learning.
            </Text>
            <Text>
              My work experience includes contributing to the building and maintenance of a React library of scalable UI
              components. Currently, I collaborate closely with designers and developers on a product team, leveraging these
              components throughout the Product Development Life Cycle to deliver significant advancements for a data
              visualization team.
            </Text>
            <Text>
              When I’m not coding, I love to run, score a few goals on the soccer pitch, and continue my quest for the
              best sushi in Toronto.
            </Text>
          </div>
        </div> */}
        <div className="about">
          <TechnologyGroup title="Creative Roots" icon={faCameraRetro}>
            <Text>
              An eye for detail and storytelling from my photography background led me into development            </Text>
          </TechnologyGroup>
          <TechnologyGroup title="Frontend Dev" icon={faReact}>
            <Text>
              Passionate about UI/UX. Over 3 years of dev experience in HTML, CSS / SASS, TypeScript,
              {' '}React and Redux.
            </Text>
          </TechnologyGroup>
          <TechnologyGroup title="Debugging Expert" icon={faBug}>
            <Text>
              Writing tests and catching bugs to ensure smooth releases with React Testing Library, Jest and Java.
            </Text>
          </TechnologyGroup>
          <TechnologyGroup title="Accessibility Champion" icon={faW3c}>
            <Text>
              Built and maintained an internal component library, ensuring all components met WCAG AA standards.
            </Text>
          </TechnologyGroup>
          <TechnologyGroup title="Continuous Learner" icon={faLaptopCode}>
            <Text>
              By tackling full-stack projects, I am learning Java by creating DTOs, writing functional tests, and updating data handled within several REST API calls.
            </Text>
          </TechnologyGroup>
          <TechnologyGroup title="Cross-Functional Collaborator" icon={faHandshake}>
            <Text>
              Collaboration with designers / devs / PMs to deliver full stack initiatives with React, Redux and Java
            </Text>
          </TechnologyGroup>
          <div className="about__call-to-action">
            <Text size={20}>
              If you'd like to find out a bit more about my experience, you can download my resume
            </Text>
            <Link className="about__download" type="button" href="/resume.pdf" download={true} label="download resume">
              <Text as="span">
                Download
              </Text>
              <FontAwesomeIcon icon={faDownload}/>
            </Link>
          </div>
        </div>
      </Page.Content>
    </Page>
  )
}

export default AboutPage;
