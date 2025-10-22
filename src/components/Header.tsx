import styled from 'styled-components';

const StyledHeader = styled.header`
    background: #f1a0a0;
    text-align: left;
    margin-bottom: 0;
  
    
    @media screen and (max-width: 750px) {  
        text-align :center;
    }
    
`

const StyledH1 = styled.h1`
    padding-left: 3%;
    margin: 0;
`

const StyledP = styled.p`
    padding-left: 3%;
    padding-bottom: 2%;
    margin: 0;
`

export default function Header() {
    return (
        <StyledHeader>
            <StyledH1>Gadah's Resume</StyledH1>
            <StyledP>Online resume showcasing my accomplishments</StyledP>
        </StyledHeader>
    )
}