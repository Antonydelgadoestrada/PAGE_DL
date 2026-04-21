let mobileMenuToggle

function toggleMobileMenu() {
  const mobileMenu = document.querySelector('[data-landingsite-mobile-menu]')
  if (mobileMenu) {
    mobileMenu.classList.toggle('hidden')
    const isOpen = !mobileMenu.classList.contains('hidden')
    if (isOpen) {
      mobileMenuToggle.innerHTML = '<i class="fa-solid fa-xmark text-2xl"></i>'
    } else {
      mobileMenuToggle.innerHTML = '<i class="fa-solid fa-bars text-2xl"></i>'
    }
  }
}

export function init() {
  mobileMenuToggle = document.querySelector('[data-landingsite-mobile-menu-toggle]')
  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', toggleMobileMenu)
  }

  // Close mobile menu when clicking a nav link
  document.querySelectorAll('[data-landingsite-mobile-menu] a').forEach(link => {
    link.addEventListener('click', () => {
      const mobileMenu = document.querySelector('[data-landingsite-mobile-menu]')
      if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
        toggleMobileMenu()
      }
    })
  })
}

export function teardown() {
  if (mobileMenuToggle) {
    mobileMenuToggle.removeEventListener('click', toggleMobileMenu)
  }
}

init()
