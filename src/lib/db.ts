
import { Low } from 'lowdb'
import { JSONFile } from 'lowdb/node'
import path from 'path'

// Define the structure of your data
interface Intent {
  id: string;
  name: string;
  response: string;
}

interface Data {
  intents: Intent[];
}

// Configure the adapter
// db.json is in the chatbot-nextjs directory, which is inside the project root
const file = path.join(process.cwd(), 'db.json');

const adapter = new JSONFile<Data>(file)
const defaultData: Data = { intents: [] }

export const db = new Low<Data>(adapter, defaultData)
