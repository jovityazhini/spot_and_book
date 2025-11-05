
// ===============================
// Load User Dashboard
// ===============================
async function loadUserDashboard() {
 
  const user = window.currentUser;
  $("#userName").text(user.username);
  $("#userLocation").text(user.location || "Not Set");

  if (!user.location) {
    $("#userCategoriesList").html(`<p class="text-center text-muted mt-4">Please set your location to see available places.</p>`);
    return;
  }

  await loadUserPlaces(user.location);
  await loadUserBookings(user._id);

   $("#adminDashboard").addClass("hidden");
  $("#ownerDashboard").addClass("hidden");
  $("#userDashboard").removeClass("hidden");
  showSection("dashboard");

}

// ===============================
// Fetch Places by Location
// ===============================
async function loadUserPlaces(location) {
  try {
    const res = await fetch(`${API_URL}/places?location=${encodeURIComponent(location)}`);
    const data = await res.json();

    if (!data.success) {
      console.error("Failed to load places:", data.message);
      return;
    }

    const places = data.places;
    renderPlacesList(places);
  } catch (err) {
    console.error("Error loading places:", err);
  }
}
function renderStars(rating) {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5;
  let starsHtml = "";

  for (let i = 0; i < fullStars; i++) starsHtml += `<i class="bi bi-star-fill text-warning"></i>`;
  if (halfStar) starsHtml += `<i class="bi bi-star-half text-warning"></i>`;
  for (let i = fullStars + (halfStar ? 1 : 0); i < 5; i++) starsHtml += `<i class="bi bi-star text-warning"></i>`;

  return starsHtml;
}


// ===============================
// Render Places
// ===============================
function renderPlacesList(places) {
  if (!places || places.length === 0) {
    $("#userBookPlacesList").html(`<p class="text-center text-muted mt-4">No places found in your location.</p>`);
    return;
  }

  let html = "";
  places.forEach(place => {
    const rating = place.avgRating || 0;
    const stars = renderStars(rating); // ⭐ helper function

    html += `
      <div class="col-md-4 mb-4">
        <div class="card place-card shadow-sm h-100 border-0 rounded-4 overflow-hidden">
          <div class="position-relative">
            <img src="${place.image_url || 'placeholder.png'}" class="card-img-top" alt="${place.name}" style="height: 200px; object-fit: cover;">
            <span class="badge bg-primary position-absolute top-0 end-0 m-2">${place.category?.name || 'Category'}</span>
          </div>
          <div class="card-body d-flex flex-column justify-content-between">
            <div>
              <h5 class="card-title fw-semibold mb-2">${place.name}</h5>
              <div class="mb-2">${stars} <small class="text-muted">(${rating.toFixed(1)})</small></div>
              <p class="text-muted small mb-1"><i class="bi bi-geo-alt"></i> ${place.location || 'Unknown Location'}</p>
              <p class="text-muted small mb-1"><i class="bi bi-building"></i> ${place.subcategory?.name || 'No Subcategory'}</p>
              <p class="text-muted small mb-1"><i class="bi bi-person"></i> ${place.owner?.username || 'Owner Unavailable'}</p>
              <p class="text-muted small mb-2"><i class="bi bi-telephone"></i> ${place.owner?.mobile || 'Not Provided'}</p>
              <p class="small text-secondary">${place.description || 'No description available.'}</p>
            </div>

            <div class="mt-3">
              <div class="d-flex justify-content-between align-items-center mb-2">
                <span class="fw-bold fs-6 text-success">₹${place.price || 'N/A'}</span>
                <span class="badge ${place.available ? 'bg-success' : 'bg-danger'}">
                  ${place.available ? 'Available' : 'Unavailable'}
                </span>
              </div>
              <button class="btn btn-primary btn-sm w-100 book-place-btn" data-id="${place._id}">
                <i class="bi bi-calendar-check"></i> Book Now
              </button>
            </div>
          </div>
        </div>
      </div>`;
  });

  $("#userBookPlacesList").html(html);

  $(".book-place-btn").click(async function () {
    const placeId = $(this).data("id");
    await bookPlace(placeId);
  });
}


// ===============================
// Book a Place
// ===============================
async function bookPlace(placeId) {
  $("#bookingPlaceId").val(placeId);
  const modal = new bootstrap.Modal(document.getElementById("bookingModal"));
  modal.show();
}

