/* ==========================================================
   ABC ALI
   Residential Services Management System
   script.js
   Version 0.9.1
========================================================== */


/* ==========================================================
   STORAGE
========================================================== */

const STORAGE = {

    maintenance: "abcali_maintenance",
    cleaning: "abcali_cleaning",
    security: "abcali_security",

    notifications: "abcali_notifications",

    users: "abcali_users",

    units: "abcali_units",

    logs: "abcali_logs",

    currentUser: "abcali_user"

};


/* ==========================================================
   SAFE JSON
========================================================== */

function getStorage(key, fallback = []) {

    try {

        const value =
            localStorage.getItem(key);

        return value
            ? JSON.parse(value)
            : fallback;

    } catch (error) {

        console.error(error);

        return fallback;

    }

}


function setStorage(key, value) {

    localStorage.setItem(
        key,
        JSON.stringify(value)
    );

}


/* ==========================================================
   DATA
========================================================== */

let maintenanceRequests =
    getStorage(STORAGE.maintenance);

let cleaningRequests =
    getStorage(STORAGE.cleaning);

let securityRequests =
    getStorage(STORAGE.security);

let notifications =
    getStorage(STORAGE.notifications);

let systemUsers =
    getStorage(STORAGE.users);

let residentialUnits =
    getStorage(STORAGE.units);

let activityLogs =
    getStorage(STORAGE.logs);

let currentUser =
    getStorage(STORAGE.currentUser, null);


/* ==========================================================
   DEFAULT USERS
========================================================== */

function initializeUsers() {

    if (systemUsers.length > 0) {

        return;

    }

    systemUsers = [

        {
            id: "USR-000001",
            name: "المدير المفوض",
            username: "executive",
            password: "1234",
            role: "executive",
            phone: "",
            unitId: null,
            active: true,
            createdAt: currentDate()
        },

        {
            id: "USR-000002",
            name: "الإدارة",
            username: "manager",
            password: "1234",
            role: "manager",
            phone: "",
            unitId: null,
            active: true,
            createdAt: currentDate()
        },

        {
            id: "USR-000003",
            name: "القسم الفني",
            username: "technical",
            password: "1234",
            role: "technical",
            phone: "",
            unitId: null,
            active: true,
            createdAt: currentDate()
        },

        {
            id: "USR-000004",
            name: "قسم التنظيف",
            username: "cleaning",
            password: "1234",
            role: "cleaning",
            phone: "",
            unitId: null,
            active: true,
            createdAt: currentDate()
        },

        {
            id: "USR-000005",
            name: "قسم الأمن",
            username: "security",
            password: "1234",
            role: "security",
            phone: "",
            unitId: null,
            active: true,
            createdAt: currentDate()
        },

        {
            id: "USR-000006",
            name: "ساكن",
            username: "resident",
            password: "1234",
            role: "resident",
            phone: "",
            unitId: "UNIT-0001",
            active: true,
            createdAt: currentDate()
        }

    ];

    setStorage(
        STORAGE.users,
        systemUsers
    );

}


/* ==========================================================
   DEFAULT UNITS
========================================================== */

function initializeUnits() {

    if (residentialUnits.length > 0) {

        return;

    }

    residentialUnits = [];

    for (
        let i = 1;
        i <= 1000;
        i++
    ) {

        const number =
            String(i).padStart(4, "0");

        residentialUnits.push({

            id: "UNIT-" + number,

            number: i,

            building:
                "مبنى " +
                Math.ceil(i / 100),

            floor:
                ((i - 1) % 10) + 1,

            status:
                "مشغولة",

            residentId:
                i === 1
                    ? "USR-000006"
                    : null,

            createdAt:
                currentDate()

        });

    }

    setStorage(
        STORAGE.units,
        residentialUnits
    );

}


/* ==========================================================
   INITIALIZE
========================================================== */

initializeUsers();

initializeUnits();


/* ==========================================================
   SAVE ALL
========================================================== */

function saveData() {

    setStorage(
        STORAGE.maintenance,
        maintenanceRequests
    );

    setStorage(
        STORAGE.cleaning,
        cleaningRequests
    );

    setStorage(
        STORAGE.security,
        securityRequests
    );

    setStorage(
        STORAGE.notifications,
        notifications
    );

    setStorage(
        STORAGE.users,
        systemUsers
    );

    setStorage(
        STORAGE.units,
        residentialUnits
    );

    setStorage(
        STORAGE.logs,
        activityLogs
    );

}


