import styled from "styled-components";

export const CardContainer = styled.div<{ clickable?: boolean }>`
  background: white;
  border-radius: 10px;
  padding: 16px;
  box-shadow: 0 6px 18px rgba(0,0,0,0.06);
  transition: transform .12s ease, box-shadow .12s ease;
  ${(p) => p.clickable && `cursor: pointer; &:hover{ transform: translateY(-4px); box-shadow: 0 10px 30px rgba(0,0,0,0.12); }`}
`;

export const CardTitle = styled.h3` margin: 0 0 8px 0; font-size: 18px;`;
export const CardBody = styled.p` margin: 0; color: #374151; `;
