/**
 * ==========================================
 * [공통] 네비게이션 스크롤 전환 및 하단 선 자동 갱신
 * ==========================================
 */
 document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.site-header');
    const navLinks = document.querySelectorAll('.nav-link');
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    let lastScrollY = window.scrollY;

    // 1. 페이지 경로와 매칭되는 메뉴 탭에 active 클래스 배정
    navLinks.forEach(link => {
        link.classList.remove('active');
        const linkPath = link.getAttribute('href');
        if (linkPath === currentPath) {
            link.classList.add('active');
        }
    });

    // 2. 스크롤 방향 및 유무 감지하여 검은색 배경(.scrolled) 토글
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;

        if (currentScrollY > 20 && currentScrollY > lastScrollY) {
            header.classList.add('scrolled');
        } else if (currentScrollY <= 20) {
            header.classList.remove('scrolled');
        }
        
        lastScrollY = currentScrollY;
    });
});