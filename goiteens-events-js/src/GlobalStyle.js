import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    font-family: Arial, sans-serif;
    background-color: #f4f6fa;
    color: #252525;
  }

  ul {
    list-style: none;
    padding: 0;
    margin: 0;
  }
`;
