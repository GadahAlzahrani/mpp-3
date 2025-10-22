import styled from "styled-components";

const Main = styled.main`
    height: 100vw;
`
const Title = styled.h2`
  font-size: calc(10px + 2vw);
  padding-top: 2%;
`;

const Table = styled.table`
  width: 90%;
  margin: auto;
  font-size: calc(2px + 1.5vw);
  text-align: center;
`;

const Th = styled.th`
  background-color: #a4b494;
  font-weight: bold;
  padding: 3%;
  border: 4px solid #382933;
  text-align: center;
`;

const Td = styled.td`
  padding: 3%;
  border: 4px solid #382933;
  text-align: center;
`;

export default function Skills() {
    return (
        <Main>
            <title>Skills | Resume</title>
            <Title id="titl">Skills</Title>
            <Table>
                <thead>
                <tr>
                    <Th>Languages</Th>
                    <Th>Database Management</Th>
                    <Th>Other</Th>
                </tr>
                </thead>
                <tbody>
                <tr>
                    <Td>CSS</Td>
                    <Td>MySQL</Td>
                    <Td>Problem Solving</Td>
                </tr>
                <tr>
                    <Td>HTML</Td>
                    <Td>MongoDB</Td>
                    <Td>Patience</Td>
                </tr>
                <tr>
                    <Td>Ocaml</Td>
                    <Td>Redis</Td>
                    <Td>Teamwork</Td>
                </tr>
                </tbody>
            </Table>
        </Main>
    );
}
