import type { JSX } from 'react';
import GoogleButton from '../components/button/google-button';
import PrimaryButton from '../components/button/primary-button';
import TextInput from '../components/input/text-input';
import AuthCard from '../components/layout/auth-card';

export default function Login(): JSX.Element {
	return (
		<AuthCard title='Login'>
			<div className='flex flex-col gap-4 mt-8 divide-gray-200'>
				<form className='flex flex-col gap-8'>
					<TextInput
						id='email'
						name='email'
						type='text'
						label='Email Address'
						placeholder='Email address'
					/>
					<TextInput
						id='password'
						name='password'
						type='password'
						label='Password'
						placeholder='Password'
					/>
					<PrimaryButton type='submit' label='Submit' />
				</form>
				<p className='text-center text-gray-600'>Or</p>
				<div className='w-full flex justify-center'>
					<GoogleButton redirectUrl='/dashboard' />
				</div>
			</div>
		</AuthCard>
	);
}
