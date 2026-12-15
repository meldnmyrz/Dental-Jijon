/**
 * DENTAL JIJÓN — CLÍNICA DENTAL EN ACAPULCO Y CRUZ GRANDE
 * Interactive Valoración Builder, Smile Assessment Quiz, Booking (.ics + WhatsApp) & Filters
 */

const DJ_WHATSAPP_PRIMARY = '527441658828';

document.addEventListener('DOMContentLoaded', () => {
  initValorationBuilder();
  initSmileQuiz();
  initBookingSystem();
  initTreatmentFilters();
});

/* ==========================================================================
   1. SELECTOR INTERACTIVO DE VALORACIÓN (SIN PRECIOS PUBLICADOS)
   ========================================================================== */
function initValorationBuilder() {
  const calcItems = document.querySelectorAll('.calc-checkbox-item');
  const selectedListEl = document.getElementById('calcSelectedItems');
  const countEl = document.getElementById('calcCount');
  const branchSelect = document.getElementById('calcBranchSelect');
  const sendCalcBtn = document.getElementById('sendCalcWhatsapp');

  if (!calcItems.length || !selectedListEl) return;

  function updateSummary() {
    const selectedNames = [];

    calcItems.forEach(item => {
      if (item.classList.contains('checked')) {
        const name = item.getAttribute('data-name');
        if (name) selectedNames.push(name);
      }
    });

    if (countEl) {
      countEl.textContent = selectedNames.length === 1
        ? '1 tratamiento seleccionado'
        : `${selectedNames.length} tratamientos seleccionados`;
    }

    if (selectedNames.length === 0) {
      selectedListEl.innerHTML = `<li class="calc-line-item"><em>Selecciona uno o más servicios de la lista</em></li>`;
    } else {
      selectedListEl.innerHTML = selectedNames.map(name => `
        <li class="calc-line-item">
          <span>✓ ${name}</span>
        </li>
      `).join('');
    }

    const branch = branchSelect ? branchSelect.value : 'Acapulco (Lun, Mar, Mié y Sáb)';

    if (sendCalcBtn) {
      if (selectedNames.length === 0) {
        sendCalcBtn.classList.add('disabled');
        sendCalcBtn.setAttribute('href', '#');
      } else {
        sendCalcBtn.classList.remove('disabled');
        const itemsText = selectedNames.map(n => `• ${n}`).join('\n');
        const rawText = `¡Hola Dental Jijón! 👋 Me gustaría agendar mi cita de valoración con radiografías digitales y recibir informes sobre:\n\n${itemsText}\n\nSede de preferencia: ${branch}\n\n¿Qué horarios tienen disponibles?`;
        sendCalcBtn.setAttribute('href', `https://wa.me/${DJ_WHATSAPP_PRIMARY}?text=${encodeURIComponent(rawText)}`);
      }
    }
  }

  calcItems.forEach(item => {
    item.addEventListener('click', () => {
      item.classList.toggle('checked');
      updateSummary();
    });
  });

  if (branchSelect) {
    branchSelect.addEventListener('change', updateSummary);
  }

  updateSummary();
}

/* ==========================================================================
   2. EVALUADOR DE SONRISA VIRTUAL (SMILE QUIZ)
   ========================================================================== */
