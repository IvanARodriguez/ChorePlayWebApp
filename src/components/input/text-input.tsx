import React from 'react';

interface TextInputProps {
	id: string;
	name: string;
	type: string;
	label: string;
	placeholder?: string;
	autoComplete?: string;
}

const TextInput: React.FC<TextInputProps> = ({
	id,
	name,
	type,
	label,
	placeholder = '',
	autoComplete = 'off',
}) => (
	<div className='relative'>
		<input
			autoComplete={autoComplete}
			id={id}
			name={name}
			type={type}
			className='peer placeholder-transparent h-10 w-full border-b-2 border-gray-300 text-gray-900 focus:outline-none focus:border-rose-600'
			placeholder={placeholder}
		/>
		<label
			htmlFor={id}
			className='absolute left-0 -top-3.5 text-gray-600 text-sm peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-2 transition-all peer-focus:-top-3.5 peer-focus:text-gray-600 peer-focus:text-sm'
		>
			{label}
		</label>
	</div>
);

export default TextInput;
