// Mobile nav toggle
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      links.classList.toggle('open');
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { links.classList.remove('open'); });
    });
  }

  // Scroll reveal
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  // Booking form submission (Netlify Forms)
  var form = document.getElementById('booking-form');
  if (form) {
    var statusEl = document.getElementById('form-status');
    var submitBtn = document.getElementById('submit-btn');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      statusEl.className = 'form-status show';
      statusEl.textContent = 'Sending your request…';
      submitBtn.disabled = true;

      var data = new URLSearchParams(new FormData(form)).toString();

      fetch('/', {
        method: 'POST',
        body: data,
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
      })
        .then(function (response) {
          if (response.ok) {
            statusEl.className = 'form-status show ok';
            statusEl.textContent = 'Thank you — your booking request has been sent. We will contact you shortly to confirm.';
            form.reset();
          } else {
            throw new Error('Network response was not ok');
          }
        })
        .catch(function () {
          statusEl.className = 'form-status show err';
          statusEl.textContent = 'Something went wrong. Please call or WhatsApp us at 0902 131 6008 instead.';
        })
        .finally(function () {
          submitBtn.disabled = false;
        });
    });
  }
});
