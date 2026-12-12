import AbstractView from "./AbstractView.js";
import homeHtml from "./Home.html?raw";

export default class Home extends AbstractView {
  constructor(params) {
    super(params);
    this.setTitle("Feed - Social media application");
  }

  async getHtml() {
    return homeHtml;
  }
}
