import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import {
  CheckCircle,
  ChevronLeft,
  Image,
  LayoutDashboard,
  Loader2,
  LogOut,
  Plus,
  ShieldCheck,
  Star,
  Trash2,
  Upload,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { ExternalBlob } from "../backend";
import type { QuoteRequest } from "../backend.d";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useAddGalleryItem,
  useDeleteGalleryItem,
  useDeleteReview,
  useGetAllGalleryItems,
  useGetAllQuoteRequests,
  useGetAllReviews,
  useIsCallerAdmin,
  useUpdateQuoteRequestStatus,
} from "../hooks/useQueries";

// ─── Status Badge ─────────────────────────────────────────────────
function StatusBadge({ status }: { status: string }) {
  const variants: Record<string, string> = {
    Pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
    Printing: "bg-blue-100 text-blue-800 border-blue-200",
    Ready: "bg-green-100 text-green-800 border-green-200",
    Delivered: "bg-gray-100 text-gray-700 border-gray-200",
  };
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${variants[status] ?? "bg-gray-100 text-gray-700 border-gray-200"}`}
    >
      {status}
    </span>
  );
}

// ─── Quote Requests Tab ───────────────────────────────────────────
function QuoteRequestsTab() {
  const { data: quotes = [], isLoading } = useGetAllQuoteRequests();
  const updateStatus = useUpdateQuoteRequestStatus();

  const handleStatusChange = async (id: bigint, status: string) => {
    try {
      await updateStatus.mutateAsync({ id, status });
      toast.success("Status updated");
    } catch {
      toast.error("Failed to update status");
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-3 mt-4" data-ocid="admin.quotes.loading_state">
        {Array.from({ length: 5 }, (_, i) => `skel-quote-${i}`).map((k) => (
          <Skeleton key={k} className="h-12 w-full rounded" />
        ))}
      </div>
    );
  }

  if (quotes.length === 0) {
    return (
      <div
        className="text-center py-16 text-muted-foreground"
        data-ocid="admin.quotes.empty_state"
      >
        <LayoutDashboard size={40} className="mx-auto mb-3 opacity-30" />
        <p className="font-medium">No quote requests yet</p>
        <p className="text-sm mt-1">Customer submissions will appear here.</p>
      </div>
    );
  }

  return (
    <div
      className="overflow-x-auto mt-4 rounded-lg border border-border"
      data-ocid="admin.quotes.table"
    >
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="font-semibold">ID</TableHead>
            <TableHead className="font-semibold">Name</TableHead>
            <TableHead className="font-semibold">Mobile</TableHead>
            <TableHead className="font-semibold">Service</TableHead>
            <TableHead className="font-semibold">Details</TableHead>
            <TableHead className="font-semibold">Deadline</TableHead>
            <TableHead className="font-semibold">Status</TableHead>
            <TableHead className="font-semibold">Update</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {quotes.map((quote: QuoteRequest, index: number) => (
            <TableRow
              key={quote.id.toString()}
              data-ocid={`admin.quotes.row.${index + 1}`}
              className="hover:bg-muted/30"
            >
              <TableCell className="font-mono text-xs text-muted-foreground">
                #{quote.id.toString()}
              </TableCell>
              <TableCell className="font-medium">{quote.name}</TableCell>
              <TableCell className="text-sm">
                <a
                  href={`tel:${quote.mobile}`}
                  className="hover:text-primary transition-colors"
                >
                  {quote.mobile}
                </a>
              </TableCell>
              <TableCell>
                <Badge variant="outline" className="text-xs capitalize">
                  {quote.serviceType}
                </Badge>
              </TableCell>
              <TableCell className="max-w-[200px]">
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {quote.details}
                </p>
              </TableCell>
              <TableCell className="text-sm text-muted-foreground whitespace-nowrap">
                {quote.deadline || "—"}
              </TableCell>
              <TableCell>
                <StatusBadge status={quote.status} />
              </TableCell>
              <TableCell>
                <Select
                  value={quote.status}
                  onValueChange={(v) => handleStatusChange(quote.id, v)}
                >
                  <SelectTrigger
                    data-ocid={`admin.quotes.status.select.${index + 1}`}
                    className="h-8 w-32 text-xs"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {["Pending", "Printing", "Ready", "Delivered"].map((s) => (
                      <SelectItem key={s} value={s} className="text-xs">
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

// ─── Gallery Tab ──────────────────────────────────────────────────
function GalleryTab() {
  const { data: items = [], isLoading } = useGetAllGalleryItems();
  const addItem = useAddGalleryItem();
  const deleteItem = useDeleteGalleryItem();

  const [caption, setCaption] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadComplete, setUploadComplete] = useState(false);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadProgress(0);
    setUploadComplete(false);
    try {
      const arrayBuffer = await file.arrayBuffer();
      const bytes = new Uint8Array(arrayBuffer);
      const blob = ExternalBlob.fromBytes(bytes).withUploadProgress((pct) =>
        setUploadProgress(pct),
      );
      const url = blob.getDirectURL();
      setImageUrl(url);
      setUploadComplete(true);
      toast.success("Image uploaded!");
    } catch {
      toast.error("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleAdd = async () => {
    if (!imageUrl || !caption.trim()) {
      toast.error("Please upload an image and add a caption");
      return;
    }
    try {
      await addItem.mutateAsync({ imageUrl, thumbnail: imageUrl, caption });
      toast.success("Gallery item added!");
      setCaption("");
      setImageUrl("");
      setUploadComplete(false);
    } catch {
      toast.error("Failed to add gallery item");
    }
  };

  const handleDelete = async (id: bigint) => {
    try {
      await deleteItem.mutateAsync(id);
      toast.success("Item deleted");
    } catch {
      toast.error("Failed to delete item");
    }
  };

  return (
    <div className="mt-4 space-y-8">
      {/* Upload Form */}
      <div className="bg-muted/30 rounded-xl border border-border p-6">
        <h3 className="font-semibold text-base mb-4 flex items-center gap-2">
          <Plus size={18} /> Add Gallery Item
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label className="font-semibold mb-1.5 block text-sm">Image</Label>
            <label
              data-ocid="admin.gallery.upload_button"
              className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed border-border rounded-lg cursor-pointer hover:border-primary hover:bg-accent/30 transition-colors"
            >
              <input
                type="file"
                className="hidden"
                accept="image/*"
                onChange={handleImageUpload}
              />
              {uploading ? (
                <div className="text-center px-4 w-full">
                  <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden mb-2">
                    <div
                      className="h-full bg-primary transition-all"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground">
                    Uploading {uploadProgress}%
                  </span>
                </div>
              ) : uploadComplete ? (
                <div className="text-center">
                  <CheckCircle
                    size={20}
                    className="text-green-600 mx-auto mb-1"
                  />
                  <span className="text-xs text-green-700 font-medium">
                    Uploaded!
                  </span>
                </div>
              ) : (
                <div className="text-center">
                  <Upload
                    size={18}
                    className="text-muted-foreground mx-auto mb-1"
                  />
                  <span className="text-xs text-muted-foreground">
                    Click to upload image
                  </span>
                </div>
              )}
            </label>
          </div>
          <div className="flex flex-col justify-between gap-3">
            <div>
              <Label
                htmlFor="galleryCaption"
                className="font-semibold mb-1.5 block text-sm"
              >
                Caption
              </Label>
              <Input
                id="galleryCaption"
                data-ocid="admin.gallery.caption.input"
                placeholder="Describe this project..."
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
              />
            </div>
            <Button
              data-ocid="admin.gallery.add_button"
              onClick={handleAdd}
              disabled={addItem.isPending || !imageUrl || !caption.trim()}
              className="bg-primary hover:bg-primary/90 text-white"
            >
              {addItem.isPending ? (
                <>
                  <Loader2 size={16} className="animate-spin mr-2" /> Adding...
                </>
              ) : (
                <>
                  <Plus size={16} className="mr-2" /> Add to Gallery
                </>
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Gallery List */}
      {isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Array.from({ length: 4 }, (_, i) => `skel-gallery-${i}`).map((k) => (
            <Skeleton key={k} className="aspect-square rounded-lg" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <Image size={36} className="mx-auto mb-3 opacity-30" />
          <p className="text-sm">
            No gallery items yet. Add your first photo above.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {items.map((item, index) => (
            <div
              key={item.id.toString()}
              className="group relative rounded-lg overflow-hidden bg-muted aspect-square border border-border"
            >
              <img
                src={item.thumbnail || item.imageUrl}
                alt={item.caption}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 p-3">
                <p className="text-white text-xs text-center line-clamp-2 font-medium">
                  {item.caption}
                </p>
                <Button
                  size="sm"
                  variant="destructive"
                  data-ocid={`admin.gallery.delete_button.${index + 1}`}
                  onClick={() => handleDelete(item.id)}
                  disabled={deleteItem.isPending}
                  className="text-xs h-7"
                >
                  <Trash2 size={12} className="mr-1" /> Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Reviews Tab ──────────────────────────────────────────────────
function ReviewsTab() {
  const { data: reviews = [], isLoading } = useGetAllReviews();
  const deleteReview = useDeleteReview();

  const handleDelete = async (id: bigint) => {
    try {
      await deleteReview.mutateAsync(id);
      toast.success("Review deleted");
    } catch {
      toast.error("Failed to delete review");
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-3 mt-4">
        {Array.from({ length: 4 }, (_, i) => `skel-review-${i}`).map((k) => (
          <Skeleton key={k} className="h-20 w-full rounded-lg" />
        ))}
      </div>
    );
  }

  if (reviews.length === 0) {
    return (
      <div className="text-center py-16 text-muted-foreground mt-4">
        <Star size={40} className="mx-auto mb-3 opacity-30" />
        <p className="font-medium">No reviews yet</p>
        <p className="text-sm mt-1">Customer reviews will appear here.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4 mt-4">
      {reviews.map((review, index) => (
        <div
          key={review.id.toString()}
          className="flex items-start justify-between gap-4 bg-card border border-border rounded-xl p-4"
        >
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className="font-semibold text-sm">{review.author}</span>
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }, (_, i) => i).map((i) => (
                  <Star
                    key={`star-${review.id.toString()}-${i}`}
                    size={14}
                    className={
                      i < Number(review.rating)
                        ? "text-yellow-400 fill-yellow-400"
                        : "text-gray-300"
                    }
                  />
                ))}
              </div>
            </div>
            <p className="text-sm text-muted-foreground line-clamp-3">
              {review.comment}
            </p>
          </div>
          <Button
            size="sm"
            variant="ghost"
            data-ocid={`admin.reviews.delete_button.${index + 1}`}
            onClick={() => handleDelete(review.id)}
            disabled={deleteReview.isPending}
            className="text-destructive hover:text-destructive hover:bg-destructive/10 flex-shrink-0"
          >
            <Trash2 size={16} />
          </Button>
        </div>
      ))}
    </div>
  );
}

// ─── Admin Login Screen ───────────────────────────────────────────
function AdminLoginScreen() {
  const { login, loginStatus } = useInternetIdentity();
  const isLoggingIn = loginStatus === "logging-in";

  const handleLogin = async () => {
    try {
      await login();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      if (message === "User is already authenticated") {
        return;
      }
      toast.error("Login failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-[oklch(0.12_0.01_260)] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-8 md:p-12 max-w-md w-full text-center shadow-2xl"
      >
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <ShieldCheck size={32} className="text-primary" />
        </div>
        <h1 className="font-display font-black text-2xl mb-2">Admin Portal</h1>
        <p className="text-muted-foreground text-sm mb-8">
          Nellore Print Hub — Magic Advertising
        </p>
        <div className="bg-muted/50 rounded-lg p-4 mb-8 text-left space-y-2 text-sm text-muted-foreground">
          <p className="font-semibold text-foreground">Admin Access Only</p>
          <p>
            Login with your verified Internet Identity to manage quote requests,
            gallery, and reviews.
          </p>
        </div>
        <Button
          data-ocid="admin.login.button"
          onClick={handleLogin}
          disabled={isLoggingIn}
          className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3 text-base"
          size="lg"
        >
          {isLoggingIn ? (
            <>
              <Loader2 size={18} className="animate-spin mr-2" /> Logging in...
            </>
          ) : (
            <>
              <ShieldCheck size={18} className="mr-2" /> Login with Internet
              Identity
            </>
          )}
        </Button>
        <div className="mt-6">
          <Link
            to="/"
            className="text-muted-foreground text-sm hover:text-foreground transition-colors inline-flex items-center gap-1"
          >
            <ChevronLeft size={16} /> Back to Website
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

// ─── Access Denied Screen ─────────────────────────────────────────
function AccessDeniedScreen() {
  const { clear } = useInternetIdentity();
  const queryClient = useQueryClient();

  const handleLogout = async () => {
    await clear();
    queryClient.clear();
  };

  return (
    <div className="min-h-screen bg-[oklch(0.12_0.01_260)] flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center shadow-2xl">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <ShieldCheck size={32} className="text-red-500" />
        </div>
        <h1 className="font-display font-black text-2xl mb-2">Access Denied</h1>
        <p className="text-muted-foreground text-sm mb-6">
          You don't have admin privileges to access this panel.
        </p>
        <div className="flex flex-col gap-3">
          <Button onClick={handleLogout} variant="outline" className="w-full">
            <LogOut size={16} className="mr-2" /> Logout
          </Button>
          <Link to="/">
            <Button variant="ghost" className="w-full">
              <ChevronLeft size={16} className="mr-1" /> Back to Website
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

// ─── Admin Dashboard ──────────────────────────────────────────────
function AdminDashboard() {
  const { clear, identity } = useInternetIdentity();
  const queryClient = useQueryClient();

  const handleLogout = async () => {
    await clear();
    queryClient.clear();
    toast.success("Logged out successfully");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Admin Header */}
      <header className="bg-[oklch(0.12_0.01_260)] text-white sticky top-0 z-40 shadow-lg">
        <div className="container-max px-4 md:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
              <ShieldCheck size={16} className="text-white" />
            </div>
            <div>
              <div className="font-display font-bold text-sm leading-tight">
                Admin Dashboard
              </div>
              <div className="text-gray-400 text-xs">Nellore Print Hub</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-400 hidden sm:block truncate max-w-[160px]">
              {identity?.getPrincipal().toString().slice(0, 20)}...
            </span>
            <Link to="/">
              <Button
                variant="ghost"
                size="sm"
                className="text-gray-300 hover:text-white hover:bg-white/10 text-xs"
              >
                <ChevronLeft size={14} className="mr-1" /> Site
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="text-gray-300 hover:text-white hover:bg-white/10 text-xs"
            >
              <LogOut size={14} className="mr-1" /> Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Dashboard Content */}
      <main className="container-max px-4 md:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h2 className="font-display font-black text-2xl md:text-3xl mb-1">
            Dashboard
          </h2>
          <p className="text-muted-foreground mb-8">
            Manage your quote requests, gallery, and customer reviews.
          </p>

          <Tabs defaultValue="quotes" className="w-full">
            <TabsList className="bg-muted border border-border mb-6 h-auto p-1 gap-1">
              <TabsTrigger
                value="quotes"
                data-ocid="admin.quotes.tab"
                className="flex items-center gap-1.5 text-sm data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm"
              >
                <LayoutDashboard size={15} /> Quote Requests
              </TabsTrigger>
              <TabsTrigger
                value="gallery"
                data-ocid="admin.gallery.tab"
                className="flex items-center gap-1.5 text-sm data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm"
              >
                <Image size={15} /> Gallery
              </TabsTrigger>
              <TabsTrigger
                value="reviews"
                data-ocid="admin.reviews.tab"
                className="flex items-center gap-1.5 text-sm data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm"
              >
                <Star size={15} /> Reviews
              </TabsTrigger>
            </TabsList>

            <TabsContent value="quotes">
              <QuoteRequestsTab />
            </TabsContent>

            <TabsContent value="gallery">
              <GalleryTab />
            </TabsContent>

            <TabsContent value="reviews">
              <ReviewsTab />
            </TabsContent>
          </Tabs>
        </motion.div>
      </main>
    </div>
  );
}

// ─── Main Export ──────────────────────────────────────────────────
export default function AdminPanel() {
  const { identity, isInitializing } = useInternetIdentity();
  const { data: isAdmin, isLoading: adminLoading } = useIsCallerAdmin();

  const isAuthenticated = !!identity;

  // Loading state — waiting for identity or admin check
  if (isInitializing || (isAuthenticated && adminLoading)) {
    return (
      <div className="min-h-screen bg-[oklch(0.12_0.01_260)] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4 text-white">
          <Loader2 size={36} className="animate-spin text-primary" />
          <p className="text-gray-400 text-sm">Verifying access...</p>
        </div>
      </div>
    );
  }

  // Not logged in
  if (!isAuthenticated) {
    return <AdminLoginScreen />;
  }

  // Logged in but not admin
  if (!isAdmin) {
    return <AccessDeniedScreen />;
  }

  // Admin dashboard
  return <AdminDashboard />;
}
