import AbstractView from "./AbstractView.js";
import loginHtml from "./Login.html?raw";

export default class Login extends AbstractView {
  constructor(params) {
    super(params);
    this.setTitle("Login - Social media application");
  }

  async getHtml() {
    return loginHtml;
  }
}
