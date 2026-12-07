// ==========================================
// Archi Hack 建設PM/CM - script
// お問い合わせは Google Apps Script 経由で
// k.senoo@archihack.jp / home@ / office@inspection-partners.com に届く
// ==========================================
const FORM_ENDPOINT = 'https://script.google.com/macros/s/AKfycby3M6aoS7_IVt6oaAoTwAf03PEIgFKipVQKPSuH_DGh2MN23xZgYR7EYn2gU9A20CsG/exec';

document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('header');
    const menuBtn = document.querySelector('.menu-btn');
    const nav = document.getElementById('nav');
    const overlay = document.getElementById('overlay');
    const spCta = document.getElementById('spCta');
    const contact = document.getElementById('contact');

    // スクロールでヘッダーを白く・スマホの相談ボタンを出す
    function onScroll() {
        const y = window.scrollY;
        header.classList.toggle('scrolled', y > 40);
        if (spCta) {
            const nearContact = contact.getBoundingClientRect().top < window.innerHeight * 0.9;
            spCta.classList.toggle('show', y > window.innerHeight * 0.6 && !nearContact);
        }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // スマホメニュー
    function setMenu(open) {
        menuBtn.classList.toggle('active', open);
        menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        nav.classList.toggle('active', open);
        overlay.classList.toggle('active', open);
        document.body.classList.toggle('menu-open', open);
    }
    menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('active')));
    overlay.addEventListener('click', () => setMenu(false));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

    // ページ内リンク（ヘッダーの高さ分ずらす）
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            const target = document.querySelector(a.getAttribute('href'));
            if (!target) return;
            e.preventDefault();
            setMenu(false);
            window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - header.offsetHeight, behavior: 'smooth' });
        });
    });

    // ふわっと表示
    const io = new IntersectionObserver((entries, obs) => {
        entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('visible'); obs.unobserve(en.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll('.fade').forEach(el => io.observe(el));

    // お問い合わせ
    const form = document.getElementById('pmContactForm');
    const status = document.getElementById('pmFormStatus');
    form.addEventListener('submit', e => {
        e.preventDefault();
        const btn = form.querySelector('.btn-submit');
        const original = btn.innerHTML;
        btn.textContent = '送信中...';
        btn.disabled = true;
        status.textContent = '';
        status.className = 'form-status';
        const f = new FormData(form);
        const company = (f.get('company') || '').trim();
        const phone = (f.get('phone') || '').trim();
        const data = new URLSearchParams();
        data.append('お名前', f.get('name') || '');
        data.append('email', f.get('email') || '');
        data.append('ご相談の種類', '建設PM/CM（PM紹介ページから）');
        data.append('送信元', 'pm');
        data.append('件名', '建設PM/CMのご相談' + (company ? '（' + company + '）' : ''));
        data.append('お問い合わせ内容', '法人名：' + (company || 'なし') + '\n電話番号：' + (phone || 'なし') + '\n\n' + (f.get('message') || ''));
        fetch(FORM_ENDPOINT, { method: 'POST', body: data })
            .then(res => res.json())
            .then(json => {
                if (String(json.success) !== 'true') throw new Error(json.message || 'send failed');
                status.textContent = 'お問い合わせありがとうございます。送信が完了しました。';
                status.classList.add('ok');
                form.reset();
            })
            .catch(() => {
                status.textContent = '送信できませんでした。時間をおいて、もう一度お試しください。';
                status.classList.add('err');
            })
            .finally(() => { btn.innerHTML = original; btn.disabled = false; });
    });
});
