// 현재 페이지 상태
let currentPage = 0;
const totalPages = 7; // 시작 페이지 + 6개 통신 수단

// 페이지 이동 함수
function goToPage(pageNum) {
    // 범위 확인
    if (pageNum < 0 || pageNum >= totalPages) return;

    // 현재 페이지 숨기기
    const currentPageEl = document.getElementById(`page-${currentPage}`);
    if (currentPageEl) {
        currentPageEl.classList.remove('active');
    }

    // 새 페이지 표시
    currentPage = pageNum;
    const newPageEl = document.getElementById(`page-${currentPage}`);
    if (newPageEl) {
        newPageEl.classList.add('active');
    }

    // 네비게이션 업데이트
    updateNavigation();

    // 스크롤 맨 위로
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 다음 페이지
function nextPage() {
    if (currentPage < totalPages - 1) {
        goToPage(currentPage + 1);
    }
}

// 이전 페이지
function prevPage() {
    if (currentPage > 0) {
        goToPage(currentPage - 1);
    }
}

// 네비게이션 상태 업데이트
function updateNavigation() {
    // 네비게이션 점 업데이트
    const dots = document.querySelectorAll('.nav-dot');
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentPage);
    });

    // 버튼 상태 업데이트
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    if (prevBtn) {
        prevBtn.disabled = currentPage === 0;
        prevBtn.style.visibility = currentPage === 0 ? 'hidden' : 'visible';
    }

    if (nextBtn) {
        if (currentPage === totalPages - 1) {
            nextBtn.textContent = '처음으로 ↺';
            nextBtn.onclick = () => goToPage(0);
        } else {
            nextBtn.textContent = '다음 →';
            nextBtn.onclick = nextPage;
        }
    }
}

// 네비게이션 점 클릭 이벤트
function initNavDots() {
    const dots = document.querySelectorAll('.nav-dot');
    dots.forEach((dot) => {
        dot.addEventListener('click', () => {
            const pageNum = parseInt(dot.dataset.page);
            goToPage(pageNum);
        });
    });
}

// 키보드 네비게이션
function initKeyboardNav() {
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === ' ') {
            e.preventDefault();
            if (currentPage === totalPages - 1) {
                goToPage(0);
            } else {
                nextPage();
            }
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            prevPage();
        }
    });
}

// 터치 스와이프 지원
function initTouchNav() {
    let touchStartX = 0;
    let touchEndX = 0;

    document.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    document.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // 왼쪽으로 스와이프 -> 다음 페이지
                if (currentPage === totalPages - 1) {
                    goToPage(0);
                } else {
                    nextPage();
                }
            } else {
                // 오른쪽으로 스와이프 -> 이전 페이지
                prevPage();
            }
        }
    }
}

// 초기화
document.addEventListener('DOMContentLoaded', () => {
    initNavDots();
    initKeyboardNav();
    initTouchNav();
    updateNavigation();

    // 이미지 로딩 에러 처리
    document.querySelectorAll('.main-image').forEach(img => {
        img.addEventListener('error', () => {
            img.style.display = 'none';
            const caption = img.nextElementSibling;
            if (caption) {
                caption.textContent = '이미지를 불러올 수 없습니다';
            }
        });
    });
});
