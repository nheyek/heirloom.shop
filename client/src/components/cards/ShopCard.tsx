import {
	Card,
	HStack,
	IconButton,
	Link,
	Text,
} from '@chakra-ui/react';
import { CARD_TITLE_PROPS } from '@client/components/cards/ListingCard';
import { CountryFlagIcon } from '@client/components/icons/CountryFlagIcon';
import { AppImage } from '@client/components/imageDisplay/AppImage';
import { ImagePlaceholder } from '@client/components/imageDisplay/ImagePlaceholder';
import { SubHeading } from '@client/components/textDisplay/SubHeading';
import {
	CARD_WIDTH,
	CLIENT_ROUTES,
	CountryCode,
} from '@client/constants';
import { useFavorites } from '@client/providers/FavoritesProvider';
import { shopProfileImageUrl } from '@client/utils/imageUtils';
import { ImageVariant } from '@heirloom/common/constants';
import { ShopCardData } from '@heirloom/common/contract';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { Link as RouterLink } from 'react-router-dom';

export const ShopCard = (props: ShopCardData) => {
	const shopUrl = `/${CLIENT_ROUTES.shop}/${props.shortId}`;
	const { isFavoritedShop, toggleFavoriteShop } = useFavorites();

	return (
		<Card.Root
			variant="elevated"
			width={CARD_WIDTH}
		>
			<RouterLink to={shopUrl}>
				{props.profileImageUuid ? (
					<AppImage
						imageProps={{
							src: shopProfileImageUrl(
								props.profileImageUuid,
								ImageVariant.SMALL,
							),
							cursor: 'button',
						}}
						fallbackSrc={shopProfileImageUrl(
							props.profileImageUuid,
							ImageVariant.FULL,
						)}
					/>
				) : (
					<ImagePlaceholder />
				)}
			</RouterLink>
			<Card.Body
				p={3}
				gap={1}
			>
				<RouterLink to={shopUrl}>
					<Link asChild>
						<Text
							{...CARD_TITLE_PROPS}
							truncate
							display="block"
						>
							{props.title}
						</Text>
					</Link>
				</RouterLink>
				<SubHeading
					size="md"
					truncate
				>
					{props.classification}
				</SubHeading>

				<HStack gap={2}>
					<CountryFlagIcon
						countryCode={
							props.countryCode as CountryCode | null
						}
						size={20}
					/>
					<Text
						fontSize={20}
						truncate
						flex={1}
						marginRight={10}
					>
						{props.location}
					</Text>
				</HStack>
				<IconButton
					position="absolute"
					bottom={2}
					right={2}
					variant="ghost"
					size="lg"
					color={
						isFavoritedShop(props.shortId)
							? 'red.600'
							: undefined
					}
					onClick={(e) => {
						e.preventDefault();
						toggleFavoriteShop(props);
					}}
				>
					{isFavoritedShop(props.shortId) ? (
						<FaHeart />
					) : (
						<FaRegHeart />
					)}
				</IconButton>
			</Card.Body>
		</Card.Root>
	);
};
