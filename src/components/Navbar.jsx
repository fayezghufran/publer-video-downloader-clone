import { BiChevronDown, BiDownArrow } from 'react-icons/bi'

const NavBar = () => {
  return (
   <>
   <nav className='navbar'>
     <section className='container navbar-inner'>
        {/* Logo (always left) */}
        <div className="logo">
          <a href="/">
            <img
              src="https://cdn.publer.com/brand/logos/logo-dark.svg"
              alt="Publer logo"
            />
          </a>
        </div>
        {/* Nav menu */}
       <ul className="nav-menu">
          <li className="dropdown">
            <button className="dropdown-toggle">
              Features <BiChevronDown />
            </button>
            <ul className="dropdown-menu">
              <li><a href="#web-dev">AI Assistant</a></li>
              <li><a href="#app-dev">Cross-Posting</a></li>
              <li><a href="#app-dev">Calendar Planner</a></li>
              <li><a href="#app-dev">Bulk Scheduling</a></li>
            </ul>
          </li>
          <li className="dropdown">
            <button className="dropdown-toggle">
              Free Tools <BiChevronDown />
            </button>
            <ul className="dropdown-menu">
              <li><a href="#web-dev">Media Downloader</a></li>
              <li><a href="#app-dev">AI Post Generator</a></li>
              <li><a href="#app-dev">Character Counter</a></li>
              <li><a href="#app-dev">AI Bio Generator</a></li>
            </ul>
          </li>
          <li className="dropdown">
            <button className="dropdown-toggle">
              Integrations <BiChevronDown />
            </button>
            <ul className="dropdown-menu">
              <li><a href="#web-dev">Facebook</a></li>
              <li><a href="#app-dev">Instagram</a></li>
              <li><a href="#app-dev">LinkedIn</a></li>
              <li><a href="#app-dev">Twitter/X</a></li>
              <li><a href="#app-dev">Youtube</a></li>
              <li><a href="#app-dev">TikTok</a></li>
            </ul>
          </li>
          <li className="dropdown">
            <button className="dropdown-toggle">
              Resources <BiChevronDown />
            </button>
            <ul className="dropdown-menu">
              <li><a href="#web-dev">Help Center</a></li>
              <li><a href="#app-dev">About Us</a></li>
              <li><a href="#app-dev">API Docs</a></li>
              <li><a href="#app-dev">Case Studies</a></li>
            </ul>
          </li>

          <li><a href="#help">Pricing</a></li>
        </ul>

        {/* buttons (Always Right end) */}
        <div className="nav-action">
          <button className="btn-primary">Log in</button>
          <button className="btn-secondary">Get started now</button>
        </div>
    </section>
   </nav>
   </>
  )
}

export default NavBar