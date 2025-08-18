import Page from '../components/ui/Page/Page';
import Text from '../components/ui/Text/Text';
import './AboutPage.scss';

const AboutPage = () => {

  const technologies = {
    frontend: ['React', 'Redux / Redux Toolkit', 'TypeScript', 'JavaScript', 'React Router', 'HTML5', 'CSS3', 'SCSS', 'BEM'],
    testing: ['React Testing Library', 'Jest', 'Selenium'],
    tools: ['Git & Version Control', 'GitHub', 'NPM', 'Yarn', 'Ramda', 'Figma', 'Photoshop', 'LightRoom'],
    learning: ['Java']
  };

  return (
    <Page>
      <Page.Header />
      <Page.Content>
        <div className="about__intro">
          <Text size={24} family="monospace">Hi, my name is</Text>
          <Text as="h1" size={80} weight={900} color="var(--font-dark-colour)" className="about__name">Emily Bermudez</Text>
          <Text as="h2" size={42} family="questrial" className="about__role">
            and I build things for the web.
          </Text>
        </div>
        <div className="about__info">
          <div className="about__bio">
            <Text>
              <strong>I'm Emily, a front-end developer</strong> passionate about channeling my creativity into building innovative,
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
           <div className="about__technologies">
            { Object.entries(technologies).map(([key, value]) => (
              <div className="test">
                <Text as="h3" size={20} weight={600}>
                  {key.charAt(0).toUpperCase() + key.slice(1)}
                </Text>
                <ul className="about__technologies__list">
                  {value.map((tech, idx) =>
                    <li key={tech}>
                      <Text as="span">{`${tech}`}{idx === value.length - 1 ? '' : ','}</Text>
                    </li>)}
                </ul>
              </div>

            ))}
          </div>
        </div>
      </Page.Content>
    </Page>
  )
}

export default AboutPage;
