// Navbatlar ma'lumotlarini yuklash
function loadAppointments() {
    // Simulyatsiya qilingan ma'lumotlar
    const appointments = {
        upcoming: [
            {
                id: 1,
                doctor: "Dr. Aliyev Olim",
                service: "Umumiy Konsultatsiya",
                date: "2024-01-15",
                time: "10:00",
                room: "205-A",
                status: "upcoming",
                reason: "Qalqonsimon bez tekshiruvi"
            },
            {
                id: 2,
                doctor: "Dr. Hasanova Zuhra",
                service: "UZI tekshiruvi",
                date: "2024-01-16",
                time: "14:30",
                room: "UZI-3",
                status: "upcoming",
                reason: "Qorin bo'shlig'i organlari"
            }
        ],
        past: [
            {
                id: 3,
                doctor: "Dr. Karimov Jasur",
                service: "Labaratoriya tekshiruvi",
                date: "2024-01-10",
                time: "09:00",
                status: "completed",
                diagnosis: "Qon tahlili natijalari normal"
            },
            {
                id: 4,
                doctor: "Dr. Abdullayeva Malika",
                service: "Stomatologik tekshiruv",
                date: "2024-01-05",
                time: "11:00",
                status: "completed",
                diagnosis: "Davolash yakunlandi"
            }
        ]
    };
    
    // Kelgusi navbatlarni ko'rsatish
    renderAppointments('upcoming', appointments.upcoming);
    
    // O'tgan navbatlarni ko'rsatish
    renderAppointments('past', appointments.past);
}

