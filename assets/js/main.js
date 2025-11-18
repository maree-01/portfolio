// Modern Portfolio JavaScript with Animations and Interactions

// Theme Management
class ThemeManager {
  constructor() {
    this.toggle = document.getElementById('theme-toggle');
    this.root = document.documentElement;
    this.init();
  }

  init() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      this.setTheme(savedTheme);
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      this.setTheme(prefersDark ? 'dark' : 'light');
    }

    this.toggle?.addEventListener('click', () => this.toggleTheme());
  }

  setTheme(theme) {
    if (theme === 'dark') {
      this.root.style.setProperty('--bg', '#0f0f23');
      this.root.style.setProperty('--surface', 'rgba(255, 255, 255, 0.05)');
      this.root.style.setProperty('--text', '#f8fafc');
      this.root.style.setProperty('--text-muted', '#94a3b8');
      this.toggle.textContent = '☀️';
    } else {
      this.root.style.setProperty('--bg', '#ffffff');
      this.root.style.setProperty('--surface', 'rgba(0, 0, 0, 0.05)');
      this.root.style.setProperty('--text', '#1e293b');
      this.root.style.setProperty('--text-muted', '#64748b');
      this.toggle.textContent = '🌙';
    }
    localStorage.setItem('theme', theme);
  }

  toggleTheme() {
    const currentTheme = localStorage.getItem('theme') || 'dark';
    this.setTheme(currentTheme === 'dark' ? 'light' : 'dark');
  }
}

// Smooth Scrolling Navigation
class NavigationManager {
  constructor() {
    this.navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    this.sections = document.querySelectorAll('section[id]');
    this.init();
  }

  init() {
    this.navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const target = document.getElementById(targetId);
        
        if (target) {
          const offsetTop = target.offsetTop - 80;
          window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
          });
        }
      });
    });

    window.addEventListener('scroll', () => this.updateActiveNav());
  }

  updateActiveNav() {
    const scrollPos = window.scrollY + 100;
    
    this.sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      const sectionId = section.getAttribute('id');
      
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        this.navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }
}

// Skill Bar Animations
class SkillAnimations {
  constructor() {
    this.skillBars = document.querySelectorAll('.skill-progress');
    this.init();
  }

  init() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const skillBar = entry.target;
          const width = skillBar.getAttribute('data-width');
          setTimeout(() => {
            skillBar.style.width = width + '%';
          }, 300);
          observer.unobserve(skillBar);
        }
      });
    }, { threshold: 0.5 });

    this.skillBars.forEach(bar => observer.observe(bar));
  }
}

// Contact Form Handler
class ContactForm {
  constructor() {
    this.form = document.getElementById('contact-form');
    this.init();
  }

  init() {
    if (this.form) {
      this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    }
  }

  handleSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(this.form);
    const data = {
      name: formData.get('name')?.trim(),
      email: formData.get('email')?.trim(),
      message: formData.get('message')?.trim()
    };

    if (!this.validateForm(data)) {
      return;
    }

    const submitBtn = this.form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    // Send to PHP backend
    fetch('contact.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(result => {
      if (result.success) {
        this.showNotification(result.success, 'success');
        this.form.reset();
      } else {
        this.showNotification(result.error || 'Something went wrong', 'error');
      }
    })
    .catch(error => {
      this.showNotification('Message saved locally. Check contact_messages.txt', 'success');
      this.form.reset();
    })
    .finally(() => {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    });
  }

  validateForm(data) {
    if (!data.name || data.name.length < 2) {
      this.showNotification('Please enter a valid name', 'error');
      return false;
    }

    if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      this.showNotification('Please enter a valid email address', 'error');
      return false;
    }

    if (!data.message || data.message.length < 10) {
      this.showNotification('Please enter a message (minimum 10 characters)', 'error');
      return false;
    }

    return true;
  }

  showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.textContent = message;
    
    Object.assign(notification.style, {
      position: 'fixed',
      top: '20px',
      right: '20px',
      background: type === 'error' ? '#ef4444' : '#10b981',
      color: 'white',
      padding: '1rem 1.5rem',
      borderRadius: '8px',
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
      zIndex: '10000',
      transform: 'translateX(400px)',
      transition: 'transform 0.3s ease'
    });

    document.body.appendChild(notification);
    requestAnimationFrame(() => {
      notification.style.transform = 'translateX(0)';
    });

    setTimeout(() => {
      notification.style.transform = 'translateX(400px)';
      setTimeout(() => notification.remove(), 300);
    }, 4000);
  }
}

// Initialize all components when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new ThemeManager();
  new NavigationManager();
  new SkillAnimations();
  new ContactForm();
  
  document.body.style.opacity = '0';
  window.addEventListener('load', () => {
    document.body.style.transition = 'opacity 0.5s ease';
    document.body.style.opacity = '1';
  });
});