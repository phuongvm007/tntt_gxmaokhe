// 7 lớp Thiếu nhi Thánh Thể - Giáo xứ Mạo Khê (sĩ số mỗi lớp: 40 em)
const CLASSES = [
  { id: "CC", name: "Chiên Con", size: 33 },
  { id: "AN1", name: "Ấu nhi 1", size: 40 },
  { id: "AN2", name: "Ấu nhi 2", size: 40 },
  { id: "TS1", name: "Thêm sức 1", size: 40 },
  { id: "TS2", name: "Thêm sức 2", size: 39 },
  { id: "SD", name: "Sống Đạo", size: 40 },
  { id: "HS", name: "Hiệp sĩ", size: 40 },
];

// Danh sách 20 người phụ trách theo từng lớp (+ 1 tài khoản Ban Điều Hành toàn quyền)
const ACCOUNTS = [
  {
    id: "admin_all",
    group: "ALL",
    name: "Vũ Mai Phương (Toàn quyền 7 lớp)",
    role: "super_admin",
    password: "vmp@tntt",
    allowedClasses: CLASSES.map((c) => c.id),
  },
  // Chiên Con (3 người)
  {
    id: "cc_1",
    group: "CC",
    name: "Lê Thị Lan",
    role: "class_admin",
    allowedClasses: ["CC"],
  },
  {
    id: "cc_2",
    group: "CC",
    name: "Lê Vy Vy",
    role: "class_admin",
    allowedClasses: ["CC"],
  },
  {
    id: "cc_3",
    group: "CC",
    name: "Đỗ Ngọc Bảo Linh",
    role: "class_admin",
    allowedClasses: ["CC"],
  },
  // Ấu nhi 1 (2 người)
  {
    id: "an1_1",
    group: "AN1",
    name: "Vũ Thị Hương",
    role: "class_admin",
    allowedClasses: ["AN1"],
  },
  {
    id: "an1_2",
    group: "AN1",
    name: "Trần Gia Khánh",
    role: "class_admin",
    allowedClasses: ["AN1"],
  },
  // Ấu nhi 2 (2 người)
  {
    id: "an2_1",
    group: "AN2",
    name: "Nguyễn Văn Đức",
    role: "class_admin",
    allowedClasses: ["AN2"],
  },
  {
    id: "an2_2",
    group: "AN2",
    name: "Hoàng Danh Khoa",
    role: "class_admin",
    allowedClasses: ["AN2"],
  },
  // Thêm sức 1 (3 người)
  {
    id: "ts1_1",
    group: "TS1",
    name: "Trần Thị Kim Sáu",
    role: "class_admin",
    allowedClasses: ["TS1"],
  },
  {
    id: "ts1_2",
    group: "TS1",
    name: "Trần Thanh Tùng",
    role: "class_admin",
    allowedClasses: ["TS1"],
  },
  {
    id: "ts1_3",
    group: "TS1",
    name: "Bùi Ngọc Diệp",
    role: "class_admin",
    allowedClasses: ["TS1"],
  },
  // Thêm sức 2 (2 người)
  {
    id: "ts2_1",
    group: "TS2",
    name: "Trần Thành Cường",
    role: "class_admin",
    allowedClasses: ["TS2"],
  },
  {
    id: "ts2_2",
    group: "TS2",
    name: "Nguyễn Thị Phương Thảo",
    role: "class_admin",
    allowedClasses: ["TS2"],
  },
  // Sống Đạo (4 người)
  {
    id: "sd_1",
    group: "SD",
    name: "Nguyễn Thị Hằng",
    role: "class_admin",
    allowedClasses: ["SD"],
  },
  {
    id: "sd_2",
    group: "SD",
    name: "Nguyễn Duy Anh",
    role: "class_admin",
    allowedClasses: ["SD"],
  },
  {
    id: "sd_3",
    group: "SD",
    name: "Phạm Thị Kiều Oanh",
    role: "class_admin",
    allowedClasses: ["SD"],
  },
  {
    id: "sd_4",
    group: "SD",
    name: "Đỗ Anh Tuấn",
    role: "class_admin",
    allowedClasses: ["SD"],
  },
  // Hiệp sĩ (3 người)
  {
    id: "hs_1",
    group: "HS",
    name: "Nhân Hậu",
    role: "class_admin",
    allowedClasses: ["HS"],
  },
  {
    id: "hs_2",
    group: "HS",
    name: "Trần Thị Minh Phương",
    role: "class_admin",
    allowedClasses: ["HS"],
  },
  {
    id: "hs_3",
    group: "HS",
    name: "Vũ Thị Quy",
    role: "class_admin",
    allowedClasses: ["HS"],
  },
];