/* ==========================================================
   CURRENT DATE
========================================================== */

function currentDate() {

    return new Date()
        .toLocaleString("ar-IQ");

}


/* ==========================================================
   ID GENERATOR
========================================================== */

function createNumber(prefix) {

    const random =
        Math.floor(
            100000 +
            Math.random() * 900000
        );

    return prefix + "-" + random;

}


/* ==========================================================
   ESCAPE HTML
========================================================== */

function escapeHTML(value) {

    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}


/* ==========================================================
   LOADING
========================================================== */

window.addEventListener(
    "load",
    () => {

        setTimeout(() => {

            const loading =
                document.getElementById(
                    "loadingScreen"
                );

            const app =
                document.getElementById("app");

            if (loading) {

                loading.style.display =
                    "none";

            }

            if (app) {

                app.style.display =
                    "block";

            }

            renderHomeStatistics();

            updateStatistics();

            if (currentUser) {

                showDashboard(
                    currentUser.role
                );

            }

        }, 900);

    }
);


/* ==========================================================
   PAGE NAVIGATION
========================================================== */

const pages =
    document.querySelectorAll(".page");

const navButtons =
    document.querySelectorAll(".navButton");


navButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            openPage(
                button.dataset.page
            );

        }
    );

});


function openPage(name) {

    pages.forEach(page => {

        page.classList.remove("active");

    });


    navButtons.forEach(button => {

        button.classList.remove("active");

    });


    const page =
        document.getElementById(
            name + "Page"
        );

    if (page) {

        page.classList.add("active");

    }


    const active =
        document.querySelector(
            `[data-page="${name}"]`
        );

    if (active) {

        active.classList.add("active");

    }


    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}


/* ==========================================================
   OPEN DATA BUTTONS
========================================================== */

document
    .querySelectorAll("[data-open]")
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                openPage(
                    button.dataset.open
                );

            }
        );

    });


/* ==========================================================
   TOAST
========================================================== */

function toast(message) {

    const container =
        document.getElementById(
            "toastContainer"
        );

    if (!container) return;


    const box =
        document.createElement("div");

    box.className = "toast";

    box.textContent = message;

    container.appendChild(box);


    setTimeout(() => {

        box.remove();

    }, 3500);

}


/* ==========================================================
   MODAL
========================================================== */

const modal =
    document.getElementById("modal");

const modalBody =
    document.getElementById("modalBody");

const closeModal =
    document.getElementById("closeModal");


if (closeModal) {

    closeModal.onclick = () => {

        modal.style.display = "none";

    };

}


function showModal(html) {

    modalBody.innerHTML = html;

    modal.style.display = "flex";

}


window.addEventListener(
    "click",
    event => {

        if (
            event.target === modal
        ) {

            modal.style.display =
                "none";

        }

    }
);


/* ==========================================================
   ACTIVITY LOG
========================================================== */

function addActivity(
    action,
    details = ""
) {

    activityLogs.unshift({

        id: createNumber("LOG"),

        action,

        details,

        userId:
            currentUser
                ? currentUser.id
                : null,

        userName:
            currentUser
                ? currentUser.name
                : "زائر",

        date: currentDate()

    });


    if (activityLogs.length > 1000) {

        activityLogs =
            activityLogs.slice(0, 1000);

    }


    setStorage(
        STORAGE.logs,
        activityLogs
    );

}


/* ==========================================================
   NOTIFICATION
========================================================== */

function addNotification(text) {

    notifications.unshift({

        id: createNumber("NOT"),

        text,

        date: currentDate(),

        read: false

    });


    if (notifications.length > 500) {

        notifications =
            notifications.slice(0, 500);

    }


    setStorage(
        STORAGE.notifications,
        notifications
    );

}


/* ==========================================================
   STATUS
========================================================== */

function statusClass(status) {

    if (
        status === "مكتمل" ||
        status === "تم الحل"
    ) {

        return "status-complete";

    }


    if (
        status === "جاري العمل" ||
        status === "قيد المعالجة"
    ) {

        return "status-progress";

    }


    return "status-new";

}


/* ==========================================================
   PRIORITY
========================================================== */

