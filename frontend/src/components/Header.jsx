import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

import { BRAND } from '../config'

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/destinations', label: 'Destinations' },
  { to: '/tours', label: 'Tours' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/blog', label: 'Blog' },
  {
    label: 'More Pages',
    children: [
      { to: '/destination-details', label: 'Destination Details' },
      { to: '/tour-details', label: 'Tour Details' },
      { to: '/booking', label: 'Booking' },
      { to: '/testimonials', label: 'Testimonials' },
      { to: '/faq', label: 'Frequently Asked Questions' },
      { to: '/blog-details', label: 'Blog Details' },
      { to: '/terms', label: 'Terms' },
      { to: '/privacy', label: 'Privacy' },
      { to: '/404', label: '404' },
    ],
  },
  {
    label: 'Dropdown',
    children: [
      { href: '#', label: 'Dropdown 1' },
      {
        label: 'Deep Dropdown',
        children: [
          { href: '#', label: 'Deep Dropdown 1' },
          { href: '#', label: 'Deep Dropdown 2' },
          { href: '#', label: 'Deep Dropdown 3' },
          { href: '#', label: 'Deep Dropdown 4' },
          { href: '#', label: 'Deep Dropdown 5' },
        ],
      },
      { href: '#', label: 'Dropdown 2' },
      { href: '#', label: 'Dropdown 3' },
      { href: '#', label: 'Dropdown 4' },
    ],
  },
  { to: '/contact', label: 'Contact' },
]

function NavEntry({ item, pathname, openMenus, toggleMenu, closeMobile }) {
  const hasChildren = Boolean(item.children?.length)
  const isOpen = openMenus[item.label]
  const childActive = hasChildren && item.children.some((c) => c.to && c.to === pathname)
  const active = item.to ? item.to === pathname : childActive

  if (!hasChildren) {
    return (
      <li>
        <Link to={item.to} className={active ? 'active' : ''} onClick={closeMobile}>
          {item.label}
        </Link>
      </li>
    )
  }

  return (
    <li className={`dropdown${isOpen ? ' active' : ''}`}>
      <a href="#" onClick={(e) => { e.preventDefault(); toggleMenu(item.label) }}>
        <span>{item.label}</span>
        <i className="bi bi-chevron-down toggle-dropdown"></i>
      </a>
      <ul className={isOpen ? 'dropdown-active' : ''}>
        {item.children.map((child) => (
          <NavEntry
            key={child.label}
            item={child}
            pathname={pathname}
            openMenus={openMenus}
            toggleMenu={toggleMenu}
            closeMobile={closeMobile}
          />
        ))}
      </ul>
    </li>
  )
}

export default function Header() {
  const { pathname } = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openMenus, setOpenMenus] = useState({})

  useEffect(() => {
    document.body.classList.toggle('mobile-nav-active', mobileOpen)
  }, [mobileOpen])

  useEffect(() => {
    const onScroll = () => {
      document.body.classList.toggle('scrolled', window.scrollY > 100)
    }
    document.addEventListener('scroll', onScroll)
    onScroll()
    return () => document.removeEventListener('scroll', onScroll)
  }, [])

  const toggleMenu = (label) =>
    setOpenMenus((prev) => ({ ...prev, [label]: !prev[label] }))

  const closeMobile = () => setMobileOpen(false)

  return (
    <header id="header" className="header d-flex align-items-center fixed-top">
      <div className="header-container container-fluid container-xl position-relative d-flex align-items-center justify-content-between">
        <Link to="/" className="logo d-flex align-items-center me-auto me-xl-0" onClick={closeMobile}>
          <img src="/assets/logo.svg" alt="" />
          <h1 className="sitename">{BRAND}</h1>
        </Link>

        <nav id="navmenu" className="navmenu">
          <ul>
            {NAV.map((item) => (
              <NavEntry
                key={item.label}
                item={item}
                pathname={pathname}
                openMenus={openMenus}
                toggleMenu={toggleMenu}
                closeMobile={closeMobile}
              />
            ))}
          </ul>
          <i
            className={`mobile-nav-toggle d-xl-none ${mobileOpen ? 'bi-x' : 'bi-list'}`}
            onClick={() => setMobileOpen((v) => !v)}
          ></i>
        </nav>

        <Link className="btn-getstarted" to="/destinations" onClick={closeMobile}>
          Get Started
        </Link>
      </div>
    </header>
  )
}
