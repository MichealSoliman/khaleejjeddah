// Fallback only: lists are pre-rendered by scripts/build-partials.js (keep in sync).
const servicesList = [
    { name: "جميع خدمات نقل العفش", url: "/services/" },
    { name: "نقل الأثاث المنزلي بجدة", url: "/furniture-moving-in-jeddah/" },
    { name: "نقل عفش شقق بجدة", url: "/apartment-furniture-moving-jeddah/" },
    { name: "نقل عفش فلل بجدة", url: "/villa-furniture-moving-jeddah/" },
    { name: "تغليف العفش بجدة", url: "/furniture-packing-jeddah/" },
    { name: "فك وتركيب الأثاث بجدة", url: "/furniture-assembly-jeddah/" },
    { name: "دينا نقل عفش بجدة", url: "/furniture-moving-truck-in-jeddah/" },
    { name: "دباب نقل عفش بجدة", url: "/small-truck-furniture-moving-jeddah/" },
    { name: "عمال تحميل وتنزيل بجدة", url: "/loading-unloading-workers-jeddah/" },
    { name: "نقل غرف النوم بجدة", url: "/bedroom-moving-jeddah/" },
    { name: "نقل المطابخ بجدة", url: "/kitchen-moving-jeddah/" },
    { name: "نقل الأجهزة الكهربائية", url: "/electrical-appliances-moving-jeddah/" },
    { name: "نقل المكاتب والشركات", url: "/office-and-company-moving-jeddah/" },
    { name: "تخزين الأثاث بجدة", url: "/furniture-storage-in-jeddah/" },
    { name: "التخلص من الأثاث القديم", url: "/old-furniture-removal-jeddah/" },
    { name: "النقل من جدة إلى المدن", url: "/cities/" },
    { name: "أسعار نقل العفش بجدة", url: "/furniture-moving-prices-in-jeddah/" }
];

document.addEventListener("DOMContentLoaded", () => {
    const desktopDropdown = document.getElementById("desktop-services-dropdown");
    const mobileDropdown = document.getElementById("mobile-services-dropdown");

    if (desktopDropdown && desktopDropdown.children.length === 0) {
        servicesList.forEach(service => {
            const li = document.createElement("li");
            li.innerHTML = `<a href="${service.url}" class="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-primary transition">${service.name}</a>`;
            desktopDropdown.appendChild(li);
        });
    }

    if (mobileDropdown && mobileDropdown.children.length === 0) {
        servicesList.forEach(service => {
            const li = document.createElement("li");
            li.innerHTML = `<a href="${service.url}" class="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-primary transition border-b border-gray-100 last:border-0">${service.name}</a>`;
            mobileDropdown.appendChild(li);
        });
    }

});
