// ===== Medical Services JavaScript =====

// Current editing case ID (null for new records)
let currentEditingCaseId = null;

// Medical facilities data with real Makkah locations
const medicalFacilities = {
    'hospital-1': {
        name: 'مستشفى منى العام',
        lat: 21.4125,
        lng: 39.8897,
        type: 'hospital',
        status: 'available',
        capacity: '45 سرير',
        distance: '1.2 كم'
    },
    'clinic-3': {
        name: 'عيادة عرفات 3',
        lat: 21.3547,
        lng: 39.8226,
        type: 'clinic',
        status: 'busy',
        capacity: '3 أطباء',
        distance: '0.8 كم'
    },
    'pharmacy-1': {
        name: 'صيدلية المشاعر',
        lat: 21.4020,
        lng: 39.9290,
        type: 'pharmacy',
        status: 'available',
        capacity: '24 ساعة',
        distance: '2.1 كم'
    },
    'ambulance-7': {
        name: 'محطة إسعاف رقم 7',
        lat: 21.4142,
        lng: 39.8854,
        type: 'emergency',
        status: 'available',
        capacity: '6 سيارات',
        distance: '0.5 كم'
    }
};

// Sample medical cases data
const medicalCases = [
    {
        id: 'MC-001',
        pilgrimId: 'P001234',
        name: 'أحمد محمد علي',
        type: 'critical',
        condition: 'ارتفاع شديد في ضغط الدم',
        symptoms: 'صداع حاد، دوار، ألم في الصدر',
        temperature: 38.5,
        bloodPressure: '180/110',
        heartRate: 105,
        facility: 'مستشفى منى العام',
        doctor: 'د. محمد السيد',
        time: '2026-02-10 14:30'
    },
    {
        id: 'MC-002',
        pilgrimId: 'P001567',
        name: 'فاطمة عبدالله',
        type: 'emergency',
        condition: 'إعياء وإجهاد حراري',
        symptoms: 'غثيان، ضعف عام، جفاف',
        temperature: 39.2,
        bloodPressure: '90/60',
        heartRate: 115,
        facility: 'عيادة عرفات 3',
        doctor: 'د. سارة أحمد',
        time: '2026-02-10 15:15'
    },
    {
        id: 'MC-003',
        pilgrimId: 'P002134',
        name: 'محمد حسن',
        type: 'observation',
        condition: 'ارتفاع طفيف في درجة الحرارة',
        symptoms: 'حمى خفيفة، إرهاق',
        temperature: 37.8,
        bloodPressure: '120/80',
        heartRate: 85,
        facility: 'عيادة منى 5',
        doctor: 'د. خالد يوسف',
        time: '2026-02-10 13:45'
    },
    {
        id: 'MC-004',
        pilgrimId: 'P003421',
        name: 'عائشة محمود',
        type: 'stable',
        condition: 'متابعة حالة سكري',
        symptoms: 'لا يوجد',
        temperature: 36.8,
        bloodPressure: '125/82',
        heartRate: 72,
        facility: 'عيادة مزدلفة 2',
        doctor: 'د. نور الدين',
        time: '2026-02-10 12:00'
    },
    {
        id: 'MC-005',
        pilgrimId: 'P004567',
        name: 'علي إبراهيم',
        type: 'emergency',
        condition: 'كسر في الذراع',
        symptoms: 'ألم شديد، تورم',
        temperature: 37.1,
        bloodPressure: '130/85',
        heartRate: 88,
        facility: 'مستشفى منى العام',
        doctor: 'د. أحمد فتحي',
        time: '2026-02-10 16:00'
    }
];

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    loadMedicalCases('all');
    initializeEventListeners();
});

