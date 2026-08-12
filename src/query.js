import { Client, Query } from 'pg';
import { addProductPrompt } from './query_helpers/addproduct.js';
import { addSupplierPrompt } from './query_helpers/addSupplier.js';
import { restockProduct } from './query_helpers/updatestock.js';

export class QUERY {
	constructor(pass) {
		this.password = pass;
		this.client = new Client({
			user: 'postgres',
			password: this.password,
			host: '127.0.0.1',
			port: 5432,
			database: 'store_db',
		});
	}

	async getInventory() {
		try {
			await this.client.connect();
			const query = await this.client
				.query(`SELECT inventory.name, category, price, quantity, suppliers.name AS supplier
        FROM inventory INNER JOIN suppliers
        ON inventory.supplier_id = suppliers.id;`);
			console.table(query.rows);
			await this.client.end();
		} catch (error) {
			console.error(error);
		}
	}

	async getLowInventory() {
		try {
			await this.client.connect();
			const query = await this.client
				.query(`SELECT inventory.name, category, price, quantity, suppliers.name AS supplier
        FROM inventory INNER JOIN suppliers
        ON inventory.supplier_id = suppliers.id
        WHERE quantity <= 5;`);
			console.table(query.rows);
			await this.client.end();
		} catch (error) {
			console.error(error);
		}
	}

	async getSuppliers() {
		try {
			await this.client.connect();
			const query = await this.client.query(`SELECT * FROM suppliers;`);
			console.table(query.rows);
			await this.client.end();
			return query;
		} catch (error) {
			console.error(error);
		}
	}

	async addProduct(name, category, price, quantity, supplier) {
		try {
			await addProductPrompt(this.password);
		} catch (error) {
			console.error(error);
		}
	}

	async addSupplier() {
		try {
			await addSupplierPrompt(this.password);
		} catch (err) {
			console.error(err);
		}
	}

	async restock() {
		try {
			await restockProduct(this.password);
		} catch (err) {
			console.log(err);
		}
	}
}
