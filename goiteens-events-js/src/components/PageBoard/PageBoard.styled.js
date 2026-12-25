import styled from 'styled-components';

export const Board = styled.section`
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;

  ul {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 25px;
  }
`;

export const BoardTitle = styled.h1`
  text-align: center;
  font-size: 32px;
  color: #303f9f;
  margin-bottom: 35px;
`;