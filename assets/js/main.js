/*=============== SHOW & CLOSE MENU ===============*/
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close')

/* Show menu */
if(navToggle){
   navToggle.addEventListener('click', () =>{
      navMenu.classList.add('show-menu')
   })
}

/* Hide menu */
if(navClose){
   navClose.addEventListener('click', () =>{
      navMenu.classList.remove('show-menu')
   })
}

/*=============== REMOVE MOBILE MENU ===============*/
const navLink = document.querySelectorAll('.nav__link')

const linkAction = () =>{
   // When we click on each nav__link, we remove the show-menu class
   navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/*=============== ACTIVE PAGE LINK ===============*/
// Highlights the menu item of the page you are on
const currentPage = location.pathname.split('/').pop() || 'index.html'

navLink.forEach(link =>{
   link.classList.toggle('active-link', link.getAttribute('href') === currentPage)
})

/*=============== HOME TEXT CIRCULAR ===============*/
const homeText = document.getElementById('home-text')

if(homeText){
   const letters = homeText.textContent.trim().split(''), // Converts text into an array of characters
         angleStep = 360 / letters.length // Angle for each character

   homeText.textContent = '' // Clears the original content

   // Iterates through each character
   letters.forEach((char, i) =>{
      const span = document.createElement('span') // Creates a <span> for each letter
      span.textContent = char // Inserts each character into the span
      span.style.transform = `rotate(${i * angleStep}deg)` // Rotates each letter to form the circle
      homeText.appendChild(span) // Appends the span to the main container
   })
}

/*=============== HOME TYPED JS ===============*/
if(document.getElementById('home-typed') && typeof Typed !== 'undefined'){
   new Typed('#home-typed', {
      strings: ['Web Application Development', 'Web Application Security'], // CHANGE: put your selected career first
      typeSpeed: 60,
      backSpeed: 30,
      backDelay: 2000,
      loop: true,
   })
}

/*=============== CHANGE HEADER STYLES ===============*/
const scrollHeader = () =>{
   const header = document.getElementById('header')
   // Add the scroll-header class when the page is scrolled more than 50px
   window.scrollY >= 50 ? header.classList.add('scroll-header')
                        : header.classList.remove('scroll-header')
}
window.addEventListener('scroll', scrollHeader)

/*=============== READING PROGRESS BAR ===============*/
const progress = document.getElementById('progress')

const updateProgress = () =>{
   const max = document.documentElement.scrollHeight - window.innerHeight
   progress.style.width = max > 0 ? `${(window.scrollY / max) * 100}%` : '0%'
}
if(progress){
   window.addEventListener('scroll', updateProgress)
   updateProgress()
}

/*=============== SWIPER CAREERS ===============*/
if(document.querySelector('.work__swiper') && typeof Swiper !== 'undefined'){
   new Swiper('.work__swiper', {
      loop: true,
      spaceBetween: 24,
      slidesPerView: 'auto',
      grabCursor: true,
      speed: 600,

      pagination: {
         el: '.swiper-pagination',
         clickable: true,
      },

      autoplay: {
         delay: 5000,
         disableOnInteraction: false,
         pauseOnMouseEnter: true, // Lets the reader stop on a career card
      },
   })
}

/*=============== ACCORDION (selected career) ===============*/
const servicesButtons = document.querySelectorAll('.services__button')

// Iterates over each button found
servicesButtons.forEach(button =>{
   button.addEventListener('click', () =>{
      // Get the parent card (.services__card) of the clicked button
      const servicesCard = button.parentNode,
            // Check if it already has the services-open class (returns true or false)
            isOpen = servicesCard.classList.contains('services-open')

      // Close all other cards
      document.querySelectorAll('.services__card').forEach(card =>{
         card.classList.remove('services-open')
      })

      // If the clicked card was closed, open it
      if(!isOpen){
         servicesCard.classList.add('services-open')
      }
   })
})

/*=============== SKILL BARS (fill when visible) ===============*/
const bars = document.querySelectorAll('.bar__fill')

if(bars.length){
   const barObserver = new IntersectionObserver(entries =>{
      entries.forEach(entry =>{
         if(entry.isIntersecting){
            entry.target.classList.add('bar__fill--show')
            barObserver.unobserve(entry.target)
         }
      })
   }, {threshold: 0.4})

   bars.forEach(bar => barObserver.observe(bar))
}

/*=============== MARQUEE: DUPLICATE CARDS ===============*/
// Get all marquee rows
const marqueeRows = document.querySelectorAll('.testimonials__content')

marqueeRows.forEach(row =>{
   // Get the child cards and convert the collection into an array (... spread operator)
   const cards = [...row.children]

   // Duplicate each card and append it at the end (for the infinite scroll effect)
   cards.forEach(card =>{
      const clone = card.cloneNode(true)
      clone.setAttribute('aria-hidden', 'true')
      row.appendChild(clone)
   })
})

/*=============== EVIDENCE FILTER ===============*/
const filters = document.querySelectorAll('.filter'),
      galleryCards = document.querySelectorAll('.gallery__card')

filters.forEach(filter =>{
   filter.addEventListener('click', () =>{
      const type = filter.dataset.filter

      // Highlight the clicked button
      filters.forEach(f => f.classList.remove('filter--active'))
      filter.classList.add('filter--active')

      // Show only the matching cards
      galleryCards.forEach(card =>{
         const show = type === 'all' || card.dataset.category === type
         card.classList.toggle('gallery__card--hide', !show)
      })
   })
})

/*=============== EVIDENCE LIGHTBOX ===============*/
const lightbox = document.getElementById('lightbox'),
      lightboxImg = document.getElementById('lightbox-img'),
      lightboxClose = document.getElementById('lightbox-close')

if(lightbox){
   // Open: click any real image inside the gallery
   document.querySelectorAll('.gallery__img img').forEach(img =>{
      img.addEventListener('click', () =>{
         lightboxImg.src = img.src
         lightboxImg.alt = img.alt
         lightbox.classList.add('lightbox--show')
         lightbox.setAttribute('aria-hidden', 'false')
      })
   })

   // Close: button, background click or Escape key
   const closeLightbox = () =>{
      lightbox.classList.remove('lightbox--show')
      lightbox.setAttribute('aria-hidden', 'true')
   }
   lightboxClose.addEventListener('click', closeLightbox)
   lightbox.addEventListener('click', e =>{ if(e.target === lightbox) closeLightbox() })
   document.addEventListener('keydown', e =>{ if(e.key === 'Escape') closeLightbox() })
}

/*=============== CONTACT EMAIL JS ===============*/
const contactForm = document.getElementById('contact-form'),
      contactMessage = document.getElementById('contact-message')

/*
   Create your account at https://www.emailjs.com/ and replace these 3 values.
   Template content example:
      Subject: New message from {{user_name}}
      Content: Name: {{user_name}}  Email: {{user_email}}  Message: {{user_message}}
*/
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID',
      EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID',
      EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY'

const showContactMessage = (text, isError) =>{
   contactMessage.textContent = text
   contactMessage.classList.toggle('error', isError)

   // Remove message after five seconds
   setTimeout(() =>{
      contactMessage.textContent = ''
   }, 5000)
}

if(contactForm){
   contactForm.addEventListener('submit', (e) =>{
      e.preventDefault() // Prevent the page from reloading

      // serviceID - templateID - #form - publicKey
      emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, '#contact-form', EMAILJS_PUBLIC_KEY)
         .then(() =>{
            showContactMessage('Message sent successfully ✅', false)
            contactForm.reset() // Clear input fields
         }, () =>{
            showContactMessage('Message not sent (service error) ❌', true)
         })
   })
}

