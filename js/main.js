document.addEventListener('DOMContentLoaded', () => {
  // --- Theme Toggle Logic ---
  const themeBtn = document.getElementById('theme-toggle');
  const body = document.body;

  // Initialize theme from localStorage or system preference
  const savedTheme = localStorage.getItem('blog-theme') || 'dark';
  setTheme(savedTheme);

  themeBtn.addEventListener('click', () => {
    const currentTheme = body.getAttribute('data-theme') || 'dark';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  });

  function setTheme(theme) {
    if (theme === 'light') {
      body.setAttribute('data-theme', 'light');
      themeBtn.innerHTML = '🌙'; // Icon for changing to dark mode
      themeBtn.setAttribute('title', '切换至暗黑模式');
      localStorage.setItem('blog-theme', 'light');
    } else {
      body.removeAttribute('data-theme'); // default is dark
      themeBtn.innerHTML = '☀️'; // Icon for changing to light mode
      themeBtn.setAttribute('title', '切换至明亮模式');
      localStorage.setItem('blog-theme', 'dark');
    }
  }

  // --- Interactive Mock Comments System ---
  const commentForm = document.getElementById('blog-comment-form');
  const commentList = document.getElementById('blog-comment-list');
  const commentCountEl = document.getElementById('comment-count-val');

  // Pre-seed some beautiful comments
  const defaultComments = [
    {
      user: '林海听涛 (Web Designer)',
      text: '这个博客的玻璃拟态设计太好看了！HSL 颜色过渡极其平滑，暗黑模式体验极佳。期待作者更新更多关于 GitHub Pages 部署的文章！🚀',
      date: '2026-05-20 14:32',
      avatar: '💻'
    },
    {
      user: '小智 (Java Developer)',
      text: '刚好在做实验二，相对路径和绝对路径的图文对比太直观了，瞬间理清了 file 协议和 http 协议的安全边界限制。赞！👍',
      date: '2026-05-21 09:15',
      avatar: '☕'
    }
  ];

  let comments = [...defaultComments];

  // Render initial comments
  renderComments();

  // Handle Form Submission
  commentForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('comment-name');
    const contentInput = document.getElementById('comment-content');

    const name = nameInput.value.trim();
    const content = contentInput.value.trim();

    if (!name || !content) return;

    // Pick a random cool developer emoji for avatar
    const avatars = ['🚀', '💻', '☕', '🎨', '🐱', '🔥', '⚡', '🤖', '👾'];
    const randomAvatar = avatars[Math.floor(Math.random() * avatars.length)];

    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newComment = {
      user: name,
      text: content,
      date: formattedDate,
      avatar: randomAvatar
    };

    comments.unshift(newComment); // Add new comment to the top
    renderComments();

    // Reset Form & Show dynamic visual success feedback
    nameInput.value = '';
    contentInput.value = '';
    
    // Add success glow animation to the list
    commentList.style.boxShadow = '0 0 20px hsla(270, 85%, 60%, 0.3)';
    setTimeout(() => {
      commentList.style.boxShadow = 'none';
    }, 1000);
  });

  function renderComments() {
    commentList.innerHTML = '';
    commentCountEl.textContent = comments.length;

    comments.forEach(comment => {
      const item = document.createElement('div');
      item.className = 'comment-item';
      item.innerHTML = `
        <div class="comment-avatar">${comment.avatar}</div>
        <div class="comment-content">
          <div class="comment-header">
            <span class="comment-user">${escapeHTML(comment.user)}</span>
            <span class="comment-date">${comment.date}</span>
          </div>
          <div class="comment-text">${escapeHTML(comment.text)}</div>
        </div>
      `;
      commentList.appendChild(item);
    });
  }

  // Helper to prevent XSS attacks
  function escapeHTML(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }
});
