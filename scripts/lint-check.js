const fs = require('fs');
const path = require('path');

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  let files = [];
  for (const entry of entries) {
    if (['node_modules', '.git'].includes(entry.name)) continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) files = files.concat(walk(fullPath));
    else if (entry.isFile() && fullPath.endsWith('.js')) files.push(fullPath);
  }
  return files;
}

const files = walk(path.join(__dirname, '..'));
for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  if (content.includes('\t')) {
    console.error(`Tab character found in ${file}`);
    process.exit(1);
  }
}
console.log(`Lint check passed for ${files.length} JS files.`);
