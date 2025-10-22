import styled from "styled-components";

const Container = styled.div`
  text-align: center;
    height: 100vw;

`;

const Welcome = styled.h1`
  background-color: rgba(55, 108, 65, 0.7);
  padding: 2% 8%;
  margin: 2% auto;
  width: 90%;
  text-align: center;
  box-sizing: border-box;
  font-size: calc(12px + 2vw);
  color: #0e3716;
`;

const ProfileImg = styled.img`
  padding-top: 2%;
  padding-bottom: 2%;
  max-width: 40%;
`;

const Paragraph = styled.p`
  font-size: calc(5.8px + 1vw);
`;

export default function Home() {
    return (
        <Container>
            <title>Home | Resume</title>
            <Welcome>Welcome!</Welcome>
            <ProfileImg src="/pic.jpeg" alt="Gadah's Resume" />
            <Paragraph>
                My name is Gadah Alzahrani, a computer science student at Boston University.
            </Paragraph>
            <Paragraph>
                I have a strong academic foundation in programming, algorithms, and systems, and I am
                actively building skills in areas such as data analysis, web development, and cybersecurity.
            </Paragraph>
            <Paragraph>
                I am interested in AI, research, and writing, and I enjoy exploring how technology can
                solve real-world problems.
            </Paragraph>
        </Container>
    );
}
