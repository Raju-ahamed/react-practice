import { Outlet } from 'react-router';
import Header from '../Header/Header';
import Fotter from '../footer/Fotter';
import Nav from '../nav/Nav';
import './root.css'

const Root = () => {
    return (
        <div>
            <Header></Header>
            <div>
                <div className='conteiner'>
                    <Nav></Nav>
                </div>
                <Outlet></Outlet>
            </div>
            <Fotter></Fotter>
        </div>
    );
};

export default Root;