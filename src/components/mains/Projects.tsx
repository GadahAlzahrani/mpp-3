import { useState } from "react";
import styled from "styled-components";

function useColor(num : number) {
    const [result, setResult] = useState(num);

    function changeClr(ans: number): void {
        const output = document.getElementById("output") as HTMLElement;
        setResult(ans);
        if (ans < 0) {
            output.style.color = "red";
        } else {
            output.style.color = "black";
        }
    }
    return { result, changeClr };
}

const Main = styled.main`
    height: 100vw;
`

const Label = styled.label`
    font-size: calc(8px + 1vw);
    font-weight: bold;
    color: #772f2f;
    display: block;
    margin: 10px auto;
    text-align: center;
`;

const Input = styled.input`
  padding: 1% 3%;
  border: 1px solid #d17070;
  font-size: calc(6px + 1vw);
  display: block;
  margin: 1% auto;
  text-align: center;
`;

const Button = styled.button`
  background-color: #f1a0a0;
  color: #772f2f;
  padding: 1% 2%;
  border: 1px solid #d17070;
  font-size: calc(6px + 1vw);
  margin: 0.5%;
`;

const Output = styled.h2`
  margin-top: 4%;
  font-size: calc(10px + 1.5vw);
  color: black;
`;

export default function Projects() {
    const [one, setOne] = useState("");
    const [two, setTwo] = useState("");
    const { result, changeClr } = useColor(0);

    const n1 = Number(one)
    const n2 = Number(two)

    function doAdd() {
        changeClr(n1+ n2);
    }

    function doMin() {
        changeClr(n1 - n2);
    }


    function doMul() {
        changeClr(n1 * n2);
    }


    function doDiv() {
        changeClr(n1 / n2);
    }


    function doPow() {
        let ans = 1;
        for (let i = 0; i < n2; i++) {
            ans = ans * n1;

        }

        changeClr(ans);
    }

    function doClear() {
        setOne("");
        setTwo("");
       changeClr(0);
    }

    return (
        <Main>
            <title>Projects | Resume</title>
            <Label htmlFor="one">Give a number</Label>
            <Input id="one" type="number" value={one} onChange={(e) => setOne(e.target.value)}/>
            <br />

            <Label htmlFor="two">Give a number</Label>
            <Input id="two" type="number" value={two} onChange={(e) => setTwo(e.target.value)}/>
            <br />

            <Button onClick={doAdd}>+</Button>
            <Button onClick={doMin}>-</Button>
            <Button onClick={doMul}>*</Button>
            <Button onClick={doDiv}>/</Button>
            <Button onClick={doPow}>**</Button>
            <Button onClick={doClear}>Clear</Button>

            <Output id="output">{result}</Output>
        </Main>
    );
}
