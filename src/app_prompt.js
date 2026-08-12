// Imports for the library
import chalk from 'chalk';
import inquirer from 'inquirer';
import { QUERY } from './query.js';

// Chalk colors for the prompt
const blue = chalk.blue;
const green = chalk.green;
const yellow = chalk.yellow;
const red = chalk.red;

//Postgres

// NOTE: Initial prompting for the app
export const init_db = async function () {
	const password = await inquirer
		.prompt({
			type: 'input',
			name: 'db_passsword',
			message: 'Enter the password of your Postgres username',
		})
		.then((password) => {
			return password.db_passsword;
		})
		.catch((err) => {
			console.log(err);
		});

	return password;
};

// NOTE: Option list prompt to use the app
export const initPrompt = async (password) => {
	const choices = [
		{ value: 'vp', name: blue('View all products') },
		{ value: 'vl', name: blue('View low inventory') },
		{ value: 'vs', name: blue('View all suppliers') },
		{ value: 'ap', name: green('Add a prduct') },
		{ value: 'as', name: green('Add a supplier') },
		{ value: 'rp', name: green('Restock a product') },
		{ value: 'rs', name: green('Record a sale') },
		{ value: 'up', name: yellow('Update a product') },
		{ value: 'dp', name: red('Delete a product') },
		{ value: 'exit', name: red('Exit') },
	];

	const answers = await inquirer.prompt([
		{
			type: 'select',
			name: 'options',
			message: 'Pick an option.',
			choices: choices.map((choice, index) => ({
				name: choice.name,
				value: choice.value,
			})),
			loop: false,
		},
	]);

	const query = new QUERY(password);

	switch (answers.options) {
		case 'vp':
			await query.getInventory();
			break;
		case 'vl':
			await query.getLowInventory();
			break;
		case 'vs':
			await query.getSuppliers();
			break;
		case 'ap':
			await query.addProduct(password);
			break;
		case 'as':
			await query.addSupplier(password);
			break;
		case 'rp':
			await query.restock(password);
			break;
		case 'exit':
			process.exit(0);
		default:
			console.log('Please select an option');
			break;
	}

	await initPrompt(password);
};
