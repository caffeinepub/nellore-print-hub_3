import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Blob = Uint8Array;
export type BlobId = string;
export interface QuoteRequest {
    id: bigint;
    status: string;
    serviceType: ServiceType;
    name: string;
    deadline: string;
    email: string;
    address: string;
    details: string;
    mobile: string;
}
export interface GalleryItem {
    id: bigint;
    thumbnail: string;
    imageUrl: string;
    caption: string;
}
export interface UserProfile {
    name: string;
}
export interface Review {
    id: bigint;
    author: string;
    comment: string;
    rating: bigint;
}
export enum ServiceType {
    flyer = "flyer",
    brochure = "brochure",
    businessCard = "businessCard",
    poster = "poster"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addGalleryItem(imageUrl: string, thumbnail: string, caption: string): Promise<void>;
    addReview(author: string, rating: bigint, comment: string): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteGalleryItem(id: bigint): Promise<void>;
    deleteReview(id: bigint): Promise<void>;
    getAllFinalBlobs(): Promise<Array<Blob>>;
    getAllGalleryItems(): Promise<Array<GalleryItem>>;
    getAllPreviewBlobs(): Promise<Array<Blob>>;
    getAllQuoteRequests(): Promise<Array<QuoteRequest>>;
    getAllReviews(): Promise<Array<Review>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getPublicQuoteRequests(): Promise<Array<QuoteRequest>>;
    getQuoteRequestsByCustomer(_customerId: Principal): Promise<Array<QuoteRequest>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    submitQuoteRequest(serviceType: ServiceType, details: string, deadline: string, name: string, mobile: string, email: string, address: string): Promise<bigint>;
    updateQuoteRequestStatus(id: bigint, status: string): Promise<void>;
    uploadFinal(_blobId: BlobId, blob: Blob): Promise<void>;
    uploadPreview(_blobId: BlobId, blob: Blob): Promise<void>;
}
