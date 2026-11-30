document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id], footer[id]');

    // 1. Toggle Mobile Menu
    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // ปิดเมนูมือถืออัตโนมัติเมื่อคลิกลิงก์
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    // 2. Sticky Navbar Effect & Active Link Highlight on Scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // ไฮไลต์เมนูตาม Section ปัจจุบัน
        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });

    // 3. Order Modal Interaction
    const orderModal = document.getElementById('order-modal');
    const modalClose = document.getElementById('modal-close');
    const orderButtons = document.querySelectorAll('.order-btn');
    const selectedItemText = document.getElementById('selected-item-text');
    const quickOrderForm = document.getElementById('quick-order-form');

    orderButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const itemName = btn.getAttribute('data-item');
            selectedItemText.textContent = `รายการที่เลือก: ${itemName}`;
            orderModal.classList.add('show');
        });
    });

    modalClose.addEventListener('click', () => {
        orderModal.classList.remove('show');
    });

    window.addEventListener('click', (e) => {
        if (e.target === orderModal) {
            orderModal.classList.remove('show');
        }
    });

    // จัดการเมื่อกดยืนยันคำสั่งซื้อในฟอร์ม
    quickOrderForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('customer-name').value.trim();
        const phone = document.getElementById('customer-phone').value.trim();
        const type = document.getElementById('order-type').value;
        const item = selectedItemText.textContent;

        alert(`ขอบคุณคุณ ${name}!\nทางร้าน The Grill House ได้รับคำสั่งซื้อเรียบร้อยแล้ว\n${item}\nรูปแบบ: ${type}\nเจ้าหน้าที่จะติดต่อกลับที่เบอร์ ${phone} โดยเร็วที่สุด`);

        quickOrderForm.reset();
        orderModal.classList.remove('show');
    });
});