// Tạo danh sách 40 em thiếu nhi mẫu cho mỗi lớp (tổng 280 em)

let students = [];

function parseCSV(text) {
  const lines = text
    .replace(/^\uFEFF/, "")
    .trim()
    .split(/\r?\n/)
    .filter(Boolean);
  if (lines.length < 2) return [];
  const headers = lines[0].split(",").map((h) => h.trim());
  return lines.slice(1).map((line) => {
    const cols = line.split(",").map((c) => c.trim());
    return Object.fromEntries(headers.map((h, i) => [h, cols[i] ?? ""]));
  });
}

async function init() {
  const res = await fetch("./data/students.csv", { cache: "no-store" });
  students = parseCSV(await res.text());

  const select = document.getElementById("classSelect");
  select.innerHTML = CLASSES.map(
    (c) => `<option value="${c.value}">${c.label}</option>`,
  ).join("");
  select.addEventListener("change", () => renderList(select.value));
  renderList(CLASSES[0].value);

  const qrInput = document.getElementById("qrInput");
  qrInput.addEventListener("input", () => {
    const found = students.find(
      (s) => s.id.toLowerCase() === qrInput.value.trim().toLowerCase(),
    );
    document.getElementById("qrResult").textContent = found
      ? `Khớp: ${found.id} - ${[found.ten_thanh, found.ho_ten].filter(Boolean).join(" ")} (${found.lop})`
      : "";
  });
}

function renderList(classValue) {
  const rows = students.filter((s) => s.lop === classValue);
  document.getElementById("studentList").innerHTML = rows
    .map((s) => {
      const name = [s.ten_thanh, s.ho_ten].filter(Boolean).join(" ");
      const meta = [s.ngay_sinh, s.khu].filter(Boolean).join(" - ");
      return `<li><strong>${s.id}</strong> · ${name}${meta ? ` <em>(${meta})</em>` : ""}</li>`;
    })
    .join("");
}

init();
// Khởi tạo màn hình đăng nhập (lọc người phụ trách theo lớp)
function initLogin() {
  const classSelect = document.getElementById("class-login-select");
  const accountSelect = document.getElementById("account-select");

  classSelect.innerHTML =
    `<option value="ALL">Quản trị viên (Toàn quyền)</option>` +
    CLASSES.map((c) => `<option value="${c.id}">${c.name}</option>`).join("");

  function updateAccountOptions() {
    const selectedGroup = classSelect.value;
    const filtered = ACCOUNTS.filter((a) => a.group === selectedGroup);
    accountSelect.innerHTML = filtered
      .map((acc) => `<option value="${acc.id}">${acc.name}</option>`)
      .join("");
  }

  classSelect.addEventListener("change", updateAccountOptions);
  updateAccountOptions();

  document.getElementById("login-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const accId = accountSelect.value;
    const pwd = document.getElementById("password-input").value.trim();
    const targetAccount = ACCOUNTS.find((a) => a.id === accId);
    const expectedPwd =
      targetAccount && targetAccount.password
        ? targetAccount.password
        : "123456";
    if (pwd !== expectedPwd) {
      alert("Mật khẩu không chính xác. Vui lòng thử lại!");
      return;
    }
    currentUser = targetAccount;
    enterApp();
  });
}

function enterApp() {
  document.getElementById("login-screen").classList.add("hidden");
  document.getElementById("app-screen").classList.remove("hidden");

  const classNames = currentUser.allowedClasses.map(getClassName).join(", ");
  document.getElementById("user-badge").textContent =
    `${currentUser.name} • Phụ trách: ${currentUser.role === "super_admin" ? "Tất cả 7 lớp" : classNames}`;
  document.getElementById("today-label").textContent = `Ngày ${getTodayStr()}`;
  document.getElementById("report-date").value = getTodayStr();

  populateClassFilters();
  updateStats();
  renderRecent();
  renderStudentCards();
  renderReportTable();
}

