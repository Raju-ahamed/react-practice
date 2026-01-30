import { NavLink } from 'react-router';
import "./header.css";


const Header = () => {
    return (
        <div>
            <h1>this is header</h1>
            <nav>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/player">Player</NavLink>
                <NavLink to="/student">Student</NavLink>
                <NavLink to="/user">user</NavLink>
                <NavLink to={'/users2'}> users2</NavLink>
                <NavLink to={'/posts'}> post</NavLink>
                
            </nav>
        </div>
    );
};

export default Header;