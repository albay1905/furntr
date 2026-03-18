const fs = require('fs');
const path = require('path');

const targetDirs = [
  path.join(__dirname, 'backend'),
  path.join(__dirname, 'bot'),
  path.join(__dirname, 'src'),
  path.join(__dirname, 'scripts'),
  path.join(__dirname, 'public'),
  path.join(__dirname, 'REPOS_FOR_GITHUB')
];
const filesAtRoot = [
  'README.md', 'docker-compose.yml', '.env', '.env.local', 'package.json',
  'run_all.bat', 'nginx.conf', 'index.html', 'tailwind.config.js', 'vite.config.js'
];

function replaceInFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  
  if (filePath.includes('package-lock.json')) return; // skip lock files to avoid breaking things, we can npm i again
  
  let content;
  try {
     content = fs.readFileSync(filePath, 'utf8');
  } catch (err) {
     return; // Probably binary or unreadable
  }
  
  const originalContent = content;
  content = content.replace(/Furntr/g, 'Furntr');
  content = content.replace(/Furntr/g, 'furntr');
  
  if (content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log('Updated content in:', filePath);
  }
}

function processDirectory(dirPath) {
  if (!fs.existsSync(dirPath)) return;
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name === 'node_modules' || entry.name === '.git' || entry.name === 'dist') continue;
    
    const fullPath = path.join(dirPath, entry.name);
    
    if (entry.isDirectory()) {
      processDirectory(fullPath);
    } else {
      replaceInFile(fullPath);
    }
  }
}

// 1. Rename contents in specific paths
for (const dir of targetDirs) {
  processDirectory(dir);
}
for (const file of filesAtRoot) {
  replaceInFile(path.join(__dirname, file));
}

// 2. Rename directories and files
function renamePaths(dirPath) {
  if (!fs.existsSync(dirPath)) return;
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name === 'node_modules' || entry.name === '.git' || entry.name === 'dist') continue;
    
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      renamePaths(fullPath); // process children first
    }
    
    if (entry.name.toLowerCase().includes('Furntr')) {
      const newName = entry.name.replace(/Furntr/g, 'Furntr').replace(/Furntr/g, 'furntr');
      const newPath = path.join(dirPath, newName);
      fs.renameSync(fullPath, newPath);
      console.log('Renamed:', fullPath, '->', newPath);
    }
  }
}

// Rename paths in the whole root directory (excluding dot folders)
const roodEntries = fs.readdirSync(__dirname, { withFileTypes: true });
for (const entry of roodEntries) {
  if (entry.name.startsWith('.') || entry.name === 'node_modules' || entry.name === 'dist') continue;
  
  const fullPath = path.join(__dirname, entry.name);
  if (entry.isDirectory()) {
    renamePaths(fullPath);
  }
  if (entry.name.toLowerCase().includes('Furntr')) {
    const newName = entry.name.replace(/Furntr/g, 'Furntr').replace(/Furntr/g, 'furntr');
    const newPath = path.join(__dirname, newName);
    fs.renameSync(fullPath, newPath);
    console.log('Renamed root item:', fullPath, '->', newPath);
  }
}

console.log('Renaming process complete.');