function priorityColor(priority) {

    switch (priority) {

        case "عاجل":
            return "#d64040";

        case "متوسط":
            return "#f5a524";

        default:
            return "#1ea65a";

    }

}


/* ==========================================================
   DEPARTMENT NAME
========================================================== */

function departmentName(dep) {

    switch (dep) {

        case "technical":
            return "الصيانة";

        case "cleaning":
            return "التنظيف";

        case "security":
            return "الأمن";

        default:
            return dep;

    }

}


/* ==========================================================
   FIND UNIT
========================================================== */

function findUnitByNumber(number) {

    return residentialUnits.find(
        unit =>
            String(unit.number) ===
            String(number)
    );

}


/* ==========================================================
   FIND USER
========================================================== */

function findUser(id) {

    return systemUsers.find(
        user => user.id === id
    );

}


/* ==========================================================
   LINK UNIT
========================================================== */

function linkResidentToUnit(
    userId,
    unitNumber
) {

    const unit =
        findUnitByNumber(unitNumber);

    if (!unit) {

        return false;

    }


    residentialUnits.forEach(item => {

        if (
            item.residentId === userId
        ) {

            item.residentId = null;

            if (
                item.status === "مشغولة"
            ) {

                item.status = "شاغرة";

            }

        }

    });


    unit.residentId = userId;

    unit.status = "مشغولة";


    const user =
        findUser(userId);

    if (user) {

        user.unitId = unit.id;

    }


    saveData();

    return true;

}


/* ==========================================================
   GET USER UNIT
========================================================== */

function getUserUnit(userId) {

    return residentialUnits.find(
        unit =>
            unit.residentId === userId
    );

}


/* ==========================================================
   CREATE REQUEST USER DATA
========================================================== */

function getRequestUserData(
    unitNumber,
    residentName,
    phone
) {

    let userId = null;

    const unit =
        findUnitByNumber(unitNumber);


    if (unit && unit.residentId) {

        userId =
            unit.residentId;

    }


    if (!userId && currentUser) {

        if (
            currentUser.role ===
            "resident"
        ) {

            userId =
                currentUser.id;

        }

    }


    return {

        userId,

        resident:
            residentName,

        phone,

        unit:
            String(unitNumber)

    };

}


/* ==========================================================
   MAINTENANCE FORM
========================================================== */

const maintenanceForm =
    document.getElementById(
        "maintenanceForm"
    );


if (maintenanceForm) {

    maintenanceForm.addEventListener(
        "submit",
        event => {

            event.preventDefault();


            const resident =
                document
                    .getElementById(
                        "residentName"
                    )
                    .value
                    .trim();


            const unit =
                document
                    .getElementById(
                        "unitNumber"
                    )
                    .value
                    .trim();


            const phone =
                document
                    .getElementById(
                        "phoneNumber"
                    )
                    .value
                    .trim();


            const unitData =
                findUnitByNumber(unit);


            if (!unitData) {

                toast(
                    "رقم الوحدة غير موجود في النظام"
                );

                return;

            }


            const userData =
                getRequestUserData(
                    unit,
                    resident,
                    phone
                );


            const request = {

                id:
                    createNumber("MNT"),

                userId:
                    userData.userId,

                type:
                    document
                        .getElementById(
                            "maintenanceType"
                        )
                        .value,

                resident,

                unit,

                phone,

                description:
                    document
                        .getElementById(
                            "maintenanceDescription"
                        )
                        .value
                        .trim(),

                priority:
                    document
                        .getElementById(
                            "priority"
                        )
                        .value,

                status:
                    "جديد",

                department:
                    "technical",

                createdAt:
                    currentDate(),

                archived:
                    false

            };


            maintenanceRequests.unshift(
                request
            );


            saveData();


            addActivity(
                "إنشاء طلب صيانة",
                request.id
            );


            addNotification(
                "تم استلام طلب صيانة جديد " +
                request.id
            );


            toast(
                "تم إرسال طلب الصيانة بنجاح"
            );


            maintenanceForm.reset();


            renderTechnicalRequests();

            renderResidentDashboard();

            updateStatistics();

            renderHomeStatistics();

        }
    );

}


/* ==========================================================
   CLEANING FORM
========================================================== */

const cleaningForm =
    document.getElementById(
        "cleaningForm"
    );


