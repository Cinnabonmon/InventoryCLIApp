import { initPrompt, init_db } from './app_prompt.js';
import { QUERY } from './query.js';

// NOTE: Startup the app and connects to Database
// const initialize = async () => {
// 	init_db().then(async (password) => {
// 		const query = new QUERY(password);
// 		if (await query.clientConnect()) await initPrompt(password);
// 	});
// };

// initialize();
initPrompt('soggyeggs1105');
