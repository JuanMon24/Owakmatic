import { HomeIcon } from '../atoms/HomeIcon'
import { LinkButton } from '../atoms/LinkButton'

export const HomeButton = ({
  href = '/toolbox/',
  title = 'Ir al inicio',
  className = '',
  ...props
}) => (
  <LinkButton
    href={href}
    title={title}
    className={`home-button ${className}`}
    {...props}
  >
    <HomeIcon className='home-icon' />
  </LinkButton>
)
