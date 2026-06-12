import fs from 'fs';
import path from 'path';

function replaceInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf-8');
  content = content.replace(/Amit Chauhan/g, 'Muhammad Rayan');
  content = content.replace(/Amit/g, 'Rayan');
  content = content.replace(/Mumbai, India/g, 'Peshawar, Pakistan');
  content = content.replace(/2 years of/g, 'hands-on');
  fs.writeFileSync(filePath, content);
}

const files = [
  'src/components/utility/mobile-menu.tsx',
  'src/pages/contact.tsx',
  'src/pages/projects.tsx',
  'src/pages/about.tsx',
  'src/pages/index.tsx',
  'src/components/landing-hero.tsx',
  'src/layout/footer.tsx'
];

files.forEach(f => replaceInFile(path.join(process.cwd(), f)));
console.log('Update complete');
