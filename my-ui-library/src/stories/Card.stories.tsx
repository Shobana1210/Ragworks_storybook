import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Card } from "../stories/Card";
import "./Card.css";

const meta: Meta<typeof Card> = {
  title: "Components/Card",
  component: Card,
  args: {
    title: "Default Card Title",
    description: "This is a simple description for the card.",
  },
};
export default meta;

type Story = StoryObj<typeof Card>;

export const Default: Story = {};

export const Clickable: Story = {
  args: {
    title: "Aadhaar Identity Card",
    description: (
      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        {/* Aadhaar Photo */}
        <img
          src="/Men icon.png"
          alt="Aadhaar Photo"
          style={{
            width: "100px",
            height: "120px",
            objectFit: "cover",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />

        {/* Aadhaar Details */}
        <div>
          <strong>Name:</strong> Ramesh Kumar<br />
          <strong>DOB:</strong> 12/05/1995<br />
          <strong>Gender:</strong> Male<br />
          <strong>Aadhaar No:</strong> XXXX XXXX 1234<br />
          <strong>Address:</strong> 45, Gandhi Street, Chennai, Tamil Nadu
        </div>
      </div>
    ),
    onClick: () => alert("Aadhaar card clicked!"),
  },
};
// 🔹 Bootstrap-style card group as a separate story
export const BootstrapCards = () => (
  <div className="card-group">
    <div className="card">
      <img src="/Tech img.png" className="responsive" alt="Tech Conference" />
      <div className="card-body">
        <h5 className="card-title">Conference</h5>
        <p className="card-text">
          Title : International Tech Conference 2025<br />
          Date : March 20, 2025<br />
          Time : 9:00 AM – 5:00 PM<br />
          Venue : Chennai Trade Centre, India<br />
        </p>
      </div>
    </div>

    <div className="card">
      <img src="/Event img.png" className="img" alt="Event cultural" />
      <div className="card-body">
        <h5 className="card-title">Cultural</h5>
        <p className="card-text">
          Title : Colors of India – Cultural Extravaganza<br />
          Date : June 2, 2025<br />
          Time : 7:00 PM – 10:00 PM<br />
          Venue : Music Academy Auditorium, Chennai<br />
        </p>
      </div>
    </div>

    <div className="card">
      <img src="/Workshop img.png" className="responsive-img" alt="Workshop" />
      <div className="card-body">
        <h5 className="card-title">Workshop</h5>
        <p className="card-text">
          Title : AI & Machine Learning Bootcamp<br />
          Date : April 5, 2025<br />
          Time : 10:00 AM – 4:00 PM<br />
          Venue : IIT Madras Research Park<br />
        </p>
      </div>
    </div>
  </div>
);
