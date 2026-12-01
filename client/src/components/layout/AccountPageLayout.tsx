import { CLIENT_ROUTES } from '@client/constants';
import { FaHeart } from 'react-icons/fa';
import { FaScroll } from 'react-icons/fa6';
import { NavPageLayout, SidebarNavItem } from './NavPageLayout';

const NAV_ITEMS: SidebarNavItem[] = [
	{
		label: 'Favorites',
		title: 'Favorites',
		icon: FaHeart,
		route: CLIENT_ROUTES.favorites,
		children: [
			{ path: CLIENT_ROUTES.listings, label: 'Listings' },
			{ path: CLIENT_ROUTES.shops, label: 'Shops' },
		],
	},
	{
		label: 'Orders',
		title: 'Your Orders',
		icon: FaScroll,
		route: CLIENT_ROUTES.orders,
	},
];

export const AccountPageLayout = () => (
	<NavPageLayout navItems={NAV_ITEMS} />
);
