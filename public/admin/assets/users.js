// Admin user form UX: hide department picker for Admin role, toggle password visibility, validate password confirmation.
document.addEventListener('DOMContentLoaded', () => {
    const roleSelect = document.getElementById('user-role-select');
    const deptWrap = document.getElementById('user-dept-wrap');
    const deptSelect = document.getElementById('user-dept-select');
    const roleHint = document.getElementById('user-role-hint');

    function syncRoleUI() {
        if (!roleSelect) return;
        const isAdminRole = roleSelect.value === 'admin';
        if (deptWrap) deptWrap.classList.toggle('hidden', isAdminRole);
        if (deptSelect) deptSelect.required = !isAdminRole;
        if (roleHint) {
            roleHint.textContent = isAdminRole
                ? 'ผู้ดูแลระบบ (Admin): เข้าถึงและจัดการได้ทุกเมนู รวมถึงเพิ่ม/แก้ไขผู้ดูแลระบบคนอื่น'
                : 'ผู้แก้ไขกลุ่มงาน (Editor): แก้ไขข้อมูล คำค้น และจองห้องประชุมได้เฉพาะกลุ่มงานที่กำหนด';
        }
    }

    if (roleSelect) {
        roleSelect.addEventListener('change', syncRoleUI);
        syncRoleUI();
    }

    const togglePwBtn = document.getElementById('btn-toggle-pw');
    const pwInput = document.getElementById('user-password');
    const pwConfirm = document.getElementById('user-password-confirm');
    const pwWarn = document.getElementById('pw-mismatch-warn');

    if (togglePwBtn && pwInput) {
        togglePwBtn.addEventListener('click', () => {
            const show = pwInput.type === 'password';
            pwInput.type = show ? 'text' : 'password';
            if (pwConfirm) pwConfirm.type = show ? 'text' : 'password';
            togglePwBtn.textContent = show ? 'ซ่อนรหัสผ่าน' : 'แสดงรหัสผ่าน';
        });
    }

    function checkPwMatch() {
        if (!pwInput || !pwConfirm || !pwWarn) return true;
        const mismatch = pwInput.value !== '' && pwConfirm.value !== '' && pwInput.value !== pwConfirm.value;
        pwWarn.classList.toggle('hidden', !mismatch);
        return !mismatch;
    }

    if (pwInput && pwConfirm) {
        pwInput.addEventListener('input', checkPwMatch);
        pwConfirm.addEventListener('input', checkPwMatch);
        const form = pwInput.closest('form');
        if (form) {
            form.addEventListener('submit', (e) => {
                if (pwInput.value !== '' && pwInput.value !== pwConfirm.value) {
                    e.preventDefault();
                    if (pwWarn) pwWarn.classList.remove('hidden');
                    pwConfirm.focus();
                }
            });
        }
    }
});