if (cleaningForm) {

    cleaningForm.addEventListener(
        "submit",
        event => {

            event.preventDefault();


            const resident =
                document
                    .getElementById(
                        "cleanResident"
                    )
                    .value
                    .trim();


            const unit =
                document
                    .getElementById(
                        "cleanUnit"
                    )
                    .value
                    .trim();


            const phone =
                document
                    .getElementById(
                        "cleanPhone"
                    )
                    .value
                    .trim();


            if (
                !findUnitByNumber(unit)
            ) {

                toast(
                    "رقم الوحدة غير موجود في النظام"
                );

                return;

            }


            const userData =
                getRequestUserData(
                    unit,
                    resident,
                    phone
                );


            const request = {

                id:
                    createNumber("CLN"),

                userId:
                    userData.userId,

                type:
                    document
                        .getElementById(
                            "cleanType"
                        )
                        .value,

                resident,

                unit,

                phone,

                description:
                    document
                        .getElementById(
                            "cleanDescription"
                        )
                        .value
                        .trim(),

                status:
                    "جديد",

                department:
                    "cleaning",

                createdAt:
                    currentDate(),

                archived:
                    false

            };


            cleaningRequests.unshift(
                request
            );


            saveData();


            addActivity(
                "إنشاء طلب تنظيف",
                request.id
            );


            addNotification(
                "تم استلام طلب تنظيف جديد " +
                request.id
            );


            toast(
                "تم إرسال طلب التنظيف بنجاح"
            );


            cleaningForm.reset();


            renderCleaningRequests();

            renderResidentDashboard();

            updateStatistics();

            renderHomeStatistics();

        }
    );

}


/* ==========================================================
   SECURITY FORM
========================================================== */

const securityForm =
    document.getElementById(
        "securityForm"
    );


if (securityForm) {

    securityForm.addEventListener(
        "submit",
        event => {

            event.preventDefault();


            const resident =
                document
                    .getElementById(
                        "securityName"
                    )
                    .value
                    .trim();


            const unit =
                document
                    .getElementById(
                        "securityUnit"
                    )
                    .value
                    .trim();


            const phone =
                document
                    .getElementById(
                        "securityPhone"
                    )
                    .value
                    .trim();


            if (
                !findUnitByNumber(unit)
            ) {

                toast(
                    "رقم الوحدة غير موجود في النظام"
                );

                return;

            }


            const userData =
                getRequestUserData(
                    unit,
                    resident,
                    phone
                );


            const request = {

                id:
                    createNumber("SEC"),

                userId:
                    userData.userId,

                resident,

                unit,

                phone,

                type:
                    document
                        .getElementById(
                            "securityType"
                        )
                        .value,

                description:
                    document
                        .getElementById(
                            "securityDescription"
                        )
                        .value
                        .trim(),

                status:
                    "جديد",

                department:
                    "security",

                createdAt:
                    currentDate(),

                archived:
                    false

            };


            securityRequests.unshift(
                request
            );


            saveData();


            addActivity(
                "إنشاء شكوى أمنية",
                request.id
            );


            addNotification(
                "تم استلام شكوى أمنية جديدة " +
                request.id
            );


            toast(
                "تم إرسال الشكوى الأمنية"
            );


            securityForm.reset();


            renderSecurityRequests();

            renderResidentDashboard();

            updateStatistics();

            renderHomeStatistics();

        }
    );

}


/* ==========================================================
   GET ALL REQUESTS
========================================================== */

function getAllRequests() {

    return [

        ...maintenanceRequests,

        ...cleaningRequests,

        ...securityRequests

    ];

}


/* ==========================================================
   REQUEST HELPERS
========================================================== */

function getRequestById(id) {

    return getAllRequests().find(
        request => request.id === id
    );

}


function getRequestCollection(id) {

    if (maintenanceRequests.some(request => request.id === id)) {
        return maintenanceRequests;
    }

    if (cleaningRequests.some(request => request.id === id)) {
        return cleaningRequests;
    }

    if (securityRequests.some(request => request.id === id)) {
        return securityRequests;
    }

    return null;

}


function updateRequest(id, updates) {

    const collection =
        getRequestCollection(id);

    if (!collection) {

        return false;

    }

    const request =
        collection.find(
            item => item.id === id
        );

    if (!request) {

        return false;

    }

    Object.assign(
        request,
        updates
    );

    saveData();

    return true;

}


