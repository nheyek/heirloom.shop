import { Button, Flex, Link, Stack } from '@chakra-ui/react';
import { CategoryGrid } from '@client/components/collections/CategoryGrid';
import { ListingGrid } from '@client/components/collections/ListingGrid';
import { AppError } from '@client/components/feedback/AppError';
import { SortFilterDrawer } from '@client/components/input/SortFilterDrawer';
import { CategoryBreadcrumb } from '@client/components/navigation/CategoryBreadcrumb';
import { SORT_FILTER_LABEL } from '@client/constants';
import { LISTING_SORT_LABELS } from '@client/domain/listingSort';
import { useApiClient } from '@client/hooks/useApiClient';
import { useListingView } from '@client/hooks/useListingView';
import { useMinDuration } from '@client/hooks/useMinDuration';
import { useCategories } from '@client/providers/CategoriesProvider';
import { callApi } from '@client/utils/apiUtils';
import {
	ListingCardData,
	ShopCardData,
} from '@heirloom/common/contract';
import { useEffect, useState } from 'react';
import { FaSliders } from 'react-icons/fa6';
import { useNavigate, useParams } from 'react-router-dom';

export const CategoryPage = () => {
	const navigate = useNavigate();
	const { id: idParam } = useParams<{ id: string }>();
	if (!idParam) {
		navigate('/');
	}
	const id = idParam!;

	const apiClient = useApiClient();

	const { getChildCategories, categoriesLoading, categoriesError } =
		useCategories();
	const subcategories = getChildCategories(id);

	const [sortFilterOpen, setSortFilterOpen] = useState(false);
	const [listings, setListings] = useState<ListingCardData[]>([]);
	const [shops, setShops] = useState<ShopCardData[]>([]);
	const [listingsLoading, setListingsLoading] = useState(true);
	const [listingsError, setListingsError] = useState<string | null>(
		null,
	);
	const listingView = useListingView(listings);

	const isLoading = useMinDuration(
		listingsLoading || categoriesLoading,
	);

	const loadListings = async () => {
		const result = await callApi(
			apiClient.categories.getListings({ params: { id } }),
		);
		if (result.error !== null) {
			setListingsError(result.error);
		} else {
			setListings(result.data.listings);
			setShops(result.data.shops);
		}

		setListingsLoading(false);
	};

	useEffect(() => {
		setListingsLoading(true);
		setListingsError(null);
		setListings([]);
		setShops([]);

		loadListings();
	}, [id]);

	if (categoriesError) {
		return (
			<AppError
				title={'Failed to load categories'}
				content={
					<>
						Click{' '}
						<Link
							onClick={() => navigate('/')}
							style={{
								textDecoration: 'underline',
							}}
						>
							here
						</Link>{' '}
						to return to the homepage.
					</>
				}
			/>
		);
	}

	return (
		<Stack
			pt={5}
			px={5}
			width="100%"
		>
			<Stack
				gap={10}
				alignSelf="center"
				maxW="100%"
			>
				<Stack gap={5}>
					<CategoryBreadcrumb
						categoryId={id}
						isLoading={isLoading}
					/>
					<CategoryGrid
						categories={subcategories}
						isLoading={isLoading}
					/>
				</Stack>

				{listingsError ? (
					<AppError title={listingsError} />
				) : (
					<ListingGrid
						center
						listings={listingView.listings}
						isLoading={
							isLoading || listingView.isApplying
						}
						header={
							<Flex>
								{(isLoading ||
									listingView.listings.length >
										0) && (
									<>
										<Button
											variant="subtle"
											size="lg"
											onClick={() =>
												setSortFilterOpen(
													true,
												)
											}
											w={{
												base: '100%',
												sm: 'fit-content',
											}}
										>
											<FaSliders />
											{SORT_FILTER_LABEL}
										</Button>
										<SortFilterDrawer
											options={
												LISTING_SORT_LABELS
											}
											value={
												listingView.sort.value
											}
											onChange={
												listingView.sort
													.onChange
											}
											priceFilter={
												listingView.price
											}
											open={sortFilterOpen}
											onOpenChange={
												setSortFilterOpen
											}
										/>
									</>
								)}
							</Flex>
						}
						shops={shops}
					/>
				)}
			</Stack>
		</Stack>
	);
};
