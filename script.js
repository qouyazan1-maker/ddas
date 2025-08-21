// تأثير التدرج اللوني للخلفية عند التمرير
document.addEventListener('DOMContentLoaded', function() {
    // إنشاء عنصر التدرج إذا لم يكن موجوداً
    let scrollGradient = document.getElementById('scroll-gradient');
    if (!scrollGradient) {
        scrollGradient = document.createElement('div');
        scrollGradient.id = 'scroll-gradient';
        scrollGradient.className = 'scroll-gradient gradient-level-0';
        document.body.appendChild(scrollGradient);
    }
    
    // إنشاء شريط التقدم
    let progressBar = document.querySelector('.progress-bar');
    if (!progressBar) {
        progressBar = document.createElement('div');
        progressBar.className = 'progress-bar';
        progressBar.style.width = '0%';
        document.body.appendChild(progressBar);
    }
    
    // دالة تحديث التدرج اللوني
    function updateScrollGradient() {
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollPercent = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
        
        // تحديث شريط التقدم
        if (progressBar) {
            progressBar.style.width = scrollPercent + '%';
        }
        
        // تحديث التدرج اللوني
        if (scrollGradient) {
            // إزالة جميع فئات التدرج السابقة
            scrollGradient.className = 'scroll-gradient';
            
            // تحديد مستوى التدرج بناءً على نسبة التمرير
            let gradientLevel = 0;
            if (scrollPercent > 80) {
                gradientLevel = 5;
            } else if (scrollPercent > 60) {
                gradientLevel = 4;
            } else if (scrollPercent > 40) {
                gradientLevel = 3;
            } else if (scrollPercent > 20) {
                gradientLevel = 2;
            } else if (scrollPercent > 10) {
                gradientLevel = 1;
            }
            
            // إضافة فئة التدرج الجديدة
            scrollGradient.classList.add(`gradient-level-${gradientLevel}`);
        }
    }
    
    // إضافة مستمع الأحداث للتمرير
    window.addEventListener('scroll', updateScrollGradient);
    
    // تشغيل الدالة مرة واحدة عند التحميل
    updateScrollGradient();
});

// دوال إضافية للتحكم في القوائم والتفاعل
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    const overlay = document.getElementById('mobile-overlay');
    const burger = document.getElementById('burger');
    
    if (burger && burger.checked) {
        if (mobileMenu) mobileMenu.classList.add('active');
        if (overlay) overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    } else {
        if (mobileMenu) mobileMenu.classList.remove('active');
        if (overlay) overlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

function closeMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    const overlay = document.getElementById('mobile-overlay');
    const burger = document.getElementById('burger');
    
    if (mobileMenu) mobileMenu.classList.remove('active');
    if (overlay) overlay.classList.remove('active');
    if (burger) burger.checked = false;
    document.body.style.overflow = 'auto';
}

function showSection(sectionId) {
    console.log('Showing section:', sectionId);
    // يمكن تطوير هذه الدالة لاحقاً لإظهار الأقسام المختلفة
}

// إغلاق القائمة عند النقر خارجها
document.addEventListener('click', function(event) {
    const mobileMenu = document.getElementById('mobile-menu');
    const burger = document.querySelector('.burger');
    
    if (mobileMenu && burger && !mobileMenu.contains(event.target) && !burger.contains(event.target)) {
        closeMobileMenu();
    }
});

// تعيين السنة الحالية
document.addEventListener('DOMContentLoaded', function() {
    const currentYearElement = document.getElementById('current-year');
    if (currentYearElement) {
        currentYearElement.textContent = new Date().getFullYear();
    }
});