function populateClassFilters() {
  const allowed = CLASSES.filter((c) =>
    currentUser.allowedClasses.includes(c.id),
  );
  const optionsHtml =
    (allowed.length > 1 ? `<option value="ALL">Tất cả 7 lớp</option>` : "") +
    allowed
      .map((c) => `<option value="${c.id}">${c.name} (${c.size} em)</option>`)
      .join("");

  document.getElementById("student-class-filter").innerHTML = optionsHtml;
  document.getElementById("report-class-filter").innerHTML = optionsHtml;
}

function getVisibleStudents(classFilter = "ALL") {
  return STUDENTS.filter((s) => {
    const allowed = currentUser.allowedClasses.includes(s.classId);
    const matchFilter = classFilter === "ALL" || s.classId === classFilter;
    return allowed && matchFilter;
  });
}

function updateStats() {
  const today = getTodayStr();
  const visible = getVisibleStudents("ALL");
  const visibleIds = new Set(visible.map((s) => s.id));
  const records = getRecords().filter(
    (r) => r.date === today && visibleIds.has(r.studentId),
  );

  document.getElementById("stat-classes").textContent =
    currentUser.allowedClasses.length;
  document.getElementById("stat-students").textContent = visible.length;
  document.getElementById("stat-present").textContent = records.length;
  document.getElementById("stat-absent").textContent = Math.max(
    0,
    visible.length - records.length,
  );
}

function showFeedback(message, type = "success") {
  const box = document.getElementById("scan-feedback");
  box.textContent = message;
  box.className = `feedback ${type}`;
  box.classList.remove("hidden");
}

function handleAttendance(rawCode) {
  const code = String(rawCode || "")
    .trim()
    .toUpperCase();
  if (!code) return;

  const student = STUDENTS.find((s) => s.id === code);
  if (!student) {
    showFeedback(`Không tìm thấy thiếu nhi có mã "${code}".`, "error");
    return;
  }

  if (!currentUser.allowedClasses.includes(student.classId)) {
    showFeedback(
      `Từ chối: Bạn không có quyền điểm danh ${student.name} (lớp ${getClassName(student.classId)}).`,
      "error",
    );
    return;
  }

  const today = getTodayStr();
  const records = getRecords();
  const already = records.find(
    (r) => r.date === today && r.studentId === student.id,
  );
  if (already) {
    showFeedback(
      `${student.name} đã được điểm danh lúc ${already.time} rồi.`,
      "warning",
    );
    return;
  }

  const timeStr = new Date().toLocaleTimeString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  records.unshift({
    studentId: student.id,
    classId: student.classId,
    date: today,
    time: timeStr,
    scannedBy: currentUser.name,
  });
  saveRecords(records);

  showFeedback(
    `Điểm danh thành công: ${student.name} (${getClassName(student.classId)}) lúc ${timeStr}.`,
    "success",
  );
  updateStats();
  renderRecent();
  renderReportTable();
}

function renderRecent() {
  const today = getTodayStr();
  const list = document.getElementById("recent-list");
  const records = getRecords()
    .filter(
      (r) => r.date === today && currentUser.allowedClasses.includes(r.classId),
    )
    .slice(0, 6);

  if (records.length === 0) {
    list.innerHTML = `<li class="muted">Chưa có lượt điểm danh nào hôm nay.</li>`;
    return;
  }

  list.innerHTML = records
    .map((r) => {
      const s = STUDENTS.find((x) => x.id === r.studentId);
      return `<li><span><strong>${s ? s.name : r.studentId}</strong> • ${getClassName(r.classId)}</span><span class="muted">${r.time}</span></li>`;
    })
    .join("");
}

function renderStudentCards() {
  const filterSelect = document.getElementById("student-class-filter");
  // Mặc định nếu là Ban Điều Hành xem ALL thì chỉ hiển thị lớp đầu tiên để tránh render 280 QR cùng lúc gây chậm
  const filter =
    filterSelect.value === "ALL" ? CLASSES[0].id : filterSelect.value;
  const grid = document.getElementById("student-grid");
  const list = getVisibleStudents(filter);

  grid.innerHTML = list
    .map(
      (s) => `
      <div class="qr-card">
        <div class="qr-name">${s.name}</div>
        <div class="qr-meta">${getClassName(s.classId)} • ${s.id}</div>
        <div class="qr-box" id="qr-${s.id}"></div>
      </div>`,
    )
    .join("");

  if (typeof QRCode !== "undefined") {
    list.forEach((s) => {
      const el = document.getElementById(`qr-${s.id}`);
      if (el) {
        new QRCode(el, {
          text: s.id,
          width: 110,
          height: 110,
        });
      }
    });
  }
}

