export interface Subscription {
    id: number;
    userId: number;
    plan: 'BASIC' | 'PREMIUM';
    status: 'ACTIVE' | 'SUSPENDED';
    userName?: string;
    userRole?: 'ADMIN' | 'USER';
}
