import { useEffect, useRef } from 'react';
import Button from '../ui/Button/Button';
import Text from '../ui/Text/Text';
import './Drawer.scss';

const Drawer = ({ open, closeDrawer, project, image }) => {
  const { title, subtitle, description, languages, site, gitHub } = project;
  console.log(title, description, languages, site, gitHub)
  const dialogEl = useRef(null);
  useEffect(() => {
    if (open) {
      dialogEl.current.showModal();
    } else {
      dialogEl.current.close();
    }
  }, [open])

  return(
    <dialog ref={dialogEl} role="dialog" className="drawer">
      <header className="drawer__header">
        <Button className="drawer__button" onClick={closeDrawer}>X</Button>
        <Text as='h2' className="drawer__title" size={24} weight={500}>{title}</Text>
        <Text as='h3' className="drawer__subtitle" weight={400}>{subtitle}</Text>
      </header>
      <div className="drawer__content">
        <img className="drawer__image" src={image} alt={`technology displaying home screen of ${title}`}/>
         <Text as='h3' className="drawer__title--h3" size={18} weight={500}>About</Text>
         <Text>{description}</Text>
        <Text as='h3' className="drawer__title--h3" size={18} weight={500}>Technologies</Text>
        <ul className="drawer__language-list">
          {languages.map((lang) => 
            <li className="drawer__language">
              <Text as='span' size={14}>{lang}</Text>
            </li>
          )}
        </ul>
        <Text as='h3' className="drawer__title--h3" size={18} weight={500}>Website</Text>
        <Text>{site}</Text>
        <Text as='h3' className="drawer__title--h3" size={18} weight={500}>GitHub</Text>
        <Text>{gitHub}</Text>
      </div>
    </dialog>
  )
}

export default Drawer;