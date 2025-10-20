import { readContacts } from '../utils/readContacts.js';

async function getAllContacts() {
  const contacts = await readContacts();
  console.table(contacts);
}

getAllContacts();
