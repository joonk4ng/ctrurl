// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initMobileNav();
    initSmoothScrolling();
    initFormHandling();
    initAnimations();
    initCTAButton();
    initDustBustersUrlGenerator(); // Add new functionality
    initCollapsibleAbout(); // Add collapsible about functionality
});

// Mobile Navigation
function initMobileNav() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!hamburger.contains(event.target) && !navMenu.contains(event.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// Smooth Scrolling for Navigation Links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Form Handling
function initFormHandling() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');
            
            // Basic validation
            if (!name || !email || !message) {
                showNotification('Please fill in all fields.', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email address.', 'error');
                return;
            }
            
            // Simulate form submission
            showNotification('Thank you for your message! We\'ll get back to you soon.', 'success');
            
            // Reset form
            this.reset();
        });
    }
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 5px;
        color: white;
        font-weight: 600;
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
        max-width: 300px;
    `;
    
    // Set background color based on type
    if (type === 'success') {
        notification.style.backgroundColor = '#27ae60';
    } else if (type === 'error') {
        notification.style.backgroundColor = '#e74c3c';
    } else {
        notification.style.backgroundColor = '#3498db';
    }
    
    // Add to page
    document.body.appendChild(notification);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 5000);
}

// Add CSS animations for notifications and URL display
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    @keyframes slideInFromBottom {
        from {
            transform: translateY(100%);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutToBottom {
        from {
            transform: translateY(0);
            opacity: 1;
        }
        to {
            transform: translateY(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(notificationStyles);

// Animations on scroll
function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe sections for animation
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(section);
    });
}

// CTA Button functionality
function initCTAButton() {
    const ctaButton = document.getElementById('cta-button');
    
    if (ctaButton) {
        ctaButton.addEventListener('click', function() {
            // Scroll to crew configuration section
            const crewConfigSection = document.querySelector('#crew-config');
            if (crewConfigSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = crewConfigSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    }
}

// Collapsible About Section
function initCollapsibleAbout() {
    const aboutToggle = document.getElementById('about-toggle');
    const aboutContent = document.getElementById('about-content');
    
    if (aboutToggle && aboutContent) {
        aboutToggle.addEventListener('click', function() {
            const isExpanded = aboutContent.style.display !== 'none';
            
            if (isExpanded) {
                aboutContent.style.display = 'none';
                aboutToggle.textContent = '▶';
            } else {
                aboutContent.style.display = 'block';
                aboutToggle.textContent = '▼';
            }
        });
    }
}

// Dust Busters Plus URL Generator
function initDustBustersUrlGenerator() {
    // Default crew data - starts empty
    let crewData = {
        crewNumber: '',
        fireName: '',
        fireNumber: '',
        crewMembers: []
    };

    // Check for incoming URL data and decode if present
    function decodeIncomingUrl() {
        const urlParams = new URLSearchParams(window.location.search);
        const encodedData = urlParams.get('d');
        
        console.log('Checking for incoming URL data...');
        console.log('URL params:', window.location.search);
        console.log('Encoded data found:', !!encodedData);
        
        if (encodedData) {
            try {
                // Base64 decode
                const jsonString = atob(encodedData);
                
                // Parse JSON
                const compressedData = JSON.parse(jsonString);
                
                // Expand back to full format
                crewData = {
                    crewNumber: compressedData.c || '',
                    fireName: compressedData.f || '',
                    fireNumber: compressedData.n || '',
                    crewMembers: (compressedData.m || []).map(member => ({
                        name: member[0] || '',
                        classification: member[1] || ''
                    }))
                };
                
                console.log('Decoded crew data from URL:', crewData);
                return true;
            } catch (error) {
                console.error('Error decoding URL data:', error);
                return false;
            }
        }
        
        return false;
    }

    // Initialize by checking for incoming URL data
    const hasIncomingData = decodeIncomingUrl();
    
    // If we have incoming data, automatically open the config panel
    // COMMENTED OUT until GitHub Pages is updated
    /*
    if (hasIncomingData) {
        // Wait for DOM to be ready, then open config panel
        setTimeout(() => {
            createConfigUI();
            showNotification('Crew data loaded from URL!', 'success');
        }, 1000);
    }
    */

    // Generate compressed URL for Dust Busters Plus crew
    // COMMENTED OUT until GitHub Pages supports decoding
    /*
    function generateCompressedUrl() {
        const baseUrl = 'https://joonk4ng.github.io';
        
        // Create compressed data structure
        const compressedData = {
            c: crewData.crewNumber || '',
            f: crewData.fireName || '',
            n: crewData.fireNumber || '',
            m: crewData.crewMembers.map(member => [member.name, member.classification])
        };
        
        // Convert to JSON and base64 encode
        const jsonString = JSON.stringify(compressedData);
        const encodedData = btoa(jsonString);
        
        return `${baseUrl}?d=${encodedData}`;
    }

    // Generate simple URL (crew info only, no member data)
    function generateSimpleUrl() {
        const baseUrl = 'https://joonk4ng.github.io';
        
        // Create compressed data structure for simple URL
        const compressedData = {
            c: crewData.crewNumber || '',
            f: crewData.fireName || '',
            n: crewData.fireNumber || '',
            m: [] // Empty crew members for simple URL
        };
        
        // Convert to JSON and base64 encode
        const jsonString = JSON.stringify(compressedData);
        const encodedData = btoa(jsonString);
        
        return `${baseUrl}?d=${encodedData}`;
    }
    */

    // Generate full URL for Dust Busters Plus crew
    function generateFullUrl() {
        const baseUrl = 'https://joonk4ng.github.io';
        const params = new URLSearchParams();
        
        // Crew Information
        params.set('crewName', 'Dust Busters Plus');
        params.set('crewNumber', crewData.crewNumber || '');
        params.set('fireName', crewData.fireName || '');
        params.set('fireNumber', crewData.fireNumber || '');
        
        // Crew Members Data (encoded as JSON)
        params.set('crewData', JSON.stringify(crewData.crewMembers));
        
        return `${baseUrl}?${params.toString()}`;
    }

    // Generate simple URL (crew info only, no member data)
    function generateSimpleUrl() {
        return `https://joonk4ng.github.io?crewName=${encodeURIComponent('Dust Busters Plus')}&crewNumber=${encodeURIComponent(crewData.crewNumber || '')}&fireName=${encodeURIComponent(crewData.fireName || '')}&fireNumber=${encodeURIComponent(crewData.fireNumber || '')}`;
    }

     // Update URLs and display
    function updateUrls() {
        const fullUrl = generateFullUrl();
        const simpleUrl = generateSimpleUrl();
        
        console.log('Full URL (with crew data):');
        console.log(fullUrl);
        console.log('\nSimple URL (crew info only):');
        console.log(simpleUrl);
        
        displayUrlsInUI(fullUrl, simpleUrl);
    }

    // Create the configuration UI
    function createConfigUI() {
        const configContainer = document.createElement('div');
        configContainer.id = 'crew-config-panel';
        configContainer.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(135deg, #faf8f5 0%, #f5f1ed 100%);
            border: 3px solid #8b4513;
            border-radius: 12px;
            padding: 25px;
            max-width: 600px;
            max-height: 80vh;
            overflow-y: auto;
            box-shadow: 0 8px 25px rgba(139, 69, 19, 0.4);
            z-index: 1000;
            font-family: Arial, sans-serif;
            font-size: 14px;
        `;

        // Title
        const title = document.createElement('h3');
        title.textContent = '🔥 Crew Configuration';
        title.style.cssText = 'margin: 0 0 15px 0; color: #8b4513; font-size: 18px; text-align: center; text-shadow: 1px 1px 2px rgba(139, 69, 19, 0.2);';
        configContainer.appendChild(title);

        // Crew Parameters Section
        const paramsSection = document.createElement('div');
        paramsSection.innerHTML = '<h4 style="margin: 10px 0; color: #a0522d; font-size: 16px;">🏕️ Crew Parameters</h4>';
        
        // Crew Number
        const crewNumberDiv = document.createElement('div');
        crewNumberDiv.style.cssText = 'margin-bottom: 15px;';
        crewNumberDiv.innerHTML = `
            <label style="display: block; margin-bottom: 8px; font-weight: bold; color: #8b4513;">Crew Number:</label>
            <input type="text" id="crewNumber" value="${crewData.crewNumber}" placeholder="e.g., C69" style="width: 100%; padding: 10px; border: 2px solid #d2b48c; border-radius: 8px; background: #faf8f5; font-size: 14px;">
        `;
        paramsSection.appendChild(crewNumberDiv);

        // Fire Name
        const fireNameDiv = document.createElement('div');
        fireNameDiv.style.cssText = 'margin-bottom: 15px;';
        fireNameDiv.innerHTML = `
            <label style="display: block; margin-bottom: 8px; font-weight: bold; color: #8b4513;">Fire Name:</label>
            <input type="text" id="fireName" value="${crewData.fireName}" placeholder="e.g., 2025 RMA Preposition" style="width: 100%; padding: 10px; border: 2px solid #d2b48c; border-radius: 8px; background: #faf8f5; font-size: 14px;">
        `;
        paramsSection.appendChild(fireNameDiv);

        // Fire Number
        const fireNumberDiv = document.createElement('div');
        fireNumberDiv.style.cssText = 'margin-bottom: 20px;';
        fireNumberDiv.innerHTML = `
            <label style="display: block; margin-bottom: 8px; font-weight: bold; color: #8b4513;">Fire Number:</label>
            <input type="text" id="fireNumber" value="${crewData.fireNumber}" placeholder="e.g., CO RMC 250002" style="width: 100%; padding: 10px; border: 2px solid #d2b48c; border-radius: 8px; background: #faf8f5; font-size: 14px;">
        `;
        paramsSection.appendChild(fireNumberDiv);

        configContainer.appendChild(paramsSection);

        // JSON File Upload Section
        const uploadSection = document.createElement('div');
        uploadSection.innerHTML = '<h4 style="margin: 10px 0; color: #a0522d; font-size: 16px;">📁 Import from JSON</h4>';
        
        const uploadContainer = document.createElement('div');
        uploadContainer.style.cssText = 'margin-bottom: 20px; padding: 15px; background: rgba(255, 255, 255, 0.5); border-radius: 8px; border: 2px dashed #d2b48c; text-align: center;';
        
        const fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.accept = '.json';
        fileInput.id = 'jsonFileInput';
        fileInput.style.cssText = 'display: none;';
        
        const uploadLabel = document.createElement('label');
        uploadLabel.htmlFor = 'jsonFileInput';
        uploadLabel.style.cssText = 'cursor: pointer; display: block; padding: 20px; color: #8b4513; font-weight: bold;';
        uploadLabel.innerHTML = `
            <div style="font-size: 24px; margin-bottom: 10px;">📄</div>
            <div>Click to upload JSON file</div>
            <div style="font-size: 12px; color: #a0522d; margin-top: 5px;">Supports crew data in JSON format</div>
        `;
        
        const uploadBtn = document.createElement('button');
        uploadBtn.textContent = '📁 Choose JSON File';
        uploadBtn.style.cssText = 'background: linear-gradient(135deg, #3498db, #2980b9); color: white; border: none; border-radius: 8px; padding: 10px 15px; cursor: pointer; margin-top: 10px; font-weight: bold; box-shadow: 0 4px 15px rgba(52, 152, 219, 0.3);';
        uploadBtn.addEventListener('click', () => fileInput.click());
        
        const clearBtn = document.createElement('button');
        clearBtn.textContent = '🗑️ Clear Data';
        clearBtn.style.cssText = 'background: linear-gradient(135deg, #e74c3c, #c0392b); color: white; border: none; border-radius: 8px; padding: 10px 15px; cursor: pointer; margin-top: 10px; margin-left: 10px; font-weight: bold; box-shadow: 0 4px 15px rgba(231, 76, 60, 0.3);';
        clearBtn.addEventListener('click', clearAllData);
        
        uploadContainer.appendChild(fileInput);
        uploadContainer.appendChild(uploadLabel);
        uploadContainer.appendChild(uploadBtn);
        uploadContainer.appendChild(clearBtn);
        
        uploadSection.appendChild(uploadContainer);
        configContainer.appendChild(uploadSection);

        // Crew Members Section
        const membersSection = document.createElement('div');
        membersSection.innerHTML = '<h4 style="margin: 10px 0; color: #a0522d; font-size: 16px;">👥 Crew Members</h4>';
        
        const membersContainer = document.createElement('div');
        membersContainer.id = 'crewMembersContainer';
        membersContainer.style.cssText = 'max-height: 300px; overflow-y: auto; margin-bottom: 15px; padding: 10px; background: rgba(255, 255, 255, 0.5); border-radius: 8px; border: 1px solid #d2b48c;';
        
        // Add existing crew members if any, otherwise add 21 empty entries
        if (crewData.crewMembers.length > 0) {
            crewData.crewMembers.forEach((member, index) => {
                const memberDiv = document.createElement('div');
                memberDiv.className = 'crew-member-item';
                memberDiv.draggable = true;
                memberDiv.dataset.index = index;
                memberDiv.style.cssText = 'margin-bottom: 10px; padding: 12px; border: 1px solid #d2b48c; border-radius: 8px; background: linear-gradient(135deg, #faf8f5 0%, #f5f1ed 100%); box-shadow: 0 2px 8px rgba(139, 69, 19, 0.1); cursor: grab; transition: all 0.2s ease;';
                memberDiv.innerHTML = `
                    <div style="display: flex; gap: 10px; align-items: center;">
                        <div style="color: #8b4513; font-size: 12px; font-weight: bold; margin-right: 5px; min-width: 20px;">${index + 1}</div>
                        <input type="text" class="member-name" value="${member.name}" placeholder="Name" style="flex: 2; padding: 8px; border: 1px solid #d2b48c; border-radius: 6px; background: white; font-size: 13px;">
                        <input type="text" class="member-classification" value="${member.classification}" placeholder="Classification" style="flex: 1; padding: 8px; border: 1px solid #d2b48c; border-radius: 6px; background: white; font-size: 13px;">
                        <button class="remove-member" data-index="${index}" style="background: linear-gradient(135deg, #ff4500, #ff6347); color: white; border: none; border-radius: 6px; padding: 8px 12px; cursor: pointer; font-weight: bold; box-shadow: 0 2px 8px rgba(255, 69, 0, 0.3);">×</button>
                    </div>
                `;
                membersContainer.appendChild(memberDiv);
            });
        } else {
            // Add 21 empty crew member entries
            for (let i = 0; i < 21; i++) {
                const memberDiv = document.createElement('div');
                memberDiv.className = 'crew-member-item';
                memberDiv.draggable = true;
                memberDiv.dataset.index = i;
                memberDiv.style.cssText = 'margin-bottom: 10px; padding: 12px; border: 1px solid #d2b48c; border-radius: 8px; background: linear-gradient(135deg, #faf8f5 0%, #f5f1ed 100%); box-shadow: 0 2px 8px rgba(139, 69, 19, 0.1); cursor: grab; transition: all 0.2s ease;';
                memberDiv.innerHTML = `
                    <div style="display: flex; gap: 10px; align-items: center;">
                        <div style="color: #8b4513; font-size: 12px; font-weight: bold; margin-right: 5px; min-width: 20px;">${i + 1}</div>
                        <input type="text" class="member-name" value="" placeholder="Name" style="flex: 2; padding: 8px; border: 1px solid #d2b48c; border-radius: 6px; background: white; font-size: 13px;">
                        <input type="text" class="member-classification" value="" placeholder="Classification" style="flex: 1; padding: 8px; border: 1px solid #d2b48c; border-radius: 6px; background: white; font-size: 13px;">
                        <button class="remove-member" style="background: linear-gradient(135deg, #ff4500, #ff6347); color: white; border: none; border-radius: 6px; padding: 8px 12px; cursor: pointer; font-weight: bold; box-shadow: 0 2px 8px rgba(255, 69, 0, 0.3);">×</button>
                    </div>
                `;
                membersContainer.appendChild(memberDiv);
            }
        }
        
        membersSection.appendChild(membersContainer);

        // Add member button
        const addMemberBtn = document.createElement('button');
        addMemberBtn.textContent = '➕ Add Crew Member';
        addMemberBtn.style.cssText = 'background: linear-gradient(135deg, #27ae60, #2ecc71); color: white; border: none; border-radius: 8px; padding: 10px 15px; cursor: pointer; margin-bottom: 15px; font-weight: bold; box-shadow: 0 4px 15px rgba(39, 174, 96, 0.3);';
        addMemberBtn.addEventListener('click', addNewMember);
        membersSection.appendChild(addMemberBtn);

        configContainer.appendChild(membersSection);

        // Action buttons
        const actionButtons = document.createElement('div');
        actionButtons.style.cssText = 'display: flex; gap: 15px;';
        
        const generateBtn = document.createElement('button');
        generateBtn.textContent = '🔥 Generate URLs';
        generateBtn.style.cssText = 'background: linear-gradient(135deg, #ff4500, #ff6347); color: white; border: none; border-radius: 8px; padding: 12px 20px; cursor: pointer; flex: 1; font-weight: bold; box-shadow: 0 4px 15px rgba(255, 69, 0, 0.3);';
        generateBtn.addEventListener('click', updateFromForm);
        actionButtons.appendChild(generateBtn);

        const closeBtn = document.createElement('button');
        closeBtn.textContent = '❌ Close';
        closeBtn.style.cssText = 'background: linear-gradient(135deg, #95a5a6, #7f8c8d); color: white; border: none; border-radius: 8px; padding: 12px 20px; cursor: pointer; flex: 1; font-weight: bold; box-shadow: 0 4px 15px rgba(149, 165, 166, 0.3);';
        closeBtn.addEventListener('click', () => configContainer.remove());
        actionButtons.appendChild(closeBtn);

        configContainer.appendChild(actionButtons);

        // Add event listener for file upload
        fileInput.addEventListener('change', handleFileUpload);

        // Refresh the UI with current data (important for decoded URLs)
        refreshConfigUI();

        // Initialize drag and drop functionality
        initDragAndDrop();

        // Add close button to top right
        const topCloseBtn = document.createElement('button');
        topCloseBtn.textContent = '×';
        topCloseBtn.style.cssText = `
            position: absolute;
            top: 15px;
            right: 20px;
            background: linear-gradient(135deg, #ff4500, #ff6347);
            border: none;
            font-size: 20px;
            cursor: pointer;
            color: white;
            border-radius: 50%;
            width: 30px;
            height: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 2px 8px rgba(255, 69, 0, 0.3);
        `;
        topCloseBtn.addEventListener('click', () => configContainer.remove());
        configContainer.appendChild(topCloseBtn);

        document.body.appendChild(configContainer);
    }

    // Add new crew member
    function addNewMember() {
        const membersContainer = document.getElementById('crewMembersContainer');
        const currentIndex = membersContainer.children.length;
        const memberDiv = document.createElement('div');
        memberDiv.className = 'crew-member-item';
        memberDiv.draggable = true;
        memberDiv.dataset.index = currentIndex;
        memberDiv.style.cssText = 'margin-bottom: 10px; padding: 12px; border: 1px solid #d2b48c; border-radius: 8px; background: linear-gradient(135deg, #faf8f5 0%, #f5f1ed 100%); box-shadow: 0 2px 8px rgba(139, 69, 19, 0.1); cursor: grab; transition: all 0.2s ease;';
        memberDiv.innerHTML = `
            <div style="display: flex; gap: 10px; align-items: center;">
                <div style="color: #8b4513; font-size: 12px; font-weight: bold; margin-right: 5px; min-width: 20px;">${currentIndex + 1}</div>
                <input type="text" class="member-name" value="" placeholder="Name" style="flex: 2; padding: 8px; border: 1px solid #d2b48c; border-radius: 6px; background: white; font-size: 13px;">
                <input type="text" class="member-classification" value="" placeholder="Classification" style="flex: 1; padding: 8px; border: 1px solid #d2b48c; border-radius: 6px; background: white; font-size: 13px;">
                <button class="remove-member" style="background: linear-gradient(135deg, #ff4500, #ff6347); color: white; border: none; border-radius: 6px; padding: 8px 12px; cursor: pointer; font-weight: bold; box-shadow: 0 2px 8px rgba(255, 69, 0, 0.3);">×</button>
            </div>
        `;
        membersContainer.appendChild(memberDiv);
        
        // Re-initialize drag and drop after adding new member
        setTimeout(() => {
            initDragAndDrop();
        }, 50);
    }

    // Handle JSON file upload
    function handleFileUpload(event) {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = function(e) {
            try {
                const jsonData = JSON.parse(e.target.result);
                importCrewData(jsonData);
                showNotification('JSON file imported successfully!', 'success');
            } catch (error) {
                showNotification('Error parsing JSON file. Please check the format.', 'error');
                console.error('JSON parsing error:', error);
            }
        };
        reader.readAsText(file);
    }

    // Import crew data from JSON
    function importCrewData(jsonData) {
        // Handle new JSON format
        if (jsonData.dispatch && jsonData.fire && jsonData.employees) {
            // New format: McCall 2025 JSON structure
            crewData.crewNumber = jsonData.dispatch.ec_number || '';
            
            // Parse fire string: "CO-RMC-250002, 2025 RMA Preposition, Type 3, Agency. USFS, CO"
            const fireStr = jsonData.fire.str || '';
            const fireParts = fireStr.split(', ');
            
            if (fireParts.length >= 2) {
                crewData.fireNumber = fireParts[0]; // "CO-RMC-250002"
                crewData.fireName = fireParts[1];   // "2025 RMA Preposition"
            }
            
            // Parse employees
            if (jsonData.employees && Array.isArray(jsonData.employees)) {
                crewData.crewMembers = jsonData.employees
                    .filter(employee => employee.file_as && employee.job_title)
                    .map(employee => {
                        // Extract classification from job_title
                        let classification = 'FFT2'; // Default
                        
                        // Define allowed classifications
                        const allowedClassifications = ['FFT2', 'FFT1', 'CRWB', 'CRWBT', 'F1T', 'F1TD'];
                        
                        if (employee.job_title.includes('(') && employee.job_title.includes(')')) {
                            // Extract text in parentheses
                            const match = employee.job_title.match(/\(([^)]+)\)/);
                            if (match) {
                                const extractedClassification = match[1];
                                // Only use if it's in our allowed list
                                if (allowedClassifications.includes(extractedClassification)) {
                                    classification = extractedClassification;
                                }
                            }
                        } else if (employee.job_title.includes('/')) {
                            // Handle cases like "CRWB/ENGB" - keep the first part if it's allowed
                            const parts = employee.job_title.split('/');
                            const firstPart = parts[0].trim();
                            if (allowedClassifications.includes(firstPart)) {
                                classification = firstPart;
                            }
                        } else {
                            // No parentheses or slashes, check if the job_title itself is allowed
                            if (allowedClassifications.includes(employee.job_title)) {
                                classification = employee.job_title;
                            }
                        }
                        
                        return {
                            name: employee.file_as,
                            classification: classification
                        };
                    });
            }
        } else {
            // Legacy format: original JSON structure
            if (jsonData.crewNumber) crewData.crewNumber = jsonData.crewNumber;
            if (jsonData.fireName) crewData.fireName = jsonData.fireName;
            if (jsonData.fireNumber) crewData.fireNumber = jsonData.fireNumber;
            
            if (jsonData.crewMembers && Array.isArray(jsonData.crewMembers)) {
                crewData.crewMembers = jsonData.crewMembers.filter(member => 
                    member && member.name && member.classification
                );
            }
        }
        
        // Refresh the UI with imported data
        refreshConfigUI();
        
        // Re-initialize drag and drop after JSON import
        setTimeout(() => {
            initDragAndDrop();
        }, 100);
    }

    // Clear all data
    function clearAllData() {
        crewData = {
            crewNumber: '',
            fireName: '',
            fireNumber: '',
            crewMembers: []
        };
        refreshConfigUI();
        showNotification('All data cleared!', 'info');
    }

    // Refresh the configuration UI with current data
    function refreshConfigUI() {
        // Update input fields
        const crewNumberInput = document.getElementById('crewNumber');
        const fireNameInput = document.getElementById('fireName');
        const fireNumberInput = document.getElementById('fireNumber');
        
        if (crewNumberInput) crewNumberInput.value = crewData.crewNumber;
        if (fireNameInput) fireNameInput.value = crewData.fireName;
        if (fireNumberInput) fireNumberInput.value = crewData.fireNumber;
        
        // Refresh crew members container
        const membersContainer = document.getElementById('crewMembersContainer');
        if (membersContainer) {
            membersContainer.innerHTML = '';
            
            if (crewData.crewMembers.length > 0) {
                crewData.crewMembers.forEach((member, index) => {
                    const memberDiv = document.createElement('div');
                    memberDiv.className = 'crew-member-item';
                    memberDiv.draggable = true;
                    memberDiv.dataset.index = index;
                    memberDiv.style.cssText = 'margin-bottom: 10px; padding: 12px; border: 1px solid #d2b48c; border-radius: 8px; background: linear-gradient(135deg, #faf8f5 0%, #f5f1ed 100%); box-shadow: 0 2px 8px rgba(139, 69, 19, 0.1); cursor: grab; transition: all 0.2s ease;';
                    memberDiv.innerHTML = `
                        <div style="display: flex; gap: 10px; align-items: center;">
                            <div style="color: #8b4513; font-size: 12px; font-weight: bold; margin-right: 5px; min-width: 20px;">${index + 1}</div>
                            <input type="text" class="member-name" value="${member.name}" placeholder="Name" style="flex: 2; padding: 8px; border: 1px solid #d2b48c; border-radius: 6px; background: white; font-size: 13px;">
                            <input type="text" class="member-classification" value="${member.classification}" placeholder="Classification" style="flex: 1; padding: 8px; border: 1px solid #d2b48c; border-radius: 6px; background: white; font-size: 13px;">
                            <button class="remove-member" data-index="${index}" style="background: linear-gradient(135deg, #ff4500, #ff6347); color: white; border: none; border-radius: 6px; padding: 8px 12px; cursor: pointer; font-weight: bold; box-shadow: 0 2px 8px rgba(255, 69, 0, 0.3);">×</button>
                        </div>
                    `;
                    membersContainer.appendChild(memberDiv);
                });
            } else {
                // Add 21 empty crew member entries
                for (let i = 0; i < 21; i++) {
                    const memberDiv = document.createElement('div');
                    memberDiv.className = 'crew-member-item';
                    memberDiv.draggable = true;
                    memberDiv.dataset.index = i;
                    memberDiv.style.cssText = 'margin-bottom: 10px; padding: 12px; border: 1px solid #d2b48c; border-radius: 8px; background: linear-gradient(135deg, #faf8f5 0%, #f5f1ed 100%); box-shadow: 0 2px 8px rgba(139, 69, 19, 0.1); cursor: grab; transition: all 0.2s ease;';
                    memberDiv.innerHTML = `
                        <div style="display: flex; gap: 10px; align-items: center;">
                            <div style="color: #8b4513; font-size: 12px; font-weight: bold; margin-right: 5px; min-width: 20px;">${i + 1}</div>
                            <input type="text" class="member-name" value="" placeholder="Name" style="flex: 2; padding: 8px; border: 1px solid #d2b48c; border-radius: 6px; background: white; font-size: 13px;">
                            <input type="text" class="member-classification" value="" placeholder="Classification" style="flex: 1; padding: 8px; border: 1px solid #d2b48c; border-radius: 6px; background: white; font-size: 13px;">
                            <button class="remove-member" style="background: linear-gradient(135deg, #ff4500, #ff6347); color: white; border: none; border-radius: 6px; padding: 8px 12px; cursor: pointer; font-weight: bold; box-shadow: 0 2px 8px rgba(255, 69, 0, 0.3);">×</button>
                        </div>
                    `;
                    membersContainer.appendChild(memberDiv);
                }
            }
        }
    }

    // Initialize drag and drop functionality
    function initDragAndDrop() {
        const membersContainer = document.getElementById('crewMembersContainer');
        if (!membersContainer) return;

        // Remove existing event listeners to prevent duplicates
        const newContainer = membersContainer.cloneNode(true);
        membersContainer.parentNode.replaceChild(newContainer, membersContainer);
        
        // Get the new container reference
        const container = document.getElementById('crewMembersContainer');
        let draggedElement = null;

        // Drag start
        container.addEventListener('dragstart', function(e) {
            if (e.target.classList.contains('crew-member-item')) {
                draggedElement = e.target;
                e.target.style.opacity = '0.5';
                e.target.style.transform = 'scale(0.95)';
                e.dataTransfer.effectAllowed = 'move';
            }
        });

        // Drag end
        container.addEventListener('dragend', function(e) {
            if (e.target.classList.contains('crew-member-item')) {
                e.target.style.opacity = '1';
                e.target.style.transform = 'scale(1)';
                draggedElement = null;
            }
        });

        // Drag over
        container.addEventListener('dragover', function(e) {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
        });

        // Drop
        container.addEventListener('drop', function(e) {
            e.preventDefault();
            
            if (draggedElement && e.target.closest('.crew-member-item')) {
                const targetElement = e.target.closest('.crew-member-item');
                
                if (draggedElement !== targetElement) {
                    // Get the positions
                    const draggedIndex = parseInt(draggedElement.dataset.index);
                    const targetIndex = parseInt(targetElement.dataset.index);
                    
                    // Reorder the crew data
                    const [movedMember] = crewData.crewMembers.splice(draggedIndex, 1);
                    crewData.crewMembers.splice(targetIndex, 0, movedMember);
                    
                    // Refresh the UI to show new order
                    refreshConfigUI();
                    
                    // Show notification
                    showNotification('Crew member reordered!', 'success');
                }
            }
        });
    }

    // Update crew data from form
    function updateFromForm() {
        // Update parameters
        crewData.crewNumber = document.getElementById('crewNumber').value;
        crewData.fireName = document.getElementById('fireName').value;
        crewData.fireNumber = document.getElementById('fireNumber').value;

        // Update crew members
        const memberInputs = document.querySelectorAll('.member-name');
        const classificationInputs = document.querySelectorAll('.member-classification');
        
        crewData.crewMembers = [];
        for (let i = 0; i < memberInputs.length; i++) {
            const name = memberInputs[i].value.trim();
            const classification = classificationInputs[i].value.trim();
            if (name && classification) {
                crewData.crewMembers.push({ name, classification });
            }
        }

        // Generate and display URLs
        updateUrls();
        showNotification('URLs updated successfully!', 'success');
    }

    // Add event listeners for remove buttons
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('remove-member')) {
            e.target.closest('div').remove();
        }
    });

    // Initial URL generation (will be empty initially)
    updateUrls();

    // Connect the config button to the new section
    const openConfigBtn = document.getElementById('open-config-btn');
    if (openConfigBtn) {
        openConfigBtn.addEventListener('click', createConfigUI);
    }
}

// Function to display URLs in the UI
function displayUrlsInUI(fullUrl, simpleUrl) {
    // Remove existing container if it exists
    const existingContainer = document.getElementById('url-container');
    if (existingContainer) {
        existingContainer.remove();
    }

    // Create the container
    const urlContainer = document.createElement('div');
    urlContainer.id = 'url-container';
    urlContainer.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: linear-gradient(135deg, #faf8f5 0%, #f5f1ed 100%);
        border: 3px solid #8b4513;
        border-radius: 12px;
        padding: 20px;
        max-width: 500px;
        box-shadow: 0 8px 25px rgba(139, 69, 19, 0.4);
        z-index: 1000;
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        font-size: 14px;
        animation: slideInFromBottom 0.3s ease-out;
    `;
    
    // Add title with fire emoji
    const title = document.createElement('h3');
    title.innerHTML = '🔥 Generated URLs';
    title.style.cssText = 'margin: 0 0 15px 0; color: #8b4513; font-size: 16px; text-align: center; text-shadow: 1px 1px 2px rgba(139, 69, 19, 0.2);';
    urlContainer.appendChild(title);
    
    // Full URL section (with crew data)
    const fullUrlSection = createUrlSection('🔥 Full URL (with crew data)', fullUrl, '#27ae60');
    urlContainer.appendChild(fullUrlSection);
    
    // Simple URL section
    const simpleUrlSection = createUrlSection('📋 Simple URL (crew info only)', simpleUrl, '#e67e22');
    urlContainer.appendChild(simpleUrlSection);
    
    // Add close button
    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '×';
    closeBtn.style.cssText = `
        position: absolute;
        top: 15px;
        right: 20px;
        background: linear-gradient(135deg, #ff4500, #ff6347);
        border: none;
        font-size: 20px;
        cursor: pointer;
        color: white;
        border-radius: 50%;
        width: 30px;
        height: 30px;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 2px 8px rgba(255, 69, 0, 0.3);
        transition: transform 0.2s ease;
    `;
    closeBtn.addEventListener('mouseenter', () => {
        closeBtn.style.transform = 'scale(1.1)';
    });
    closeBtn.addEventListener('mouseleave', () => {
        closeBtn.style.transform = 'scale(1)';
    });
    closeBtn.addEventListener('click', () => {
        urlContainer.style.animation = 'slideOutToBottom 0.3s ease-out';
        setTimeout(() => urlContainer.remove(), 300);
    });
    urlContainer.appendChild(closeBtn);
    
    // Add to page
    document.body.appendChild(urlContainer);
    
    // Auto-remove after 60 seconds
    setTimeout(() => {
        if (urlContainer.parentNode) {
            urlContainer.style.animation = 'slideOutToBottom 0.3s ease-out';
            setTimeout(() => urlContainer.remove(), 300);
        }
    }, 60000);
}

// Helper function to create URL sections with copy buttons
function createUrlSection(label, url, color) {
    const section = document.createElement('div');
    section.style.cssText = 'margin-bottom: 12px;';
    
    // Label
    const labelDiv = document.createElement('div');
    labelDiv.innerHTML = `<strong>${label}:</strong>`;
    labelDiv.style.cssText = 'margin-bottom: 6px; color: #8b4513; font-size: 12px;';
    section.appendChild(labelDiv);
    
    // URL container with copy button
    const urlContainer = document.createElement('div');
    urlContainer.style.cssText = `
        display: flex;
        align-items: center;
        gap: 8px;
        background: rgba(255, 255, 255, 0.8);
        border: 2px solid #d2b48c;
        border-radius: 8px;
        padding: 10px;
        position: relative;
    `;
    
    // URL text with scrollable container
    const urlText = document.createElement('div');
    urlText.style.cssText = `
        flex: 1;
        color: ${color};
        font-family: 'Courier New', monospace;
        font-size: 10px;
        line-height: 1.2;
        padding-right: 10px;
        max-height: 80px;
        overflow-y: auto;
        overflow-x: hidden;
        background: rgba(0, 0, 0, 0.02);
        border-radius: 4px;
        padding: 8px;
        border: 1px solid rgba(0, 0, 0, 0.1);
    `;
    
    // Format URL with line breaks for readability
    const formattedUrl = url.replace(/[?&]/g, '\n$&');
    urlText.textContent = formattedUrl;
    
    urlContainer.appendChild(urlText);
    
    // Copy button
    const copyBtn = document.createElement('button');
    copyBtn.innerHTML = '📋';
    copyBtn.title = 'Copy URL';
    copyBtn.style.cssText = `
        background: linear-gradient(135deg, ${color}, ${color}dd);
        color: white;
        border: none;
        border-radius: 6px;
        padding: 8px 12px;
        cursor: pointer;
        font-size: 16px;
        font-weight: bold;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
        transition: all 0.2s ease;
        flex-shrink: 0;
    `;
    
    copyBtn.addEventListener('mouseenter', () => {
        copyBtn.style.transform = 'scale(1.05)';
        copyBtn.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.3)';
    });
    
    copyBtn.addEventListener('mouseleave', () => {
        copyBtn.style.transform = 'scale(1)';
        copyBtn.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.2)';
    });
    
    copyBtn.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(url);
            copyBtn.innerHTML = '✅';
            copyBtn.style.background = 'linear-gradient(135deg, #27ae60, #2ecc71)';
            showNotification('URL copied to clipboard!', 'success');
            
            // Reset button after 2 seconds
            setTimeout(() => {
                copyBtn.innerHTML = '📋';
                copyBtn.style.background = `linear-gradient(135deg, ${color}, ${color}dd)`;
            }, 2000);
        } catch (err) {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = url;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            
            copyBtn.innerHTML = '✅';
            copyBtn.style.background = 'linear-gradient(135deg, #27ae60, #2ecc71)';
            showNotification('URL copied to clipboard!', 'success');
            
            setTimeout(() => {
                copyBtn.innerHTML = '📋';
                copyBtn.style.background = `linear-gradient(135deg, ${color}, ${color}dd)`;
            }, 2000);
        }
    });
    
    urlContainer.appendChild(copyBtn);
    section.appendChild(urlContainer);
    
    return section;
}

// Add scroll effect to header
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.backgroundColor = '#fff';
        header.style.backdropFilter = 'none';
    }
});

// Utility function to debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimize scroll performance
const optimizedScrollHandler = debounce(function() {
    // Any additional scroll-based functionality can go here
}, 10);

window.addEventListener('scroll', optimizedScrollHandler);