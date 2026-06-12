// 移动端菜单切换
function toggleMenu() {
  document.querySelector('.nav-links').classList.toggle('active');
}

// 点击导航链接后自动收起菜单
document.querySelectorAll('.nav-links a').forEach(function(link) {
  link.addEventListener('click', function() {
    document.querySelector('.nav-links').classList.remove('active');
  });
});

// 导航栏滚动效果
var nav = document.querySelector('.navbar');
window.addEventListener('scroll', function() {
  if (window.scrollY > 10) {
    nav.style.boxShadow = '0 1px 8px rgba(0,0,0,0.06)';
  } else {
    nav.style.boxShadow = 'none';
  }
});

// 滚动入场动画 (IntersectionObserver)
document.querySelectorAll('.section-title, .skill-category, .contact-card, .info-card').forEach(function(el) {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
});

var observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      entry.target.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.section-title, .skill-category, .contact-card, .info-card').forEach(function(el) {
  observer.observe(el);
});
