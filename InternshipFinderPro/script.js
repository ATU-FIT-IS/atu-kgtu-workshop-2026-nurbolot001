// Тестовая база данных вакансий
const vacanciesData = [
    { id: 1, title: "Стажер Frontend-разработчик", company: "Сбер Tech", location: "Москва", skills: ["HTML", "CSS", "JavaScript"] },
    { id: 2, title: "Junior Python QA Automation", company: "Яндекс", location: "Удаленно", skills: ["Python", "PyTest", "Git"] },
    { id: 3, title: "Стажер UI/UX Дизайнер", company: "VK", location: "Москва", skills: ["Figma", "Прототипирование", "UX"] },
    { id: 4, title: "Стажер Node.js разработчик", company: "Касперский", location: "Москва", skills: ["JavaScript", "Node.js", "REST API"] },
    { id: 5, title: "Data Analyst Intern", company: "Авито", location: "Удаленно", skills: ["SQL", "Python", "Excel"] }
];

const vacanciesList = document.getElementById('vacancies-list');
const searchInput = document.getElementById('search-input');
const filterLocation = document.getElementById('filter-location');
const recommendedSkills = document.getElementById('recommended-skills');

// Функция вывода карточек вакансий
function displayVacancies(data) {
    vacanciesList.innerHTML = '';
    
    if(data.length === 0) {
        vacanciesList.innerHTML = '<p style="color: var(--text-muted)">Варианты не найдены.</p>';
        return;
    }

    data.forEach(vac => {
        const card = document.createElement('div');
        card.className = 'vacancy-card glass';
        card.innerHTML = `
            <div class="vacancy-info">
                <h3>${vac.title}</h3>
                <p class="company-name">${vac.company}</p>
                <p class="location">📍 ${vac.location}</p>
                <div class="skills-tags">
                    ${vac.skills.map(s => `<span>${s}</span>`).join('')}
                </div>
            </div>
            <button class="btn" onclick="openApplyModal('${vac.title}', '${vac.company}')">Откликнуться</button>
        `;
        // При клике на карточку — обновляем блок рекомендаций навыков
        card.addEventListener('click', () => {
            updateRecommendations(vac.skills);
        });
        vacanciesList.appendChild(card);
    });
}

// Динамический поиск и фильтрация
function filterVacancies() {
    const searchText = searchInput.value.toLowerCase();
    const locationValue = filterLocation.value;

    const filtered = vacanciesData.filter(vac => {
        const matchesSearch = vac.title.toLowerCase().includes(searchText) || 
                              vac.skills.some(s => s.toLowerCase().includes(searchText));
        const matchesLocation = locationValue === 'all' || vac.location === locationValue;
        
        return matchesSearch && matchesLocation;
    });

    displayVacancies(filtered);
}

searchInput.addEventListener('input', filterVacancies);
filterLocation.addEventListener('change', filterVacancies);

// Обновление панели навыков
function updateRecommendations(skills) {
    recommendedSkills.innerHTML = '';
    skills.forEach(skill => {
        const li = document.createElement('li');
        li.textContent = skill + ' (Обязательно)';
        li.style.color = 'var(--accent)';
        recommendedSkills.appendChild(li);
    });
}

// Модальное окно заявки
const modal = document.getElementById('apply-modal');
const modalTitle = document.getElementById('modal-vacancy-title');
const closeBtn = document.querySelector('.close-btn');

function openApplyModal(title, company) {
    modalTitle.textContent = `Отклик на роль: ${title} в ${company}`;
    modal.classList.remove('hidden');
}

closeBtn.addEventListener('click', () => modal.classList.add('hidden'));
window.addEventListener('click', (e) => { if(e.target === modal) modal.classList.add('hidden'); });

document.getElementById('apply-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Ваша заявка успешно отправлена работодателю!');
    modal.classList.add('hidden');
    e.target.reset();
});

// Конструктор резюме
const resumeForm = document.getElementById('resume-form');
const resumePreview = document.getElementById('resume-preview');

resumeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Получение данных
    const name = document.getElementById('res-name').value;
    const email = document.getElementById('res-email').value;
    const edu = document.getElementById('res-education').value;
    const skills = document.getElementById('res-skills').value.split(',');
    const exp = document.getElementById('res-exp').value;

    // Запись в превью
    document.getElementById('view-name').textContent = name;
    document.getElementById('view-email').textContent = email;
    document.getElementById('view-education').textContent = edu;
    document.getElementById('view-exp').textContent = exp || 'Нет опыта';
    
    const tagsContainer = document.getElementById('view-skills');
    tagsContainer.innerHTML = '';
    skills.forEach(s => {
        if(s.trim() !== '') {
            const span = document.createElement('span');
            span.textContent = s.trim();
            tagsContainer.appendChild(span);
        }
    });

    // Показываем превью
    resumePreview.classList.remove('hidden');
});

// Инициализация при загрузке страницы
document.addEventListener("DOMContentLoaded", () => {
    displayVacancies(vacanciesData);
});