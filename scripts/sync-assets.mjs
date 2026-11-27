import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const targetDir = path.resolve(__dirname, '../public/images');
const sourceDir = 'C:/Users/user/.gemini/antigravity/brain/44fa21fd-c4e4-42d3-a9b1-45f5fc201164';

const ASSET_MAP = {
  'hero-villa.jpg': 'hero_villa_1795601973935.jpg',
  'project-residential-1.jpg': 'project_residential_1_1795601972007.jpg',
  'project-commercial-1.jpg': 'project_commercial_1_1795601990154.jpg',
  'project-interior-1.jpg': 'project_interior_1_1795601978338.jpg',
  'project-exterior-1.jpg': 'project_exterior_1_1795601993438.jpg',
  'about-studio.jpg': 'about_studio_1795601987117.jpg',
  'project-residential-2.jpg': 'project_residential_2_1795602021501.jpg',
  'project-interior-2.jpg': 'project_interior_2_1795602018017.jpg',
  'team-1.jpg': 'team_1_1795602008966.jpg',
  'team-2.jpg': 'team_2_1795602017124.jpg',
  'team-3.jpg': 'team_3_v2_1795602045987.jpg',
};

fs.mkdirSync(targetDir, { recursive: true });

let copied = 0;
for (const [destName, srcName] of Object.entries(ASSET_MAP)) {
  const destPath = path.join(targetDir, destName);
  const srcPath = path.join(sourceDir, srcName);
  if (!fs.existsSync(destPath) && fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, destPath);
    copied += 1;
  }
}

if (copied > 0) {
  console.log(`[OBSIDIAN] Synced ${copied} architectural image(s) to public/images/`);
}

