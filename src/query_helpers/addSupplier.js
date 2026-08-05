import { Client } from 'pg';
import inquirer from 'inquirer';

export const addSupplierPrompt = async (password) => {
	const { name, email, phone } = await inquirer.prompt([
		{
			type: 'input',
			name: 'name',
			message: 'Enter a supplier name:',
		},
		{
			type: 'input',
			name: 'email',
			message: 'Enter a email for the supplier',
		},
		{
			type: 'input',
			name: 'phone',
			message: 'Enter a phone number for the supplier',
		},
	]);

	const client = new Client({
		user: 'postgres',
		password,
		host: '127.0.0.1',
		port: 5432,
		database: 'store_db',
	});

	try {
		await client.connect();

		await client.query(
			`INSERT INTO suppliers(name, email, phone)
			 VALUES ($1, $2, $3);`,
			[name, email, phone],
		);
		console.log(`Successfully added ${name} as a new supplier`);
	} catch (err) {
		console.error(err);
	} finally {
		await client.end().catch((err) => console.error(err));
	}
};