/* ==========================================================
   REQUEST STATUS
========================================================== */

function changeRequestStatus(
    id,
    newStatus
) {

    const request =
        getRequestById(id);

    if (!request) {

        toast("الطلب غير موجود");

        return false;

    }


    const oldStatus =
        request.status;


    const success =
        updateRequest(
            id,
            {
                status: newStatus,
                updatedAt: currentDate()
            }
        );


    if (!success) {

        return false;

    }


    addActivity(
        "تغيير حالة الطلب",
        id +
        " من " +
        oldStatus +
        " إلى " +
        newStatus
    );


    addNotification(
        "تم تحديث حالة الطلب " +
        id +
        " إلى " +
        newStatus
    );


    toast(
        "تم تحديث حالة الطلب"
    );


    refreshAllViews();

    return true;

}


/* ==========================================================
   ARCHIVE REQUEST
========================================================== */

function archiveRequest(id) {

    const request =
        getRequestById(id);

    if (!request) {

        toast("الطلب غير موجود");

        return false;

    }


    const success =
        updateRequest(
            id,
            {
                archived: true,
                archivedAt: currentDate()
            }
        );


    if (!success) {

        return false;

    }


    addActivity(
        "أرشفة طلب",
        id
    );


    addNotification(
        "تمت أرشفة الطلب " + id
    );


    toast(
        "تمت أرشفة الطلب بنجاح"
    );


    refreshAllViews();

    return true;

}


/* ==========================================================
   RESTORE REQUEST
========================================================== */

function restoreRequest(id) {

    const request =
        getRequestById(id);

    if (!request) {

        toast("الطلب غير موجود");

        return false;

    }


    const success =
        updateRequest(
            id,
            {
                archived: false,
                restoredAt: currentDate()
            }
        );


    if (!success) {

        return false;

    }


    addActivity(
        "استعادة طلب",
        id
    );


    toast(
        "تمت استعادة الطلب"
    );


    refreshAllViews();

    return true;

}


/* ==========================================================
   FILTER ACTIVE REQUESTS
========================================================== */

function getActiveRequests(
    requests
) {

    return requests.filter(
        request =>
            !request.archived
    );

}


/* ==========================================================
   REQUEST COUNTS
========================================================== */

function getRequestCounts() {

    const all =
        getActiveRequests(
            getAllRequests()
        );


    return {

        total:
            all.length,

        new:
            all.filter(
                request =>
                    request.status === "جديد"
            ).length,

        progress:
            all.filter(
                request =>
                    request.status === "جاري العمل" ||
                    request.status === "قيد المعالجة"
            ).length,

        completed:
            all.filter(
                request =>
                    request.status === "مكتمل" ||
                    request.status === "تم الحل"
            ).length

    };

}


/* ==========================================================
   HOME STATISTICS
========================================================== */

function renderHomeStatistics() {

    const counts =
        getRequestCounts();


    const elements = {

        totalRequests:
            document.getElementById(
                "totalRequests"
            ),

        newRequests:
            document.getElementById(
                "newRequests"
            ),

        progressRequests:
            document.getElementById(
                "progressRequests"
            ),

        completedRequests:
            document.getElementById(
                "completedRequests"
            ),

        totalUnits:
            document.getElementById(
                "totalUnits"
            ),

        occupiedUnits:
            document.getElementById(
                "occupiedUnits"
            ),

        vacantUnits:
            document.getElementById(
                "vacantUnits"
            )

    };


    if (elements.totalRequests) {

        elements.totalRequests.textContent =
            counts.total;

    }


    if (elements.newRequests) {

        elements.newRequests.textContent =
            counts.new;

    }


    if (elements.progressRequests) {

        elements.progressRequests.textContent =
            counts.progress;

    }


    if (elements.completedRequests) {

        elements.completedRequests.textContent =
            counts.completed;

    }


    if (elements.totalUnits) {

        elements.totalUnits.textContent =
            residentialUnits.length;

    }


    const occupied =
        residentialUnits.filter(
            unit =>
                unit.status === "مشغولة"
        ).length;


    const vacant =
        residentialUnits.filter(
            unit =>
                unit.status === "شاغرة"
        ).length;


    if (elements.occupiedUnits) {

        elements.occupiedUnits.textContent =
            occupied;

    }


    if (elements.vacantUnits) {

        elements.vacantUnits.textContent =
            vacant;

    }

}


