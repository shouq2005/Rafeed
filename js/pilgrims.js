// ===== Pilgrims Management JavaScript =====

// Sample data
const pilgrimsData = [
    {
        id: 'P001234',
        name: 'أحمد محمد علي',
        nationality: 'السعودية',
        gender: 'ذكر',
        age: 45,
        rfid: 'RFID-2026-0001234',
        status: 'active',
        campaign: 'الحملة الأولى'
    },
    {
        id: 'P001235',
        name: 'فاطمة عبدالله السيد',
        nationality: 'مصر',
        gender: 'أنثى',
        age: 52,
        rfid: 'RFID-2026-0001235',
        status: 'active',
        campaign: 'الحملة الثانية'
    },
    {
        id: 'P001236',
        name: 'محمد حسن إبراهيم',
        nationality: 'باكستان',
        gender: 'ذكر',
        age: 38,
        rfid: 'RFID-2026-0001236',
        status: 'pending',
        campaign: 'الحملة الأولى'
    },
    {
        id: 'P001237',
        name: 'عائشة محمود أحمد',
        nationality: 'إندونيسيا',
        gender: 'أنثى',
        age: 41,
        rfid: 'RFID-2026-0001237',
        status: 'active',
        campaign: 'الحملة الثالثة'
    },
    {
        id: 'P001238',
        name: 'عمر خالد يوسف',
        nationality: 'السعودية',
        gender: 'ذكر',
        age: 33,
        rfid: 'RFID-2026-0001238',
        status: 'inactive',
        campaign: 'الحملة الأولى'
    }
];

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    loadPilgrimsTable();
    initializeEventListeners();
});