/*=============== FOOTER YEAR ===============*/
const footerYear = document.getElementById('footer-year')
if(footerYear) footerYear.textContent = new Date().getFullYear()

/*=============== SHOW SCROLL UP ===============*/
const scrollUp = () =>{
   const scrollUpBtn = document.getElementById('scroll-up')
   // Show the button when the page is scrolled more than 350px
   window.scrollY >= 350 ? scrollUpBtn.classList.add('show-scroll')
                         : scrollUpBtn.classList.remove('show-scroll')
}
window.addEventListener('scroll', scrollUp)

/*=============== CUSTOM CURSOR ===============*/
const cursor = document.getElementById('cursor')
let mouseX = 0, mouseY = 0 // Store mouse position

const cursorMove = () =>{
   cursor.style.left = `${mouseX}px` // Horizontal position (X-axis)
   cursor.style.top = `${mouseY}px`  // Vertical position (Y-axis)
   cursor.style.transform = 'translate(-50%, -50%)' // Centers the element at the pointer

   requestAnimationFrame(cursorMove) // Repeats the function with each frame
}

if(cursor){
   // Detects mouse movement and updates positions
   document.addEventListener('mousemove', (e) =>{
      mouseX = e.clientX // Save position X
      mouseY = e.clientY // Save position Y
   })

   cursorMove()

   /* Hide custom cursor on links and buttons */
   document.querySelectorAll('a, button').forEach(item =>{
      item.addEventListener('mouseover', () => cursor.classList.add('hide-cursor'))
      item.addEventListener('mouseleave', () => cursor.classList.remove('hide-cursor'))
   })
}

/*=============== SCROLLREVEAL ANIMATION ===============*/
if(typeof ScrollReveal !== 'undefined'){
   const sr = ScrollReveal({
      origin: 'top',
      distance: '30px',   // Shorter movement
      duration: 800,      // Was 2000: faster fade-in
      delay: 0,           // Was 300: start immediately
      viewFactor: 0.1,    // Start when 10% of the element is visible
      // reset: true, // Animations repeat
   })

   sr.reveal(`.home__data, .page-hero__container, .section__label, .work__container, .testimonials__container, .table__container, .commit__container, .footer__container`)
   sr.reveal(`.home__images`, {delay: 200, origin: 'bottom'})
   sr.reveal(`.about__title, .contact__form, .spotlight__container`, {origin: 'left'})
   sr.reveal(`.about__info, .contact__data`, {origin: 'right'})
   sr.reveal(`.services__card, .skills__card, .reflection__card, .map__card, .security__card, .cert__card, .duo__card, .roadmap__item, .gallery__card`, {interval: 50})
   sr.reveal(`.skills__description, .section__intro, .references, .evidence__buttons, .page-nav, .filters`, {origin: 'bottom'})
}
