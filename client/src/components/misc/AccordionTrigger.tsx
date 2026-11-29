import { Accordion } from '@chakra-ui/react';
import { SubHeading } from '@client/components/textDisplay/SubHeading';
import { ReactNode } from 'react';
import { FaCaretDown } from 'react-icons/fa6';

type Props = Accordion.ItemTriggerProps & {
	title: ReactNode;
};

export const AccordionTrigger = ({ title, ...props }: Props) => (
	<Accordion.ItemTrigger {...props}>
		<SubHeading
			size="xl"
			flex={1}
		>
			{title}
		</SubHeading>
		<Accordion.ItemIndicator color="black">
			<FaCaretDown />
		</Accordion.ItemIndicator>
	</Accordion.ItemTrigger>
);
