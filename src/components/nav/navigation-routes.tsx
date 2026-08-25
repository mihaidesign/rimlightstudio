import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBook, faContactBook, faHouse } from '@fortawesome/free-solid-svg-icons';
import { Translation } from 'util/translationKeys';

export const navigationRoutes = [
  {
    title: Translation.Menu.home,
    path: '/',
    icon: <FontAwesomeIcon icon={faHouse} className="text-emerald-green" />,
  },
  {
    title: Translation.Menu.about,
    path: '/about',
    icon: <FontAwesomeIcon icon={faBook} className="text-emerald-green" />,
  },
  {
    title: Translation.Menu.portfolio,
    path: '/contact',
    icon: <FontAwesomeIcon icon={faContactBook} className="text-emerald-green" />,
  },
] as const;
