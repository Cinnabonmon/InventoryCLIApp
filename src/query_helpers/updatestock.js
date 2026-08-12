import { Client } from 'pg';
import inquirer from 'inquirer';

const queryProducts = async (password) => {
	const client = new Client({
		user: 'postgres',
		password,
		host: '127.0.0.1',
		port: 5432,
		database: 'store_db',
	});

	try {
		await client.connect();
		const query = await client.query(`SELECT * FROM inventory;`);
		return query.rows.map((row) => row.name);
	} catch (err) {
		console.log(err);
	} finally {
		client.end();
	}
};

export const restockProduct = async (password) => {
	const { name, quantity } = await inquirer.prompt([
		{
			type: 'input',
			name: 'name',
			message: 'Enter the product you want to restock:',
			validate: async (input) => {
				const products = await queryProducts(password);
				return products.includes(input) ? true : (
						'Product does not exsist'
					);
			},
			theme: {
				validationFailureMode: 'clear',
			},
		},
		{
			type: 'input',
			name: 'quantity',
			message: 'Enter the amount thats being restocked:',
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
		const query = await client.query(
			`UPDATE inventory SET quantity = $1 WHERE name LIKE
      $2;`,
			[quantity, `%${name}%`],
		);
	} catch (error) {
		console.log(error);
	} finally {
		await client.end();
	}
};
