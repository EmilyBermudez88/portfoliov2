import classnames from 'classnames';
import Text from '../ui/Text/Text';
import Button from '../ui/Button/Button';
import './ProjectItem.scss';

const ProjectItem = ({ image, projectName, openDrawerWithProject, widthModifier }) => {
  const widthClassNames = classnames({
    narrow: widthModifier === 'narrow',
    wide: widthModifier === 'wide'
  });

  return (
    <section className={`project ${widthClassNames}`}>
      <img className={`project__image ${widthClassNames}`} src={image} alt={`technology displaying home screen of ${projectName}`}/>
      <div className="overlay">
        <Text as='h2' className="project__title" size={24} weight={500} color="var(--font-light-colour)">{projectName}</Text>
        <Button
          className="project__button"
          onClick={() => openDrawerWithProject(projectName)}
        >
          <Text as="span" family="questrial">FIND OUT MORE</Text>
        </Button>
      </div>
    </section>
  );
}

export default ProjectItem;