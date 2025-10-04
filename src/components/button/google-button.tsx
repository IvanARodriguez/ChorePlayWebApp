import React from 'react';
import { BACKEND_HOST } from '../../utils/constants';
import BaseButton from '.';
import GoogleLogoIcon from '../icons/google-logo-icon';

interface GoogleButtonProps {
	redirectUrl?: string;
}

const GoogleButton: React.FC<GoogleButtonProps> = ({
	redirectUrl = '/dashboard',
}) => {
	const handleClick = () => {
		window.location.href = `${BACKEND_HOST}/api/auth/google/login?redirectUrl=${redirectUrl}`;
	};

	return (
		<BaseButton
			type='button'
			onClick={handleClick}
			className='flex items-center cursor-pointer bg-white border border-gray-300 rounded-lg shadow-md px-6 py-2 text-sm font-medium text-gray-800 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500'
		>
			<GoogleLogoIcon />
			<span>Continue with Google</span>
		</BaseButton>
	);
};

export default GoogleButton;
