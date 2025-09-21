import './style.css'

// Boiler Fuel Links Configuration
const LINKS = {
  googleGroups: 'https://groups.google.com/g/hello-world-2025', // Replace with actual Google Groups link
  playStore: 'https://play.google.com/store/apps/details?id=com.njr.boilerFuel' // Replace with actual Play Store link
}

// Add interactive functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  initializeButtons()
  addScrollAnimations()
  addHoverEffects()
})

function initializeButtons() {
  const googleGroupsBtn = document.getElementById('google-groups-btn') as HTMLAnchorElement
  const playStoreBtn = document.getElementById('play-store-btn') as HTMLAnchorElement

  if (googleGroupsBtn) {
    googleGroupsBtn.href = LINKS.googleGroups
    googleGroupsBtn.addEventListener('click', () => {
      // Add analytics tracking here if needed
      console.log('Google Groups link clicked')


      // Add click animation
      googleGroupsBtn.style.transform = 'scale(0.95)'
      setTimeout(() => {
        googleGroupsBtn.style.transform = ''
      }, 150)
    })
  }

  if (playStoreBtn) {
    playStoreBtn.href = LINKS.playStore
    playStoreBtn.addEventListener('click', () => {
      // Add analytics tracking here if needed
      console.log('Play Store link clicked')

      // Add click animation
      playStoreBtn.style.transform = 'scale(0.95)'
      setTimeout(() => {
        playStoreBtn.style.transform = ''
      }, 150)
    })
  }
}

function addScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in')
      }
    })
  }, observerOptions)

  // Observe elements for animation
  const animatedElements = document.querySelectorAll('.feature-card, .info-card, .cta-section')
  animatedElements.forEach(el => {
    observer.observe(el)
  })
}

function addHoverEffects() {
  const featureCards = document.querySelectorAll('.feature-card')

  featureCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      const icon = card.querySelector('.feature-icon') as HTMLElement
      if (icon) {
        icon.style.transform = 'scale(1.1) rotate(5deg)'
      }
    })

    card.addEventListener('mouseleave', () => {
      const icon = card.querySelector('.feature-icon') as HTMLElement
      if (icon) {
        icon.style.transform = 'scale(1) rotate(0deg)'
      }
    })
  })
}

// Add some CSS animations via JavaScript
const style = document.createElement('style')
style.textContent = `
  .feature-icon {
    transition: transform 0.3s ease;
  }
  
  .feature-card, .info-card, .cta-section {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }
  
  .feature-card.animate-in, .info-card.animate-in, .cta-section.animate-in {
    opacity: 1;
    transform: translateY(0);
  }
  
  .cta-button {
    position: relative;
    overflow: hidden;
  }
  
  .cta-button::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
    transition: left 0.6s ease;
  }
  
  .cta-button:hover::before {
    left: 100%;
  }
`
document.head.appendChild(style)

// Update links function (can be called to update URLs dynamically)
export function updateLinks(newLinks: Partial<typeof LINKS>) {
  Object.assign(LINKS, newLinks)
  initializeButtons()
}

// Export for potential use in other modules
export { LINKS }

