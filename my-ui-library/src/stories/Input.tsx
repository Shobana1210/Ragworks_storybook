import React from "react";
import { StyledInput, StyledLabel, ErrorText } from "./Input.styles";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string | null;
  helperText?: string;
  id?: string;
}

export const Input: React.FC<InputProps> = ({ label, error, helperText, id, ...rest }) => {
  return (
    <div>
      {label && <StyledLabel htmlFor={id}>{label}</StyledLabel>}
      <StyledInput id={id} aria-invalid={!!error} {...rest} />
      {error ? <ErrorText>{error}</ErrorText> : helperText ? <small>{helperText}</small> : null}
    </div>
  );
};
