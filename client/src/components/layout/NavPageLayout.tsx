import {
	Box,
	Button,
	HStack,
	Icon,
	Link,
	Menu,
	Portal,
	Span,
	Stack,
	Text,
} from '@chakra-ui/react';
import {
	NavMenuContent,
	NavMenuItem,
} from '@client/components/misc/NavMenu';
import { MultiLineHeading } from '@client/components/textDisplay/MultiLineHeading';
import {
	MENU_CONTENT_PADDING_Y,
	NAVBAR_HEIGHT,
} from '@client/constants';
import { SIDEBAR_WIDTH } from '@client/theme';
import { IconType } from 'react-icons';
import { FaChevronDown } from 'react-icons/fa6';
import {
	Outlet,
	Link as RouterLink,
	useLocation,
	useNavigate,
} from 'react-router-dom';

export type SidebarNavChild = {
	path: string;
	label: string;
};

export type SidebarNavItem = {
	label: string;
	title: string;
	icon: IconType;
	route: string;
	children?: SidebarNavChild[];
};

type SidebarProps = {
	navItems: SidebarNavItem[];
};

const Sidebar = ({ navItems }: SidebarProps) => {
	const { pathname } = useLocation();

	return (
		<Stack
			gap={2}
			p={3}
			w={SIDEBAR_WIDTH}
			display={{ base: 'none', md: 'flex' }}
			position="sticky"
			alignSelf="flex-start"
			top={NAVBAR_HEIGHT}
			overflowY="auto"
		>
			{navItems.map(({ label, icon: Icon, route }) => {
				const isActive = pathname.startsWith(`/${route}`);
				return (
					<RouterLink
						to={`/${route}`}
						style={{ display: 'block' }}
						key={route}
					>
						<HStack
							gap={3}
							px={4}
							py={3}
							borderRadius="md"
							bg={isActive ? 'gray.100' : 'transparent'}
							_hover={{
								bg: isActive ? 'gray.100' : 'gray.50',
							}}
							transition="background 0.15s"
							fontSize={20}
							fontWeight={isActive ? 500 : 400}
							color={isActive ? 'black' : 'gray.700'}
						>
							<Box
								fontSize={20}
								flexShrink={0}
							>
								<Icon />
							</Box>
							<Text>{label}</Text>
						</HStack>
					</RouterLink>
				);
			})}
		</Stack>
	);
};

type ActiveNavMatch = {
	navItem: SidebarNavItem;
	subLabel: string | null;
};

const getActiveNavMatch = (
	navItems: SidebarNavItem[],
	pathname: string,
): ActiveNavMatch | null => {
	const exactMatch = navItems.find(
		({ route }) => pathname === `/${route}`,
	);
	if (exactMatch) return { navItem: exactMatch, subLabel: null };

	const parentMatch = navItems.find(({ route }) =>
		pathname.startsWith(`/${route}/`),
	);
	if (parentMatch) {
		const subId = pathname.slice(`/${parentMatch.route}/`.length);
		const subLabel =
			parentMatch.children?.find(({ path }) =>
				path.startsWith(':') ? true : path === subId,
			)?.label ?? subId;
		return { navItem: parentMatch, subLabel };
	}

	return null;
};

type MobileNavProps = {
	navItems: SidebarNavItem[];
};

const MobileNav = ({ navItems }: MobileNavProps) => {
	const { pathname } = useLocation();
	const navigate = useNavigate();

	const match = getActiveNavMatch(navItems, pathname);

	return (
		<Box display={{ base: 'block', sm: 'none' }}>
			<Menu.Root
				onSelect={(details) => navigate(`/${details.value}`)}
				positioning={{ sameWidth: true }}
			>
				<Menu.Trigger asChild>
					<Button
						variant="subtle"
						borderRadius="md"
						justifyContent="space-between"
						fontSize={20}
						w="100%"
						px={5}
						h={14}
					>
						<HStack gap={4}>
							{match && (
								<Box
									fontSize={20}
									flexShrink={0}
								>
									<match.navItem.icon />
								</Box>
							)}

							<HStack gap={2}>
								<Span>{match?.navItem.label}</Span>

								{match?.subLabel != null && (
									<>
										{'/'}
										<Span fontWeight={400}>
											{match.subLabel}
										</Span>
									</>
								)}
							</HStack>
						</HStack>
						<Icon
							as={FaChevronDown}
							h={4}
							w={4}
						/>
					</Button>
				</Menu.Trigger>
				<Portal>
					<Menu.Positioner>
						<NavMenuContent py={MENU_CONTENT_PADDING_Y}>
							{navItems.map(
								({ label, icon: Icon, route }) => (
									<NavMenuItem
										key={route}
										value={route}
									>
										<Box
											fontSize={20}
											flexShrink={0}
										>
											<Icon />
										</Box>
										<Text>{label}</Text>
									</NavMenuItem>
								),
							)}
						</NavMenuContent>
					</Menu.Positioner>
				</Portal>
			</Menu.Root>
		</Box>
	);
};

type PageHeadingProps = {
	navItems: SidebarNavItem[];
};

const PageHeading = ({ navItems }: PageHeadingProps) => {
	const { pathname } = useLocation();

	const match = getActiveNavMatch(navItems, pathname);
	if (!match) return null;

	if (match.subLabel === null) {
		return (
			<MultiLineHeading size="xl">
				{match.navItem.title}
			</MultiLineHeading>
		);
	}

	return (
		<MultiLineHeading size="xl">
			<Link
				asChild
				fontWeight={400}
			>
				<RouterLink to={`/${match.navItem.route}`}>
					{match.navItem.label}
				</RouterLink>
			</Link>
			<Span
				fontWeight={400}
				mx={2}
			>
				/
			</Span>
			<Span fontWeight={500}>{match.subLabel}</Span>
		</MultiLineHeading>
	);
};

type PageLayoutProps = {
	navItems: SidebarNavItem[];
};

export const NavPageLayout = ({ navItems }: PageLayoutProps) => (
	<HStack
		alignItems="stretch"
		gap={0}
		minHeight="100%"
	>
		<Sidebar navItems={navItems} />
		<Box
			flex={1}
			minW={0}
			pt={5}
		>
			<Stack
				px={5}
				gap={5}
				w="100%"
			>
				<MobileNav navItems={navItems} />
				<Box display={{ base: 'none', sm: 'block' }}>
					<PageHeading navItems={navItems} />
				</Box>
				<Outlet />
			</Stack>
		</Box>
	</HStack>
);
