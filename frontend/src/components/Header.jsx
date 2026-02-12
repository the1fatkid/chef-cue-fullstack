import chef from '../images/chef-cue-icon.png'
import {NavLink} from 'react-router-dom'

const activeStyles = {
    fontWeight: "500",
    textDecoration: "underline"
}

export default function Header() {
    return (
        <header className="header">
            <div className="container">
                <a href="/" className='logo-container'>
                    <img src={chef} alt="Chef Cue Icon" />
                    <h1>Chef Cue</h1>
                </a>

                <NavLink 
                    to="/recipes" 
                    className='recipes'
                    style = {({isActive})=> isActive? activeStyles : null}
                >   
                    Recipes
                </NavLink>
            </div>

        </header>

    )
}