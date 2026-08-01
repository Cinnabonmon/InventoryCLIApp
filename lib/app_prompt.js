// Imports for the library
import chalk from 'chalk';
import inquirer from 'inquirer';

// Chalk colors for the prompt
const blue = chalk.blue;
const green = chalk.green;
const yellow = chalk.yellow;
const red = chalk.red;

// NOTE: Initial prompting for the app
export const initPrompt = () => {
	inquirer
		.prompt([
			{
				type: 'select',
				name: 'options',
				message: 'Pick an option.',
				loop: false,
				choices: [
					{
						value: 'vp',
						name: blue('View all products'),
						description: 'View all the current prodcuts in stock',
					},
					{
						value: 'vl',
						name: blue('View low inventory'),
						description: 'View all low inventory',
					},
					{
						value: 'vs',
						name: blue('View all suppliers'),
						description: 'View all current suppliers',
					},
					{
						value: 'ap',
						name: green('Add a prduct'),
						description: 'Add a product to stock',
					},
					{
						value: 'as',
						name: green('Add a supplier'),
						description: 'Add a new supplier',
					},
					{
						value: 'rp',
						name: green('Restock a product'),
						description: 'Restock a prduct in inventory',
					},
					{
						value: 'rs',
						name: green('Record a sale'),
						description: 'Mark down a new sale',
					},
					{
						value: 'up',
						name: yellow('Update a product'),
						description: 'Update a current product',
					},
					{
						value: 'dp',
						name: red('Delete a product'),
						description: 'Delete a prduct from stock',
					},
					{
						value: 'exit',
						value: red('Exit'),
						description: 'Exit the application',
					},
				],
			},
		])
		.then((answers) => {
			console.log(answers);
			// Makes it loop again when the main slection is done
			initPrompt();
		})
		.catch((err) => {
			console.error(err);
		});
};
