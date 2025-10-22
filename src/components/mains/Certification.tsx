import styled from "styled-components";

const Main = styled.main`
    height: 100vw;
  
`
const Title = styled.h2`
  font-size: calc(10px + 2vw);
  padding-top: 2%;
`;

const CertGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  margin: 2% auto;
  width: 90%;
`;

const Card = styled.div`
  background: #659adc;
  border: 2px solid #030953;
  border-radius: 50%;
  width: 200px;
  height: 200px;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 2%;
  margin: 1.6%;
    
  @media screen and (max-width: 1000px) {
    width: 100px;
    height: 100px;
    padding: 15px;
  }
  @media screen and (max-width: 750px) {
    width: 100px;
    height: 100px;
    padding: 10px;
  }
`;

const CardTitle = styled.strong`
  display: block;
  font-size: calc(8px + 0.8vw);
  color: #023359;
  margin-bottom: 1.7%;
`;

const CardText = styled.p`
  font-size: calc(5px + 0.8vw);
  color: #3d2c2c;
  margin: 0;
`;

export default function Certification() {
    return (
        <Main id="cer">
            <title>Certifications | Resume</title>
            <Title id="titl">Certifications</Title>
            <CertGrid>
                <Card>
                    <div>
                        <CardTitle>Python Programming</CardTitle>
                        <CardText>Coursera - Jan 2024</CardText>
                    </div>
                </Card>
                <Card>
                    <div>
                        <CardTitle>Java Developer</CardTitle>
                        <CardText>Oracle - Dec 2023</CardText>
                    </div>
                </Card>
                <Card>
                    <div>
                        <CardTitle>Data Science</CardTitle>
                        <CardText>Udemy - Nov 2023</CardText>
                    </div>
                </Card>
                <Card>
                    <div>
                        <CardTitle>Information Security</CardTitle>
                        <CardText>Infosec - Oct 2023</CardText>
                    </div>
                </Card>
                <Card>
                    <div>
                        <CardTitle>Web Dev</CardTitle>
                        <CardText>freeCodeCamp - Sep 2023</CardText>
                    </div>
                </Card>
                <Card>
                    <div>
                        <CardTitle>Cybersecurity Basics</CardTitle>
                        <CardText>Google - Jun 2023</CardText>
                    </div>
                </Card>
            </CertGrid>
        </Main>
    );
}
