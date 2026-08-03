import { initPrompt, init_db } from './app_prompt.js';
import { QUERY } from './query.js';

console.log(process.stdin.isTTY);

// NOTE: Startup the app and connects to Database
// const initialize = async () => {
// 	init_db().then(async (password) => {
// 		await initPrompt(password);
// 	});
// };

// initialize();
initPrompt('soggyeggs1105');