/* ==========================================================
   UPDATE STATISTICS
========================================================== */

function updateStatistics() {

    renderHomeStatistics();


    const counts =
        getRequestCounts();


    const total =
        document.querySelectorAll(
            "[data-stat='total']"
        );


    total.forEach(
        element => {

            element.textContent =
                counts.total;

        }
    );


    document
        .querySelectorAll(
            "[data-stat='new']"
        )
        .forEach(
            element => {

                element.textContent =
                    counts.new;

            }
        );


    document
        .querySelectorAll(
            "[data-stat='progress']"
        )
        .forEach(
            element => {

                element.textContent =
                    counts.progress;

            }
        );


    document
        .querySelectorAll(
            "[data-stat='completed']"
        )
        .forEach(
            element => {

                element.textContent =
                    counts.completed;

            }
        );

}


/* ==========================================================
   REFRESH VIEWS
========================================================== */

function refreshAllViews() {

    renderHomeStatistics();

    updateStatistics();

    if (
        typeof renderTechnicalRequests ===
        "function"
    ) {

        renderTechnicalRequests();

    }


    if (
        typeof renderCleaningRequests ===
        "function"
    ) {

        renderCleaningRequests();

    }


    if (
        typeof renderSecurityRequests ===
        "function"
    ) {

        renderSecurityRequests();

    }


    if (
        typeof renderResidentDashboard ===
        "function"
    ) {

        renderResidentDashboard();

    }


    if (
        typeof renderUnits ===
        "function"
    ) {

        renderUnits();

    }


    if (
        typeof renderUsers ===
        "function"
    ) {

        renderUsers();

    }

}


/* ==========================================================
   REQUEST SEARCH
========================================================== */

function searchRequests(
    keyword
) {

    const query =
        String(
            keyword || ""
        )
        .trim()
        .toLowerCase();


    if (!query) {

        return getActiveRequests(
            getAllRequests()
        );

    }


    return getActiveRequests(
        getAllRequests()
    )
    .filter(
        request => {

            return [

                request.id,

                request.resident,

                request.unit,

                request.phone,

                request.type,

                request.description,

                request.status,

                departmentName(
                    request.department
                )

            ]
            .join(" ")
            .toLowerCase()
            .includes(query);

        }
    );

}


/* ==========================================================
   REQUEST DETAILS
========================================================== */

function showRequestDetails(id) {

    const request =
        getRequestById(id);


    if (!request) {

        toast(
            "لم يتم العثور على الطلب"
        );

        return;

    }


    const html = `

        <div class="request-details">

            <h2>
                تفاصيل الطلب
            </h2>

            <div class="details-grid">

                <div>
                    <strong>رقم الطلب</strong>
                    <span>
                        ${escapeHTML(request.id)}
                    </span>
                </div>

                <div>
                    <strong>القسم</strong>
                    <span>
                        ${escapeHTML(
                            departmentName(
                                request.department
                            )
                        )}
                    </span>
                </div>

                <div>
                    <strong>الساكن</strong>
                    <span>
                        ${escapeHTML(
                            request.resident
                        )}
                    </span>
                </div>

                <div>
                    <strong>الوحدة</strong>
                    <span>
                        ${escapeHTML(
                            request.unit
                        )}
                    </span>
                </div>

                <div>
                    <strong>الهاتف</strong>
                    <span>
                        ${escapeHTML(
                            request.phone
                        )}
                    </span>
                </div>

                <div>
                    <strong>الحالة</strong>
                    <span class="${statusClass(
                        request.status
                    )}">
                        ${escapeHTML(
                            request.status
                        )}
                    </span>
                </div>

                <div>
                    <strong>التاريخ</strong>
                    <span>
                        ${escapeHTML(
                            request.createdAt
                        )}
                    </span>
                </div>

                <div>
                    <strong>النوع</strong>
                    <span>
                        ${escapeHTML(
                            request.type
                        )}
                    </span>
                </div>

            </div>

            <div class="request-description">

                <strong>
                    الوصف
                </strong>

                <p>
                    ${escapeHTML(
                        request.description
                    )}
                </p>

            </div>

            <div class="request-actions">

                <button
                    type="button"
                    onclick="changeRequestStatus(
                        '${request.id}',
                        'جاري العمل'
                    )"
                >
                    بدء العمل
                </button>

                <button
                    type="button"
                    onclick="changeRequestStatus(
                        '${request.id}',
                        'مكتمل'
                    )"
                >
                    إكمال الطلب
                </button>

                <button
                    type="button"
                    onclick="archiveRequest(
                        '${request.id}'
                    )"
                >
                    أرشفة
                </button>

            </div>

        </div>

    `;


    if (
        modal &&
        modalBody
    ) {

        showModal(html);

    }

}


