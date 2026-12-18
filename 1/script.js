const themeToggle = document.getElementById('themeToggle');

function applyTheme(isDark) {
  document.body.classList.toggle('dark-mode', isDark);
  themeToggle.innerHTML = isDark
    ? '☀️ <span class="theme-label">โหมดสว่าง</span>'
    : '🌙 <span class="theme-label">โหมดมืด</span>';
}

const savedTheme = localStorage.getItem('theme');
applyTheme(savedTheme === 'dark');

themeToggle.addEventListener('click', () => {
  const isDark = !document.body.classList.contains('dark-mode');
  applyTheme(isDark);
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

const navButtons = document.querySelectorAll('.nav-btn');

navButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    navButtons.forEach(item => item.classList.remove('active'));
    btn.classList.add('active');
  });
});

const contactForm = document.getElementById('contactForm');
const fullName = document.getElementById('fullName');
const email = document.getElementById('email');
const subject = document.getElementById('subject');
const message = document.getElementById('message');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const subjectError = document.getElementById('subjectError');
const messageError = document.getElementById('messageError');

const popupModal = document.getElementById('popupModal');
const modalIcon = document.getElementById('modalIcon');
const modalTitle = document.getElementById('modalTitle');
const modalText = document.getElementById('modalText');
const closeModalBtn = document.getElementById('closeModalBtn');

function showModal(type, title, text) {
  modalTitle.textContent = title;
  modalText.textContent = text;
  if (type === 'success') {
    modalIcon.textContent = '✓';
    modalIcon.classList.remove('error');
  } else {
    modalIcon.textContent = '!';
    modalIcon.classList.add('error');
  }
  popupModal.classList.add('show');
}

closeModalBtn.addEventListener('click', () => {
  popupModal.classList.remove('show');
});

popupModal.addEventListener('click', (e) => {
  if (e.target === popupModal) {
    popupModal.classList.remove('show');
  }
});

function setFieldError(inputEl, errorEl, msg) {
  if (msg) {
    inputEl.classList.add('invalid');
    errorEl.textContent = msg;
  } else {
    inputEl.classList.remove('invalid');
    errorEl.textContent = '';
  }
}

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  let isValid = true;
  const errors = [];

  if (fullName.value.trim() === '') {
    setFieldError(fullName, nameError, 'กรุณากรอกชื่อ - นามสกุล');
    errors.push('ชื่อ - นามสกุล');
    isValid = false;
  } else {
    setFieldError(fullName, nameError, '');
  }

  const emailVal = email.value.trim();
  if (emailVal === '') {
    setFieldError(email, emailError, 'กรุณากรอกอีเมล');
    errors.push('อีเมล');
    isValid = false;
  } else if (!emailVal.includes('@')) {
    setFieldError(email, emailError, 'รูปแบบอีเมลไม่ถูกต้อง (ต้องมีเครื่องหมาย @)');
    errors.push('อีเมลต้องมีเครื่องหมาย @');
    isValid = false;
  } else {
    setFieldError(email, emailError, '');
  }

  if (subject.value.trim() === '') {
    setFieldError(subject, subjectError, 'กรุณากรอกหัวข้อ');
    errors.push('หัวข้อ');
    isValid = false;
  } else {
    setFieldError(subject, subjectError, '');
  }

  if (message.value.trim() === '') {
    setFieldError(message, messageError, 'กรุณากรอกข้อความ');
    errors.push('ข้อความ');
    isValid = false;
  } else {
    setFieldError(message, messageError, '');
  }

  if (isValid) {
    showModal('success', 'ส่งสำเร็จ', 'ขอบคุณที่ติดต่อเรา เราได้รับข้อมูลของคุณเรียบร้อยแล้ว');
    contactForm.reset();
  } else {
    showModal('error', 'กรอกข้อมูลไม่ครบถ้วน', 'กรุณาตรวจสอบข้อมูลต่อไปนี้: ' + errors.join(', '));
  }
});