function initSmileQuiz() {
  const quizSteps = document.querySelectorAll('.quiz-step');
  const progressFill = document.querySelector('.quiz-progress-fill');
  const nextBtns = document.querySelectorAll('.quiz-next-btn');
  const restartBtn = document.getElementById('restartQuizBtn');
  const quizResultBox = document.getElementById('quizResultBox');

  if (!quizSteps.length) return;

  let currentStep = 1;
  const answers = {
    objective: '',
    fear: '',
    branch: ''
  };

  document.querySelectorAll('.quiz-option-card').forEach(card => {
    card.addEventListener('click', () => {
      const parent = card.closest('.quiz-step');
      parent.querySelectorAll('.quiz-option-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');

      const field = card.getAttribute('data-field');
      const value = card.getAttribute('data-value');
      answers[field] = value;

      const nextBtn = parent.querySelector('.quiz-next-btn');
      if (nextBtn) nextBtn.removeAttribute('disabled');
    });
  });

  nextBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (currentStep < 3) {
        currentStep++;
        goToStep(currentStep);
      } else {
        showResults();
      }
    });
  });

  if (restartBtn) {
    restartBtn.addEventListener('click', () => {
      currentStep = 1;
      document.querySelectorAll('.quiz-option-card').forEach(c => c.classList.remove('selected'));
      nextBtns.forEach(b => b.setAttribute('disabled', 'disabled'));
      goToStep(1);
    });
  }

  function goToStep(step) {
    quizSteps.forEach(s => s.classList.remove('active'));
    const target = document.querySelector(`.quiz-step[data-step="${step}"]`);
    if (target) target.classList.add('active');

    if (progressFill) {
      const pct = (step / 3) * 100;
      progressFill.style.width = `${pct}%`;
    }
  }

  function showResults() {
    quizSteps.forEach(s => s.classList.remove('active'));
    if (quizResultBox) quizResultBox.classList.add('active');
    if (progressFill) progressFill.style.width = '100%';

    let diagnosis = 'Valoración Integral Dental Jijón';
    let recommendation = 'Iniciaremos con una exploración dental con radiografías digitales junto al Dr. Cutberto Jijón y la Dra. Thalia Soto para diseñar tu plan individualizado.';
    let icon = '✨';

    if (answers.objective === 'ortodoncia') {
      diagnosis = 'Plan Individualizado de Ortodoncia (Brackets)';
      recommendation = 'Comenzaremos con tu valoración, estudios radiográficos, modelos de estudio y fotografías clínicas para mostrarte las opciones de brackets y un diagnóstico certero.';
      icon = '📐';
    } else if (answers.objective === 'carillas') {
      diagnosis = 'Diseño de Sonrisa con Carillas Dentales y Mockup';
      recommendation = 'En tu valoración realizaremos un encerado de diagnóstico y prueba de Mockup para que visualices cómo lucirá tu nueva sonrisa antes de iniciar, sin dolor y con laboratorio de excelencia.';
      icon = '💎';
    } else if (answers.objective === 'protesis') {
      diagnosis = 'Rehabilitación con Prótesis Estéticas';
      recommendation = 'Evaluaremos con radiografías digitales la mejor solución fija o removible para devolver la naturalidad, estética y función a tu sonrisa, sin dolor y con duración de 15 a 20 años.';
      icon = '🦷';
    } else if (answers.objective === 'general') {
      diagnosis = 'Valoración Dental, Limpieza y Restauración';
      recommendation = 'Desde una limpieza con ultrasonido o resina estética hasta cualquier atención preventiva o de urgencia, con trato amable, honesto y garantizado.';
      icon = '🩺';
    }

    const comfortNote = answers.fear === 'si-miedo' || answers.fear === 'un-poco'
      ? ' Tranquilidad garantizada: sabemos que tu mayor duda puede ser si duele, por eso te damos confianza y te explicamos paso a paso cada procedimiento antes de comenzar.'
      : '';

    const branchLabel = answers.branch === 'cruz-grande'
      ? 'Cruz Grande, Gro. (Jueves y Viernes)'
      : answers.branch === 'acapulco'
        ? 'Acapulco — Edificio Jamateco, Fracc. Magallanes (Lun, Mar, Mié y Sáb)'
        : 'Por definir (solo informes iniciales)';

    const recTitle = document.getElementById('quizRecTitle');
    const recText = document.getElementById('quizRecText');
    const waLink = document.getElementById('quizWhatsappLink');

    if (recTitle) recTitle.textContent = `${icon} ${diagnosis}`;
    if (recText) recText.textContent = `${recommendation}${comfortNote}`;

    const fearLabels = {
      'si-miedo': 'Sí, me da algo de miedo (agradezco explicación paso a paso)',
      'un-poco': 'Un poco de nervios',
      'tranquilo': 'Tranquilo/a'
    };
    const fearLabel = fearLabels[answers.fear] || 'Por comentar en consulta';

    if (waLink) {
      const rawText = `¡Hola Dental Jijón! 👋 Completé el diagnóstico virtual en su sitio web.\n\n• Recomendación: ${diagnosis}\n• Sede de preferencia: ${branchLabel}\n• Nivel de tranquilidad: ${fearLabel}\n\nMe gustaría agendar mi valoración con radiografías digitales.`;
      waLink.setAttribute('href', `https://wa.me/${DJ_WHATSAPP_PRIMARY}?text=${encodeURIComponent(rawText)}`);
    }
  }
}