// Load medical cases
function loadMedicalCases(filter = 'all') {
    const casesGrid = document.getElementById('casesGrid');
    
    let filteredCases = medicalCases;
    if (filter !== 'all') {
        filteredCases = medicalCases.filter(c => c.type === filter);
    }

    if (filteredCases.length === 0) {
        casesGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 40px;">
                <i class="fas fa-file-medical" style="font-size: 48px; color: #dee2e6; margin-bottom: 15px;"></i>
                <p style="color: #6c757d;">لا توجد حالات لعرضها</p>
            </div>
        `;
        return;
    }

    const typeLabels = {
        critical: 'حرجة',
        emergency: 'طوارئ',
        observation: 'ملاحظة',
        stable: 'مستقرة'
    };

    casesGrid.innerHTML = filteredCases.map(medCase => `
        <div class="case-card ${medCase.type}">
            <div class="case-header">
                <span class="case-id">${medCase.id}</span>
                <span class="case-badge ${medCase.type}">${typeLabels[medCase.type]}</span>
            </div>
            <div class="case-info">
                <h3>${medCase.name}</h3>
                <div class="case-details">
                    <div class="case-detail">
                        <i class="fas fa-id-card"></i>
                        <span>رقم الملف: ${medCase.pilgrimId}</span>
                    </div>
                    <div class="case-detail">
                        <i class="fas fa-stethoscope"></i>
                        <span>${medCase.condition}</span>
                    </div>
                    <div class="case-detail">
                        <i class="fas fa-thermometer-half"></i>
                        <span>درجة الحرارة: ${medCase.temperature}°C</span>
                    </div>
                    <div class="case-detail">
                        <i class="fas fa-heartbeat"></i>
                        <span>النبض: ${medCase.heartRate} bpm</span>
                    </div>
                    <div class="case-detail">
                        <i class="fas fa-hospital"></i>
                        <span>${medCase.facility}</span>
                    </div>
                    <div class="case-detail">
                        <i class="fas fa-user-md"></i>
                        <span>${medCase.doctor}</span>
                    </div>
                    <div class="case-detail">
                        <i class="fas fa-clock"></i>
                        <span>${formatTime(medCase.time)}</span>
                    </div>
                </div>
            </div>
            <div class="case-actions">
                <button class="btn btn-primary btn-sm" onclick="viewCase('${medCase.id}')">
                    <i class="fas fa-eye"></i> عرض
                </button>
                <button class="btn btn-outline btn-sm" onclick="updateCase('${medCase.id}')">
                    <i class="fas fa-edit"></i> تحديث
                </button>
            </div>
        </div>
    `).join('');
}

// Refresh medical cases
function refreshCases(event) {
    console.log('🔄 بدء تحديث الحالات الطبية...');
    
    // Get button and icon
    const refreshBtn = event ? event.target.closest('button') : document.getElementById('refreshCasesBtn');
    const icon = refreshBtn?.querySelector('i');
    
    console.log('✅ تم العثور على الزر والأيقونة:', refreshBtn, icon);
    
    // Disable button during refresh
    if (refreshBtn) {
        refreshBtn.disabled = true;
        refreshBtn.style.opacity = '0.6';
        refreshBtn.style.cursor = 'not-allowed';
    }
    
    // Add rotation animation
    if (icon) {
        icon.style.animation = 'spin 1s linear infinite';
        console.log('🔄 تم تفعيل أنيميشن الدوران');
    }
    
    showToast('جاري تحديث الحالات الطبية...', 'info');
    
    // Simulate data refresh
    setTimeout(() => {
        // Update case times to make them more recent
        medicalCases.forEach(medCase => {
            const randomMinutesAgo = Math.floor(Math.random() * 30) + 1;
            const newTime = new Date();
            newTime.setMinutes(newTime.getMinutes() - randomMinutesAgo);
            medCase.time = newTime.toISOString().slice(0, 16).replace('T', ' ');
        });
        
        // Get current active tab
        const activeTab = document.querySelector('.tab.active');
        const currentFilter = activeTab ? activeTab.dataset.tab : 'all';
        
        // Reload cases with current filter
        loadMedicalCases(currentFilter);
        
        console.log(`✅ تم تحديث ${medicalCases.length} حالة طبية`);
        
        // Reset icon animation and enable button
        if (icon) {
            icon.style.animation = '';
        }
        
        if (refreshBtn) {
            refreshBtn.disabled = false;
            refreshBtn.style.opacity = '1';
            refreshBtn.style.cursor = 'pointer';
        }
        
        const currentTime = new Date().toLocaleTimeString('ar-SA', { 
            hour: '2-digit', 
            minute: '2-digit' 
        });
        showToast(`تم تحديث الحالات الطبية - آخر تحديث: ${currentTime}`, 'success');
        console.log('✅ اكتمل التحديث بنجاح');
    }, 1500);
}

// Initialize event listeners
function initializeEventListeners() {
    // Add medical record button
    document.getElementById('addMedicalRecordBtn')?.addEventListener('click', () => {
        openMedicalModal();
    });

    // Emergency button
    document.getElementById('emergencyBtn')?.addEventListener('click', () => {
        showEmergencyAlert();
    });

    // Tabs
    document.querySelectorAll('.tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const filter = tab.dataset.tab;
            loadMedicalCases(filter);
        });
    });

    // Search input
    document.getElementById('searchInput')?.addEventListener('input', (e) => {
        searchCases(e.target.value);
    });

    // Form submit
    document.getElementById('medicalRecordForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        saveMedicalRecord();
    });
}

// Search cases
function searchCases(query) {
    if (!query.trim()) {
        loadMedicalCases('all');
        return;
    }

    const filtered = medicalCases.filter(c => 
        c.name.includes(query) ||
        c.id.includes(query) ||
        c.pilgrimId.includes(query) ||
        c.condition.includes(query)
    );

    const casesGrid = document.getElementById('casesGrid');
    if (filtered.length === 0) {
        casesGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 40px;">
                <i class="fas fa-search" style="font-size: 48px; color: #dee2e6; margin-bottom: 15px;"></i>
                <p style="color: #6c757d;">لم يتم العثور على نتائج</p>
            </div>
        `;
    }
}

