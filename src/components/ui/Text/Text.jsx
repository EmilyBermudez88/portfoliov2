import classNames from "classnames";

const textFamilies = {
  'sans-serif': 'var(--font-family-sans-serif)',
  serif: 'var(--font-family-serif)',
  monospace: 'var(--font-family-monospace)',
  questrial: 'var(--font-family-questrial)'
}

const Text = ({as: Component = 'p', children, size = '16px', color = 'var(--font-colour)', className = null, family= 'sans-serif', weight='300'}) => {
  return (
    <Component className={classNames('text', family, className)}
               style= {{
                fontSize: size,
                color: color,
                fontFamily: textFamilies[family],
                fontWeight: weight
               }}>
      {children}
    </Component>
  )
}

export default Text;