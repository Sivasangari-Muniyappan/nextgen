// Navbar smooth scroll (optional)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const btn = item.querySelector('.faq-question');
  btn.addEventListener('click', () => {
    // Toggle active class
    const isActive = item.classList.contains('active');
    faqItems.forEach(i => i.classList.remove('active'));
    if (!isActive) item.classList.add('active');
  });
});

// Contact form submission
const contactForm = document.getElementById('contact-form');
contactForm.addEventListener('submit', e => {
  e.preventDefault();
  if (!contactForm.name.value || !contactForm.email.value || !contactForm.message.value) {
    alert('Please fill out all contact fields.');
    return;
  }
  alert('Thank you for contacting us! We will get back to you soon.');
  contactForm.reset();
});

// Feedback form submission
const feedbackForm = document.getElementById('feedback-form');
feedbackForm.addEventListener('submit', e => {
  e.preventDefault();
  if (!feedbackForm.name.value || !feedbackForm.email.value || !feedbackForm.message.value) {
    alert('Please fill out all feedback fields.');
    return;
  }
  alert('Thanks for your feedback! We appreciate it.');
  feedbackForm.reset();
});


// Existing FAQ toggle and form handlers (keep them)

// Pricing card click glow effect
const pricingCards = document.querySelectorAll('.pricing .card');

pricingCards.forEach(card => {
  card.addEventListener('click', () => {
    // Remove active-clicked class from all cards
    pricingCards.forEach(c => c.classList.remove('active-clicked'));

    // Toggle the clicked card's active-clicked class
    if (!card.classList.contains('active-clicked')) {
      card.classList.add('active-clicked');
    } else {
      card.classList.remove('active-clicked');
    }
  });
});