// Case actions
function viewCase(caseId) {
    const medCase = medicalCases.find(c => c.id === caseId);
    if (medCase) {
        alert(`تفاصيل الحالة:\n\nرقم الحالة: ${medCase.id}\nالحاج: ${medCase.name}\nالحالة: ${medCase.condition}\nالأعراض: ${medCase.symptoms}\nدرجة الحرارة: ${medCase.temperature}°C\nضغط الدم: ${medCase.bloodPressure}\nالنبض: ${medCase.heartRate} bpm\nالمرفق: ${medCase.facility}\nالطبيب: ${medCase.doctor}`);
    }
}

function updateCase(caseId) {
    console.log('📝 فتح نافذة تحديث الحالة:', caseId);
    
    const medCase = medicalCases.find(c => c.id === caseId);
    
    if (!medCase) {
        showToast('لم يتم العثور على الحالة الطبية', 'error');
        return;
    }
    
    // Set current editing case
    currentEditingCaseId = caseId;
    
    // Change modal title
    const modalTitle = document.getElementById('modalTitle');
    if (modalTitle) {
        modalTitle.innerHTML = '<i class="fas fa-edit"></i> تحديث الحالة الطبية';
    }
    
    // Fill form with case data
    document.getElementById('pilgrimId').value = medCase.pilgrimId;
    document.getElementById('caseType').value = medCase.type;
    document.getElementById('symptoms').value = medCase.symptoms;
    document.getElementById('temperature').value = medCase.temperature;
    document.getElementById('bloodPressure').value = medCase.bloodPressure;
    document.getElementById('heartRate').value = medCase.heartRate;
    document.getElementById('condition').value = medCase.condition;
    document.getElementById('doctor').value = medCase.doctor;
    document.getElementById('facility').value = medCase.facility;
    
    // Open modal
    const modal = document.getElementById('medicalRecordModal');
    modal.classList.add('show');
    
    console.log('✅ تم ملء النموذج ببيانات الحالة');
}

// Quick actions
function showEmergencyAlert() {
    if (confirm('هل أنت متأكد من إطلاق تنبيه طوارئ؟\nسيتم إخطار جميع الفرق الطبية فوراً!')) {
        showToast('تم إطلاق تنبيه الطوارئ! جاري إخطار الفرق الطبية...', 'error');
        
        setTimeout(() => {
            showToast('تم إخطار 12 فريق طبي بنجاح', 'success');
        }, 2000);
    }
}