$(document).on("submit", "#bookingForm", async function (e) {
  e.preventDefault();

  const user = window.currentUser;
  const placeId = $("#bookingPlaceId").val();
  const date = $("#bookingDate").val();
  const time = $("#bookingTime").val();
  const hours = $("#bookingHours").val();
  const special = $("#bookingSpecial").val();

  if (!date || !time || !hours) {
    alert("Please fill all required fields.");
    return;
  }

  try {
    // Step 1️⃣ — Get the place details for price (to send payment amount)
    const placeRes = await fetch(`${API_URL}/places/${placeId}`);
    const placeData = await placeRes.json();
    if (!placeData.success) {
      alert("Failed to fetch place details for payment!");
      return;
    }
    const amount = placeData.place.price || 500; // fallback ₹500

    // Step 2️⃣ — Create Razorpay order from backend
    const orderRes = await fetch(`${API_URL}/payments/create-order`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount }),
    });

    const { success, order } = await orderRes.json();
    if (!success || !order) {
      alert("Failed to create payment order!");
      return;
    }

    // Step 3️⃣ — Open Razorpay payment popup
    const options = {
      key: "rzp_test_RKHeNrZcTadjZ5", // replace with your Razorpay test key
      amount: order.amount,
      currency: order.currency,
      name: "Spot & Book",
      description: "Booking Payment",
      order_id: order.id,
      prefill: {
        name: user.username,
        email: user.email,
        contact: user.mobile || "9999999999",
      },
      theme: { color: "#2f67f6" },

      handler: async function (response) {
        // Step 4️⃣ — On payment success, create booking entry
        try {
          const bookingRes = await fetch(`${API_URL}/bookings`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              userId: user._id,
              placeId,
              date,
              time,
              hours,
              specialRequirements: special,
              paymentId: response.razorpay_payment_id,
            }),
          });

          const bookingData = await bookingRes.json();
          if (bookingData.success) {
            alert("✅ Payment successful! Booking confirmed.");
            const modal = bootstrap.Modal.getInstance(document.getElementById("bookingModal"));
            modal.hide();
            loadUserBookings(user._id);
          } else {
            alert("Payment succeeded but booking failed!");
          }
        } catch (err) {
          console.error("Booking save error:", err);
          alert("Error saving booking after payment!");
        }
      },
    };

    const rzp = new Razorpay(options);
    rzp.open();

  } catch (err) {
    console.error("Booking error:", err);
    alert("Something went wrong. Please try again.");
  }
});


// ===============================
// Fetch User Bookings
// ===============================
async function loadUserBookings(userId) {
  try {
    const res = await fetch(`${API_URL}/bookings/user/${userId}`);
    const data = await res.json();

    if (!data.success) {
      console.error("Error fetching bookings:", data.message);
      return;
    }

    const pending = data.bookings.filter(b => b.status === "Pending");
    const past = data.bookings.filter(b => b.status !== "Pending");

    renderBookings("#userPendingBookingsList", pending, "Pending");
    renderBookings("#userPastBookingsList", past, "Completed");
  } catch (err) {
    console.error("Error loading bookings:", err);
  }
}

// ===============================
// Render Booking Lists
// ===============================
function renderBookings(containerId, bookings, status) {
  if (!bookings || bookings.length === 0) {
    $(containerId).html(`<p class="text-center text-muted mt-4">No ${status.toLowerCase()} bookings.</p>`);
    return;
  }

  let html = "";
  bookings.forEach(b => {
    html += `
    <div class="booking-item border p-3 mb-3 rounded-4 shadow-sm bg-white">
      <div class="d-flex align-items-start">
        <img src="${b.place?.image_url || 'placeholder.png'}" 
             alt="${b.place?.name || 'Place'}" 
             class="rounded me-3" 
             style="width: 80px; height: 80px; object-fit: cover;">
        
        <div class="flex-grow-1">
          <h5 class="fw-semibold mb-1">${b.place?.name || "Unknown Place"}</h5>
          <p class="mb-1 text-muted small">
            <i class="bi bi-geo-alt"></i> ${b.place?.address || "No Address"} <br>
            <i class="bi bi-tag"></i> ${b.place?.category?.name || "N/A"} - ${b.place?.subcategory?.name || ""}
          </p>
          <p class="mb-1 text-muted small">
            <i class="bi bi-currency-rupee"></i> ${b.place?.price || "N/A"} <br>
            <i class="bi bi-calendar-event"></i> ${new Date(b.createdAt).toLocaleDateString()}
          </p>
        </div>

        <span class="badge ${b.status === "Pending" ? "bg-warning text-dark" : "bg-success"} ms-2 mt-2">
          ${b.status}
        </span>
      </div>

      ${b.status !== "Pending" ? `
        <div class="mt-2">
          ${b.rating > 0 
            ? `<p class="text-warning mb-1"><i class="bi bi-star-fill"></i> You rated: ${b.rating}/5</p>
               <p class="text-muted small mb-0">${b.review || "No review text"}</p>`
            : `<button class="btn btn-outline-primary btn-sm mt-2 write-review-btn" data-id="${b._id}">
                 <i class="bi bi-star"></i> Write Review
               </button>`}
        </div>
      ` : ""}
    </div>`;
  });

  $(containerId).html(html);
}

$(document).on("submit", "#reviewForm", async function (e) {
  e.preventDefault();

  const bookingId = $("#reviewBookingId").val();
  const rating = $("#rating").val();
  const review = $("#reviewText").val();

  try {
    const res = await fetch(`${API_URL}/bookings/${bookingId}/review`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ rating, review }),
    });

    const data = await res.json();
    if (data.success) {
      alert("Thanks for your feedback!");
      const modal = bootstrap.Modal.getInstance(document.getElementById("reviewModal"));
      modal.hide();
      loadUserBookings(window.currentUser._id);
    } else {
      alert("Error: " + data.message);
    }
  } catch (err) {
    console.error("Review error:", err);
  }
});

$(document).on("click", ".write-review-btn", function (e) {
  e.preventDefault()
  const bookingId = $(this).data("id");
  $("#reviewBookingId").val(bookingId);
  const modal = new bootstrap.Modal(document.getElementById("reviewModal"));
  modal.show();
});


// ===============================
// Logout
// ===============================
$(document).ready(() => {
  $("#userLogout, #userLogoutMenu").click(() => logout());

});
