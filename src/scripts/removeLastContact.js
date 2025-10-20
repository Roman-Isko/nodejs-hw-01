import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';

async function removeLastContact() {
  const contacts = await readContacts();

  if (contacts.length === 0) {
    console.log('⚠️ Немає контактів для видалення.');
    return;
  }

  const removed = contacts.pop();
  await writeContacts(contacts);

  console.log('❌ Видалено останній контакт:', removed);
}

removeLastContact();
