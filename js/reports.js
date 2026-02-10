// ===== Reports & Analytics JavaScript =====

// Sample data
const reportsData = {
    totalPilgrims: 15847,
    activePilgrims: 14523,
    totalAlerts: 127,
    medicalCases: 23
};

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    initializeStats();
    initializeCharts();
    initializeReportsTable();
    initializeEventListeners();
});

// Initialize statistics
function initializeStats() {
    document.getElementById('totalPilgrims').textContent = reportsData.totalPilgrims.toLocaleString('ar-SA');
    document.getElementById('activePilgrims').textContent = reportsData.activePilgrims.toLocaleString('ar-SA');
    document.getElementById('totalAlerts').textContent = reportsData.totalAlerts.toLocaleString('ar-SA');
    document.getElementById('medicalCases').textContent = reportsData.medicalCases.toLocaleString('ar-SA');
}

// Initialize Charts
function initializeCharts() {
    // Time Distribution Chart
    const timeCtx = document.getElementById('timeChart');
    if (timeCtx) {
        new Chart(timeCtx, {
            type: 'line',
            data: {
                labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '23:59'],
                datasets: [{
                    label: 'عدد الحجاج',
                    data: [3200, 2800, 5400, 8900, 12400, 9800, 6500],
                    borderColor: '#1a5f2a',
                    backgroundColor: 'rgba(26, 95, 42, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top',
                        align: 'end'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }

    // Nationality Distribution Chart
    const nationalityCtx = document.getElementById('nationalityChart');
    if (nationalityCtx) {
        new Chart(nationalityCtx, {
            type: 'doughnut',
            data: {
                labels: ['السعودية', 'مصر', 'باكستان', 'إندونيسيا', 'الهند', 'أخرى'],
                datasets: [{
                    data: [3500, 2800, 2400, 2100, 1800, 3247],
                    backgroundColor: [
                        '#1a5f2a',
                        '#28a745',
                        '#5cb85c',
                        '#ffc107',
                        '#17a2b8',
                        '#6c757d'
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'right'
                    }
                }
            }
        });
    }

    // Alerts Chart
    const alertsCtx = document.getElementById('alertsChart');
    if (alertsCtx) {
        new Chart(alertsCtx, {
            type: 'bar',
            data: {
                labels: ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'],
                datasets: [
                    {
                        label: 'حرجة جداً',
                        data: [2, 3, 1, 4, 2, 1, 2],
                        backgroundColor: '#dc3545'
                    },
                    {
                        label: 'متوسطة',
                        data: [5, 8, 6, 9, 7, 6, 8],
                        backgroundColor: '#ffc107'
                    },
                    {
                        label: 'منخفضة',
                        data: [10, 12, 15, 18, 14, 11, 13],
                        backgroundColor: '#28a745'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: {
                        stacked: true
                    },
                    y: {
                        stacked: true,
                        beginAtZero: true
                    }
                },
                plugins: {
                    legend: {
                        position: 'top'
                    }
                }
            }
        });
    }
}

// Initialize Reports Table
function initializeReportsTable() {
    const reports = [
        {
            name: 'تقرير الحجاج الأسبوعي',
            type: 'pilgrims',
            period: '5-11 فبراير 2026',
            date: '2026-02-10',
            status: 'completed'
        },
        {
            name: 'إحصائيات التنبيهات اليومية',
            type: 'alerts',
            period: '10 فبراير 2026',
            date: '2026-02-10',
            status: 'processing'
        },
        {
            name: 'تقرير الحالات الطبية',
            type: 'medical',
            period: 'فبراير 2026',
            date: '2026-02-09',
            status: 'completed'
        },
        {
            name: 'توزيع المواقع الجغرافية',
            type: 'locations',
            period: 'الأسبوع الماضي',
            date: '2026-02-08',
            status: 'completed'
        },
        {
            name: 'تحليل شامل للموسم',
            type: 'all',
            period: 'يناير-فبراير 2026',
            date: '2026-02-07',
            status: 'pending'
        }
    ];

    const typeIcons = {
        pilgrims: 'fa-users',
        alerts: 'fa-bell',
        medical: 'fa-heartbeat',
        locations: 'fa-map-marker-alt',
        all: 'fa-chart-bar'
    };

    const statusLabels = {
        completed: 'مكتمل',
        processing: 'قيد المعالجة',
        pending: 'معلق'
    };

    const tbody = document.getElementById('reportsTableBody');
    tbody.innerHTML = reports.map(report => `
        <tr>
            <td><strong>${report.name}</strong></td>
            <td>
                <span class="report-type-badge">
                    <i class="fas ${typeIcons[report.type]}"></i>
                    ${getReportTypeLabel(report.type)}
                </span>
            </td>
            <td>${report.period}</td>
            <td>${formatDate(report.date)}</td>
            <td>
                <span class="report-status ${report.status}">
                    ${statusLabels[report.status]}
                </span>
            </td>
            <td>
                <div class="report-actions">
                    <button class="btn-icon" title="عرض" onclick="viewReport('${report.name}')">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn-icon" title="تحميل" onclick="downloadReport('${report.name}')">
                        <i class="fas fa-download"></i>
                    </button>
                    <button class="btn-icon" title="مشاركة" onclick="shareReport('${report.name}')">
                        <i class="fas fa-share-alt"></i>
                    </button>
                    <button class="btn-icon" title="حذف" onclick="deleteReport('${report.name}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

function getReportTypeLabel(type) {
    const labels = {
        pilgrims: 'الحجاج',
        alerts: 'التنبيهات',
        medical: 'طبي',
        locations: 'المواقع',
        all: 'شامل'
    };
    return labels[type] || type;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-SA', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Event Listeners
function initializeEventListeners() {
    // Refresh button
    document.getElementById('refreshBtn')?.addEventListener('click', () => {
        showToast('جاري تحديث البيانات...', 'info');
        setTimeout(() => {
            initializeStats();
            showToast('تم التحديث بنجاح', 'success');
        }, 1000);
    });

    // Export button
    document.getElementById('exportBtn')?.addEventListener('click', () => {
        exportReport();
    });

    // Generate new report button
    document.getElementById('generateReportBtn')?.addEventListener('click', () => {
        showGenerateReportModal();
    });

    // Filters
    document.getElementById('periodFilter')?.addEventListener('change', (e) => {
        filterReports('period', e.target.value);
    });

    document.getElementById('reportTypeFilter')?.addEventListener('change', (e) => {
        filterReports('type', e.target.value);
    });

    document.getElementById('nationalityFilter')?.addEventListener('change', (e) => {
        filterReports('nationality', e.target.value);
    });
}

// Report Functions
function viewReport(reportName) {
    showToast(`عرض تقرير: ${reportName}`, 'info');
}

function downloadReport(reportName) {
    showToast(`جاري تحميل: ${reportName}`, 'info');
    setTimeout(() => {
        showToast('تم التحميل بنجاح', 'success');
    }, 1500);
}

function shareReport(reportName) {
    showToast(`مشاركة تقرير: ${reportName}`, 'info');
}

function deleteReport(reportName) {
    if (confirm(`هل أنت متأكد من حذف التقرير: ${reportName}؟`)) {
        showToast('تم حذف التقرير بنجاح', 'success');
        initializeReportsTable();
    }
}

function exportReport() {
    showToast('جاري تصدير التقرير...', 'info');
    setTimeout(() => {
        showToast('تم التصدير بنجاح إلى ملف PDF', 'success');
    }, 2000);
}

function showGenerateReportModal() {
    alert('سيتم فتح نموذج إنشاء تقرير جديد');
}

function filterReports(filterType, value) {
    console.log(`Filter ${filterType}: ${value}`);
    showToast(`تم تطبيق الفلتر: ${value}`, 'info');
}

// Toast Notification
function showToast(message, type = 'info') {
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    const icon = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    }[type];

    toast.innerHTML = `
        <i class="fas ${icon}"></i>
        <span>${message}</span>
    `;

    document.body.appendChild(toast);

    setTimeout(() => toast.classList.add('show'), 100);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}
