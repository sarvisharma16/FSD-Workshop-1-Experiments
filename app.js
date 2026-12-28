const fs = require('fs/promises');
const path = require('path');

async function main() {
  const file = path.join(__dirname, 'students.txt');
  const renamed = path.join(__dirname, 'records.txt');

  await fs.writeFile(file, 'Roll 1: Asha\n');
  console.log('File created');
  await fs.appendFile(file, 'Roll 2: Ravi\n');
  console.log('Data appended');
  console.log('File content:\n' + (await fs.readFile(file, 'utf8')));
  await fs.rename(file, renamed);
  console.log('File renamed to records.txt');
  await fs.unlink(renamed);
  console.log('File deleted');
}
main().catch((err) => console.error(err.message));
