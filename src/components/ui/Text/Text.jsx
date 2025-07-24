import classNames from "classnames";

const textFamilies = {
  'sans-serif': 'var(--font-family-sans-serif)',
  serif: 'var(--font-family-serif)',
  monospace: 'var(--font-family-monospace)',
  questrial: 'var(--font-family-questrial)'
}

const Text = ({as: Component = 'p', children, size = 16, color = 'white', className = null, family= 'sans-serif', weight='300'}) => {
  return (
    <Component className={classNames('text', family, className)}
               style= {{
                fontSize: `${size}px`,
                color: color,
                fontFamily: textFamilies[family],
                fontWeight: weight
               }}>
      {children}
    </Component>
  )
}

export default Text;