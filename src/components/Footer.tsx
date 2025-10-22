import styled from 'styled-components';
import {Link} from "react-router";


const StyledFooter = styled.footer`
    background: #f1a0a0;
    padding: 0.25% 0.25%;
    margin: 0;
    font-size: calc(2px + 2.3vw);

    @media screen and (max-width: 1000px) {
        margin-top: 20%;
        background: #f1a0a0;
       
       
    }

    @media screen and (max-width: 750px) {
        margin-bottom: 0;
        margin-top: 20%;
    }

`

export default function Footer() {
    return (
        <StyledFooter>
            <p>All rights reserved by Gadah Alzahrani <Link to={`/credits`}>Credits</Link> &#169; </p>
        </StyledFooter>
    )
}