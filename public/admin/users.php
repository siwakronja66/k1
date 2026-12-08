<?php
declare(strict_types=1);
require __DIR__ . '/../../src/admin.php';

$user = admin_page();
if (!is_admin($user)) {
    flash('เฉพาะผู้ดูแลระบบ', false);
    redirect('departments.php');
}

if (is_post()) {
    $action = (string)($_POST['action'] ?? '');
    handle_post(function () use ($user, $action) {
        if ($action === 'create') {
            $role = (string)($_POST['role'] ?? 'editor');
            user_create($user, $_POST);
            return $role === 'admin' ? 'เพิ่มผู้ดูแลระบบ (Admin) แล้ว' : 'เพิ่มผู้ใช้แล้ว';
        }
        if ($action === 'update') {
            user_update($user, (int)($_POST['id'] ?? 0), $_POST);
            return 'บันทึกผู้ใช้แล้ว';
        }
        if ($action === 'toggle') {
            $active = user_toggle_active($user, (int)($_POST['id'] ?? 0));
            return $active ? 'เปิดใช้งานและปลดล็อกบัญชีแล้ว' : 'ปิดใช้งานบัญชีแล้ว';
        }
        if ($action === 'delete') {
            user_delete($user, (int)($_POST['id'] ?? 0));
            return 'ลบบัญชีผู้ใช้เรียบร้อยแล้ว';
        }
        throw new HttpError(400, 'คำสั่งไม่ถูกต้อง');
    }, 'users.php');
}

$depts = dept_list($user);
$users = user_list($user);
$editId = isset($_GET['edit']) ? (int)$_GET['edit'] : null;
$edit = $editId ? user_row($editId) : null;
$creating = isset($_GET['new']);
$presetRole = (($_GET['role'] ?? '') === 'admin') ? 'admin' : 'editor';

$adminCount = count(array_filter($users, fn($x) => $x['role'] === 'admin' && (int)$x['is_active'] === 1));
$editorCount = count(array_filter($users, fn($x) => $x['role'] === 'editor' && (int)$x['is_active'] === 1));
$inactiveCount = count(array_filter($users, fn($x) => !(int)$x['is_active']));

page_start('ผู้ดูแลระบบ & ผู้ใช้', 'users.php', $user, ['assets/users.js']);

if ($edit || $creating):
    $u = $edit ?? ['id' => 0, 'username' => '', 'role' => $presetRole, 'department_id' => null, 'is_active' => 1];
    $isNewAdmin = !$edit && $u['role'] === 'admin';
?>
<form method="post" action="users.php" class="max-w-xl bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
    <?= csrf_field() ?>
    <input type="hidden" name="action" value="<?= $edit ? 'update' : 'create' ?>">
    <input type="hidden" name="id" value="<?= (int)$u['id'] ?>">
    <div class="flex items-center justify-between gap-2 pb-3 border-b border-slate-800">
        <h1 class="font-heading font-bold text-lg flex items-center gap-2">
            <i class="fa-solid <?= $isNewAdmin ? 'fa-user-shield text-amber-400' : 'fa-user-gear text-emerald-400' ?>"></i>
            <?= $edit ? 'แก้ไขผู้ใช้ ' . e($u['username']) : ($isNewAdmin ? 'เพิ่มผู้ดูแลระบบ (Admin)' : 'เพิ่มผู้ใช้ใหม่') ?>
        </h1>
        <a href="users.php" class="text-xs text-slate-400 hover:text-white">← กลับหน้ารายชื่อ</a>
    </div>
<?php if (!$edit): ?>
    <label class="block text-sm text-slate-300">ชื่อผู้ใช้สำหรับเข้าสู่ระบบ (a-z 0-9 . _ -)
        <input name="username" required pattern="[a-zA-Z0-9._\-]{3,64}" autocomplete="off" placeholder="เช่น admin_ssj หรือ it_muk" class="mt-1 <?= INPUT_CLS ?>">
    </label>
