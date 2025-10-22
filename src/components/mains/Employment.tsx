import styled from "styled-components";

const Main = styled.main`
    height: 100vw;
`
const Title = styled.h2`
  font-size: calc(10px + 2vw);
  padding-top: 2%;
`;

const List = styled.ul`
  width: 90%;
  margin: 2% auto;
  padding-left: 0;
  text-align: left;
`;

const Item = styled.li`
  background: #f9e5e5;
  border: 2px solid #d17070;
  border-radius: 8px;
  padding: 4%;
  margin-bottom: 3%;
`;

const JobTitle = styled.strong`
  display: block;
  font-size: calc(7px + 1vw);
  color: #772f2f;
  margin-bottom: 1%;
`;

const JobDescription = styled.p`
  margin: 0;
  color: #3d2c2c;
  font-size: calc(4px + 1.2vw);
`;

export default function Employment() {
    return (
        <Main>
            <title>Experience | Resume</title>
            <Title id="titl">Experience</Title>
            <List>
                <Item>
                    <JobTitle>Software Engineer Intern (2021–2022)</JobTitle>
                    <JobDescription>
                        Gained hands-on experience in software development, debugging, and testing.
                        Worked on projects with senior engineers to improve application performance.
                    </JobDescription>
                </Item>

                <Item>
                    <JobTitle>CyberSecurity Intern at Saudi Aramco (July 2025–August 2025)</JobTitle>
                    <JobDescription>
                        Provided responsible and compassionate pet care, including feeding, walking, and administering medication.
                    </JobDescription>
                </Item>

                <Item>
                    <JobTitle>Arabic Language TA (2024–2025)</JobTitle>
                    <JobDescription>
                        Assisted in teaching introductory Arabic courses by leading discussion sections,
                        grading assignments, and supporting students with language practice.
                    </JobDescription>
                </Item>

                <Item>
                    <JobTitle>PwC Intern (Soon)</JobTitle>
                    <JobDescription>
                        Upcoming internship at PwC. Will gain exposure to financial and strategic advisory
                        work in a corporate environment.
                    </JobDescription>
                </Item>
            </List>
        </Main>
    );
}
