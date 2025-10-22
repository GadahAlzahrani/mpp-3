import styled from "styled-components";

const Main = styled.main `
    height: 100vw;
`
const Title = styled.h2`
  font-size: calc(10px + 2vw);
  padding-top: 2%;
`;

const List = styled.ol`
  width: 90%;
  margin: 0 auto 20px;
  padding-left: 2%;
  font-size: calc(6px + 1vw);
`;

const Item = styled.li`
  margin-bottom: 1.7%;
`;

const UniLink = styled.a`
  color: #b07c7c;
  font-weight: bold;
  text-decoration: none; 
`;

const ItemText = styled.p`
  margin: 5px 0 0;
  color: #3d2c2c;
  font-size: calc(4px + 1.2vw);
`;

export default function Education() {
    return (
        <Main>
            <title>Education | Resume</title>
            <Title id="titl">Education</Title>
            <List>
                <Item>
                    <strong>
                        <UniLink href="https://www.bu.edu">Boston University</UniLink>
                    </strong>
                    <ItemText>
                        <strong>Bachelor of Science</strong> in Computer Science, Expected 2026
                    </ItemText>
                </Item>

                <Item>
                    <strong>
                        <UniLink href="https://www.bu.edu">Boston University</UniLink>
                    </strong>
                    <ItemText>
                        <strong>Minor</strong> in Data Science
                    </ItemText>
                </Item>

                <Item>
                    <strong>
                        <UniLink href="https://www.bu.edu">Boston University</UniLink>
                    </strong>
                    <ItemText>
                        <strong>Relevant Coursework:</strong> Algorithms, Computer Systems,
                        Databases, Artificial Intelligence
                    </ItemText>
                </Item>
            </List>
        </Main>
    );
}
