// Dữ liệu mẫu (client-side) - bạn có thể thay bằng fetch API
const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "Công ty A",
    description: "Xây dựng giao diện web chất lượng, tối ưu trải nghiệm người dùng. Sử dụng HTML/CSS/JS, React.",
    requirements: ["2+ năm kinh nghiệm Frontend", "Thành thạo React", "Hiểu về responsive"],
    contact: "hr@congtyA.com"
  },
  {
    id: 2,
    title: "Backend Developer (Node.js)",
    company: "Công ty B",
    description: "Thiết kế và triển khai API, quản lý database, tối ưu hiệu năng backend.",
    requirements: ["Thành thạo Node.js", "Kinh nghiệm với SQL/NoSQL", "Hiểu về REST/GraphQL"],
    contact: "hr@congtyB.com"
  },
  {
    id: 3,
    title: "Fullstack Developer",
    company: "Công ty C",
    description: "Phát triển cả frontend và backend, tham gia vào toàn bộ vòng đời sản phẩm.",
    requirements: ["Có kinh nghiệm fullstack", "React + Node.js", "Kỹ năng giao tiếp tốt"],
    contact: "recruit@congtyC.vn"
  },
  {
    id: 4,
    title: "DevOps Engineer",
    company: "Công ty D",
    description: "Thiết lập CI/CD, quản lý hạ tầng, triển khai Docker/Kubernetes.",
    requirements: ["Kinh nghiệm với Docker, Kubernetes", "AWS/GCP"], 
    contact: "devops@congtyD.vn"
  },
  {
    id: 5,
    title: "QA Tester",
    company: "Công ty E",
    description: "Thực hiện kiểm thử, viết test case và báo cáo lỗi.",
    requirements: ["Kinh nghiệm kiểm thử", "Hiểu về automation là 1 lợi thế"],
    contact: "qa@congtyE.vn"
  },
  {
    id: 6,
    title: "UI/UX Designer",
    company: "Công ty F",
    description: "Thiết kế giao diện, prototype, nghiên cứu trải nghiệm người dùng.",
    requirements: ["Sử dụng Figma", "Portfolio rõ ràng"], 
    contact: "design@congtyF.vn"
  }
];

// Helper: get element
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// Render newest jobs on index (latest 5)
function renderNewJobs() {
  const ul = document.getElementById('newJobsList');
  if (!ul) return;
  ul.innerHTML = '';
  const latest = jobs.slice(-5).reverse();
  latest.forEach(job => {
    const li = document.createElement('li');
    li.innerHTML = `
      <div class="company-logo">LOGO</div>
      <div class="job-info">
        <a href="job.html?id=${job.id}">${job.title}</a>
        <div class="company">${job.company}</div>
      </div>
    `;
    ul.appendChild(li);
  });
}

// Render IT category page (first 5)
function renderItJobs() {
  const ul = document.getElementById('itJobsList');
  if (!ul) return;
  ul.innerHTML = '';
  const list = jobs.slice(0,5);
  list.forEach(job => {
    const li = document.createElement('li');
    li.innerHTML = `
      <div class="company-logo">LOGO</div>
      <div class="job-info">
        <a href="job.html?id=${job.id}">${job.title}</a>
        <div class="company">${job.company}</div>
      </div>
    `;
    ul.appendChild(li);
  });
}

// Render job detail based on ?id= query
function renderJobDetail() {
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get('id'));
  if (!id) return;
  const job = jobs.find(j => j.id === id);
  if (!job) return;
  const titleEl = document.getElementById('jobTitle');
  const descEl = document.getElementById('jobDescription');
  const reqEl = document.getElementById('jobRequirements');
  const contactEl = document.getElementById('jobContact');

  if (titleEl) titleEl.textContent = job.title + ' — ' + job.company;
  if (descEl) descEl.textContent = job.description;
  if (reqEl) {
    reqEl.innerHTML = '';
    job.requirements.forEach(r => {
      const li = document.createElement('li');
      li.textContent = r;
      reqEl.appendChild(li);
    });
  }
  if (contactEl) contactEl.textContent = job.contact;
}

// Init on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  renderNewJobs();
  renderItJobs();
  renderJobDetail();
});
