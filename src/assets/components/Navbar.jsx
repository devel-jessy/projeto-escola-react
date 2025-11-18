import React from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
	return (
		<header className="site-header">
    
			<div className="logo">Alpha Concursos</div>
			<nav>
				<ul className="nav-list">
					<li><Link to="/">Home</Link></li>
					<li><Link to="/concursos">Concursos</Link></li>
					<li><Link to="/sobre">Sobre</Link></li>
				</ul>
			</nav>
		</header>
	)
}

export default Navbar
