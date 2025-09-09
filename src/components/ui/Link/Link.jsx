import { forwardRef } from 'react';
import classnames from 'classnames';
import './Link.scss';

const Link = forwardRef(({ href, external, className, children, type, label, download }, ref) => {
  const classNames = classnames('link', className, {
    'link--as-button button': type === 'button'
  });
  return (
    <>
      {download ? (
        <a ref={ref}
          className={classNames}
          href={href}
          aria-label={label}
          download
        >
        {children}
      </a>
      ) : (
        <a ref={ref}
          className={classNames}
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          aria-label={label}
        >
          {children}
        </a>
      )}
    </>
  )
});

export default Link;