import { writeContacts } from '../utils/writeContacts.js';

async function removeAllContacts() {
  await writeContacts([]);
  console.log('🗑 Усі контакти видалено!');
}

removeAllContacts();
