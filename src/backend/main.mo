import Map "mo:core/Map";
import List "mo:core/List";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import MixinStorage "blob-storage/Mixin";
import AccessControl "authorization/access-control";
import Storage "blob-storage/Storage";

actor {
  include MixinStorage();

  type BlobId = Text;
  type Blob = Storage.ExternalBlob;

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  public type ServiceType = {
    #businessCard;
    #flyer;
    #brochure;
    #poster;
  };

  public type QuoteRequest = {
    id : Nat;
    serviceType : ServiceType;
    details : Text;
    deadline : Text;
    name : Text;
    mobile : Text;
    email : Text;
    address : Text;
    status : Text;
  };

  public type GalleryItem = {
    id : Nat;
    imageUrl : Text;
    thumbnail : Text;
    caption : Text;
  };

  public type Review = {
    id : Nat;
    author : Text;
    rating : Nat;
    comment : Text;
  };

  var nextGalleryItemId = 0;
  var nextQuoteRequestId = 0;
  var nextReviewId = 0;

  let galleryItems = Map.empty<Nat, GalleryItem>();
  let quoteRequests = Map.empty<Nat, QuoteRequest>();
  let reviews = List.empty<Review>();

  let previewBlobs = List.empty<Blob>();
  let finalBlobs = List.empty<Blob>();

  public query ({ caller }) func getAllGalleryItems() : async [GalleryItem] {
    galleryItems.values().toArray();
  };

  public query ({ caller }) func getAllReviews() : async [Review] {
    reviews.toArray();
  };

  public query ({ caller }) func getQuoteRequestsByCustomer(_customerId : Principal) : async [QuoteRequest] {
    let isCustomer = AccessControl.hasPermission(accessControlState, caller, #user);
    if (not (isCustomer or AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only users or admins can see quote requests");
    };

    let allRequests = quoteRequests.values().toArray();
    allRequests;
  };

  public query ({ caller }) func getAllQuoteRequests() : async [QuoteRequest] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can see all quote requests");
    };
    quoteRequests.values().toArray();
  };

  public query ({ caller }) func getPublicQuoteRequests() : async [QuoteRequest] {
    let allQuoteRequests = quoteRequests.values().toArray();
    let filtered = allQuoteRequests.filter(func(q) { q.status == "approved" });
    filtered;
  };

  public shared ({ caller }) func submitQuoteRequest(
    serviceType : ServiceType,
    details : Text,
    deadline : Text,
    name : Text,
    mobile : Text,
    email : Text,
    address : Text,
  ) : async Nat {
    let id = nextQuoteRequestId;
    let quoteRequest : QuoteRequest = {
      id;
      serviceType;
      details;
      deadline;
      name;
      mobile;
      email;
      address;
      status = "pending";
    };
    quoteRequests.add(id, quoteRequest);
    nextQuoteRequestId += 1;
    id;
  };

  public shared ({ caller }) func updateQuoteRequestStatus(id : Nat, status : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update quote request status");
    };

    let quoteRequest = switch (quoteRequests.get(id)) {
      case (null) { Runtime.trap("Quote request not found") };
      case (?request) { request };
    };
    let updatedQuoteRequest : QuoteRequest = {
      id = quoteRequest.id;
      serviceType = quoteRequest.serviceType;
      details = quoteRequest.details;
      deadline = quoteRequest.deadline;
      name = quoteRequest.name;
      mobile = quoteRequest.mobile;
      email = quoteRequest.email;
      address = quoteRequest.address;
      status;
    };
    quoteRequests.add(id, updatedQuoteRequest);
  };

  public shared ({ caller }) func addGalleryItem(imageUrl : Text, thumbnail : Text, caption : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can add gallery items");
    };

    let id = nextGalleryItemId;
    let newItem : GalleryItem = {
      id;
      imageUrl;
      thumbnail;
      caption;
    };

    galleryItems.add(id, newItem);
    nextGalleryItemId += 1;
  };

  public shared ({ caller }) func deleteGalleryItem(id : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete gallery items");
    };

    switch (galleryItems.get(id)) {
      case (null) { Runtime.trap("Gallery item not found") };
      case (?_) {
        galleryItems.remove(id);
      };
    };
  };

  public shared ({ caller }) func addReview(author : Text, rating : Nat, comment : Text) : async () {
    let id = nextReviewId;
    let newReview : Review = {
      id;
      author;
      rating;
      comment;
    };

    reviews.add(newReview);
    nextReviewId += 1;
  };

  public shared ({ caller }) func deleteReview(id : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete reviews");
    };

    let existingReview = reviews.find(func(r) { r.id == id }) != null;
    if (not existingReview) {
      Runtime.trap("Review not found");
    };

    let filteredReviews = reviews.filter(func(r) { r.id != id });
    reviews.clear();
    filteredReviews.forEach(func(r) { reviews.add(r) });
  };

  public shared ({ caller }) func uploadPreview(_blobId : BlobId, blob : Blob) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can upload previews");
    };
    let preview = blob;
    previewBlobs.add(preview);
  };

  public shared ({ caller }) func uploadFinal(_blobId : BlobId, blob : Blob) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can upload finals");
    };
    let final = blob;
    finalBlobs.add(final);
  };

  public query ({ caller }) func getAllPreviewBlobs() : async [Blob] {
    previewBlobs.toArray();
  };

  public query ({ caller }) func getAllFinalBlobs() : async [Blob] {
    finalBlobs.toArray();
  };
};
