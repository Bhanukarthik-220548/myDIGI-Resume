const fs = require('fs');
const brainDir = 'C:/Users/n2205/.gemini/antigravity/brain/2a6a0017-e72f-4561-9952-807ee690932b';
if (fs.existsSync(brainDir)) {
    console.log(`Brain dir exists: ${brainDir}`);
    console.log('Files in Brain dir:', fs.readdirSync(brainDir));
} else {
    console.log(`Brain dir does NOT exist: ${brainDir}`);
}

const files = [
    ['C:/Users/n2205/.gemini/antigravity/brain/2a6a0017-e72f-4561-9952-807ee690932b/project_smart_expense_tracker_1775414819143.png', 'c:/Users/n2205/Desktop/portfolio/images/project1.png'],
    ['C:/Users/n2205/.gemini/antigravity/brain/2a6a0017-e72f-4561-9952-807ee690932b/project_employee_mgmt_system_1775415011382.png', 'c:/Users/n2205/Desktop/portfolio/images/project2.png'],
    ['C:/Users/n2205/.gemini/antigravity/brain/2a6a0017-e72f-4561-9952-807ee690932b/project_ocr_expense_system_1775415028089.png', 'c:/Users/n2205/Desktop/portfolio/images/project3.png'],
    ['C:/Users/n2205/.gemini/antigravity/brain/2a6a0017-e72f-4561-9952-807ee690932b/gallery_workspace_1_1775415049426.png', 'c:/Users/n2205/Desktop/portfolio/images/gallery1.webp'],
    ['C:/Users/n2205/.gemini/antigravity/brain/2a6a0017-e72f-4561-9952-807ee690932b/gallery_workspace_2_1775415068166.png', 'c:/Users/n2205/Desktop/portfolio/images/gallery2.webp']
];
files.forEach(([src, dest]) => {
    try {
        fs.copyFileSync(src, dest);
        console.log(`Copied SUCCESSFULLY ${src} to ${dest}`);
    } catch (e) {
        console.log(`Failed to copy ${src}: ${e.message}`);
    }
});
