import fs from 'fs';
const files = JSON.parse(fs.readFileSync('unused.json', 'utf8'));
files.forEach(f => {
  try {
    fs.unlinkSync(f);
    console.log("Deleted", f);
  } catch(e) {
    console.error("Failed", f, e.message);
  }
});
try { fs.unlinkSync('unused.json'); } catch(e){}
try { fs.unlinkSync('find_unused.js'); } catch(e){}
console.log("Cleaned up temporary scripts");
