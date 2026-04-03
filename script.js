document.addEventListener('DOMContentLoaded', () => {

    /* -----------------------------------------------
       ハンバーガーメニュー（SP用）
       ----------------------------------------------- */
    const hamburger = document.querySelector('.hamburger');
    const spMenu = document.querySelector('.sp-menu');
    const spMenuLinks = document.querySelectorAll('.sp-menu a');

    if (hamburger && spMenu) {
        hamburger.addEventListener('click', () => {
            const isActive = spMenu.classList.toggle('is-active');
            // ハンバーガーアイコンのアニメーション（簡易実装）
            const spans = hamburger.querySelectorAll('span');
            if (isActive) {
                spans[0].style.transform = 'translateY(8px) rotate(45deg)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'translateY(-8px) rotate(-45deg)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });

        // リンククリック時にメニューを閉じる
        spMenuLinks.forEach(link => {
            link.addEventListener('click', () => {
                spMenu.classList.remove('is-active');
                const spans = hamburger.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }

    /* -----------------------------------------------
       スムーススクロール
       ----------------------------------------------- */
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
    smoothScrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.getElementById('header').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    /* -----------------------------------------------
       FAQ アコーディオン
       ----------------------------------------------- */
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-q');
        question.addEventListener('click', () => {
            // 他の開いている項目を閉じる（すべて開いたままにする場合はこのループを消す）
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('is-open');
                }
            });
            // 該当項目を開閉
            item.classList.toggle('is-open');
        });
    });

    /* -----------------------------------------------
       スクロール時のフェードインアニメーション
       ----------------------------------------------- */
    const fadeElements = document.querySelectorAll('.fade-in-up');
    
    // 最初から見えているものに対してはクラスを付与
    setTimeout(() => {
        fadeElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top <= window.innerHeight) {
                el.classList.add('is-visible');
            }
        });
    }, 100);

    // スクロールイベント
    window.addEventListener('scroll', () => {
        const windowHeight = window.innerHeight;
        fadeElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            // 要素の上端が画面下部から100px上の位置に来たら発火
            if (rect.top <= windowHeight - 100) {
                el.classList.add('is-visible');
            }
        });

        // ヘッダーの背景色変更（スクロール時）
        const header = document.getElementById('header');
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
        }
    });

});
