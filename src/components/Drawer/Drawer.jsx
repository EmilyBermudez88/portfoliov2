import { useEffect, useState, useRef } from 'react';
import { faXmark } from '@fortawesome/free-solid-svg-icons';

import Button from '../ui/Button/Button';
import Text from '../ui/Text/Text';
import Link from '../ui/Link/Link';
import './Drawer.scss';

const Drawer = ({ open, closeDrawer, project, image }) => {
  const { title, subtitle, description, languages, site, gitHub, note } = project;
  const dialogEl = useRef(null);
  const firstFocusableEl = useRef(null);
  const lastFocusableEl = useRef(null);
  const prevFocusedEl = useRef(null);

  const [ openState, setOpenState ] = useState('closed');

  const handleAnimationEnd = () => {
    if (openState === 'closing') {
      setOpenState('closed');
    }
    else if (openState === 'opening') {
      setOpenState('open');
      firstFocusableEl.current?.focus();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape' && openState === 'open') {
      e.preventDefault();
      closeDrawer();
    } else if (e.key === 'Tab') {
      if (!e.shiftKey && document.activeElement === lastFocusableEl.current) {
        e.preventDefault();
        firstFocusableEl.current.focus();
      } else if (e.shiftKey && document.activeElement === firstFocusableEl.current) {
        e.preventDefault();
        lastFocusableEl.current.focus();
      }
    }
  }

  useEffect(() => {
    if (open) {
      if (openState === 'closed') {
        prevFocusedEl.current = document.activeElement;
        dialogEl.current.showModal();
        setOpenState('opening');
      }

      const checkClickTarget = (e) => {
        const openedDrawer = document.querySelector('.drawer--open');
        if (e.target === openedDrawer) {
          closeDrawer();
        }
      } 

      setTimeout(() => {
        document.addEventListener('click', checkClickTarget);
      }, 400);
      
      return (
        document.removeEventListener('click', checkClickTarget)
      );
    } 
    else {
      if (openState === 'open') {
        setOpenState('closing');
      } else if (openState === 'closed') {
        closeDrawer();
        dialogEl.current.close();
        Promise.resolve().then(() => {
          prevFocusedEl.current.focus();
        })
      }
    }
  }, [open, openState, closeDrawer])

  return(
    <dialog ref={dialogEl}
            role="dialog"
            className={`drawer drawer--${openState}`}
            onKeyDown={handleKeyDown}
            onAnimationEnd={handleAnimationEnd}
            aria-modal={true}
            aria-labelledby="drawer-title">
      <header className="drawer__header">
        <Button ref={firstFocusableEl} className="drawer__button" onClick={closeDrawer} icon={faXmark} label="close drawer" />
        <Text as='h2' id="drawer-title" className="drawer__title" size={24} weight={500} color="var(--white)">{title}</Text>
        <Text as='h3' className="drawer__subtitle" weight={400} color="var(--white)">{subtitle}</Text>
      </header>
      <div className="drawer__content">
        <img className="drawer__image" src={image} alt={`screenshot of user interaction with project ${title}`}/>
        <Text as='h3' className="drawer__title--h3" size={18} weight={500} color="var(--white)">About</Text>
        <Text color="var(--white)">{description}</Text>
        {note && <Text className="drawer__note" color="var(--font-disabled-colour)" weight={200}>{note}</Text>}
        <Text as='h3' className="drawer__title--h3" size={18} weight={500} color="var(--white)">Technologies</Text>
        <ul className="drawer__language-list">
          {languages.map((lang) => 
            <li className="drawer__language">
              <Text as='span' size={14} color="var(--font-colour-dark)">{lang}</Text>
            </li>
          )}
        </ul>
        <footer className="drawer__footer">
          <Link href={site} external={true} type="button">WEBSITE</Link>
          <Link ref={lastFocusableEl} href={gitHub} external={true} type="button" >GITHUB</Link>
        </footer>
      </div>
    </dialog>
  )
}

export default Drawer;