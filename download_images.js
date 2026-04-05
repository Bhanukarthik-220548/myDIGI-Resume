const fs = require('fs');
const https = require('https');
const path = require('path');

const imagesDir = path.join(__dirname, 'images');
if (!fs.existsSync(imagesDir)) {
    fs.mkdirSync(imagesDir);
}

const images = [
    { url: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800', name: 'project1.png' },
    { url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800', name: 'project2.png' },
    { url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800', name: 'project3.png' },
    { url: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200', name: 'gallery1.webp' },
    { url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200', name: 'gallery2.webp' }
];

images.forEach(img => {
    const filePath = path.join(imagesDir, img.name);
    const file = fs.createWriteStream(filePath);
    https.get(img.url, (response) => {
        response.pipe(file);
        file.on('finish', () => {
            file.close();
            console.log(`Saved ${img.name}`);
        });
    }).on('error', (err) => {
        fs.unlink(filePath, () => {});
        console.error(`Error downloading ${img.name}: ${err.message}`);
    });
});
