import { handleUiEvent, type UiEvent } from "./events.js";

const events: UiEvent[] = [
  { type: "click", x: 100, y: 200 },
  {
    type: "submit",
    formId: "loginForm",
    values: {
      username: "student",
      password: "12345"
    }
  },
  {
    type: "submit",
    formId: "registerForm",
    values: {
      username: "",
      password: "12345"
    }
  }
];

async function main() {
  for (const event of events) {
    try {
      await handleUiEvent(event);
    } catch (error) {
      console.log("Something went wrong.");

      if (error instanceof Error) {
        console.log(`Handler failed: ${error.message}`);
      }
    }
  }
}

main();