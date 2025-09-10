import { forwardRef } from 'react';
import classnames from "classnames";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import './Button.scss';

const Button = forwardRef(({ onClick, children, className, icon, label }, ref) => {
  const iconOnly = !!icon;
  const buttonClassNames = classnames('button', className, {
    "button--icon": !!icon
  })

  return(
    <button ref={ref} className={buttonClassNames} onClick={onClick} aria-label={label}>
      {iconOnly ? (
        <FontAwesomeIcon icon={icon} />
      ):
        children
      }
    </button>
  )
});

export default Button;