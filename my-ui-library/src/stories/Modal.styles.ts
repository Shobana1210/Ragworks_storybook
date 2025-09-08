import styled from "styled-components";

export const Backdrop = styled.div`
  position: fixed; inset: 0; background:rgba(210, 210, 210, 1); display:flex; align-items:center; justify-content:center;
`;

export const Dialog = styled.div`
  width: 90%;
  max-width: 600px;
  background: white;
  border-radius: 10px;
  padding: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
`;
