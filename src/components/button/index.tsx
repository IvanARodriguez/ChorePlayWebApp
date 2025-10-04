import React, { type ButtonHTMLAttributes } from 'react';

interface BaseButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	className?: string;
}

const BaseButton: React.FC<BaseButtonProps> = ({
	className = '',
	children,
	...props
}) => {
	return (
		<button
			type='button'
			className={
				'px-4 py-2 rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 ' +
				className
			}
			{...props}
		>
			{children}
		</button>
	);
};

export default BaseButton;
