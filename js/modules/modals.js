
function showLocationDetailsModal(locationId) {
    const location = locations.find(loc => loc.id === locationId);
    
    if (location) {
        const owner = owners.find(o => o.id === location.ownerId);
        const category = categories.find(c => c.id === location.categoryId);
        const subcategory = subcategories.find(s => s.id === location.subcategoryId);
        
        $("#modalLocationName").text(location.name);
        $("#modalLocationCategory").text(category ? category.name : "Unknown");
        $("#modalLocationSubcategory").text(subcategory ? subcategory.name : "Unknown");
        $("#modalLocationOwner").text(owner ? owner.name : "Unknown");
        $("#modalLocationOwnerContact").text(owner ? `${owner.phone} | ${owner.email}` : "N/A");
        $("#modalLocationAddress").text(location.address);
        $("#modalLocationCity").text(location.city);
        
        // Display rating
        const rating = location.rating || 0;
        const ratingScore = rating.toFixed(1);
        const reviewCount = location.reviews || 0;
        
        let starsHtml = '';
        for (let i = 1; i <= 5; i++) {
            if (i <= Math.floor(rating)) {
                starsHtml += '<i class="bi bi-star-fill"></i>';
            } else if (i - rating < 1) {
                starsHtml += '<i class="bi bi-star-half"></i>';
            } else {
                starsHtml += '<i class="bi bi-star"></i>';
            }
        }
        
        $("#modalLocationRating").html(starsHtml);
        $("#modalLocationRatingScore").text(ratingScore + "/5");
        $("#modalLocationReviewCount").text(reviewCount + " " + (reviewCount === 1 ? "review" : "reviews"));
        
        selectedLocation = location;
        $("#bookingLocationId").val(locationId);
        
        const modal = new bootstrap.Modal(document.getElementById('locationDetailsModal'));
        modal.show();
    }
}

let selectedReviewBookingId = null;
let selectedReviewRating = 0;

$(document).ready(function() {
    // View location details
    $(document).on("click", ".view-location", function() {
        const locationId = $(this).data("id");
        showLocationDetailsModal(locationId);
    });
    
    // Book location button
    $("#bookLocationBtn").click(function() {
        const locationModal = bootstrap.Modal.getInstance(document.getElementById('locationDetailsModal'));
        if (locationModal) {
            locationModal.hide();
        }
        
        // Set minimum date to today
        const today = new Date();
        const minDate = today.toISOString().split('T')[0];
        
        $("#bookingDate").attr('min', minDate);
        $("#bookingDate").val('');
        $("#bookingTime").val('');
        $("#bookingDuration").val('1');
        $("#bookingNotes").val('');
        
        const bookingModal = new bootstrap.Modal(document.getElementById('bookingModal'));
        bookingModal.show();
    });
    
    // Confirm booking
    $("#confirmBookingBtn").click(function() {
        const locationId = $("#bookingLocationId").val();
        const date = $("#bookingDate").val();
        const time = $("#bookingTime").val();
        const duration = $("#bookingDuration").val();
        const notes = $("#bookingNotes").val();
        
        const newBooking = {
            id: bookings.length + 1,
            locationId: parseInt(locationId),
            userId: currentUser.id,
            date: date,
            time: time,
            duration: parseInt(duration),
            status: "pending",
            notes: notes
        };
        
        bookings.push(newBooking);
        
        const bookingModal = bootstrap.Modal.getInstance(document.getElementById('bookingModal'));
        bookingModal.hide();
        
        $("#bookingForm")[0].reset();
        alert("Booking request sent! The owner will review your request and confirm if available.");
    });
    
    // Add review button click
    $(document).on("click", ".add-review-btn", function() {
        selectedReviewBookingId = $(this).data("booking-id");
        const locationId = $(this).data("location-id");
        selectedReviewRating = 0;
        
        $("#reviewLocationId").val(locationId);
        $(".rating-star").removeClass("bi-star-fill").addClass("bi-star");
        $("#reviewTitle").val("");
        $("#reviewComment").val("");
        
        const reviewModal = new bootstrap.Modal(document.getElementById('reviewModal'));
        reviewModal.show();
    });
    
    // Rating star selection
    $(document).on("click", ".rating-star", function() {
        const rating = parseInt($(this).data("rating"));
        selectedReviewRating = rating;
        
        $(".rating-star").each(function(index) {
            if (index < rating) {
                $(this).removeClass("bi-star").addClass("bi-star-fill");
            } else {
                $(this).removeClass("bi-star-fill").addClass("bi-star");
            }
        });
    });
    
    // Submit review
    $("#submitReviewBtn").click(function() {
        const locationId = parseInt($("#reviewLocationId").val());
        const title = $("#reviewTitle").val();
        const comment = $("#reviewComment").val();
        
        if (selectedReviewRating === 0) {
            alert("Please select a rating.");
            return;
        }
        
        if (!title || !comment) {
            alert("Please fill in all fields.");
            return;
        }
        
        const newReview = {
            id: reviews.length + 1,
            bookingId: selectedReviewBookingId,
            locationId: locationId,
            userId: currentUser.id,
            rating: selectedReviewRating,
            title: title,
            comment: comment
        };
        
        reviews.push(newReview);
        
        const reviewModal = bootstrap.Modal.getInstance(document.getElementById('reviewModal'));
        reviewModal.hide();
        
        alert("Review submitted successfully!");
        loadUserPastBookings();
    });
});