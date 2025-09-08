import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "./Input";
import "./Input.css";

const meta: Meta<typeof Input> = {
  title: "Components/Input",
  component: Input,
};
export default meta;

type Story = StoryObj<typeof Input>;

// Default story with the form including Gender dropdown
export const Default: Story = {
  render: () => (
    <form>
      {/* Username */}
      <div className="form-group mb-3">
        <label htmlFor="exampleInputUsername1">Username</label>
        <input
          type="text"
          className="form-control"
          id="exampleInputUsername1"
          aria-describedby="usernameHelp"
          placeholder="Enter your username"
        />
        <small id="usernameHelp" className="form-text text-muted">
          <br></br>We'll never share your email with anyone else.
        </small>
      </div>

      {/* Password */}
      <div className="form-group mb-3">
        <label htmlFor="exampleInputPassword1">Password</label>
        <input
          type="password"
          className="form-control"
          id="exampleInputPassword1"
          placeholder="Enter your password"
        />
      </div>

      {/* Gender dropdown */}
      <div className="form-group mb-3">
        <label htmlFor="genderSelect">Gender</label>
        <select className="form-select" id="genderSelect" style={{ marginBottom: "0.5rem" }}>
          <option value="" >Select your gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
      </div>

      {/* Checkbox */}
     
<div className="form-check mb-3" style={{ display: "flex", alignItems: "center" }}>
  <input
    type="checkbox"
    className="form-check-input"
    id="exampleCheck1"
    style={{ marginRight: "0.5rem" }} // space between checkbox and label
  />
  <label className="form-check-label" htmlFor="exampleCheck1">
    Check me out
  </label>
</div>



      {/* Submit button */}
      <button type="submit" className="btn btn-primary">
        Submit
      </button>
    </form>
  ),
  args: {
    placeholder: "Type here",
  },
};
