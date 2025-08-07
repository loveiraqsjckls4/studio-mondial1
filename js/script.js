// JavaScript الرئيسي للموقع

document.addEventListener('DOMContentLoaded', function() {
    // تهيئة المتغيرات
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const galleryGrid = document.getElementById('galleryGrid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const closeModal = document.querySelector('.close');

    // تهيئة القائمة المتنقلة
    initMobileMenu();
    
    // تهيئة التنقل السلس
    initSmoothScrolling();
    
    // تهيئة معرض الصور
    initGallery();
    
    // تهيئة المودال
    initModal();

    // دالة تهيئة القائمة المتنقلة
    function initMobileMenu() {
        if (hamburger && navMenu) {
            hamburger.addEventListener('click', function() {
                hamburger.classList.toggle('active');
                navMenu.classList.toggle('active');
            });

            // إغلاق القائمة عند النقر على رابط
            navLinks.forEach(link => {
                link.addEventListener('click', function() {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                });
            });
        }
    }

    // دالة التنقل السلس
    function initSmoothScrolling() {
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80; // تعديل للهيدر الثابت
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // دالة تهيئة معرض الصور
    function initGallery() {
        if (galleryGrid) {
            loadGalleryImages('all');
            
            // إضافة مستمعي الأحداث لأزرار التصفية
            filterButtons.forEach(button => {
                button.addEventListener('click', function() {
                    // إزالة الفئة النشطة من جميع الأزرار
                    filterButtons.forEach(btn => btn.classList.remove('active'));
                    // إضافة الفئة النشطة للزر المحدد
                    this.classList.add('active');
                    
                    // تحميل الصور المفلترة
                    const category = this.getAttribute('data-filter');
                    loadGalleryImages(category);
                });
            });
        }
    }

    // دالة تحميل صور المعرض
    function loadGalleryImages(category) {
        const images = filterImages(category);
        
        if (images.length === 0) {
            // عرض رسالة عدم وجود صور
            galleryGrid.innerHTML = `
                <div class="gallery-placeholder">
                    <div class="placeholder-content">
                        <i class="fas fa-images"></i>
                        <p>لا توجد صور في هذه الفئة حالياً</p>
                        <p class="placeholder-note">يمكنك إضافة الصور عبر تعديل ملف images.js</p>
                    </div>
                </div>
            `;
            return;
        }

        // إنشاء HTML للصور
        const imagesHTML = images.map(image => `
            <div class="gallery-item" data-category="${image.category}" data-id="${image.id}">
                <img src="${image.src}" alt="${image.title}" loading="lazy">
                <div class="gallery-overlay">
                    <div class="gallery-info">
                        <h4>${image.title}</h4>
                        <p>${image.description}</p>
                    </div>
                </div>
            </div>
        `).join('');

        galleryGrid.innerHTML = imagesHTML;

        // إضافة مستمعي الأحداث للصور
        const galleryItems = galleryGrid.querySelectorAll('.gallery-item');
        galleryItems.forEach(item => {
            item.addEventListener('click', function() {
                const imageId = this.getAttribute('data-id');
                openImageModal(imageId);
            });
        });

        // تطبيق تأثير الظهور التدريجي
        animateGalleryItems();
    }

    // دالة تطبيق تأثير الظهور التدريجي
    function animateGalleryItems() {
        const galleryItems = galleryGrid.querySelectorAll('.gallery-item');
        galleryItems.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                item.style.transition = 'all 0.5s ease';
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }

    // دالة تهيئة المودال
    function initModal() {
        if (modal && closeModal) {
            // إغلاق المودال عند النقر على X
            closeModal.addEventListener('click', closeImageModal);
            
            // إغلاق المودال عند النقر خارج الصورة
            modal.addEventListener('click', function(e) {
                if (e.target === modal) {
                    closeImageModal();
                }
            });
            
            // إغلاق المودال بمفتاح Escape
            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape' && modal.style.display === 'block') {
                    closeImageModal();
                }
            });
        }
    }

    // دالة فتح مودال الصورة
    function openImageModal(imageId) {
        const image = getImageById(imageId);
        if (image && modal && modalImage && modalTitle && modalDescription) {
            modalImage.src = image.src;
            modalImage.alt = image.title;
            modalTitle.textContent = image.title;
            modalDescription.textContent = image.description;
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden'; // منع التمرير في الخلفية
        }
    }

    // دالة إغلاق مودال الصورة
    function closeImageModal() {
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto'; // إعادة تفعيل التمرير
        }
    }

    // تأثير تغيير الهيدر عند التمرير
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (header) {
            if (window.scrollY > 100) {
                header.style.background = 'rgba(255, 255, 255, 0.98)';
                header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
            } else {
                header.style.background = 'rgba(255, 255, 255, 0.95)';
                header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            }
        }
    });

    // تأثيرات التمرير للعناصر
    function initScrollAnimations() {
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

        // مراقبة العناصر التي تحتاج تأثير ظهور
        const animatedElements = document.querySelectorAll('.service-card, .stat-item, .contact-item');
        animatedElements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = 'all 0.6s ease';
            observer.observe(element);
        });
    }

    // تهيئة تأثيرات التمرير
    initScrollAnimations();

    // دالة تحديث رقم الواتساب
    function updateWhatsAppNumber(newNumber) {
        const whatsappBtn = document.querySelector('.whatsapp-btn');
        if (whatsappBtn) {
            const currentHref = whatsappBtn.getAttribute('href');
            const newHref = currentHref.replace(/\d+/, newNumber);
            whatsappBtn.setAttribute('href', newHref);
        }
    }

    // دالة لإضافة تأثيرات إضافية للأزرار
    function initButtonEffects() {
        const buttons = document.querySelectorAll('.btn, .whatsapp-btn, .filter-btn');
        buttons.forEach(button => {
            button.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-2px)';
            });
            
            button.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
            });
        });
    }

    // تهيئة تأثيرات الأزرار
    initButtonEffects();

    // دالة لتحديث معلومات الاتصال
    function updateContactInfo(newInfo) {
        // تحديث رقم الهاتف
        if (newInfo.phone) {
            const phoneElements = document.querySelectorAll('.contact-details p, .contact-info-footer p');
            phoneElements.forEach(element => {
                if (element.textContent.includes('+966')) {
                    element.innerHTML = `<i class="fas fa-phone"></i> ${newInfo.phone}`;
                }
            });
        }

        // تحديث البريد الإلكتروني
        if (newInfo.email) {
            const emailElements = document.querySelectorAll('.contact-details p, .contact-info-footer p');
            emailElements.forEach(element => {
                if (element.textContent.includes('@')) {
                    element.innerHTML = `<i class="fas fa-envelope"></i> ${newInfo.email}`;
                }
            });
        }

        // تحديث العنوان
        if (newInfo.address) {
            const addressElements = document.querySelectorAll('.contact-details p, .contact-info-footer p');
            addressElements.forEach(element => {
                if (element.textContent.includes('الرياض')) {
                    element.innerHTML = `<i class="fas fa-map-marker-alt"></i> ${newInfo.address}`;
                }
            });
        }
    }

    // مثال على كيفية استخدام دالة تحديث معلومات الاتصال
    // updateContactInfo({
    //     phone: '+966 50 123 4567',
    //     email: 'info@studiomondial.com',
    //     address: 'الرياض، المملكة العربية السعودية'
    // });

    // دالة لإضافة تأثير الكتابة للعنوان الرئيسي
    function initTypewriterEffect() {
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle) {
            const text = heroTitle.textContent;
            heroTitle.textContent = '';
            
            let i = 0;
            const typeWriter = () => {
                if (i < text.length) {
                    heroTitle.textContent += text.charAt(i);
                    i++;
                    setTimeout(typeWriter, 100);
                }
            };
            
            // بدء التأثير بعد تحميل الصفحة
            setTimeout(typeWriter, 1000);
        }
    }

    // تطبيق تأثير الكتابة (اختياري)
    // initTypewriterEffect();

    console.log('تم تحميل موقع ستوديو مونديال بنجاح!');
});

