document.addEventListener("DOMContentLoaded", function () {
    // 1. جلب جميع عناصر التصفية والبحث من الـ HTML
    const searchInput = document.querySelector(".filter-bar input[type='text']");
    const categoryFilter = document.getElementById("categoryfilter");
    const locationFilter = document.getElementById("locationfilter");
    const dateFilter = document.querySelector(".filter-bar input[type='date']");
    const cards = document.querySelectorAll(".event-card2");

    // 2. دالة الفلترة الشاملة (تدمج البحث النصي، التصنيف، الموقع، والتاريخ)
    function filterEvents() {
        const searchText = searchInput.value.toLowerCase().trim();
        const selectedCategory = categoryFilter.value;
        const selectedLocation = locationFilter.value;
        const selectedDate = dateFilter.value; // الصيغة المسترجعة تكون YYYY-MM-DD

        cards.forEach(function (card) {
            // جلب بيانات الكرت الحالي
            const cardCategory = card.dataset.category;
            const cardLocation = card.dataset.location;
            const cardTitle = card.querySelector("h2").textContent.toLowerCase();
            
            // تحويل تاريخ الكرت من صيغة (D - M - YYYY) إلى صيغة المقارنة القياسية (YYYY-MM-DD)
            const rawDateText = card.querySelector(".date").textContent.trim();
            const dateParts = rawDateText.split("-").map(p => p.trim());
            // إضافة صفر حشو للأيام والشهور الفردية (مثال: 8 تصبح 08)
            const formattedDay = dateParts[0].padStart(2, '0');
            const formattedMonth = dateParts[1].padStart(2, '0');
            const formattedYear = dateParts[2];
            const cardDate = `${formattedYear}-${formattedMonth}-${formattedDay}`;

            // شروط التصفية الأربعة
            const searchMatch = cardTitle.includes(searchText);
            const categoryMatch = selectedCategory === "all" || selectedCategory === cardCategory;
            const locationMatch = selectedLocation === "all" || selectedLocation === cardLocation;
            const dateMatch = !selectedDate || selectedDate === cardDate;

            // إظهار الكرت فقط إذا تحققت جميع الشروط الأربعة معاً
            if (searchMatch && categoryMatch && locationMatch && dateMatch) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }
        });
    }

    // 3. ربط جميع عناصر التحكم بمستمع الأحداث لتشغيل الفلترة فوراً عند أي تغيير
    searchInput.addEventListener("input", filterEvents); // يعمل فوراً أثناء الكتابة في حقل البحث
    categoryFilter.addEventListener("change", filterEvents);
    locationFilter.addEventListener("change", filterEvents);
    dateFilter.addEventListener("change", filterEvents);

    // تفعيل زر "بحث" ليقوم بإعادة تصفية الفعاليات عند الضغط عليه (إجراء إضافي للمستخدم)
    const searchBtn = document.querySelector(".filter-bar button");
    if (searchBtn) {
        searchBtn.addEventListener("click", function(e) {
            e.preventDefault(); // منع سلوك الفورم الافتراضي في حال وجوده
            filterEvents();
        });
    }
});

    