import { Link } from "react-router";
import styled from "styled-components";

const NavBox = styled.nav`
    background-color: #d17070;
    width: 30%;
    border: 2px solid #772f2f;
 
    
    @media screen and (max-width: 1000px) {
        width: 100%;
        
    }
`;

const List = styled.ul`
    padding-left: 0;
    list-style: none;
    display: flex; 
    flex-direction: column;
    width: 80%;
    margin: 0 auto;
    justify-content: space-evenly;

    @media screen and (max-width: 1000px) {
        flex-direction: row;
    }
`;

const Item = styled.li`
    padding: 1.5% 0;
    text-align: center;
    margin-bottom: 10px;
`;

const StyledLink = styled(Link)`
    text-decoration: none;
    font-size: calc(2px + 2vw);
    color: #0f3855;
    display: block;
`;

export default function Nav() {
    return (
        <NavBox>
            <List>
                <Item><StyledLink to="/">Home</StyledLink></Item>
                <Item><StyledLink to="/employment">Employment</StyledLink></Item>
                <Item><StyledLink to="/skills">Skills</StyledLink></Item>
                <Item><StyledLink to="/certification">Certification</StyledLink></Item>
                <Item><StyledLink to="/education">Education</StyledLink></Item>
                <Item><StyledLink to="/projects">Projects</StyledLink></Item>
            </List>
        </NavBox>
    );
}
