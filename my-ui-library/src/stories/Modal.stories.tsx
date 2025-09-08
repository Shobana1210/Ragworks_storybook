import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Modal } from "../stories/Modal";

const meta: Meta<typeof Modal> = {
  title: "Components/Modal",
  component: Modal,
};
export default meta;

type Story = StoryObj<typeof Modal>;

export const Default: Story = {
  render: () => {
    const [open, setOpen] = useState(false);

    return (
     
      <div
        style={{
          maxWidth: "700px",
          margin: "40px auto",
          padding: "24px",
          backgroundColor: "#f9f9fb",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          textAlign: "center",
          border: "1px solid black"
        }}
      >
        {/* --- Professional Event Info Section --- */}
        <h2 style={{ marginBottom: "12px", color: "#2c3e50" }}>
          International Tech Conference 2025
        </h2>
        <p style={{ fontSize: "16px", color: "#555", marginBottom: "8px" }}>
          Join us for a groundbreaking event where technology leaders and
          innovators from around the world come together.
        </p>
        <p style={{ fontSize: "16px", color: "#555", marginBottom: "20px" }}>
          📅 <strong>March 20, 2025</strong> &nbsp; | &nbsp; 📍{" "}
          <strong>Chennai Trade Centre</strong>
        </p>
        <p style={{ fontSize: "15px", color: "#444", marginBottom: "24px" }}>
          Don’t miss this opportunity to network, learn, and shape the future of
          technology. Click below to confirm your spot.
        </p>

        {/* --- Register Button --- */}
        <button
          className="btn btn-primary btn-lg"
          onClick={() => setOpen(true)}
        >
          Register Now
        </button>

        <Modal
          isOpen={open}
          title="Confirm Event Registration"
          onClose={() => setOpen(false)}
        >
          <div className="modal-body">
            <h5>Event Registration</h5>
            <p>
              You are about to register for the{" "}
              <strong>International Tech Conference 2025</strong> happening on{" "}
              <strong>March 20, 2025</strong> at{" "}
              <strong>Chennai Trade Centre</strong>.
            </p>

            <p>Please confirm your details before proceeding:</p>

            <ul>
              <li>
                <strong>Name:</strong> Ramesh Kumar
              </li>
              <li>
                <strong>Email:</strong> ramesh.kumar@example.com
              </li>
              <li>
                <strong>Ticket Type:</strong> General Admission
              </li>
            </ul>

            <p>
              Once confirmed, you will receive a registration email with your
              ticket details.
            </p>

            {/* --- Integrated Popover & Tooltip Section --- */}
            <hr />
            <h5>Popover in a modal</h5>
            <p>
              This{" "}
              <a
                href="#"
                role="button"
                className="btn btn-secondary popover-test"
                title="Popover title"
                data-bs-toggle="popover"
                data-bs-content="Popover body content is set in this attribute."
              >
                button
              </a>{" "}
              triggers a popover on click.
            </p>

            <hr />
            <h5>Tooltips in a modal</h5>
            <p>
              <a
                href="#"
                className="tooltip-test"
                title="Tooltip"
                data-bs-toggle="tooltip"
              >
                https://www.register.com/
              </a>{" "}
              and{" "}
              <a
                href="#"
                className="tooltip-test"
                title="Tooltip"
                data-bs-toggle="tooltip"
              >
               https://www.eventdetails.com/
              </a>{" "}
              have tooltips on hover.
            </p>
            {/* --- End Popover & Tooltip Section --- */}

            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "8px",
                marginTop: "1rem",
              }}
            >
              <button
                className="btn btn-secondary"
                onClick={() => setOpen(false)}
              >
                Cancel
              </button>
              <button
                className="btn btn-primary"
                onClick={() => {
                  alert("Registration Confirmed!");
                  setOpen(false);
                }}
              >
                Confirm Registration
              </button>
            </div>
          </div>
        </Modal>
      </div>
    );
  },
};