// Navbatlarni render qilish
function renderAppointments(type, appointments) {
    const container = document.getElementById(type === 'upcoming' ? 'upcomingAppointments' : 'pastAppointments');
    
    if (appointments.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-calendar-times"></i>
                <h5>Hozircha ${type === 'upcoming' ? 'kelgusi' : "o'tgan"} navbatlar mavjud emas</h5>
                ${type === 'upcoming' ? '<p>Yangi navbat olish uchun yuqoridagi tugmani bosing</p>' : ''}
            </div>
        `;
        return;
    }
    
    let html = '';
    
    appointments.forEach(appointment => {
        const statusText = {
            'upcoming': 'Kutilmoqda',
            'completed': 'Yakunlangan',
            'cancelled': 'Bekor qilingan'
        }[appointment.status] || appointment.status;
        
        const statusClass = {
            'upcoming': 'status-upcoming',
            'completed': 'status-completed',
            'cancelled': 'status-cancelled'
        }[appointment.status] || '';
        
        const itemClass = type === 'past' ? 'past' : appointment.status;
        
        let countdownHtml = '';
        if (type === 'upcoming' && appointment.status === 'upcoming') {
            const appointmentDateTime = new Date(`${appointment.date}T${appointment.time}`);
            countdownHtml = `<div class="countdown-timer" data-date="${appointment.date}" data-time="${appointment.time}">
                Navbatga qolgan vaqt: <span class="countdown-text"></span>
            </div>`;
        }
        
        html += `
            <div class="appointment-item ${itemClass}">
                <div class="appointment-info">
                    <h6>${appointment.service}</h6>
                    <p class="doctor-name mb-1"><i class="fas fa-user-md me-1"></i>${appointment.doctor}</p>
                    <p class="text-muted mb-1"><i class="fas fa-file-medical me-1"></i>${appointment.reason || appointment.diagnosis || 'Tafsilot mavjud emas'}</p>
                    ${appointment.room ? `<p class="text-muted mb-1"><i class="fas fa-door-open me-1"></i>Xona: ${appointment.room}</p>` : ''}
                    <span class="appointment-status ${statusClass}">${statusText}</span>
                </div>
                <div class="appointment-time">
                    <div class="time-badge">
                        <i class="far fa-clock me-1"></i>${appointment.time}
                    </div>
                    <div class="appointment-date">
                        <i class="far fa-calendar me-1"></i>${formatDate(appointment.date)}
                    </div>
                    ${countdownHtml}
                    ${type === 'upcoming' && appointment.status === 'upcoming' ? `
                    <div class="appointment-actions">
                        <button class="btn-action btn-cancel" onclick="cancelAppointment(${appointment.id})">
                            <i class="fas fa-times me-1"></i>Bekor qilish
                        </button>
                        <button class="btn-action btn-details" onclick="viewAppointmentDetails(${appointment.id})">
                            <i class="fas fa-info-circle me-1"></i>Tafsilotlar
                        </button>
                    </div>
                    ` : ''}
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
    
    // Countdown timerlarni ishga tushirish
    if (type === 'upcoming') {
        updateCountdowns();
        setInterval(updateCountdowns, 60000); // Har minutda yangilash
    }
}

// Vaqt hisoblagichlarini yangilash
function updateCountdowns() {
    document.querySelectorAll('.countdown-timer').forEach(timer => {
        const date = timer.getAttribute('data-date');
        const time = timer.getAttribute('data-time');
        const appointmentDateTime = new Date(`${date}T${time}`);
        const now = new Date();
        const diffMs = appointmentDateTime - now;
        
        if (diffMs <= 0) {
            timer.querySelector('.countdown-text').textContent = 'Vaqt o\'tgan';
            return;
        }
        
        const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
        
        let countdownText = '';
        if (days > 0) {
            countdownText += `${days} kun `;
        }
        if (hours > 0 || days > 0) {
            countdownText += `${hours} soat `;
        }
        countdownText += `${minutes} daqiqa`;
        
        timer.querySelector('.countdown-text').textContent = countdownText;
    });
}

// Xizmat turiga qarab doktorlarni yuklash
function loadDoctorsByService() {
    const serviceType = document.getElementById('serviceType').value;
    const doctorSelect = document.getElementById('doctorSelect');
    
    // Doktorlar ma'lumotlari
    const doctorsByService = {
        'konsultatsiya': [
            {id: 1, name: 'Dr. Aliyev Olim', specialization: 'Terapevt'},
            {id: 2, name: 'Dr. Karimova Nozima', specialization: 'Kardiolog'}
        ],
        'labaratoriya': [
            {id: 3, name: 'Dr. Xamidova Dildora', specialization: 'Labaratoriya mutaxassisi'}
        ],
        'uzi': [
            {id: 4, name: 'Dr. Hasanova Zuhra', specialization: 'UZI mutaxassisi'},
            {id: 5, name: 'Dr. Yusupov Farrux', specialization: 'UZI mutaxassisi'}
        ],
        'rentgen': [
            {id: 6, name: 'Dr. Tursunov Jamshid', specialization: 'Rentgenolog'}
        ],
        'jarrohlik': [
            {id: 7, name: 'Dr. Samadov Rustam', specialization: 'Jarroh'}
        ],
        'stomotolog': [
            {id: 8, name: 'Dr. Abdullayeva Malika', specialization: 'Stomatolog'}
        ]
    };
    
    doctorSelect.innerHTML = '<option value="">Tanlang...</option>';
    
    if (serviceType && doctorsByService[serviceType]) {
        doctorsByService[serviceType].forEach(doctor => {
            doctorSelect.innerHTML += `<option value="${doctor.id}">${doctor.name} - ${doctor.specialization}</option>`;
        });
    }
}

// Yangi navbat yaratish
function createAppointment() {
    const form = document.getElementById('newAppointmentForm');
    
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    const serviceType = document.getElementById('serviceType').value;
    const doctorId = document.getElementById('doctorSelect').value;
    const date = document.getElementById('appointmentDate').value;
    const time = document.getElementById('appointmentTime').value;
    const reason = document.getElementById('appointmentReason').value;
    
    // Bu yerda serverga so'rov yuboriladi
    console.log('Yangi navbat:', { serviceType, doctorId, date, time, reason });
    
    // Muvaffaqiyat xabari
    alert('Navbat muvaffaqiyatli band qilindi!');
    
    // Modalni yopish
    const modal = bootstrap.Modal.getInstance(document.getElementById('newAppointmentModal'));
    modal.hide();
    
    // Formani tozalash
    form.reset();
    
    // Navbatlarni qayta yuklash
    loadAppointments();
}

// Navbatni bekor qilish
function cancelAppointment(appointmentId) {
    if (confirm('Bu navbatni bekor qilishni xohlaysizmi? Bekor qilish uchun 24 soat oldin xabar berishingiz kerak.')) {
        // Bu yerda serverga so'rov yuboriladi
        console.log('Navbat bekor qilindi:', appointmentId);
        
        alert('Navbat bekor qilish so\'rovingiz qabul qilindi. Tez orada administrator siz bilan bog\'lanadi.');
        loadAppointments(); // Ro'yxatni yangilash
    }
}

// Navbat tafsilotlarini ko'rish
function viewAppointmentDetails(appointmentId) {
    // Bu yerda navbat tafsilotlari oynasi ochiladi
    alert(`Navbat ID: ${appointmentId}\nTafsilotlar ko'rish funksiyasi ishlab chiqilmoqda.`);
}

// Sanani formatlash
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('uz-UZ', options);
}

