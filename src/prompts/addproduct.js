import inquirer from 'inquirer';
import { Client } from 'pg';
import { QUERY } from '../query.js';

export const addProductPrompt = async (password) => {
	const client = new Client({
		user: 'postgres',
		password: password,
		host: '127.0.0.1',
		port: 5432,
		database: 'store_db',
	});

	const getItems = await inquirer.prompt([
		{
			type: 'input',
			name: 'name',
			message: 'Enter a product name:',
		},
		{
			type: 'input',
			name: 'category',
			message: 'Enter a category for the product:',
		},
		{
			type: 'input',
			name: 'price',
			message: 'Enter a price for the product:',
		},
		{
			type: 'input',
			name: 'quantity',
			message: 'Enter a quantity for the product:',
		},
		{
			type: 'input',
			name: 'supplier',
			message: 'Enter a supplier for the product:',
			validate: async (input) => {
				// TODO: implement the input of the data given by user and then fix the issue with client not ending
				try {
					await client.connect();
					const query = await client.query(
						`SELECT * FROM suppliers;`,
					);

					const suppliers = query.rows;

					const suppliername = suppliers.find((supplier) => {
						if (supplier.name === input) return true;
					});
					if (!suppliername) {
						await client.end();
						return 'Thats not a valid supplier';
					}
					await client.end();
				} catch (error) {
					console.error(error);
				}
				return true;
			},
		},
	]);
};
