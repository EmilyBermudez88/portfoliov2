import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Text from '../ui/Text/Text';
import "./TechnologyGroup.scss";

const TechnologyGroup = ({ title, icon, children}) => {
  return (
    <div className="technology">
      <div className="technology__header">
        <FontAwesomeIcon className="technology__icon" icon={icon}/>
        <Text as="h2" size={28} weight={800} family="questrial" color="var(--font-dark-colour)">{title}</Text>
      </div>
      <div className="technology__content">
        <Text color="rgb(150, 150, 150)" hidden={true}>{'<h4>'}</Text>
        <div className="technology__description">
          {children}
        </div>
        <Text color="rgb(150, 150, 150)" hidden={true}>{'</h4>'}</Text>
        </div>
    </div>
  )
}

export default TechnologyGroup;
