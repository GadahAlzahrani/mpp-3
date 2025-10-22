import Header from './Header.tsx';
import Footer from './Footer.tsx';
import Home from './mains/Home.tsx';
import Education from './mains/Education.tsx';
import Employment from './mains/Employment.tsx';
import Skills from './mains/Skills.tsx';
import Projects from './mains/Projects.tsx';
import Certification from './mains/Certification.tsx';
import Nav from './Nav.tsx';
import {Routes, Route} from "react-router";
import styled from "styled-components";

const PageWrapper = styled.div`
  width: 80vw;
  margin: 0 auto;
  text-align: center;
    
`;

const Row = styled.div`
  display: flex;
  flex-direction: row;
  width: 100%;
    margin-top: 0;
    
    
    @media screen and (max-width: 1000px) {
        flex-direction: column;
        height: 100vh;
        
    }
`;

const MainArea = styled.main`
  width: 70%;
    
    @media screen and (max-width: 1000px) {
        width: 100%;

    }
    
`;

export default function Root() {
    return (
        <PageWrapper>
            <Header />
            <Row>
                <Nav />
                <MainArea>
                    <Routes>
                        <Route path={`/`} element={<Home />} />
                        <Route path={`/education`} element={<Education />} />
                        <Route path={`/employment`} element={<Employment />} />
                        <Route path={`/skills`} element={<Skills />} />
                        <Route path={`/projects`} element={<Projects />} />
                        <Route path={`/certification`} element={<Certification />} />
                        <Route path={`/credits`} element={<Home />} />
                    </Routes>
                </MainArea>
            </Row>
            <Footer />
        </PageWrapper>
    );
}