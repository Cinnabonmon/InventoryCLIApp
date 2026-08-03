import inquirer from 'inquirer';
import { Client } from 'pg';

const getSupplierNames = async (password) => {
	const client = new Client({
		user: 'postgres',
		password,
		host: '127.0.0.1',
		port: 5432,
		database: 'store_db',
	});

	try {
		await client.connect();
		const result = await client.query('SELECT name FROM suppliers;');
		return result.rows.map((row) => row.name);
	} finally {
		await client.end().catch(() => {});
	}
};

export const addProductPrompt = async (password) => {
	const { name, category, price, quantity, supplier } = await inquirer.prompt(
		[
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
					const supplierNames = await getSupplierNames(password);
					return supplierNames.includes(input) ? true : (
							'Thats not a valid supplier'
						);
				},
				theme: {
					validationFailureMode: 'clear',
				},
			},
		],
	);

	const client = new Client({
		user: 'postgres',
		password,
		host: '127.0.0.1',
		port: 5432,
		database: 'store_db',
	});

	try {
		await client.connect();
		const supplierResult = await client.query(
			`SELECT id FROM suppliers WHERE name = $1;`,
			[supplier],
		);

		if (!supplierResult.rows.length) {
			throw new Error('Supplier lookup failed after validation.');
		}

		const supplier_id = supplierResult.rows[0].id;
		await client.query(
			`INSERT INTO inventory(name, category, price, quantity, supplier_id)
			 VALUES ($1, $2, $3, $4, $5);`,
			[name, category, price, quantity, supplier_id],
		);
		console.log(`Successfully added ${name} to the inventory`);
	} catch (err) {
		console.error(err);
	} finally {
		await client.end().catch((err) => console.error(err));
	}
};
