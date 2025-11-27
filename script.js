document.addEventListener('DOMContentLoaded', () => {
    // --- 데이터 (백엔드 대신 하드코딩) ---
    let items = [
        { id: 1, name: '에어팟 프로 케이스', category: '전자기기', location: '중앙도서관 3층', date: '2023-10-26', image: '🎧' },
        { id: 2, name: '네이비색 학생증 카드지갑', category: '지갑/카드', location: '학생회관 1층 카페', date: '2023-10-26', image: '💳' },
        { id: 3, name: '전공서적 (데이터베이스 시스템)', category: '도서/문구', location: '공학관 A동 302호', date: '2023-10-25', image: '📚' },
        { id: 4, name: '검은색 후드집업', category: '의류/잡화', location: '농구장 벤치', date: '2023-10-24', image: '🧥' },
        { id: 5, name: '보조배터리', category: '전자기기', location: '셔틀버스', date: '2023-10-24', image: '🔋' },
    ];

    // --- DOM 요소 ---
    const screens = document.querySelectorAll('.screen');
    const mainScreen = document.getElementById('main-screen');
    const searchScreen = document.getElementById('search-screen');
    const registerScreen = document.getElementById('register-screen');

    const showSearchBtn = document.getElementById('show-search-btn');
    const showRegisterBtn = document.getElementById('show-register-btn');
    const backButtons = document.querySelectorAll('.back-button');

    const itemList = document.getElementById('item-list');
    const categoryFilter = document.getElementById('category-filter');

    const registerForm = document.getElementById('register-form');
    const photoButton = document.querySelector('.photo-button');
    const photoFeedback = document.getElementById('photo-feedback');

    // --- 함수 ---

    // 화면 전환 함수
    function showScreen(screenId) {
        screens.forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }

    // 아이템 목록 렌더링 함수
    function renderItems(filter = 'all') {
        itemList.innerHTML = '';
        const filteredItems = items.filter(item => filter === 'all' || item.category === filter);

        if (filteredItems.length === 0) {
            itemList.innerHTML = '<p style="text-align:center; color:#666; padding: 20px 0;">해당 카테고리의 분실물이 없습니다.</p>';
            return;
        }

        filteredItems.forEach(item => {
            const itemCard = document.createElement('div');
            itemCard.className = 'item-card';
            itemCard.innerHTML = `
                <div class="item-image">${item.image}</div>
                <div class="item-info">
                    <h3>${item.name}</h3>
                    <p>카테고리: ${item.category}</p>
                    <p>습득 장소: <span class="location">${item.location}</span></p>
                </div>
            `;
            itemList.appendChild(itemCard);
        });
    }

    // --- 이벤트 리스너 ---

    // 메인 -> 검색 화면
    showSearchBtn.addEventListener('click', () => {
        renderItems(); // 목록을 먼저 렌더링
        showScreen('search-screen');
    });

    // 메인 -> 등록 화면
    showRegisterBtn.addEventListener('click', () => {
        showScreen('register-screen');
    });

    // 뒤로가기 버튼
    backButtons.forEach(button => {
        button.addEventListener('click', () => {
            showScreen('main-screen');
            // 폼 초기화
            registerForm.reset();
            photoFeedback.style.display = 'none';
        });
    });

    // 카테고리 필터링
    categoryFilter.addEventListener('change', () => {
        renderItems(categoryFilter.value);
    });

    // 사진 첨부 시뮬레이션
    photoButton.addEventListener('click', () => {
        photoFeedback.style.display = 'block';
    });

    // 습득물 등록 폼 제출
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const newItem = {
            id: items.length + 1,
            name: document.getElementById('item-name').value,
            category: document.getElementById('item-category').value,
            location: document.getElementById('found-location').value,
            date: new Date().toISOString().split('T')[0],
            image: '✨' // 새 아이템 기본 이미지
        };

        // 새 아이템을 배열 맨 앞에 추가
        items.unshift(newItem);

        // 성공 알림 및 화면 전환
        alert('습득물 등록이 완료되었습니다!');
        registerForm.reset();
        photoFeedback.style.display = 'none';
        showScreen('main-screen');
    });

    // 초기 화면 설정
    showScreen('main-screen');
});