/* ==========================================================
   REQUEST TABLE
========================================================== */

function renderRequestTable(
    containerId,
    requests,
    options = {}
) {

    const container =
        document.getElementById(
            containerId
        );


    if (!container) {

        return;

    }


    const visibleRequests =
        getActiveRequests(
            requests
        );


    if (visibleRequests.length === 0) {

        container.innerHTML = `

            <div class="empty-state">

                لا توجد طلبات حالياً

            </div>

        `;

        return;

    }


    container.innerHTML = `

        <div class="table-wrapper">

            <table>

                <thead>

                    <tr>

                        <th>رقم الطلب</th>

                        <th>الساكن</th>

                        <th>الوحدة</th>

                        <th>النوع</th>

                        <th>الأولوية</th>

                        <th>الحالة</th>

                        <th>التاريخ</th>

                        <th>الإجراء</th>

                    </tr>

                </thead>

                <tbody>

                    ${visibleRequests.map(
                        request => `

                        <tr>

                            <td>
                                ${escapeHTML(
                                    request.id
                                )}
                            </td>

                            <td>
                                ${escapeHTML(
                                    request.resident
                                )}
                            </td>

                            <td>
                                ${escapeHTML(
                                    request.unit
                                )}
                            </td>

                            <td>
                                ${escapeHTML(
                                    request.type
                                )}
                            </td>

                            <td>
                                <span
                                    style="
                                        color:${priorityColor(
                                            request.priority
                                        )}
                                    "
                                >
                                    ${escapeHTML(
                                        request.priority ||
                                        "-"
                                    )}
                                </span>
                            </td>

                            <td>

                                <span
                                    class="${statusClass(
                                        request.status
                                    )}"
                                >
                                    ${escapeHTML(
                                        request.status
                                    )}
                                </span>

                            </td>

                            <td>
                                ${escapeHTML(
                                    request.createdAt
                                )}
                            </td>

                            <td>

                                <button
                                    type="button"
                                    onclick="showRequestDetails(
                                        '${request.id}'
                                    )"
                                >
                                    التفاصيل
                                </button>

                            </td>

                        </tr>

                    `
                    ).join("")}

                </tbody>

            </table>

        </div>

    `;

}


/* ==========================================================
   TECHNICAL REQUESTS
========================================================== */

function renderTechnicalRequests() {

    renderRequestTable(
        "technicalRequests",
        maintenanceRequests
    );

}


/* ==========================================================
   CLEANING REQUESTS
========================================================== */

function renderCleaningRequests() {

    renderRequestTable(
        "cleaningRequests",
        cleaningRequests
    );

}


/* ==========================================================
   SECURITY REQUESTS
========================================================== */

function renderSecurityRequests() {

    renderRequestTable(
        "securityRequests",
        securityRequests
    );

}


/* ==========================================================
   RESIDENT REQUESTS
========================================================== */

function getResidentRequests(
    userId
) {

    return getActiveRequests(
        getAllRequests()
    )
    .filter(
        request =>
            request.userId === userId
    );

}


/* ==========================================================
   RESIDENT DASHBOARD
========================================================== */

