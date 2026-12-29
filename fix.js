// Immediate fixes for display issues
(function() {
    'use strict';
    
    console.log('Applying immediate fixes...');
    
    // Fix 1: Ensure all projects are visible (without breaking animations)
    document.addEventListener('DOMContentLoaded', function() {
        // Wait a bit for other scripts to initialize
        setTimeout(() => {
            // Force display all project cards but preserve animations
            const projects = document.querySelectorAll('.project-card-3d');
            projects.forEach(project => {
                // Only set if not already set by animations
                if (getComputedStyle(project).opacity === '0') {
                    project.style.opacity = '1';
                }
                if (getComputedStyle(project).visibility === 'hidden') {
                    project.style.visibility = 'visible';
                }
                if (getComputedStyle(project).display === 'none') {
                    project.style.display = 'block';
                }
                project.style.position = 'relative';
                project.style.zIndex = '1';
            });
            
            // Fix 2: Ensure grid works properly
            const styleFix = document.createElement('style');
            styleFix.textContent = `
                /* Fix for project display - preserve animations */
                .projects-grid {
                    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)) !important;
                    gap: 30px !important;
                    display: grid !important;
                    margin: 40px 0 80px !important;
                    padding: 20px 0 !important;
                }
                
                /* Ensure project cards are visible but allow animations */
                .project-card-3d {
                    min-height: 500px !important;
                    margin: 20px 0 !important;
                }
                
                /* Fix broken images */
                .project-img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }
            `;
            document.head.appendChild(styleFix);
            
            // Fix 3: Check and fix any broken images
            const images = document.querySelectorAll('.project-img');
            images.forEach(img => {
                img.onerror = function() {
                    console.log('Broken image detected:', img.src);
                    // Use placeholder if image fails
                    this.src = 'https://via.placeholder.com/400x200/00ffff/000000?text=Railway+Project';
                    this.alt = 'Railway Project Image';
                };
            });
            
            console.log('Immediate fixes applied!');
        }, 100);
    });
    
    // Fix 4: Prevent layout shifts
    window.addEventListener('load', function() {
        // Ensure proper box-sizing
        const style = document.createElement('style');
        style.textContent = `
            * {
                box-sizing: border-box;
            }
        `;
        document.head.appendChild(style);
    });
})();