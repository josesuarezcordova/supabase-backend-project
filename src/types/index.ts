export interface User {
    id: string;
    username: string;
    email: string;
    created_at: Date;
}

export interface Post {
    id: string;
    user_id: string;
    title: string;
    content: string;
    created_at: Date;
}

export interface Comment {
    id: string;
    post_id: string;
    user_id: string;
    content: string;
    created_at: Date;
}