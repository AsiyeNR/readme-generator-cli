#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

// API Anahtarı Kontrolü
if (!process.env.GEMINI_API_KEY) {
  console.error("Hata: GEMINI_API_KEY environment variable eksik. Lütfen .env dosyasını kontrol edin.");
  process.exit(1);
}

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Yoksayılacak klasör ve dosya isimleri
const IGNORED_PATHS = new Set([
  'node_modules', '.git', 'dist', 'build', '.env', 'package-lock.json', 
  'yarn.lock', 'pnpm-lock.yaml', '.DS_Store', 'README.md'
]);

// Klasörü tarayan fonksiyon
function scanDirectory(dirPath, projectStructure = {}) {
  const files = fs.readdirSync(dirPath);

  for (const file of files) {
    if (IGNORED_PATHS.has(file)) continue;

    const fullPath = path.join(dirPath, file);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      projectStructure[file] = scanDirectory(fullPath);
    } else {
      // Sadece kod ve konfigürasyon dosyalarını oku (Görsel veya binary dosyaları atla)
      const ext = path.extname(file).toLowerCase();
      if (['.js', '.ts', '.jsx', '.tsx', '.json', '.cs', '.go', '.py', '.md', '.html', '.css'].includes(ext)) {
        try {
          const content = fs.readFileSync(fullPath, 'utf-8');
          // Çok uzun dosyaları kırpıp sadece yapıyı anlamaya yetecek kadarını alalım
          projectStructure[file] = content.length > 3000 ? content.substring(0, 3000) + "\n... [Kodun devamı kırpıldı]" : content;
        } catch (e) {
          projectStructure[file] = "[Dosya okunamadı]";
        }
      }
    }
  }
  return projectStructure;
}

async function generateReadme() {
  // Terminalden argüman olarak klasör yolunu al (örn: readme-gen ./projem)
  const targetDir = process.argv[2] ? path.resolve(process.argv[2]) : process.cwd();

  if (!fs.existsSync(targetDir)) {
    console.error(`Hata: '${targetDir}' dizini bulunamadı.`);
    process.exit(1);
  }

  console.log(`📂 '${targetDir}' dizini analiz ediliyor...`);
  const structure = scanDirectory(targetDir);
  const structureJson = JSON.stringify(structure, null, 2);

  console.log("🤖 Gemini kodu inceliyor ve profesyonel bir README.md hazırlıyor...");

  const prompt = `
    Aşağıda JSON formatında kod yapısı ve içerikleri verilen projenin kaynak kodunu analiz et.
    Bu proje için GitHub standartlarında, profesyonel, modern ve eksiksiz bir README.md dosyası oluştur.
    
    README şunları içermelidir:
    - Projenin adı ve ne işe yaradığına dair açık, net bir özet.
    - Temel özellikler (Features).
    - Kullanılan Teknolojiler.
    - Adım adım Kurulum (Installation) ve Çalıştırma (Usage) talimatları.
    - Klasör yapısının kısa bir açıklaması.
    
    Yanıt olarak SADECE markdown kodunun kendisini dön. \`\`\`markdown veya \`\`\` gibi ifadeler ekleme, doğrudan belgenin içeriğini # başlığı ile başlat.
    
    Proje İçeriği:
    ${structureJson}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const readmeContent = response.text;
    const outputPath = path.join(targetDir, 'README.md');
    
    fs.writeFileSync(outputPath, readmeContent, 'utf-8');
    console.log(`✨ Başarılı! README.md dosyası oluşturuldu: ${outputPath}`);

  } catch (error) {
    console.error("AI yanıtı oluştururken bir hata oluştu:", error);
  }
}

generateReadme();