<?php endif; ?>
    <label class="block text-sm text-slate-300">ระดับสิทธิ์ (Role)
        <select name="role" id="user-role-select" class="mt-1 <?= INPUT_CLS ?>">
            <option value="admin"<?= $u['role'] === 'admin' ? ' selected' : '' ?>>ผู้ดูแลระบบ (Admin) — จัดการได้ทุกเมนูและเพิ่มแอดมินได้</option>
            <option value="editor"<?= $u['role'] === 'editor' ? ' selected' : '' ?>>ผู้แก้ไขกลุ่มงาน (Editor) — แก้ไขเฉพาะกลุ่มงานของตนเอง</option>
        </select>
    </label>
    <p id="user-role-hint" class="text-xs text-amber-300/90 bg-slate-950/70 border border-slate-800 rounded-xl px-3 py-2"></p>
    <label id="user-dept-wrap" class="block text-sm text-slate-300<?= $u['role'] === 'admin' ? ' hidden' : '' ?>">กลุ่มงานที่รับผิดชอบ (สำหรับผู้แก้ไขกลุ่มงาน)
        <select name="department_id" id="user-dept-select" class="mt-1 <?= INPUT_CLS ?>"><?= dept_options($depts, $u['department_id'] === null ? null : (int)$u['department_id'], true) ?></select>
    </label>
    <div class="grid sm:grid-cols-2 gap-3">
        <label class="block text-sm text-slate-300"><?= $edit ? 'รหัสผ่านใหม่ (เว้นว่างถ้าไม่เปลี่ยน)' : 'รหัสผ่าน (อย่างน้อย 6 ตัว)' ?>
            <input name="password" id="user-password" type="password" minlength="6" autocomplete="new-password"<?= $edit ? '' : ' required' ?> class="mt-1 <?= INPUT_CLS ?>">
        </label>
        <label class="block text-sm text-slate-300">ยืนยันรหัสผ่าน
            <input name="password_confirm" id="user-password-confirm" type="password" minlength="6" autocomplete="new-password"<?= $edit ? '' : ' required' ?> class="mt-1 <?= INPUT_CLS ?>">
        </label>
    </div>
    <div class="flex items-center justify-between text-xs">
        <span id="pw-mismatch-warn" class="hidden text-rose-400 font-semibold">รหัสผ่านและยืนยันรหัสผ่านไม่ตรงกัน</span>
        <button type="button" id="btn-toggle-pw" class="ml-auto text-slate-400 hover:text-emerald-400 cursor-pointer">แสดงรหัสผ่าน</button>
    </div>
<?php if ($edit): ?>
    <label class="flex items-center gap-2 text-sm pt-1"><input type="checkbox" name="is_active" value="1"<?= (int)$u['is_active'] ? ' checked' : '' ?>> เปิดใช้งาน (บันทึกจะปลดล็อกบัญชีที่ถูกล็อกด้วย)</label>
<?php else: ?>
    <input type="hidden" name="is_active" value="1">
<?php endif; ?>
    <div class="flex gap-2 pt-2">
        <button class="<?= BTN_PRIMARY ?>"><i class="fa-solid fa-check mr-1"></i> <?= $edit ? 'บันทึกการแก้ไข' : ($isNewAdmin ? 'สร้างบัญชี Admin' : 'สร้างบัญชีผู้ใช้') ?></button>
        <a href="users.php" class="px-3 py-2 rounded-lg text-sm bg-slate-800 hover:bg-slate-700">ยกเลิก</a>
    </div>
</form>
<?php else: ?>
<div class="flex flex-wrap items-center justify-between gap-3 mb-4">
    <div>
        <h1 class="font-heading font-bold text-lg flex items-center gap-2">
            <i class="fa-solid fa-user-shield text-emerald-400"></i> จัดการผู้ดูแลระบบ (Admin) และผู้ใช้งาน
        </h1>
        <p class="text-xs text-slate-400 mt-0.5">เพิ่มผู้ดูแลระบบหลายคน แก้ไขสิทธิ์ รีเซ็ตรหัสผ่าน ปลดล็อก หรือปิด/ลบบัญชีได้ทันที</p>
    </div>
    <div class="flex flex-wrap items-center gap-2">
        <a href="users.php?new=1&amp;role=admin" class="px-3.5 py-2 rounded-xl text-sm font-heading font-semibold bg-amber-600 hover:bg-amber-500 text-white shadow flex items-center gap-1.5 transition">
            <i class="fa-solid fa-user-shield"></i> + เพิ่ม Admin
        </a>
        <a href="users.php?new=1&amp;role=editor" class="<?= BTN_PRIMARY ?> flex items-center gap-1.5">
            <i class="fa-solid fa-user-plus"></i> + เพิ่มผู้แก้ไขกลุ่มงาน
        </a>
    </div>
</div>

