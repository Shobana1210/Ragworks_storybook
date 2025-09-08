import styled from "styled-components";

export const StyledLabel = styled.label`
  display: block;
  margin-bottom: 6px;
  font-size: 14px;
`;

export const StyledInput = styled.input`
  width: 100%;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid #d1d5db;
  font-size: 16px;
  &:focus { outline: 3px solid rgba(37,99,235,0.2); border-color: #2563eb; }
`;

export const ErrorText = styled.span`
  color: #b91c1c;
  font-size: 13px;
  margin-top: 6px;
  display: block;
`;
