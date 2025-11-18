import React, { FC } from 'react';
import { Container } from '@mantine/core';

interface WidthContainerProps {
	size?: string | number;
	fluid?: boolean;
	className?: string;
	children: React.ReactNode;
	withPadding?: boolean;
}

export const WidthContainer: FC<WidthContainerProps> = ({
	children,
	size = 'xl',
	fluid = false,
	className,
	withPadding = false,
}) => {
	return (
		<Container
			size={size}
			fluid={fluid}
			className={className}
			px='xl'
			w='100%'
			style={{
				paddingTop: withPadding ? '2rem' : undefined,
				paddingBottom: withPadding ? '2rem' : undefined,
			}}>
			{children}
		</Container>
	);
};

export default WidthContainer;
