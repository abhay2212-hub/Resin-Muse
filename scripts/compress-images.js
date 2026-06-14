const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const folders = ['public/assets', 'public/as1'];

async function compressFolder(folder) {
  const files = fs.readdirSync(folder).filter(f => /\.(png|jpg|jpeg)$/i.test(f));
  for (const file of files) {
    const input = path.join(folder, file);
    const outputName = file.replace(/\.(png|jpg|jpeg)$/i, '.webp');
    const output = path.join(folder, outputName);
    if (fs.existsSync(output)) {
      console.log(`Skipping (already exists): ${output}`);
      continue;
    }
    const statBefore = fs.statSync(input).size;
    await sharp(input)
      .webp({ quality: 82 })
      .toFile(output);
    const statAfter = fs.statSync(output).size;
    const saving = Math.round((1 - statAfter / statBefore) * 100);
    console.log(`✓ ${file} → ${outputName} | ${(statBefore/1024/1024).toFixed(1)}MB → ${(statAfter/1024/1024).toFixed(1)}MB (${saving}% smaller)`);
  }
}

(async () => {
  for (const folder of folders) {
    console.log(`\nProcessing: ${folder}`);
    await compressFolder(folder);
  }
  console.log('\nDone!');
})();