function showAmbulanceRequest() {
    alert('طلب إسعاف\n\nيرجى تحديد الموقع والحالة الطبية');
}

function showMedicalTeams() {
    alert('الفرق الطبية النشطة:\n\n• الفريق الطبي 1 - منى\n• الفريق الطبي 2 - عرفات\n• الفريق الطبي 3 - مزدلفة\n• فريق الطوارئ السريع\n• فريق الإسعافات الأولية');
}

function showMedicalFacilities() {
    showToast('عرض جميع المرافق الطبية على الخريطة', 'info');
}

// Facilities
function navigateToFacility(facilityId) {
    const facility = medicalFacilities[facilityId];
    
    if (!facility) {
        showToast('لم يتم العثور على المرفق الطبي', 'error');
        return;
    }

    showToast(`جاري التوجيه إلى ${facility.name}...`, 'info');
    
    // Open Google Maps with directions
    const currentLat = 21.4225; // Makkah center
    const currentLng = 39.8262;
    const mapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${currentLat},${currentLng}&destination=${facility.lat},${facility.lng}&travelmode=driving`;
    
    setTimeout(() => {
        window.open(mapsUrl, '_blank');
        showToast(`تم فتح خريطة التوجيه إلى ${facility.name}`, 'success');
    }, 800);
}

function refreshFacilities(event) {
    console.log('🔄 بدء تحديث المرافق الطبية...');
    
    // Get button and icon
    const refreshBtn = event ? event.target.closest('button') : document.getElementById('refreshFacilitiesBtn');
    const icon = refreshBtn?.querySelector('i');
    
    console.log('✅ تم العثور على الزر والأيقونة:', refreshBtn, icon);
    
    // Disable button during refresh
    if (refreshBtn) {
        refreshBtn.disabled = true;
        refreshBtn.style.opacity = '0.6';
        refreshBtn.style.cursor = 'not-allowed';
    }
    
    // Add rotation animation
    if (icon) {
        icon.style.animation = 'spin 1s linear infinite';
        console.log('🔄 تم تفعيل أنيميشن الدوران');
    }
    
    showToast('جاري تحديث بيانات المرافق الطبية...', 'info');
    
    // Simulate data refresh
    setTimeout(() => {
        // Update random facility statuses
        const facilityCards = document.querySelectorAll('.facility-card');
        console.log(`📊 عدد بطاقات المرافق: ${facilityCards.length}`);
        
        let updatedCount = 0;
        facilityCards.forEach(card => {
            const statusElement = card.querySelector('.facility-status');
            const statuses = ['available', 'busy'];
            const randomStatus = statuses[Math.random() > 0.5 ? 0 : 1];
            
            if (statusElement) {
                statusElement.className = `facility-status ${randomStatus}`;
                
                if (randomStatus === 'available') {
                    statusElement.innerHTML = '<i class="fas fa-circle"></i> متاح';
                } else {
                    statusElement.innerHTML = '<i class="fas fa-circle"></i> مشغول';
                }
                updatedCount++;
            }
        });
        
        console.log(`✅ تم تحديث ${updatedCount} مرفق طبي`);
        
        // Reset icon animation and enable button
        if (icon) {
            icon.style.animation = '';
        }
        
        if (refreshBtn) {
            refreshBtn.disabled = false;
            refreshBtn.style.opacity = '1';
            refreshBtn.style.cursor = 'pointer';
        }
        
        const currentTime = new Date().toLocaleTimeString('ar-SA', { 
            hour: '2-digit', 
            minute: '2-digit' 
        });
        showToast(`تم التحديث بنجاح - آخر تحديث: ${currentTime}`, 'success');
        console.log('✅ اكتمل التحديث بنجاح');
    }, 1500);
}

// Modal functions
function openMedicalModal() {
    const modal = document.getElementById('medicalRecordModal');
    
    // Reset form
    document.getElementById('medicalRecordForm').reset();
    
    // Reset editing mode
    currentEditingCaseId = null;
    
    // Reset modal title to "new record"
    const modalTitle = document.getElementById('modalTitle');
    if (modalTitle) {
        modalTitle.innerHTML = '<i class="fas fa-file-medical"></i> سجل طبي جديد';
    }
    
    modal.classList.add('show');
}

function closeMedicalModal() {
    const modal = document.getElementById('medicalRecordModal');
    modal.classList.remove('show');
    
    // Reset editing mode
    currentEditingCaseId = null;
    
    // Reset modal title
    const modalTitle = document.getElementById('modalTitle');
    if (modalTitle) {
        modalTitle.innerHTML = '<i class="fas fa-file-medical"></i> سجل طبي جديد';
    }
}

function saveMedicalRecord() {
    // Get form values
    const pilgrimId = document.getElementById('pilgrimId').value;
    const caseType = document.getElementById('caseType').value;
    const symptoms = document.getElementById('symptoms').value;
    const temperature = parseFloat(document.getElementById('temperature').value) || 36.5;
    const bloodPressure = document.getElementById('bloodPressure').value || '120/80';
    const heartRate = parseInt(document.getElementById('heartRate').value) || 75;
    const condition = document.getElementById('condition').value;
    const doctor = document.getElementById('doctor').value || 'غير محدد';
    const facility = document.getElementById('facility').value || 'غير محدد';
    
    if (currentEditingCaseId) {
        // Update existing case
        console.log('🔄 تحديث حالة موجودة:', currentEditingCaseId);
        
        const caseIndex = medicalCases.findIndex(c => c.id === currentEditingCaseId);
        if (caseIndex !== -1) {
            // Update case data
            medicalCases[caseIndex] = {
                ...medicalCases[caseIndex],
                pilgrimId: pilgrimId,
                type: caseType,
                symptoms: symptoms,
                temperature: temperature,
                bloodPressure: bloodPressure,
                heartRate: heartRate,
                condition: condition,
                doctor: doctor,
                facility: facility,
                time: new Date().toISOString().slice(0, 16).replace('T', ' ')
            };
            
            showToast('جاري تحديث الحالة الطبية...', 'info');
            
            setTimeout(() => {
                showToast('تم تحديث الحالة الطبية بنجاح', 'success');
                closeMedicalModal();
                
                // Reload with current filter
                const activeTab = document.querySelector('.tab.active');
                const currentFilter = activeTab ? activeTab.dataset.tab : 'all';
                loadMedicalCases(currentFilter);
                
                console.log('✅ تم تحديث الحالة:', medicalCases[caseIndex]);
            }, 1000);
        }
    } else {
        // Add new case
        console.log('➕ إضافة حالة جديدة');
        
        const newCase = {
            id: 'MC-' + String(medicalCases.length + 1).padStart(3, '0'),
            pilgrimId: pilgrimId,
            name: 'حاج جديد', // في التطبيق الفعلي، يتم جلبه من قاعدة البيانات
            type: caseType,
            condition: condition,
            symptoms: symptoms,
            temperature: temperature,
            bloodPressure: bloodPressure,
            heartRate: heartRate,
            facility: facility,
            doctor: doctor,
            time: new Date().toISOString().slice(0, 16).replace('T', ' ')
        };
        
        medicalCases.push(newCase);
        
        showToast('جاري حفظ السجل الطبي...', 'info');
        
        setTimeout(() => {
            showToast('تم حفظ السجل الطبي بنجاح', 'success');
            closeMedicalModal();
            loadMedicalCases('all');
            
            console.log('✅ تم إضافة حالة جديدة:', newCase);
        }, 1000);
    }
}

// Utility functions
function formatTime(timeString) {
    const date = new Date(timeString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    
    if (diffMins < 60) {
        return `منذ ${diffMins} دقيقة`;
    } else if (diffHours < 24) {
        return `منذ ${diffHours} ساعة`;
    } else {
        return date.toLocaleDateString('ar-SA', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }
}

// Toast notification
function showToast(message, type = 'info') {
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };

    toast.innerHTML = `
        <i class="fas ${icons[type]}"></i>
        <span>${message}</span>
    `;

    document.body.appendChild(toast);

    setTimeout(() => toast.classList.add('show'), 100);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    const modal = document.getElementById('medicalRecordModal');
    if (e.target === modal) {
        closeMedicalModal();
    }
});
