import React from 'react';
import BaseButton from '.';

interface PrimaryButtonProps {
	label: string;
	onClick?: () => void;
	type?: 'button' | 'submit';
}

const PrimaryButton: React.FC<PrimaryButtonProps> = ({
	label,
	onClick,
	type = 'button',
}) => (
	<BaseButton
		type={type}
		onClick={onClick}
		className='bg-cyan-500 text-white rounded-md px-4 py-2 hover:bg-cyan-600'
	>
		{label}
	</BaseButton>
);

export default PrimaryButton;
