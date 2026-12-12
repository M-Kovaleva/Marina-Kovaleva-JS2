import AbstractView from "./AbstractView.js";
import createPostHtml from "./CreatePost.html?raw";

export default class CreatePost extends AbstractView {
  constructor(params) {
    super(params);
    this.setTitle("Create Post - Social media application");
  }

  async getHtml() {
    return createPostHtml;
  }
}
