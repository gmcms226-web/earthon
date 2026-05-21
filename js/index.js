/**
 * ==========================================
 * [메인] 02. COUNTER SECTION 숫자 카운팅 스크립트 (index.js)
 * ==========================================
 */

 document.addEventListener('DOMContentLoaded', () => {
    const counterElements = document.querySelectorAll('.counter-num');
    
    // 천단위 콤마 포맷팅 조절 함수 (예: 48291 -> 48,291)
    const formatNumber = (num) => {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    };

    // 실제 수치 카운팅 구동 함수
    const startCounting = (element) => {
        const target = parseInt(element.getAttribute('data-target'), 10);
        const duration = 2000; // 2초 동안 부드럽게 상승 애니메이션 진행
        const startTime = performance.now();

        const updateNumber = (currentTime) => {
            const elapsedTime = currentTime - startTime;
            const progress = Math.min(elapsedTime / duration, 1); // 0에서 1까지의 진행률 계산

            // Easing 효과 (Ease-Out 적용으로 마지막에 자연스럽게 감속)
            const easeOutProgress = 1 - Math.pow(1 - progress, 3);
            const currentCount = Math.floor(easeOutProgress * target);

            // 화면에 콤마 포맷 적용 후 갱신
            element.textContent = formatNumber(currentCount);

            if (progress < 1) {
                requestAnimationFrame(updateNumber);
            } else {
                element.textContent = formatNumber(target); // 최종 목적 수치 강제 고정 마감
            }
        };

        requestAnimationFrame(updateNumber);
    };

    // ★ 핵심 요구사항: 스크롤 감지 IntersectionObserver 로직 구현
    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // 해당 섹션이 화면 시야 내에 들어왔을 때 작동
            if (entry.isIntersecting) {
                const element = entry.target;
                startCounting(element);
                observer.unobserve(element); // 한 번 카운팅이 끝나면 중복 실행 방지를 위해 감지 해제
            }
        });
    }, {
        threshold: 0.1 // 카운터 아이템이 화면에 최소 10% 이상 노출될 때 즉시 인지
    });

    // 모든 카운터 대상 요소에 관찰자 등록
    counterElements.forEach(counter => {
        counterObserver.observe(counter);
    });
});
/**
 * ==========================================
 * [메인] 03. INTRO & 04. COMMUNITY 좌우 등장 애니메이션
 * ==========================================
 */
 document.addEventListener('DOMContentLoaded', () => {
    const observerOptions = {
        root: null,
        threshold: 0.15 // 섹션이 15% 이상 보일 때 실행
    };

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // 시야에 들어오면 active 클래스 추가
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // 한 번만 실행 후 감지 해제
            }
        });
    }, observerOptions);

    // 대상 섹션 지정 및 관찰 시작
    const targetSections = document.querySelectorAll('.intro-section, .community-section');
    targetSections.forEach(section => {
        sectionObserver.observe(section);
    });
});
/**
 * ==========================================
 * [메인] 05. REVIEW SLIDER Swiper 구동 구동 스크립트
 * ==========================================
 */
 const initReviewSwiper = () => {
    const swiperContainer = document.querySelector('.review-swiper-container');
    if (!swiperContainer) return;

    new Swiper('.review-swiper-container', {
        slidesPerView: 1, // ★ 기본 분기점 및 모바일: 화면에 카드가 무조건 1장씩만 노출
        spaceBetween: 30,
        loop: true, 
        autoplay: {
            delay: 1000,
            disableOnInteraction: false, 
        },
        speed: 600, 
        navigation: {
            nextEl: '.review-btn-next',
            prevEl: '.review-btn-prev',
        },
        pagination: {
            el: '.review-swiper-pagination',
            clickable: true, 
        },
        // 해상도별 가로 배치 카드 개수 조절 (모바일 제약선 강화)
        breakpoints: {
            768: {
                slidesPerView: 2, // 태블릿 해상도 이상 진입 시 2장 노출
                spaceBetween: 30
            },
            1200: {
                slidesPerView: 3, // 데스크탑 해상도 진입 시 3장 노출
                spaceBetween: 40
            }
        }
    });
};

document.addEventListener('DOMContentLoaded', initReviewSwiper);
