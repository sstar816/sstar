const editorials = [
    {
        id: 1,
        title: "인공지능 시대의 공부",
        summary: "인공지능 기술의 확산에 따른 올바른 교육 방향에 대한 제언",
        author: "김철수",
        date: "2026.01.15",
        category: "교육/기술",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=500&auto=format&fit=crop&q=60",
        background: "인공지능 기술이 빠르게 확산되고 있다",
        grounds: "과제 작성 방식의 변화로 인한 기존 교육 체계의 한계",
        claim: "기술을 막기보다 올바르게 사용하는 교육이 필요하다",
        facts: "학생들이 AI를 활용한다, 과제 작성 방식이 달라졌다",
        content: "<p>인공지능 기술이 우리 삶의 모든 영역으로 빠르게 확산되고 있습니다. 특히 교육 현장에서는 학생들이 AI를 활용하여 과제를 수행하는 등 공부 방식에 큰 변화가 나타나고 있습니다. 이제는 단순히 기술 사용을 막기보다는, AI를 정직하고 효과적으로 사용하는 법을 가르치는 새로운 교육 패러다임이 시급합니다.</p>"
    },
    {
        id: 2,
        title: "독서 문화의 위기",
        summary: "스마트폰 시대의 청소년 독서량 감소와 사회적 대책",
        author: "박영희",
        date: "2026.01.14",
        category: "문화/교육",
        image: "https://images.unsplash.com/photo-1491841573634-28140fc7ced7?w=500&auto=format&fit=crop&q=60",
        background: "스마트폰 사용 시간이 급증했다",
        grounds: "짧은 영상 콘텐츠(쇼츠) 선호로 인한 문해력 저하 우려",
        claim: "독서 습관을 회복하기 위한 사회적 노력이 필요하다",
        facts: "청소년 독서량이 감소했다, 짧은 영상 소비가 늘었다",
        content: "<p>스마트폰의 보급으로 우리의 여가 시간이 짧고 자극적인 영상 소비로 채워지고 있습니다. 이로 인해 청소년들의 독서량이 급격히 줄어들며 깊이 있는 사고 능력이 약화되고 있습니다. 독서는 단순한 지식 전달을 넘어 정서적 안정과 사고의 깊이를 더해주는 만큼, 사회 전반의 독서 문화 회복 노력이 필요합니다.</p>"
    },
    {
        id: 3,
        title: "환경 보호는 선택이 아니다",
        summary: "기후 위기 시대의 개인과 국가의 책임",
        author: "이민수",
        date: "2026.01.13",
        category: "환경/사회",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=500&auto=format&fit=crop&q=60",
        background: "기후 변화가 일상이 되었다",
        grounds: "이상 기후로 인한 인적, 물적 피해의 가속화",
        claim: "환경 보호는 개인과 국가 모두의 책임이다",
        facts: "폭염과 폭우가 반복된다, 환경 피해가 증가한다",
        content: "<p>최근 우리는 유례없는 폭염과 폭우를 겪으며 기후 위기를 몸소 느끼고 있습니다. 환경 피해는 이제 먼 미래의 이야기가 아닌 우리의 생존 문제입니다. 정부의 강력한 정책과 더불어 개인의 일상 속 실천이 합쳐져야만 우리 아이들에게 안전한 지구를 물려줄 수 있습니다.</p>"
    },
    {
        id: 4,
        title: "청소년 스마트폰 사용",
        summary: "스마트폰 중독 예방과 적절한 사용 지도",
        author: "정수진",
        date: "2026.01.12",
        category: "사회/청소년",
        image: "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?w=500&auto=format&fit=crop&q=60",
        background: "스마트폰은 필수품이 되었다",
        grounds: "긴 사용 시간으로 인한 신체적, 정신적 건강 위협",
        claim: "적절한 사용 지도가 필요하다",
        facts: "청소년 사용 시간이 길다, 집중력 저하 문제가 제기된다",
        content: "<p>스마트폰은 이제 청소년들에게 없어서는 안 될 소통의 도구이자 학습 도구입니다. 하지만 제어되지 않는 장시간 사용은 집중력 저하와 수면 부족 등 다양한 문제를 일으킵니다. 가정과 학교에서 스마트폰을 슬기롭게 사용하는 규칙을 함께 만들고 지켜나가는 교육이 중요합니다.</p>"
    },
    {
        id: 5,
        title: "평생학습 사회로 가야 한다",
        summary: "급변하는 직업 환경 속 재교육의 필요성",
        author: "최동현",
        date: "2026.01.11",
        category: "경제/교육",
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&auto=format&fit=crop&q=60",
        background: "직업 환경이 빠르게 변화한다",
        grounds: "신기술 등장으로 인한 기존 직무 역량의 노후화",
        claim: "평생학습 체계 구축이 시급하다",
        facts: "한 직업만으로 평생을 살기 어렵다, 재교육 수요가 늘고 있다",
        content: "<p>4차 산업혁명 시대, 우리가 배운 지식의 유통기한이 짧아지고 있습니다. 이제는 학교 교육만으로 평생의 업을 유지하기 어렵습니다. 연령에 상관없이 누구나 필요한 기술을 배우고 익힐 수 있는 평생학습의 기틀을 마련하는 것이 국가 경쟁력의 핵심입니다.</p>"
    },
    {
        id: 6,
        title: "지역 사회의 역할",
        summary: "개인주의 확산 속 공동체 회복의 가치",
        author: "한지우",
        date: "2026.01.10",
        category: "사회/공동체",
        image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=500&auto=format&fit=crop&q=60",
        background: "지역 공동체가 약화되고 있다",
        grounds: "이웃 관계 단절로 인한 고립감 및 사회적 안전망 부족",
        claim: "지역 사회 회복이 삶의 질을 높인다",
        facts: "이웃 간 교류가 줄었다, 개인주의가 확산된다",
        content: "<p>도시화가 진행될수록 '이웃'이라는 단어는 낯설어지고 있습니다. 하지만 개인의 외로움과 고립 문제는 결국 지역 공동체가 살아날 때 해결될 수 있습니다. 작지만 따뜻한 이웃 간의 인사가 모여 안전하고 행복한 마을을 만드는 것이 우리 사회의 체력을 기르는 일입니다.</p>"
    },
    {
        id: 7,
        title: "청년 일자리 문제",
        summary: "구조적 고용 불안과 청년 세대의 위기",
        author: "서민아",
        date: "2026.01.09",
        category: "경제/청년",
        image: "https://images.unsplash.com/photo-1521791136364-798a7bc0d262?w=500&auto=format&fit=crop&q=60",
        background: "청년 실업이 사회 문제로 떠올랐다",
        grounds: "양질의 일자리 부족과 미스매치 현상 심화",
        claim: "장기적 일자리 정책이 필요하다",
        facts: "일자리 경쟁이 치열하다, 고용 불안이 지속된다",
        content: "<p>청년들의 활기차야 할 시기가 취업 준비라는 긴 터널 속에 갇혀 있습니다. 단순히 일자리 개수를 늘리는 단기 처방보다는, 청년들이 자신의 꿈을 펼칠 수 있는 양질의 일자리를 창출하고 도전할 수 있는 기반을 닦아주는 근본적인 정책 대전환이 필요합니다.</p>"
    },
    {
        id: 8,
        title: "공공 교통의 중요성",
        summary: "도시 환경 개선을 위한 대중교통 확충",
        author: "오세훈",
        date: "2026.01.08",
        category: "교통/환경",
        image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=500&auto=format&fit=crop&q=60",
        background: "도시 교통 문제가 심각하다",
        grounds: "자가용 증가로 인한 교통 체증 및 대기 오염 가중",
        claim: "대중교통 투자가 필요하다",
        facts: "출퇴근 시간이 길어진다, 환경 오염이 증가한다",
        content: "<p>막히는 도로 위에서 낭비되는 시간과 매연은 도시의 활력을 떨어뜨립니다. 자가용 이용을 줄이고 누구나 편리하게 이용할 수 있는 공공 교통망을 확충하는 것은 출퇴근 스트레스를 줄일 뿐 아니라 탄소 중립으로 가는 가장 빠른 지름길입니다.</p>"
    },
    {
        id: 9,
        title: "디지털 격차 해소",
        summary: "디지털 소외 계층을 위한 포용적 정책",
        author: "윤가은",
        date: "2026.01.07",
        category: "복지/기술",
        image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=500&auto=format&fit=crop&q=60",
        background: "디지털 기술이 생활 전반에 사용된다",
        grounds: "키오스크, 모바일 뱅킹 확산으로 인한 노령층의 일상적 불편",
        claim: "모두를 위한 디지털 교육이 필요하다",
        facts: "고령층의 접근성이 낮다, 정보 격차가 발생한다",
        content: "<p>디지털화는 편리함을 주지만, 누군가에게는 소외의 벽이 되기도 합니다. 키오스크 앞에서 서성이는 어르신들의 모습은 우리 사회 디지털 포용의 현주소입니다. 기술의 혜택이 특정 세대에만 머물지 않도록 맞춤형 교육과 쉬운 기술 도입이 병행되어야 합니다.</p>"
    },
    {
        id: 10,
        title: "문화 생활의 가치",
        summary: "워라밸 시대의 문화 향유권 보장",
        author: "장현우",
        date: "2026.01.06",
        category: "문화/라이프",
        image: "https://images.unsplash.com/photo-1514525253361-b5508019ff7a?w=500&auto=format&fit=crop&q=60",
        background: "여가 시간이 중요해지고 있다",
        grounds: "물질적 풍요를 넘어선 정신적 풍요에 대한 욕구 증대",
        claim: "문화 생활은 삶의 질을 높이는 요소다",
        facts: "문화 소비가 늘어난다, 삶의 만족도가 높아진다",
        content: "<p>먹고사는 문제를 넘어 '어떻게 사느냐'가 중요한 시대입니다. 예술과 문화를 향유하는 삶은 스트레스를 해소하고 세상을 바라보는 시야를 넓혀줍니다. 경제적 여건에 상관없이 누구나 가까운 곳에서 문화를 접할 수 있는 인프라 구축이 행복한 사회로 가는 길입니다.</p>"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const mainSearchInput = document.getElementById('mainSearchInput');
    const mainSearchBtn = document.getElementById('mainSearchBtn');
    const resultsSection = document.getElementById('resultsSection');
    const resetSearchBtn = document.getElementById('resetSearch');
    const categoryCards = document.querySelectorAll('.sub-search-card');

    const tags = document.querySelectorAll('.tag');
    const modal = document.getElementById('editorialModal');
    const closeModal = document.querySelector('.close-modal');
    const modalBody = document.getElementById('modalBody');
    const themeToggle = document.querySelector('.theme-toggle');

    let currentData = [...editorials];

    // Main Search
    mainSearchBtn.addEventListener('click', () => {
        handleSearch(mainSearchInput.value, 'all');
    });

    mainSearchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch(mainSearchInput.value, 'all');
    });

    // Sub Searches
    categoryCards.forEach(card => {
        const input = card.querySelector('.category-input');
        const btn = card.querySelector('.category-btn');
        const type = card.getAttribute('data-type');

        btn.addEventListener('click', () => handleSearch(input.value, type));
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleSearch(input.value, type);
        });
    });

    // Reset
    resetSearchBtn.addEventListener('click', () => {
        resultsSection.style.display = 'none';
        mainSearchInput.value = '';
        document.querySelectorAll('.category-input').forEach(i => i.value = '');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Tag Logic
    tags.forEach(tag => {
        tag.addEventListener('click', () => {
            const keyword = tag.innerText.trim();
            mainSearchInput.value = keyword;
            handleSearch(keyword, 'all');
        });
    });

    // Render Function
    function render(data) {
        const grid = document.getElementById('editorialGrid');
        grid.innerHTML = '';
        if (data.length === 0) {
            grid.innerHTML = '<div style="text-align:center; grid-column: 1/-1; padding: 3rem; font-size: 1.2rem;">검색 결과 요정이 사설을 찾지 못했어요. 😢</div>';
            return;
        }

        data.forEach(item => {
            const card = document.createElement('article');
            card.className = 'editorial-card';
            card.onclick = () => openModal(item);

            card.innerHTML = `
                <div class="card-image-wrap">
                    <img src="${item.image}" alt="${item.title}" class="card-image" loading="lazy">
                </div>
                <div class="card-content">
                    <div class="card-meta">
                        <span class="card-category">${item.category}</span>
                        <span class="card-date">${item.date}</span>
                    </div>
                    <h3 class="card-title">${item.title}</h3>
                    <p class="card-summary">${item.summary}</p>
                    <div class="card-footer">
                        <span class="card-author">${item.author}</span>
                        <span class="read-more">내용 보기 &rarr;</span>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    // Modal Logic
    function openModal(item) {
        modalBody.innerHTML = `
            <span class="article-category">${item.category}</span>
            <h2 class="article-title">${item.title}</h2>
            <div class="article-meta">
                <span><i class="fa-solid fa-user-pen"></i> ${item.author}</span>
                <span><i class="fa-regular fa-calendar"></i> ${item.date}</span>
            </div>
            
            <div class="analysis-grid">
                <div class="analysis-item">
                    <div class="analysis-label"><i class="fa-solid fa-book-open"></i> 배경</div>
                    <div class="analysis-content">${item.background || "정보가 없습니다."}</div>
                </div>
                <div class="analysis-item">
                    <div class="analysis-label"><i class="fa-solid fa-lightbulb"></i> 근거</div>
                    <div class="analysis-content">${item.grounds || "정보가 없습니다."}</div>
                </div>
                <div class="analysis-item">
                    <div class="analysis-label"><i class="fa-solid fa-comment-dots"></i> 주장</div>
                    <div class="analysis-content">${item.claim || "정보가 없습니다."}</div>
                </div>
                <div class="analysis-item">
                    <div class="analysis-label"><i class="fa-solid fa-check-circle"></i> 사실</div>
                    <div class="analysis-content">${item.facts || "정보가 없습니다."}</div>
                </div>
            </div>

            <div class="article-separator"></div>

            <div class="article-body">
                ${item.content}
            </div>
        `;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function close() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    closeModal.addEventListener('click', close);
    window.addEventListener('click', (e) => {
        if (e.target === modal) close();
    });

    // Search Logic
    function handleSearch(query, type) {
        const q = query.toLowerCase().trim();
        if (!q) return;

        const filtered = editorials.filter(item => {
            if (type === 'all') {
                return (item.title + item.summary + (item.background || "") + (item.grounds || "") + (item.claim || "") + (item.facts || "")).toLowerCase().includes(q);
            } else {
                return (item[type] || "").toLowerCase().includes(q);
            }
        });

        currentData = filtered;
        render(currentData);

        resultsSection.style.display = 'block';
        resultsSection.scrollIntoView({ behavior: 'smooth' });
    }

    // Theme Toggle
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        themeToggle.innerHTML = newTheme === 'dark' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    });
});
