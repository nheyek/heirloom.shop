import { Breadcrumb, Link, Skeleton } from '@chakra-ui/react';
import { useCategories } from '@client/providers/CategoriesProvider';
import { getCategoryPath } from '@client/utils/categoryUtils';
import { Fragment } from 'react';
import { FaHouse } from 'react-icons/fa6';
import { Link as RouterLink } from 'react-router-dom';

type Props = {
	categoryId: string;
	isLoading?: boolean;
};

export const CategoryBreadcrumb = ({
	categoryId,
	isLoading,
}: Props) => {
	const { getCategory, getAncestorCategories } = useCategories();

	const category = getCategory(categoryId);
	const ancestors = getAncestorCategories(categoryId);

	if (isLoading) {
		return (
			<Skeleton
				width={300}
				height={8}
			/>
		);
	}

	if (!category) return null;

	return (
		<Breadcrumb.Root my={1}>
			<Breadcrumb.List
				fontSize={24}
				fontWeight={500}
				flexWrap="wrap"
				rowGap={2}
			>
				<Breadcrumb.Item>
					<Link asChild>
						<RouterLink to="/">
							<FaHouse />
						</RouterLink>
					</Link>
				</Breadcrumb.Item>
				<Breadcrumb.Separator />

				{ancestors.map((ancestor) => (
					<Fragment key={ancestor.id}>
						<Breadcrumb.Item whiteSpace="nowrap">
							<Link asChild>
								<RouterLink
									to={getCategoryPath(ancestor.id)}
								>
									{ancestor.title}
								</RouterLink>
							</Link>
						</Breadcrumb.Item>
						<Breadcrumb.Separator />
					</Fragment>
				))}

				<Breadcrumb.Item>
					<Breadcrumb.CurrentLink
						{...(ancestors.length && { fontWeight: 600 })}
						whiteSpace="nowrap"
					>
						{category.title}
					</Breadcrumb.CurrentLink>
				</Breadcrumb.Item>
			</Breadcrumb.List>
		</Breadcrumb.Root>
	);
};
