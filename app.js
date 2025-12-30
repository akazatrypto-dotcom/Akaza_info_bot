// ======================
// الملف الرئيسي للتطبيق المحدث
// الإعلانات الحقيقية جاهزة
// ======================

document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ التطبيق جاهز للعمل');
    console.log('📺 مكتبة الإعلانات:', typeof window.showGiga);
    
    // العناصر الرئيسية
    const languageScreen = document.getElementById('languageScreen');
    const loadingScreen = document.getElementById('loadingScreen');
    const errorScreen = document.getElementById('errorScreen');
    const mainContent = document.getElementById('mainContent');
    const continueBtn = document.getElementById('continueBtn');
    const backBtn = document.getElementById('backBtn');
    const showAdBtn = document.getElementById('showAdBtn');
    const adCountNumber = document.getElementById('adCountNumber');
    const copyToast = document.getElementById('copyToast');
    const toastMessage = document.getElementById('toastMessage');
    
    // المتغيرات
    let selectedLanguage = null;
    let adCount = parseInt(localStorage.getItem('adCount')) || 0;
    
    // تحديث عداد الإعلانات
    adCountNumber.textContent = adCount;
    
    // تهيئة واجهة اختيار اللغة
    initializeLanguageSelector();
    
    // أحداث الأزرار
    continueBtn.addEventListener('click', handleContinue);
    backBtn.addEventListener('click', handleBack);
    showAdBtn.addEventListener('click', handleShowAd);
    
    // أحداث نسخ النصوص
    setupCopyButtons();
    
    // التحقق من لغة محفوظة مسبقاً
    checkSavedLanguage();
});

// تهيئة قائمة اللغات
function initializeLanguageSelector() {
    const grid = document.getElementById('languagesGrid');
    grid.innerHTML = '';
    
    window.languages.forEach(lang => {
        const button = document.createElement('button');
        button.className = 'language-btn';
        button.dataset.lang = lang.code;
        button.innerHTML = `
            <div class="flag">${lang.flag}</div>
            <div class="name">${lang.name}</div>
            <small>${lang.native}</small>
        `;
        
        button.addEventListener('click', function() {
            selectLanguage(lang.code);
        });
        
        grid.appendChild(button);
    });
}

