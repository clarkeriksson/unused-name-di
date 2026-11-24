export interface User {
	id: string;
	name: string;
	userName: string;
	email: string;
}

export interface Blog {
	id: string;
	title: string;
	public: boolean;
}

export interface UserBlogAssignment {
	userId: string;
	blogId: string;
	owner: boolean;
	read: boolean;
	write: boolean;
}

export interface Post {
	id: string;
	blogId: string;
	authorUserId: string;
	title: string;
	content: string;
}

export interface Like {
	postId: string;
	userId: string;
}

export interface PostAttachment {
	id: string;
	postId: string;
	fileName: string;
	mimeType: string;
}

export interface DbSet<T> {
	find(id: any): Promise<T>;
}

export interface ApiResponse<T> {
	data: T;
	success: boolean;
}

export interface DatabaseContext {
	readonly connectionString: string;
	readonly users: DbSet<User>;
	readonly blogs: DbSet<Blob>;
	readonly userBlogAssignments: DbSet<UserBlogAssignment>;
	readonly post: DbSet<Post>;
	readonly like: DbSet<Like>;
	readonly postAttachment: DbSet<PostAttachment>;
}

export interface UserRepository {
	find(id: string): Promise<User>;
	create(user: User): Promise<void>;
	delete(id: string): Promise<void>;
	createUserBlogAssignment(item: UserBlogAssignment): Promise<void>;
}

export interface BlogRepository {
	find(id: string): Promise<Blog>;
	findUsers(id: string): Promise<User[]>;
	findPosts(id: string): Promise<Post[]>;
}

export interface PostRepsitory {
	find(id: string): Promise<Post>;
	create(post: Post): Promise<void>;
	delete(id: string): Promise<void>;
	addLike(userId: string, postId: string): Promise<void>;
	getLikeCount(id: string): Promise<number>;
	findAttachments(id: string): Promise<PostAttachment[]>;
	addAttachment(id: string, attachment: PostAttachment): Promise<void>;
}

export interface BlobStorageService {
	download(fileName: string): Promise<Blob>;
}

export interface UserService {
	find(id: string): Promise<User>;
	create(user: User): Promise<void>;
	getUserBlogs(id: string): Promise<Blog[]>;
}

export interface BlogService {
	find(id: string): Promise<Blog>;
	findUsers(id: string): Promise<User[]>;
	findPosts(id: string): Promise<Post[]>;
	addAdmin(user: User): Promise<void>;
	addReader(user: User): Promise<void>;
	addWriter(user: User): Promise<void>;
}

export interface PostService {
	find(id: string): Promise<Post>;
	create(post: Post): Promise<void>;
	addLike(userId: string, postId: string): Promise<void>;
	getLikeCount(id: string): Promise<number>;
	findAttachments(id: string): Promise<PostAttachment[]>;
	addAttachment(id: string, attachment: PostAttachment): Promise<void>;
	removePostAndAttachments(id: string): Promise<void>;
}

export interface UserController {
	find(id: string): Promise<ApiResponse<User>>;
	create(user: User): Promise<ApiResponse<void>>;
	getUserBlogs(id: string): Promise<ApiResponse<Blog[]>>;
}

export interface BlogController {
	find(id: string): Promise<ApiResponse<Blog>>;
	findUsers(id: string): Promise<ApiResponse<User[]>>;
	findPosts(id: string): Promise<ApiResponse<Post[]>>;
	addAdmin(user: User): Promise<ApiResponse<void>>;
	addReader(user: User): Promise<ApiResponse<void>>;
	addWriter(user: User): Promise<ApiResponse<void>>;
}

export interface PostController {
	find(id: string): Promise<ApiResponse<Post>>;
	create(post: Post): Promise<ApiResponse<void>>;
	addLike(userId: string, postId: string): Promise<ApiResponse<void>>;
	getLikeCount(id: string): Promise<ApiResponse<number>>;
	findAttachments(id: string): Promise<ApiResponse<PostAttachment[]>>;
	addAttachment(
		id: string,
		attachment: PostAttachment,
	): Promise<ApiResponse<void>>;
	removePostAndAttachments(id: string): Promise<ApiResponse<void>>;
}