// Xizmat turiga qarab doktorlarni yuklash
function loadDoctorsByService() {
    const serviceType = document.getElementById('serviceType').value;
    const doctorSelect = document.getElementById('doctorSelect');
    
    // Doktorlar ma'lumotlari
    const doctorsByService = {
        'konsultatsiya': [
            {id: 1, name: 'Dr. Aliyev Olim', specialization: 'Terapevt'},
            {id: 2, name: 'Dr. Karimova Nozima', specialization: 'Kardiolog'},
            {id: 9, name: 'Dr. Sharipova Malika', specialization: 'Nevropatolog'}
        ],
        'labaratoriya': [
            {id: 3, name: 'Dr. Xamidova Dildora', specialization: 'Labaratoriya mutaxassisi'},
            {id: 10, name: 'Dr. Ismoilov Shohrux', specialization: 'Labaratoriya mutaxassisi'}
        ],
        'uzi': [
            {id: 4, name: 'Dr. Hasanova Zuhra', specialization: 'UZI mutaxassisi'},
            {id: 5, name: 'Dr. Yusupov Farrux', specialization: 'UZI mutaxassisi'}
        ],
        'rentgen': [
            {id: 6, name: 'Dr. Tursunov Jamshid', specialization: 'Rentgenolog'},
            {id: 11, name: 'Dr. Abdullayeva Feruza', specialization: 'Rentgenolog'}
        ],
        'jarrohlik': [
            {id: 7, name: 'Dr. Samadov Rustam', specialization: 'Jarroh'},
            {id: 12, name: 'Dr. Qodirov Javohir', specialization: 'Ortoped'}
        ],
        'stomotolog': [
            {id: 8, name: 'Dr. Abdullayeva Malika', specialization: 'Stomatolog'},
            {id: 13, name: 'Dr. Toshmatov Anvar', specialization: 'Stomatolog-jarroh'}
        ]
    };
    
    doctorSelect.innerHTML = '<option value="">Tanlang...</option>';
    
    if (serviceType && doctorsByService[serviceType]) {
        doctorsByService[serviceType].forEach(doctor => {
            doctorSelect.innerHTML += `<option value="${doctor.id}">${doctor.name} - ${doctor.specialization}</option>`;
        });
    }
}

// DOM yuklanganda doktorlarni yuklash funksiyasini bog'lash
document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById('serviceType')) {
        document.getElementById('serviceType').addEventListener('change', loadDoctorsByService);
    }
});

