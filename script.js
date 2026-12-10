// Member detailed profiles (Mục 4.3.1: Trang thông tin chi tiết của từng thành viên)
const MEMBERS = {
  khai: {
    name: "Phạm Nguyên Khải",
    role: "Nhóm trưởng • Điều phối & Kiểm soát thời gian",
    mssv: "MSSV: 26127193 • Lớp 26C10",
    email: "Email: pnkhai2630@clc.fitus.edu.vn",
    photo: "assets/member-khai.jpg",
    bio: "Đảm nhận vai trò Nhóm trưởng Nhóm 06 – Tôn Hoa Sen, phụ trách điều phối chung, lập biên bản thành lập nhóm, kiểm soát tiến độ và kết nối các thành viên xuyên suốt học kỳ.",
    tasks: [
      "Điều phối các buổi họp nhóm hằng tuần trên Discord và trực tiếp tại trường.",
      "Định hướng kỹ thuật, phân công nhiệm vụ và theo dõi thời gian (Timekeeper) trong thử thách Thả trứng và Xây cầu.",
      "Phụ trách tổng hợp, kiểm tra tiến độ hoàn thiện Đồ án Board Game “Giải cứu thành phố Ú”."
    ]
  },
  phu: {
    name: "Đào Trọng Phú",
    role: "Thành viên • Website & Báo cáo",
    mssv: "MSSV: 26127355 • Lớp 26C10",
    email: "Email: dtphu2614@clc.fitus.edu.vn",
    photo: "assets/member-phu.jpg",
    bio: "Tham gia tích cực từ khâu đề xuất ý tưởng, gia công mô hình thực tế đến tổng hợp báo cáo thu hoạch và xây dựng website chính thức cho Nhóm 06 – Tôn Hoa Sen.",
    tasks: [
      "Đề xuất mô hình cầu dầm cơ bản, trực tiếp cắt giấy và quấn băng keo cố định chân cầu.",
      "Tham gia dây chuyền chế tạo khung bảo vệ trứng và viết báo cáo phân tích nguyên nhân kỹ thuật.",
      "Thiết kế, lập trình và xuất bản Website nhóm tích hợp đầy đủ sản phẩm Đồ án Board Game và 2 hoạt động thực hành."
    ]
  },
  bao: {
    name: "Nguyễn Gia Bảo",
    role: "Thành viên • Ý tưởng & Nội dung",
    mssv: "MSSV: 26127518 • Lớp 26C10",
    email: "Email: ngbao2613@clc.fitus.edu.vn",
    photo: "assets/member-bao.jpg",
    bio: "Đóng góp ý tưởng sáng tạo cho các hoạt động nhóm và cùng các thành viên xây dựng nội dung, hoàn thiện bàn chơi prototype cho đồ án cuối kỳ.",
    tasks: [
      "Tham gia thảo luận, phác thảo ý tưởng thiết kế và thử nghiệm độ vững chắc của mô hình trên lớp.",
      "Phối hợp trong dây chuyền gia công mô hình bảo vệ trứng bằng ống hút và băng keo.",
      "Đóng góp xây dựng luật chơi, thông điệp xanh và sản phẩm Board Game “Giải cứu thành phố Ú”."
    ]
  },
  huy: {
    name: "Đoàn Gia Huy",
    role: "Thành viên • Thiết kế & Thi công",
    mssv: "MSSV: 26127162 • Lớp 26C10",
    email: "Email: dghuy2632@clc.fitus.edu.vn",
    photo: "assets/member-huy.jpg",
    bio: "Thành viên năng nổ trong khâu lên ý tưởng tạo hình, đo đạc, lắp ráp mô hình thực tế và cùng cả nhóm hoàn thiện sản phẩm đồ án Board Game.",
    tasks: [
      "Tham gia đo đạc, lắp ráp và gia cố kết cấu trong hai thử thách Xây cầu và Thả trứng.",
      "Đóng góp ý kiến sáng tạo trong các buổi họp định kỳ hằng tuần của nhóm.",
      "Cùng nhóm hoàn thiện phần trình bày trực quan và video giới thiệu Board Game “Giải cứu thành phố Ú”."
    ]
  },
  thuc: {
    name: "Đỗ Văn Thức",
    role: "Thành viên • Gia công & Kiểm thử",
    mssv: "MSSV: 26127445 • Lớp 26C10",
    email: "Email: dvthuc2627@clc.fitus.edu.vn",
    photo: "assets/member-thuc.jpg",
    bio: "Thành viên chuyên cần, luôn hoàn thành tốt nhiệm vụ được giao, hỗ trợ gia công tỉ mỉ các chi tiết thủ công và kiểm thử thực tế cùng nhóm.",
    tasks: [
      "Hỗ trợ gia công, cố định khớp nối và kiểm thử độ bền trong thử thách Xây cầu và Thả trứng.",
      "Cùng nhóm tự tay vẽ, hoàn thiện bàn chơi và chuẩn bị đạo cụ quay video Board Game.",
      "Kiểm tra chéo và đảm bảo chất lượng sản phẩm trước khi nộp bài."
    ]
  }
};

// Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => navLinks.classList.remove("open"));
  });
}

// Member detail modal
const modal = document.getElementById("memberModal");
const modalClose = document.getElementById("modalClose");
document.querySelectorAll(".member-detail-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const data = MEMBERS[btn.dataset.member];
    if (!data) return;
    document.getElementById("modalPhoto").src = data.photo;
    document.getElementById("modalPhoto").alt = data.name;
    document.getElementById("modalRole").textContent = data.role;
    document.getElementById("modalName").textContent = data.name;
    document.getElementById("modalMssv").textContent = data.mssv;
    document.getElementById("modalEmail").textContent = data.email;
    document.getElementById("modalBio").textContent = data.bio;
    const ul = document.getElementById("modalTasks");
    ul.innerHTML = data.tasks.map((t) => `<li>${t}</li>`).join("");
    modal.hidden = false;
  });
});

function closeModal() {
  modal.hidden = true;
}
modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

// Image lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");

document.querySelectorAll(".zoomable").forEach((img) => {
  img.addEventListener("click", () => {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = img.alt;
    lightbox.hidden = false;
  });
});

function closeLightbox() {
  lightbox.hidden = true;
}
lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
    closeLightbox();
  }
});
