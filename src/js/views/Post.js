import AbstractView from "./AbstractView.js";
import postHtml from "./Post.html?raw";

export default class Post extends AbstractView {
  constructor(params) {
    super(params);
    this.postId = params.id;
    this.setTitle("Post - Social media application");
  }

  async getHtml() {
    return postHtml;
  }
}