// Load pilgrims table
function loadPilgrimsTable(data = pilgrimsData) {
    const tbody = document.getElementById('pilgrimsTableBody');
    
    if (data.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="10" style="text-align: center; padding: 40px;">
                    <i class="fas fa-users" style="font-size: 48px; color: #dee2e6; margin-bottom: 15px;"></i>
                    <p style="color: #6c757d;">لا توجد بيانات لعرضها</p>
                </td>
            </tr>
        `;
        return;
    }

    const statusLabels = {
        active: 'نشط',
        inactive: 'غير نشط',
        pending: 'قيد المراجعة'
    };

    tbody.innerHTML = data.map(pilgrim => `
        <tr>
            <td><input type="checkbox" class="row-checkbox"></td>
            <td><strong>${pilgrim.id}</strong></td>
            <td>${pilgrim.name}</td>
            <td>${pilgrim.nationality}</td>
            <td>${pilgrim.gender}</td>
            <td>${pilgrim.age}</td>
            <td><code>${pilgrim.rfid}</code></td>
            <td>
                <span class="pilgrim-status ${pilgrim.status}">
                    ${statusLabels[pilgrim.status]}
                </span>
            </td>
            <td>${pilgrim.campaign}</td>
            <td>
                <div class="action-btns">
                    <button class="btn-icon" title="عرض" onclick="viewPilgrim('${pilgrim.id}')">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn-icon" title="تعديل" onclick="editPilgrim('${pilgrim.id}')">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-icon" title="حذف" onclick="deletePilgrim('${pilgrim.id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Initialize event listeners
function initializeEventListeners() {
    // Add pilgrim button
    document.getElementById('addPilgrimBtn')?.addEventListener('click', () => {
        openModal();
    });

    // Import button
    document.getElementById('importBtn')?.addEventListener('click', () => {
        showToast('سيتم فتح نافذة استيراد البيانات', 'info');
    });

    // Export button
    document.getElementById('exportBtn')?.addEventListener('click', () => {
        exportData();
    });

    // Search input
    document.getElementById('searchInput')?.addEventListener('input', (e) => {
        searchPilgrims(e.target.value);
    });

    // Filters
    document.getElementById('statusFilter')?.addEventListener('change', applyFilters);
    document.getElementById('nationalityFilter')?.addEventListener('change', applyFilters);
    document.getElementById('genderFilter')?.addEventListener('change', applyFilters);
    document.getElementById('campaignFilter')?.addEventListener('change', applyFilters);

    // Clear filters
    document.getElementById('clearFiltersBtn')?.addEventListener('click', clearFilters);

    // Select all checkbox
    document.getElementById('selectAll')?.addEventListener('change', (e) => {
        const checkboxes = document.querySelectorAll('.row-checkbox');
        checkboxes.forEach(cb => cb.checked = e.target.checked);
    });

    // Form submit
    document.getElementById('pilgrimForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        savePilgrim();
    });
}

// Search pilgrims
function searchPilgrims(query) {
    if (!query.trim()) {
        loadPilgrimsTable();
        return;
    }

    const filtered = pilgrimsData.filter(p => 
        p.name.includes(query) ||
        p.id.includes(query) ||
        p.rfid.includes(query)
    );

    loadPilgrimsTable(filtered);
}

// Apply filters
function applyFilters() {
    const status = document.getElementById('statusFilter').value;
    const nationality = document.getElementById('nationalityFilter').value;
    const gender = document.getElementById('genderFilter').value;
    const campaign = document.getElementById('campaignFilter').value;

    let filtered = [...pilgrimsData];

    if (status !== 'all') {
        filtered = filtered.filter(p => p.status === status);
    }

    if (nationality !== 'all') {
        filtered = filtered.filter(p => p.nationality.includes(nationality));
    }

    if (gender !== 'all') {
        filtered = filtered.filter(p => p.gender === gender);
    }

    if (campaign !== 'all') {
        filtered = filtered.filter(p => p.campaign.includes(campaign));
    }

    loadPilgrimsTable(filtered);
    showToast(`تم العثور على ${filtered.length} نتيجة`, 'info');
}

// Clear filters
function clearFilters() {
    document.getElementById('statusFilter').value = 'all';
    document.getElementById('nationalityFilter').value = 'all';
    document.getElementById('genderFilter').value = 'all';
    document.getElementById('campaignFilter').value = 'all';
    loadPilgrimsTable();
    showToast('تم مسح جميع الفلاتر', 'info');
}

// Pilgrim actions
function viewPilgrim(id) {
    const pilgrim = pilgrimsData.find(p => p.id === id);
    if (pilgrim) {
        alert(`عرض معلومات الحاج:\n\nالاسم: ${pilgrim.name}\nرقم الملف: ${pilgrim.id}\nRFID: ${pilgrim.rfid}`);
    }
}

function editPilgrim(id) {
    const pilgrim = pilgrimsData.find(p => p.id === id);
    if (pilgrim) {
        openModal(pilgrim);
    }
}

function deletePilgrim(id) {
    if (confirm('هل أنت متأكد من حذف هذا الحاج؟')) {
        const index = pilgrimsData.findIndex(p => p.id === id);
        if (index !== -1) {
            pilgrimsData.splice(index, 1);
            loadPilgrimsTable();
            showToast('تم حذف الحاج بنجاح', 'success');
        }
    }
}

// Modal functions
function openModal(pilgrim = null) {
    const modal = document.getElementById('pilgrimModal');
    const modalHeader = modal.querySelector('.modal-header h2');
    
    if (pilgrim) {
        modalHeader.innerHTML = '<i class="fas fa-user-edit"></i> تعديل بيانات الحاج';
        // Fill form with pilgrim data
    } else {
        modalHeader.innerHTML = '<i class="fas fa-user-plus"></i> إضافة حاج جديد';
        document.getElementById('pilgrimForm').reset();
    }
    
    modal.classList.add('show');
}

function closeModal() {
    const modal = document.getElementById('pilgrimModal');
    modal.classList.remove('show');
}

function savePilgrim() {
    // Save pilgrim data
    showToast('تم حفظ البيانات بنجاح', 'success');
    closeModal();
    loadPilgrimsTable();
}

// Export data
function exportData() {
    showToast('جاري تصدير البيانات...', 'info');
    setTimeout(() => {
        showToast('تم تصدير البيانات إلى ملف Excel', 'success');
    }, 1500);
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
    const modal = document.getElementById('pilgrimModal');
    if (e.target === modal) {
        closeModal();
    }
});