<div class="grid grid-cols-3 gap-3 mb-4">
    <div class="bg-slate-900 border border-slate-800 rounded-xl p-3 flex items-center justify-between">
        <div>
            <div class="text-xs text-slate-400 font-heading">ผู้ดูแลระบบ (Admin)</div>
            <div class="text-xl font-heading font-bold text-amber-300 mt-0.5"><?= $adminCount ?> <span class="text-xs font-normal text-slate-400">คน</span></div>
        </div>
        <i class="fa-solid fa-shield-halved text-amber-400/50 text-2xl"></i>
    </div>
    <div class="bg-slate-900 border border-slate-800 rounded-xl p-3 flex items-center justify-between">
        <div>
            <div class="text-xs text-slate-400 font-heading">ผู้แก้ไขกลุ่มงาน</div>
            <div class="text-xl font-heading font-bold text-sky-300 mt-0.5"><?= $editorCount ?> <span class="text-xs font-normal text-slate-400">คน</span></div>
        </div>
        <i class="fa-solid fa-users text-sky-400/50 text-2xl"></i>
    </div>
    <div class="bg-slate-900 border border-slate-800 rounded-xl p-3 flex items-center justify-between">
        <div>
            <div class="text-xs text-slate-400 font-heading">บัญชีปิดใช้งาน</div>
            <div class="text-xl font-heading font-bold text-slate-300 mt-0.5"><?= $inactiveCount ?> <span class="text-xs font-normal text-slate-400">บัญชี</span></div>
        </div>
        <i class="fa-solid fa-user-slash text-slate-500/60 text-2xl"></i>
    </div>
</div>

<?php table_start(['ชื่อผู้ใช้', 'สิทธิ์', 'กลุ่มงาน', 'สถานะ', 'เข้าใช้ล่าสุด', 'จัดการ']);
foreach ($users as $u):
    $isSelf = (int)$u['id'] === (int)$user['id'];
    $isAdm = $u['role'] === 'admin';
    $locked = $u['locked_until'] !== null && strtotime($u['locked_until']) > time(); ?>
    <tr class="<?= (int)$u['is_active'] ? '' : 'opacity-60' ?>">
        <td class="px-3 py-2.5 font-semibold text-white">
            <?= e($u['username']) ?>
            <?php if ($isSelf): ?><span class="ml-1.5 text-[10px] font-heading px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">คุณ</span><?php endif; ?>
        </td>
        <td class="px-3 py-2.5">
            <?php if ($isAdm): ?>
                <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-xs font-heading font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                    <i class="fa-solid fa-shield-halved text-[10px]"></i> ผู้ดูแลระบบ (Admin)
                </span>
            <?php else: ?>
                <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-xs font-heading bg-sky-500/15 text-sky-300 border border-sky-500/30">
                    ผู้แก้ไขกลุ่มงาน
                </span>
            <?php endif; ?>
        </td>
        <td class="px-3 py-2.5 text-slate-300"><?= e($u['department_name'] ?? '—') ?></td>
        <td class="px-3 py-2.5">
            <?php if (!(int)$u['is_active']): ?>
                <span class="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-400">ปิดใช้งาน</span>
            <?php elseif ($locked): ?>
                <span class="text-xs px-2 py-0.5 rounded bg-rose-500/20 text-rose-300">ล็อกชั่วคราว</span>
            <?php else: ?>
                <span class="text-xs px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">ใช้งาน</span>
            <?php endif; ?>
        </td>
        <td class="px-3 py-2.5 text-xs text-slate-400 whitespace-nowrap"><?= e($u['last_login_at'] ?? 'ยังไม่เคยเข้าใช้') ?></td>
        <td class="px-3 py-2.5">
            <div class="flex flex-wrap items-center gap-1.5">
                <a href="users.php?edit=<?= (int)$u['id'] ?>" class="<?= BTN_GHOST ?>">แก้ไข</a>
<?php if (!$isSelf): ?>
                <form method="post" action="users.php" data-confirm="<?= (int)$u['is_active'] ? 'ปิดใช้งานบัญชี ' : 'เปิดใช้งานบัญชี ' ?><?= e($u['username']) ?>?">
                    <?= csrf_field() ?><input type="hidden" name="action" value="toggle"><input type="hidden" name="id" value="<?= (int)$u['id'] ?>">
                    <button class="<?= BTN_GHOST ?>"><?= (int)$u['is_active'] ? 'ปิด' : 'เปิด' ?></button>
                </form>
                <form method="post" action="users.php" data-confirm="ยืนยันลบบัญชี &quot;<?= e($u['username']) ?>&quot; ถาวร?">
                    <?= csrf_field() ?><input type="hidden" name="action" value="delete"><input type="hidden" name="id" value="<?= (int)$u['id'] ?>">
                    <button class="<?= BTN_DANGER ?>">ลบ</button>
                </form>
<?php endif; ?>
            </div>
        </td>
    </tr>
<?php endforeach;
table_end();
endif;
page_end();
