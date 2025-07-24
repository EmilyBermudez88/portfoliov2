import classnames from "classnames";
import './Button.scss';

const Button = ({ onClick, children, className}) => {
  return(
    <button className={classnames("button", className)} onClick={onClick}>
      {children}
    </button>
  )
}

export default Button;