/* ==========================================================================
   3. SISTEMA DE RESERVAS INTELIGENTE + EXPORTACIÓN .ICS
   ========================================================================== */
function initBookingSystem() {
  const form = document.getElementById('djBookingForm');
  const slotBtns = document.querySelectorAll('.time-slot-btn');
  const dateInput = document.getElementById('bookingDate');

  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;
  }

  let selectedTime = '11:30 AM';

  slotBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      slotBtns.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      selectedTime = btn.getAttribute('data-time') || btn.textContent.trim();
    });
  });

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('bookingName')?.value.trim();
      const phone = document.getElementById('bookingPhone')?.value.trim();
      const branch = document.getElementById('bookingBranch')?.value;
      const service = document.getElementById('bookingService')?.value;
      const date = document.getElementById('bookingDate')?.value;
      const notes = document.getElementById('bookingNotes')?.value.trim() || 'Sin observaciones adicionales';

      if (!name || !phone || !service || !date || !branch) {
        alert('Por favor completa todos los campos requeridos para coordinar tu valoración.');
        return;
      }

      const rawWaMsg = `¡Hola Dental Jijón! 👋 Deseo agendar mi cita:\n\n• Nombre: ${name}\n• Teléfono / WhatsApp: ${phone}\n• Sede: ${branch}\n• Tratamiento: ${service}\n• Fecha solicitada: ${date}\n• Horario preferido: ${selectedTime}\n• Notas: ${notes}\n\n¿Me confirman disponibilidad?`;
      const waUrl = `https://wa.me/${DJ_WHATSAPP_PRIMARY}?text=${encodeURIComponent(rawWaMsg)}`;

      downloadIcsCalendar(name, service, branch, date, selectedTime);
      window.open(waUrl, '_blank');

      if (typeof showToast === 'function') {
        showToast('¡Solicitud lista! Se descargó tu recordatorio (.ics) y se abrió WhatsApp');
      }
    });
  }
}

function downloadIcsCalendar(name, service, branch, dateStr, timeStr) {
  try {
    const [year, month, day] = dateStr.split('-');
    let hour = 11;
    let min = 0;

    if (timeStr.includes('PM')) {
      const match = timeStr.match(/(\d+):(\d+)/);
      if (match) {
        hour = parseInt(match[1], 10) + (parseInt(match[1], 10) === 12 ? 0 : 12);
        min = parseInt(match[2], 10);
      }
    } else if (timeStr.includes('AM')) {
      const match = timeStr.match(/(\d+):(\d+)/);
      if (match) {
        hour = parseInt(match[1], 10) === 12 ? 0 : parseInt(match[1], 10);
        min = parseInt(match[2], 10);
      }
    }

    const pad = n => String(n).padStart(2, '0');
    const startIso = `${year}${pad(month)}${pad(day)}T${pad(hour)}${pad(min)}00`;
    const endIso = `${year}${pad(month)}${pad(day)}T${pad(hour + 1)}${pad(min)}00`;

    const locationText = branch.includes('Cruz Grande')
      ? 'Dental Jijón — Calle Ricardo Flores Magón, Col. Ricardo Flores Magón, Centro, 41840 Cruz Grande, Guerrero'
      : 'Dental Jijón — Francisco Pizarro 45, Edificio Jamateco, Consultorio 20, Fracc. Magallanes, 39670 Acapulco, Gro.';

    const icsContent =
`BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Dental Jijon//Cita Dental//ES
CALSCALE:GREGORIAN
BEGIN:VEVENT
SUMMARY:Cita Dental Jijón: ${service}
DESCRIPTION:Solicitud de cita para ${name}. Servicio: ${service}. Sede: ${branch}. WhatsApp Dental Jijón: 744 165 8828 / 744 322 4759.
LOCATION:${locationText}
DTSTART:${startIso}
DTEND:${endIso}
STATUS:TENTATIVE
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', `Cita_Dental_Jijon_${dateStr}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (err) {
    console.error('Error generating calendar file:', err);
  }
}

/* ==========================================================================
   4. FILTRADO INTERACTIVO DE TRATAMIENTOS
   ========================================================================== */
function initTreatmentFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.treatment-card');

  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-filter');

      cards.forEach(card => {
        const categories = (card.getAttribute('data-category') || '').split(' ');
        if (category === 'all' || categories.includes(category)) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}
