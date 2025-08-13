class Comment {
    constructor(id, userId, content) {
        this.id = id;
        this.userId = userId;
        this.content = content;
        this.replies = [];
    }
    addReply(reply) {
        this.replies.push(reply);
    }
}
class Post {
    constructor(id, userId, content) {
        this.id = id;
        this.userId = userId;
        this.content = content;
        this.likes = [];
        this.comments = [];
    }
    addLike(userId) {
        if (this.likes.indexOf(userId) === -1) {
            this.likes.push(userId);
        }
    }
    addComment(comment) {
        this.comments.push(comment);
    }
}
class User {
    constructor(id) {
        this.id = id;
        this.posts = [];
        this.followers = [];
    }
    createPost(content) {
        const post = new Post(Math.floor(Math.random() * 1000000), this.id, content);
        this.posts.push(post);
        return post;
    }
    comment(post, commentContent) {
        const comment = new Comment(Math.floor(Math.random() * 1000000), this.id, commentContent);
        post.addComment(comment);
    }
    follow(user) {
        if (!this.followers.some(u => u.id === user.id)) {
            this.followers.push(user);
        }
    }
    likePost(post) {
        post.addLike(this.id);
    }
    viewFeed() {
        let feed = [];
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
export {};
//# sourceMappingURL=PTIT_CNTT03_IT104_Session07_Bai9.js.map