// Yangi navbat yaratish (YANGILANGAN VERSIYA)
function createAppointment() {
    const form = document.getElementById('newAppointmentForm');
    
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    const serviceType = document.getElementById('serviceType').value;
    const doctorSelect = document.getElementById('doctorSelect');
    const doctorInfo = doctorSelect.options[doctorSelect.selectedIndex].text;
    const date = document.getElementById('appointmentDate').value;
    const time = document.getElementById('appointmentTime').value;
    const reason = document.getElementById('appointmentReason').value;
    
    // Tanlangan xizmatni topish
    const selectedService = defaultXizmatlar.find(xizmat => xizmat.key === serviceType);
    
    if (!selectedService) {
        alert('Iltimos, xizmat turini tanlang!');
        return;
    }
    
    // Doktor ID va nomini ajratish
    const doctorParts = doctorInfo.split(' - ');
    const doctorFullName = doctorParts[0] || doctorInfo;
    const specialization = doctorParts[1] || selectedService.mutaxassis;
    
    // Yangi navbat obyekti
    const newAppointment = {
        id: Date.now(),
        doctor: doctorFullName,
        specialization: specialization,
        service: selectedService.nomi,
        serviceType: serviceType,
        serviceDetails: {
            narx: selectedService.narx,
            davomiylik: selectedService.davomiylik,
            seanslar: selectedService.seanslar
        },
        date: date,
        time: time,
        room: getRoomNumber(serviceType),
        status: 'upcoming',
        reason: reason || 'Tafsilot kiritilmagan',
        createdAt: new Date().toISOString(),
        patientName: localStorage.getItem('userName') || 'Bemor Foydalanuvchi',
        patientId: localStorage.getItem('userId') || userId
    };
    
    // LocalStorage'dan mavjud navbatlarni olish
    let appointments = getAppointmentsFromStorage();
    
    // Yangi navbatni qo'shish
    appointments.push(newAppointment);
    
    // LocalStorage'ga saqlash
    if (saveAppointmentsToStorage(appointments)) {
        // Muvaffaqiyat xabari
        alert(`Navbat muvaffaqiyatli band qilindi!\nXizmat: ${selectedService.nomi}\nNarx: ${selectedService.narx.toLocaleString()} so'm\nSana: ${formatDate(date)} ${time}`);
        
        // Modalni yopish
        const modal = bootstrap.Modal.getInstance(document.getElementById('newAppointmentModal'));
        modal.hide();
        
        // Formani tozalash
        form.reset();
        
        // Navbatlarni qayta yuklash
        loadAppointments();
    } else {
        alert('Navbatni saqlashda xatolik yuz berdi. Iltimos, qayta urinib ko\'ring.');
    }
}


// Xizmat tanlanganda modalda ma'lumotlarni ko'rsatish
document.getElementById('serviceType').addEventListener('change', function() {
    const serviceType = this.value;
    const selectedService = defaultXizmatlar.find(xizmat => xizmat.key === serviceType);
    
    if (selectedService && document.getElementById('serviceInfo')) {
        document.getElementById('serviceInfo').innerHTML = `
            <div class="service-info-modal">
                <h6>Xizmat ma'lumotlari:</h6>
                <div class="service-info-item">
                    <span class="service-info-label">Mutaxassis:</span>
                    <span class="service-info-value">${selectedService.mutaxassis}</span>
                </div>
                <div class="service-info-item">
                    <span class="service-info-label">Davomiylik:</span>
                    <span class="service-info-value">${selectedService.davomiylik}</span>
                </div>
                <div class="service-info-item">
                    <span class="service-info-label">Seanslar:</span>
                    <span class="service-info-value">${selectedService.seanslar}</span>
                </div>
                <div class="service-info-item">
                    <span class="service-info-label">Narx:</span>
                    <span class="service-info-value">${selectedService.narx.toLocaleString()} so'm</span>
                </div>
            </div>
        `;
    }
});