function renderReportTable() {
  const dateVal = document.getElementById("report-date").value || getTodayStr();
  const filter = document.getElementById("report-class-filter").value || "ALL";
  const list = getVisibleStudents(filter);
  const records = getRecords().filter((r) => r.date === dateVal);
  const tbody = document.getElementById("report-tbody");

  tbody.innerHTML = list
    .map((s) => {
      const rec = records.find((r) => r.studentId === s.id);
      const statusHtml = rec
        ? `<span class="badge present">Có mặt</span>`
        : `<span class="badge absent">Chưa điểm danh</span>`;
      return `
        <tr>
          <td><code>${s.id}</code></td>
          <td>${s.name}</td>
          <td>${getClassName(s.classId)}</td>
          <td>${statusHtml}</td>
          <td>${rec ? rec.time : "—"}</td>
          <td>${rec ? rec.scannedBy : "—"}</td>
        </tr>`;
    })
    .join("");
}

function exportCsv() {
  const dateVal = document.getElementById("report-date").value || getTodayStr();
  const filter = document.getElementById("report-class-filter").value || "ALL";
  const list = getVisibleStudents(filter);
  const records = getRecords().filter((r) => r.date === dateVal);

  const headers = [
    "Ma em",
    "Ho va ten",
    "Lop",
    "Trang thai",
    "Gio quet",
    "Nguoi phu trach",
  ];
  const rows = list.map((s) => {
    const rec = records.find((r) => r.studentId === s.id);
    return [
      s.id,
      s.name,
      getClassName(s.classId),
      rec ? "Có mặt" : "Chưa điểm danh",
      rec ? rec.time : "",
      rec ? rec.scannedBy : "",
    ]
      .map((val) => `"${String(val).replace(/"/g, '""')}"`)
      .join(",");
  });

  const csvContent = "﻿" + [headers.join(","), ...rows].join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `diem-danh-tntt-maokhe-${dateVal}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

// Camera QR
async function startScanner() {
  if (isScanning) return;
  if (typeof Html5Qrcode === "undefined") {
    showFeedback(
      "Không tải được thư viện quét QR. Hãy kiểm tra kết nối mạng.",
      "error",
    );
    return;
  }
  try {
    html5QrCode = new Html5Qrcode("reader");
    await html5QrCode.start(
      { facingMode: "environment" },
      { fps: 10, qrbox: { width: 220, height: 220 } },
      (decodedText) => handleAttendance(decodedText),
      () => {},
    );
    isScanning = true;
    document.getElementById("start-scan-btn").disabled = true;
    document.getElementById("stop-scan-btn").disabled = false;
  } catch (err) {
    showFeedback(
      "Không mở được camera. Bạn có thể cấp quyền camera hoặc nhập mã thủ công bên cạnh.",
      "error",
    );
  }
}

async function stopScanner() {
  if (!isScanning || !html5QrCode) return;
  try {
    await html5QrCode.stop();
    await html5QrCode.clear();
  } catch {}
  isScanning = false;
  document.getElementById("start-scan-btn").disabled = false;
  document.getElementById("stop-scan-btn").disabled = true;
}

// Gắn sự kiện UI
document.addEventListener("DOMContentLoaded", () => {
  initLogin();

  document.getElementById("logout-btn").addEventListener("click", async () => {
    await stopScanner();
    currentUser = null;
    document.getElementById("app-screen").classList.add("hidden");
    document.getElementById("login-screen").classList.remove("hidden");
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".tab-btn")
        .forEach((b) => b.classList.remove("active"));
      document
        .querySelectorAll(".tab-panel")
        .forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
    });
  });

  document.getElementById("manual-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("manual-code-input");
    handleAttendance(input.value);
    input.value = "";
  });

  document
    .getElementById("start-scan-btn")
    .addEventListener("click", startScanner);
  document
    .getElementById("stop-scan-btn")
    .addEventListener("click", stopScanner);
  document
    .getElementById("student-class-filter")
    .addEventListener("change", renderStudentCards);
  document
    .getElementById("print-qr-btn")
    .addEventListener("click", () => window.print());
  document
    .getElementById("report-date")
    .addEventListener("change", renderReportTable);
  document
    .getElementById("report-class-filter")
    .addEventListener("change", renderReportTable);
  document
    .getElementById("export-csv-btn")
    .addEventListener("click", exportCsv);
});
