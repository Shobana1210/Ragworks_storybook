import React from "react";
import { CardContainer, CardTitle, CardBody } from "./Card.styles";

export interface CardProps {
  title?: string;
  description?: string;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({ title, description, onClick }) => {
  return (
    <CardContainer clickable={!!onClick} role={onClick ? "button" : undefined} onClick={onClick} tabIndex={0}>
      {title && <CardTitle>{title}</CardTitle>}
      {description && <CardBody>{description}</CardBody>}
    </CardContainer>
  );
};
