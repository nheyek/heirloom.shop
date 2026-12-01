import { useAuth0 } from '@auth0/auth0-react';
import { Tabs, Text } from '@chakra-ui/react';
import { ListingGrid } from '@client/components/collections/ListingGrid';
import { ShopGrid } from '@client/components/collections/ShopGrid';
import { AppError } from '@client/components/feedback/AppError';
import {
	CLIENT_ROUTES,
	FavoritesTab,
	SIDEBAR_CARD_GRID_COLUMNS,
} from '@client/constants';
import { useApiClient } from '@client/hooks/useApiClient';
import { useMinDuration } from '@client/hooks/useMinDuration';
import { callApi } from '@client/utils/apiUtils';
import {
	ListingCardData,
	ShopCardData,
} from '@heirloom/common/contract';
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

export const FavoritesPage = () => {
	const {
		isAuthenticated,
		loginWithRedirect,
		isLoading: authIsLoading,
	} = useAuth0();
	const apiClient = useApiClient();
	const location = useLocation();
	const requestedTab = location.state as FavoritesTab | null;
	const [activeTab, setActiveTab] = useState<FavoritesTab>(
		requestedTab ?? FavoritesTab.Listings,
	);

	useEffect(() => {
		if (requestedTab) {
			setActiveTab(requestedTab);
		}
	}, [location.key]);

	const [listings, setListings] = useState<ListingCardData[]>([]);
	const [listingShops, setListingShops] = useState<ShopCardData[]>(
		[],
	);
	const [shops, setShops] = useState<ShopCardData[]>([]);
	const [dataLoading, setDataLoading] = useState<boolean>(true);
	const [error, setError] = useState<string | null>(null);
	const isLoading = useMinDuration(dataLoading);

	const loadFavorites = async () => {
		setDataLoading(true);
		setError(null);

		const [listingsResult, shopsResult] = await Promise.all([
			callApi(apiClient.me.getFavorites()),
			callApi(apiClient.me.getFavoriteShops()),
		]);

		if (
			listingsResult.error !== null ||
			shopsResult.error !== null
		) {
			setError('Failed to load favorites');
		} else {
			setListings(listingsResult.data.listings);
			setListingShops(listingsResult.data.shops);
			setShops(shopsResult.data);
		}
		setDataLoading(false);
	};

	useEffect(() => {
		if (!authIsLoading && !isAuthenticated) {
			loginWithRedirect({
				appState: { returnTo: `/${CLIENT_ROUTES.favorites}` },
			});
			return;
		}

		loadFavorites();
	}, [authIsLoading]);

	if (error) {
		return <AppError title={error} />;
	}

	return (
		<Tabs.Root
			value={activeTab}
			onValueChange={({ value }) =>
				setActiveTab(value as FavoritesTab)
			}
			variant="subtle"
			size="lg"
		>
			<Tabs.List>
				<Tabs.Trigger
					value={FavoritesTab.Listings}
					fontSize={20}
				>
					Listings
				</Tabs.Trigger>
				<Tabs.Trigger
					value={FavoritesTab.Shops}
					fontSize={20}
				>
					Shops
				</Tabs.Trigger>
			</Tabs.List>

			<Tabs.Content value={FavoritesTab.Shops}>
				{!isLoading && shops.length === 0 ? (
					<Text fontSize={20}>
						You haven't favorited any shops yet.
					</Text>
				) : (
					<ShopGrid
						shops={shops}
						isLoading={isLoading}
						columns={SIDEBAR_CARD_GRID_COLUMNS}
					/>
				)}
			</Tabs.Content>

			<Tabs.Content value={FavoritesTab.Listings}>
				{!isLoading && listings.length === 0 ? (
					<Text fontSize={20}>
						You haven't favorited any listings yet.
					</Text>
				) : (
					<ListingGrid
						listings={listings}
						isLoading={isLoading}
						columns={SIDEBAR_CARD_GRID_COLUMNS}
						shops={listingShops}
					/>
				)}
			</Tabs.Content>
		</Tabs.Root>
	);
};
