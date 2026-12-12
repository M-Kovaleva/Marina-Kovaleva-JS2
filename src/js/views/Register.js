import AbstractView from "./AbstractView.js";
import registerHtml from "./Register.html?raw";

export default class Register extends AbstractView {
  constructor(params) {
    super(params);
    this.setTitle("Register - Social media application");
  }

  async getHtml() {
    return registerHtml;
  }
}