function renderResidentDashboard() {

    if (!currentUser) {

        return;

    }


    if (
        currentUser.role !==
        "resident"
    ) {

        return;

    }


    const container =
        document.getElementById(
            "residentRequests"
        );


    if (!container) {

        return;

    }


    const requests =
        getResidentRequests(
            currentUser.id
        );


    if (requests.length === 0) {

        container.innerHTML = `

            <div class="empty-state">

                لا توجد طلبات مسجلة حتى الآن

            </div>

        `;

        return;

    }


    container.innerHTML = `

        <div class="table-wrapper">

            <table>

                <thead>

                    <tr>

                        <th>رقم الطلب</th>

                        <th>القسم</th>

                        <th>النوع</th>

                        <th>الحالة</th>

                        <th>التاريخ</th>

                    </tr>

                </thead>

                <tbody>

                    ${requests.map(
                        request => `

                        <tr>

                            <td>
                                ${escapeHTML(
                                    request.id
                                )}
                            </td>

                            <td>
                                ${escapeHTML(
                                    departmentName(
                                        request.department
                                    )
                                )}
                            </td>

                            <td>
                                ${escapeHTML(
                                    request.type
                                )}
                            </td>

                            <td>

                                <span
                                    class="${statusClass(
                                        request.status
                                    )}"
                                >
                                    ${escapeHTML(
                                        request.status
                                    )}
                                </span>

                            </td>

                            <td>
                                ${escapeHTML(
                                    request.createdAt
                                )}
                            </td>

                        </tr>

                    `
                    ).join("")}

                </tbody>

            </table>

        </div>

    `;

}


/* ==========================================================
   RESIDENT INFORMATION
========================================================== */

function renderResidentInformation() {

    if (!currentUser) {

        return;

    }


    const unit =
        getUserUnit(
            currentUser.id
        );


    const nameElement =
        document.getElementById(
            "residentDashboardName"
        );


    const unitElement =
        document.getElementById(
            "residentDashboardUnit"
        );


    const phoneElement =
        document.getElementById(
            "residentDashboardPhone"
        );


    if (nameElement) {

        nameElement.textContent =
            currentUser.name || "-";

    }


    if (phoneElement) {

        phoneElement.textContent =
            currentUser.phone || "-";

    }


    if (unitElement) {

        unitElement.textContent =
            unit
                ? unit.number
                : "-";

    }

}


/* ==========================================================
   NOTIFICATIONS
========================================================== */

function getUnreadNotifications() {

    return notifications.filter(
        notification =>
            !notification.read
    );

}


function markNotificationAsRead(
    id
) {

    const notification =
        notifications.find(
            item => item.id === id
        );


    if (!notification) {

        return false;

    }


    notification.read = true;

    setStorage(
        STORAGE.notifications,
        notifications
    );


    renderNotifications();

    return true;

}


function markAllNotificationsAsRead() {

    notifications.forEach(
        notification => {

            notification.read = true;

        }
    );


    setStorage(
        STORAGE.notifications,
        notifications
    );


    renderNotifications();

}


function renderNotifications() {

    const container =
        document.getElementById(
            "notificationsList"
        );


    const badge =
        document.getElementById(
            "notificationCount"
        );


    const unread =
        getUnreadNotifications();


    if (badge) {

        badge.textContent =
            unread.length;

        badge.style.display =
            unread.length
                ? "inline-flex"
                : "none";

    }


    if (!container) {

        return;

    }


    if (notifications.length === 0) {

        container.innerHTML = `

            <div class="empty-state">

                لا توجد إشعارات

            </div>

        `;

        return;

    }


    container.innerHTML =
        notifications
            .slice(0, 50)
            .map(
                notification => `

                <div
                    class="notification-item ${
                        notification.read
                            ? "read"
                            : "unread"
                    }"
                    onclick="markNotificationAsRead(
                        '${notification.id}'
                    )"
                >

                    <div>

                        ${escapeHTML(
                            notification.text
                        )}

                    </div>

                    <small>

                        ${escapeHTML(
                            notification.date
                        )}

                    </small>

                </div>

            `
            )
            .join("");

}


/* ==========================================================
   INITIAL RENDER
========================================================== */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        renderHomeStatistics();

        updateStatistics();

        renderTechnicalRequests();

        renderCleaningRequests();

        renderSecurityRequests();

        renderResidentDashboard();

        renderResidentInformation();

        renderNotifications();

    }
);
/* ==========================================================
   LOGIN SYSTEM
========================================================== */

function loginUser(username, password) {

    const user =
        systemUsers.find(
            item =>
                item.username === username &&
                item.password === password &&
                item.active !== false
        );


    if (!user) {

        toast(
            "اسم المستخدم أو كلمة المرور غير صحيحة"
        );

        return false;

    }


    currentUser = user;


    setStorage(
        STORAGE.currentUser,
        currentUser
    );


    addActivity(
        "تسجيل الدخول",
        user.username
    );


    toast(
        "مرحباً " + user.name
    );


    showDashboard(
        user.role
    );


    return true;

}