// اختيار لغة
function selectLanguage(langCode) {
    // إلغاء تحديد جميع الأزرار
    document.querySelectorAll('.language-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // تحديد الزر المختار
    const selectedBtn = document.querySelector(`[data-lang="${langCode}"]`);
    if (selectedBtn) {
        selectedBtn.classList.add('active');
        selectedLanguage = langCode;
        
        // تفعيل زر المتابعة
        const continueBtn = document.getElementById('continueBtn');
        continueBtn.disabled = false;
        
        // تحديث نص زر المتابعة
        const continueText = document.getElementById('continueText');
        const langName = window.getLanguageName(langCode);
        continueText.textContent = `${window.translate('continue', langCode)} (${langName})`;
    }
}

// التعامل مع زر المتابعة
function handleContinue() {
    if (!selectedLanguage) return;
    
    // حفظ اللغة المختارة
    localStorage.setItem('telegram_app_language', selectedLanguage);
    
    // الانتقال لشاشة التحميل
    document.getElementById('languageScreen').style.display = 'none';
    document.getElementById('loadingScreen').classList.add('active');
    
    // تحديث النصوص
    updateUIText(selectedLanguage);
    
    // التحقق من تلجرام وتحميل المعلومات
    setTimeout(() => {
        checkTelegramAndLoad(selectedLanguage);
    }, 800);
}

// التعامل مع زر العودة
function handleBack() {
    document.getElementById('mainContent').classList.remove('active');
    document.getElementById('languageScreen').style.display = 'block';
    selectedLanguage = null;
    document.getElementById('continueBtn').disabled = true;
}

// 🔥 التعامل مع زر عرض الإعلان - النسخة النهائية
function handleShowAd() {
    const button = document.getElementById('showAdBtn');
    const originalHTML = button.innerHTML;
    const lang = localStorage.getItem('telegram_app_language') || 'ar';
    
    // تغيير النص أثناء التحميل
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ' + 
                       (lang === 'ar' ? 'جاري تحميل الإعلان...' : 'Loading ad...');
    button.disabled = true;
    
    console.log('🔄 بدء تشغيل الإعلان...');
    
    // ✅ استدعاء الإعلانات الحقيقية
    if (typeof window.showGiga === 'function') {
        console.log('📢 جارٍ عرض إعلان Giga...');
        
        window.showGiga()
            .then(() => {
                console.log('✅ الإعلان تمت مشاهدته بنجاح!');
                
                // مكافأة المستخدم بعد مشاهدة الإعلان
                rewardUser(lang);
                
                // استعادة الزر
                button.innerHTML = originalHTML;
                button.disabled = false;
            })
            .catch(error => {
                console.error('❌ خطأ في الإعلان:', error);
                
                // رسالة خطأ
                showToast(
                    lang === 'ar' ? 'حدث خطأ في عرض الإعلان' : 'Error showing ad',
                    'error'
                );
                
                // استعادة الزر
                button.innerHTML = originalHTML;
                button.disabled = false;
            });
    } else {
        console.warn('⚠️ مكتبة الإعلانات غير موجودة، استخدام المحاكاة');
        
        // محاكاة الإعلان لمدة 3 ثواني
        setTimeout(() => {
            rewardUser(lang);
            button.innerHTML = originalHTML;
            button.disabled = false;
        }, 3000);
    }
}

// مكافأة المستخدم بعد مشاهدة الإعلان
function rewardUser(lang = 'ar') {
    // زيادة العداد
    let adCount = parseInt(localStorage.getItem('adCount')) || 0;
    adCount++;
    localStorage.setItem('adCount', adCount);
    
    // تحديث الواجهة
    document.getElementById('adCountNumber').textContent = adCount;
    
    // عرض رسالة النجاح
    const message = lang === 'ar' 
        ? 'شكراً لك! تمت مشاهدة الإعلان بنجاح 🎉' 
        : 'Thank you! Ad watched successfully 🎉';
    showToast(message, 'success');
    
    // تأثير جميل على الزر
    const button = document.getElementById('showAdBtn');
    const originalBg = button.style.background;
    button.style.background = 'linear-gradient(135deg, #00b894 0%, #00cec9 100%)';
    
    setTimeout(() => {
        button.style.background = originalBg;
    }, 1000);
}

// إعداد أزرار النسخ
function setupCopyButtons() {
    document.querySelectorAll('.copy-btn').forEach(button => {
        button.addEventListener('click', function() {
            const textToCopy = this.getAttribute('data-text');
            const lang = localStorage.getItem('telegram_app_language') || 'ar';
            
            copyToClipboard(textToCopy, lang);
        });
    });
}

// نسخ النص للحافظة
function copyToClipboard(text, lang = 'ar') {
    navigator.clipboard.writeText(text).then(() => {
        const message = lang === 'ar' 
            ? 'تم نسخ النص إلى الحافظة! 📋' 
            : 'Text copied to clipboard! 📋';
        showToast(message, 'success');
    }).catch(err => {
        const message = lang === 'ar' 
            ? 'حدث خطأ في النسخ' 
            : 'Copy failed';
        showToast(message, 'error');
    });
}

// عرض رسالة Toast
function showToast(message, type = 'success') {
    const toast = document.getElementById('copyToast');
    const toastMessage = document.getElementById('toastMessage');
    
    // تغيير اللون حسب النوع
    if (type === 'success') {
        toast.style.background = 'linear-gradient(135deg, #00b894 0%, #00cec9 100%)';
    } else {
        toast.style.background = 'linear-gradient(135deg, #ff6b6b 0%, #ff8e8e 100%)';
    }
    
    toastMessage.textContent = message;
    toast.classList.add('show');
    
    // إخفاء الرسالة بعد 3 ثواني
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// التحقق من لغة محفوظة
function checkSavedLanguage() {
    const savedLang = localStorage.getItem('telegram_app_language');
    if (savedLang && window.translations[savedLang]) {
        // تخطي شاشة اللغة
        selectedLanguage = savedLang;
        document.getElementById('languageScreen').style.display = 'none';
        document.getElementById('loadingScreen').classList.add('active');
        updateUIText(savedLang);
        
        setTimeout(() => {
            checkTelegramAndLoad(savedLang);
        }, 800);
    }
}

// التحقق من تلجرام وتحميل المعلومات
function checkTelegramAndLoad(lang) {
    if (window.Telegram && Telegram.WebApp) {
        initTelegramApp(lang);
    } else {
        showErrorScreen(lang);
    }
}

// تهيئة تطبيق تلجرام
function initTelegramApp(lang) {
    Telegram.WebApp.ready();
    Telegram.WebApp.expand();
    
    const user = Telegram.WebApp.initDataUnsafe.user;
    
    if (user) {
        setTimeout(() => {
            document.getElementById('loadingScreen').classList.remove('active');
            displayUserInfo(user, lang);
        }, 1200);
    } else {
        showErrorScreen(lang);
    }
    
    Telegram.WebApp.setHeaderColor('#0088cc');
    Telegram.WebApp.setBackgroundColor('#f5f7fa');
    
    Telegram.WebApp.BackButton.show();
    Telegram.WebApp.BackButton.onClick(() => {
        Telegram.WebApp.close();
    });
}

// عرض معلومات المستخدم
function displayUserInfo(user, lang) {
    // تحديث النصوص
    updateUIText(lang);
    
    // الاسم الكامل
    const fullName = `${user.first_name || ''} ${user.last_name || ''}`.trim();
    document.getElementById('userFullName').textContent = 
        fullName || window.translate('noName', lang);
    
    // اسم المستخدم
    const username = user.username ? `@${user.username}` : window.translate('noUsername', lang);
    document.getElementById('userName').textContent = username;
    document.getElementById('username').textContent = username;
    
    // معرف المستخدم
    document.getElementById('userId').textContent = user.id;
    
    // صورة الملف الشخصي
    if (user.photo_url) {
        const avatarImg = document.getElementById('userAvatar');
        avatarImg.src = user.photo_url;
        avatarImg.style.display = 'block';
        document.getElementById('defaultAvatar').style.display = 'none';
        
        avatarImg.onerror = function() {
            this.style.display = 'none';
            document.getElementById('defaultAvatar').style.display = 'flex';
        };
    }
    
    // لغة المستخدم الحقيقية
    const userLangCode = user.language_code || 'en';
    const languageDisplay = getLanguageDisplayName(userLangCode, lang);
    document.getElementById('language').textContent = languageDisplay;
    
    // نوع الحساب
    document.getElementById('isBot').textContent = 
        user.is_bot ? window.translate('bot', lang) : window.translate('human', lang);
    
    // إظهار المحتوى الرئيسي
    document.getElementById('mainContent').classList.add('active');
}

// الحصول على اسم اللغة للعرض
function getLanguageDisplayName(langCode, currentLang) {
    const langMap = {
        'ar': `العربية 🇸🇦`,
        'en': `English 🇺🇸`,
        'ru': `Русский 🇷🇺`,
        'es': `Español 🇪🇸`,
        'fr': `Français 🇫🇷`,
        'tr': `Türkçe 🇹🇷`,
        'fa': `فارسی 🇮🇷`,
        'de': `Deutsch 🇩🇪`,
        'hi': `हिन्दी 🇮🇳`,
        'zh': `中文 🇨🇳`,
        'pt': `Português 🇵🇹`,
        'ja': `日本語 🇯🇵`
    };
    
    return langMap[langCode] || `${langCode.toUpperCase()}`;
}

// تحديث النصوص في الواجهة
function updateUIText(lang) {
    const t = window.translations[lang] || window.translations.en;
    
    // تحديث جميع العناصر
    document.title = t.title;
    document.getElementById('languageTitle').textContent = t.chooseLanguage;
    document.getElementById('languageSubtitle').textContent = t.pleaseChoose;
    document.getElementById('loadingText').textContent = t.loading;
    document.getElementById('errorTitle').textContent = t.errorTitle;
    document.getElementById('errorMessage').textContent = t.errorMessage;
    document.getElementById('telegramBtnText').textContent = t.openTelegram;
    
    // قسم المعلومات
    document.getElementById('infoTitle').textContent = t.title;
    document.getElementById('labelUserId').textContent = t.userId;
    document.getElementById('labelUsername').textContent = t.username;
    document.getElementById('labelLanguage').textContent = t.language;
    document.getElementById('labelAccountType').textContent = t.accountType;
    
    // قسم التبرع
    document.getElementById('donationTitle').textContent = 'الدعم والتبرع';
    document.getElementById('freeDonationTitle').textContent = 'التبرع المجاني';
    document.getElementById('freeDonationDesc').textContent = 'مشاهدة الإعلانات لدعم التطبيق';
    document.getElementById('watchAdText').textContent = 'مشاهدة إعلان';
    document.getElementById('paidDonationTitle').textContent = 'التبرع المدفوع';
    document.getElementById('paidDonationDesc').textContent = 'ادعمنا عبر منصات الدفع التالية';
    document.getElementById('donationNote').textContent = 'شكراً لدعمك! كل تبرع يساعد في تطوير التطبيق';
    
    document.getElementById('backText').textContent = t.back;
    document.getElementById('footerText').textContent = t.footer;
}

// عرض شاشة الخطأ
function showErrorScreen(lang) {
    document.getElementById('loadingScreen').classList.remove('active');
    updateUIText(lang);
    document.getElementById('errorScreen').classList.add('active');
}

// فتح في تلجرام
window.openInTelegram = function() {
    const botUsername = 'myinfobot'; // غير هذا لاسم بوتك
    const telegramUrl = `https://t.me/${botUsername}`;
    window.open(telegramUrl, '_blank');
};