class Comment {
  public id: number;
  public userId: number;
  public content: string;
  public replies: Comment[];

  constructor(id: number, userId: number, content: string) {
    this.id = id;
    this.userId = userId;
    this.content = content;
    this.replies = [];
  }

  public addReply(reply: Comment): void {
    this.replies.push(reply);
  }
}

class Post {
  public id: number;
  public likes: number[];
  public comments: Comment[];
  public userId: number;
  public content: string;

  constructor(id: number, userId: number, content: string) {
    this.id = id;
    this.userId = userId;
    this.content = content;
    this.likes = [];
    this.comments = [];
  }

  public addLike(userId: number): void {
    if (this.likes.indexOf(userId) === -1) {
      this.likes.push(userId);
    }
  }

  public addComment(comment: Comment): void {
    this.comments.push(comment);
  }
}

class User {
  public id: number;
  public posts: Post[];
  public followers: User[];

  constructor(id: number) {
    this.id = id;
    this.posts = [];
    this.followers = [];
  }

  public createPost(content: string): Post {
    const post = new Post(Math.floor(Math.random() * 1000000), this.id, content);
    this.posts.push(post);
    return post;
  }

  public comment(post: Post, commentContent: string): void {
    const comment = new Comment(Math.floor(Math.random() * 1000000), this.id, commentContent);
    post.addComment(comment);
  }

  public follow(user: User): void {
    if (!this.followers.some(u => u.id === user.id)) {
      this.followers.push(user);
    }
  }

  public likePost(post: Post): void {
    post.addLike(this.id);
  }

  public viewFeed(): Post[] {
    let feed: Post[] = [];
    this.followers.forEach(user => {
      feed = feed.concat(user.posts);
    });
    return feed;
  }
}

const user1 = new User(1);
const user2 = new User(2);
const user3 = new User(3);

const post1 = user1.createPost('Xin chào mọi người!');
const post2 = user2.createPost('Hôm nay trời đẹp quá!');

user3.follow(user1);
user3.follow(user2);

user3.likePost(post1);
user3.comment(post1, 'Chào bạn!');
user3.likePost(post2);

const feed = user3.viewFeed();
console.log('Feed của user3:');
feed.forEach(post => {
  console.log(`Post: ${post.content}, Likes: ${post.likes.length}, Comments: ${post.comments.length}`);
});
