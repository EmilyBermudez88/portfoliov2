import classNames from "classnames";

const textFamilies = {
  'sans-serif': 'var(--font-family-sans-serif)',
  serif: 'var(--font-family-serif)',
  monospace: 'var(--font-family-monospace)',
  questrial: 'var(--font-family-questrial)',
  allura: 'var(--font-family-allura)',
}

const Text = ({as: Component = 'p', children, size = '16px', color = 'var(--font-colour)', className = null, family= 'sans-serif', weight='300', hidden}) => {
  return (
    <Component className={classNames('text', family, className)}
               aria-hidden={hidden}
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