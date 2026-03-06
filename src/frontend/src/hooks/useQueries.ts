import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  type GalleryItem,
  type QuoteRequest,
  type Review,
  ServiceType,
  UserRole,
} from "../backend.d";
import { useActor } from "./useActor";

// ─── Quote Requests ────────────────────────────────────────────────
export function useGetAllQuoteRequests() {
  const { actor, isFetching } = useActor();
  return useQuery<QuoteRequest[]>({
    queryKey: ["quoteRequests"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllQuoteRequests();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitQuoteRequest() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (params: {
      serviceType: ServiceType;
      details: string;
      deadline: string;
      name: string;
      mobile: string;
      email: string;
      address: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.submitQuoteRequest(
        params.serviceType,
        params.details,
        params.deadline,
        params.name,
        params.mobile,
        params.email,
        params.address,
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["quoteRequests"] });
    },
  });
}

export function useUpdateQuoteRequestStatus() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, status }: { id: bigint; status: string }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateQuoteRequestStatus(id, status);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["quoteRequests"] });
    },
  });
}

// ─── Gallery ────────────────────────────────────────────────────────
export function useGetAllGalleryItems() {
  const { actor, isFetching } = useActor();
  return useQuery<GalleryItem[]>({
    queryKey: ["galleryItems"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllGalleryItems();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddGalleryItem() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      imageUrl,
      thumbnail,
      caption,
    }: {
      imageUrl: string;
      thumbnail: string;
      caption: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addGalleryItem(imageUrl, thumbnail, caption);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["galleryItems"] });
    },
  });
}

export function useDeleteGalleryItem() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteGalleryItem(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["galleryItems"] });
    },
  });
}

// ─── Reviews ────────────────────────────────────────────────────────
export function useGetAllReviews() {
  const { actor, isFetching } = useActor();
  return useQuery<Review[]>({
    queryKey: ["reviews"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllReviews();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddReview() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      author,
      rating,
      comment,
    }: {
      author: string;
      rating: bigint;
      comment: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addReview(author, rating, comment);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["reviews"] });
    },
  });
}

export function useDeleteReview() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteReview(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["reviews"] });
    },
  });
}

// ─── Auth / Roles ────────────────────────────────────────────────────
export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["isCallerAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetCallerUserRole() {
  const { actor, isFetching } = useActor();
  return useQuery<UserRole>({
    queryKey: ["callerUserRole"],
    queryFn: async () => {
      if (!actor) return UserRole.guest;
      return actor.getCallerUserRole();
    },
    enabled: !!actor && !isFetching,
  });
}

export { ServiceType, UserRole };
