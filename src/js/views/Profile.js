import AbstractView from "./AbstractView.js";
import profileHtml from "./Profile.html?raw";

export default class Profile extends AbstractView {
  constructor(params) {
    super(params);
    this.username = params.name;
    this.setTitle(`${this.username} - Profile`);
  }

  async getHtml() {
    return profileHtml;
  }
}
