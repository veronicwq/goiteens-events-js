import styled from "styled-components";

export const EventCard = styled.li`
  width: 280px;
  padding: 20px;
  background-color: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  border-top: 4px solid #536dfe;
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-5px);
  }
`;

export const EventTitle = styled.h2`
  font-size: 19px;
  margin: 0 0 20px;
  color: #303f9f;
`;

export const EventInfo = styled.p`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  margin: 12px 0;
  color: #555;
`;

export const EventIcon = styled.span`
  color: #536dfe;
  font-size: 17px;
  flex-shrink: 0;
`;
