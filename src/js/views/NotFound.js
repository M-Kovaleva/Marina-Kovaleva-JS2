import AbstractView from "./AbstractView.js";
import notFoundHtml from "./NotFound.html?raw";

export default class NotFound extends AbstractView {
  constructor(params) {
    super(params);
    this.setTitle("404 - Page not found");
  }

  async getHtml() {
    return notFoundHtml;
  }
}
