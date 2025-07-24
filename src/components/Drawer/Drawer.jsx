import { useEffect, useState, useRef } from 'react';
import { faXmark } from '@fortawesome/free-solid-svg-icons';

import Button from '../ui/Button/Button';
import Text from '../ui/Text/Text';
import './Drawer.scss';

const Drawer = ({ open, closeDrawer, project, image }) => {
  const { title, subtitle, description, languages, site, gitHub } = project;
  const dialogEl = useRef(null);
  const firstFocusableEl = useRef(null);

  const [ openState, setOpenState ] = useState('closed');

  const handleAnimationEnd = () => {
    console.log('is this calling?');
    if (openState === 'closing') {
      setOpenState('closed');
      
      // closeDrawer(); // Only call after animation ends
    }
    else if (openState === 'opening') {
      setOpenState('open');
      firstFocusableEl.current?.focus();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape' && openState === 'open') {
      // setOpenState('closing');
      closeDrawer();
    }
  }


  useEffect(() => {
    if (open) {
      if (openState === 'closed') {
         dialogEl.current.showModal();
        setOpenState('opening');
      }
      // if (openState === 'closing') {
      //   console.log('CLOSED')
      //   setTimeout(() => {
      //     closeDrawer();
      //     dialogEl.current.close();
      //   },600)
        
      // }
    } 
    else {
      //THIS LOGIC IS BROKEN
      console.log('i guess its closed', open)
      if (openState === 'open') {
        setOpenState('closing');
      } else if (openState === 'closed') {
        console.log('IS THIS FUCKING CLOSING')
        closeDrawer();
        dialogEl.current.close();
      }
    }
  }, [open, openState])


  useEffect(() => {
    console.log(openState)
  }, [openState])
  return(
    <dialog ref={dialogEl}
            role="dialog"
            className={`drawer drawer--${openState}`}
            onKeyDown={handleKeyDown}
            onAnimationEnd={handleAnimationEnd}>
      <header className="drawer__header">
        <Button ref={firstFocusableEl} className="drawer__button" onClick={closeDrawer} icon={faXmark}/>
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