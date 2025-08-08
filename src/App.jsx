/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
import "./App.css";
import Button from "./components/Button";
import Alert from "./components/Alert";

const center = css`
  display: flex;
  justify-content: center;
`;

const stack = css`
  display: flex;
  flex-direction: column;
  gap: 28px;
  align-items: center;
`;

export default function App() {
  return (
    <div className="App">
      {/* Buttons */}
      <div css={[center, { marginTop: 28 }]}>
        <Button variant="primary">Primary Button</Button>
      </div>
      <div css={[center, { marginTop: 24, marginBottom: 18 }]}>
        <Button variant="secondary">Secondary Button</Button>
      </div>

      <hr className="divider" />

      {/* Alerts */}
      <div css={[stack, { marginTop: 28 }]}>
        <Alert type="error"   message="This is error alert box" />
        <Alert type="warning" message="This is warning alert box" />
        <Alert type="info"    message="This is info alert box" />
        <Alert type="success" message="This is success alert box" />
      </div>
    </div>
  );
}