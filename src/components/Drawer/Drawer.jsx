import { useEffect, useState, useRef } from 'react';
import classNames from 'classnames';
import { faXmark, faArrowRight } from '@fortawesome/free-solid-svg-icons';

import Button from '../ui/Button/Button';
import Text from '../ui/Text/Text';
import Link from '../ui/Link/Link';
import './Drawer.scss';

const Drawer = ({ open, closeDrawer, project, image, video }) => {
  const { title, subtitle, description, languages, site, gitHub, year, embedVideo } = project;
  const dialogEl = useRef(null);
  const firstFocusableEl = useRef(null);
  const lastFocusableEl = useRef(null);
  const prevFocusedEl = useRef(null);
  const closeVideoEl = useRef(null);
  const videoEl = useRef(null);

  const [openState, setOpenState] = useState('closed');
  const [videoOpenState, setVideoOpenState] = useState('closed');
  const isExpanded = videoOpenState !== 'closed' && window.innerWidth >= 1050;
  const inlineVideo = window.innerWidth < 1050 && videoOpenState === 'open';
  const videoBtnText = isExpanded ? 'Close Demo' : inlineVideo ? 'Stop Demo' : 'View Demo'

  const drawerClasses = classNames('drawer', `drawer--${openState}`, `drawer--video-${videoOpenState}`, {
    'drawer--wide': isExpanded || inlineVideo
  });

  const handleAnimationEnd = () => {
    if (videoOpenState === 'closing') {
      lastFocusableEl.current.focus();
      setVideoOpenState('closed');
    } else if (videoOpenState === 'opening') {
      setVideoOpenState('open');
    }
    else if (openState === 'closing') {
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
      setVideoOpenState('closed');
      closeDrawer();
    } else if (e.key === 'Tab') {
      if (!e.shiftKey && document.activeElement === lastFocusableEl.current) {
        e.preventDefault();
        if (isExpanded) {
          closeVideoEl.current.focus();
        } else {
          firstFocusableEl.current.focus();
        }
      } else if (e.shiftKey && document.activeElement === firstFocusableEl.current) {
        e.preventDefault();
        if (isExpanded) {
          videoEl.current.focus();
        } else {
          lastFocusableEl.current.focus();
      }   
      } else if (e.shiftKey && document.activeElement === closeVideoEl.current) {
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
          setVideoOpenState('closed');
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
        setVideoOpenState('closed')
        closeDrawer();
        dialogEl.current.close();
        Promise.resolve().then(() => {
          prevFocusedEl.current.focus();
        })
      }
    }
  }, [open, openState, closeDrawer])


  const toggleDemo = () => {
    if (videoOpenState === 'open') {
      setVideoOpenState('closing');
    } else {
      setVideoOpenState('opening');
    }
  };

  return(
    <dialog ref={dialogEl}
            role="dialog"
            className={drawerClasses}
            onKeyDown={handleKeyDown}
            onAnimationEnd={handleAnimationEnd}
            aria-modal={true}
            aria-labelledby="drawer-title">
      {isExpanded && (
        <div className={`drawer__video-wrapper drawer__video-wrapper--${videoOpenState}`}>
          <div className="drawer__video-close">
            <Button ref={closeVideoEl} onClick={toggleDemo} icon={faArrowRight} label="hide video" />
          </div>
          <div className="drawer__video">
            <video ref={videoEl} controls poster={image} preload="metadata">
              <source src={video.webm} type="video/webm" />
              <source src={video.mp4} type="video/mp4" />
              Sorry, your browser does not support the video tag! You can download the video if you wish.
            </video>
          </div>
        </div>
      )}
      <header className="drawer__header">
        <Button ref={firstFocusableEl} className="drawer__button" onClick={closeDrawer} icon={faXmark} label="close drawer" />
        <Text as='h2' id="drawer-title" className="drawer__title" size={24} weight={500} color="var(--white)">{`${title} (${year.toString()})`}</Text>
        <Text as='h3' className="drawer__subtitle" weight={400} color="var(--white)">{subtitle}</Text>
      </header>

      {inlineVideo ? (
          <div className="drawer__video drawer__video--inline">
            <video ref={videoEl} controls poster={image} preload="metadata" autoPlay>
              <source src={video.webm} type="video/webm" />
              <source src={video.mp4} type="video/mp4" />
              Sorry, your browser does not support the video tag! You can download the video if you wish.
            </video>
          </div>
        ): (
          <div className={classNames('drawer__image', { expanded: window.innerWidth >= 1050 && embedVideo && videoOpenState !== 'closed' })}>
             <img src={image} alt={`screenshot of user interaction with project ${title}`}/>
          </div>
        )}
      <div className="drawer__content">
        <Text as='h3' className="drawer__title--h3" size={18} weight={500} color="var(--white)">About</Text>
        <Text weight={300} color="var(--white)">{description}</Text>
        <Text as='h3' className="drawer__title--h3" size={18} weight={500} color="var(--white)">Technologies</Text>
        <ul className="drawer__language-list">
          {languages.map((lang) => 
            <li className="drawer__language">
              <Text as='span' size={14} color="var(--font-colour-dark)">{lang}</Text>
            </li>
          )}
        </ul>
        <footer className="drawer__footer">
          { embedVideo ? (    
            <Button ref={lastFocusableEl} className="link--as-button" onClick={toggleDemo}>{videoBtnText}</Button>
          ) : (
            <>
              <Link href={site} external={true} type="button">WEBSITE</Link>
              <Link ref={lastFocusableEl} href={gitHub} external={true} type="button" >GITHUB</Link>
            </>
          )}
        </footer>
      </div>
    </dialog>
  )
}

export default Drawer;