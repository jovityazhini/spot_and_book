// ================================
// Owner Dashboard Module
// ================================

async function loadOwnerDashboard() {
  if (!window.currentUser) {
    alert("You must be logged in!");
    return;
  }

  $("#ownerName").text(window.currentUser.username);
  $("#adminDashboard").addClass("hidden");
  $("#ownerDashboard").removeClass("hidden");
  $("#userDashboard").addClass("hidden");
  showSection("dashboard");

  await loadOwnerPlaces();
  await loadOwnerBookings();
  updatePendingBookingsCount();
}


// ================================
// Load Owner Places
// ================================
async function loadOwnerPlaces() {
  try {
    const res = await fetch(`${API_URL}/owner/places/${window.currentUser._id}`);
    const body = await res.json();
    const places = body.data 
    if (!Array.isArray(places)) {
      console.error("Invalid response:", places);
      return;
    }

    let html = "";

    if (places.length === 0) {
      html = `<p class="text-muted text-center mt-3">No places found for this owner.</p>`;
    } else {
      places.forEach((place) => {
        html += `
          <div class="col-md-4 mb-4">
            <div class="card place-card shadow-sm">
              <img src="${place.image_url || "placeholder.png"}" class="card-img-top" alt="${place.name}">
              <div class="card-body">
                <h5 class="card-title">${place.name}</h5>
                <p class="text-muted mb-1">${place.category?.name || ""} - ${place.subcategory?.name || ""}</p>
                <p class="card-text">${place.address || ""}</p>
                <p class="fw-bold text-success mb-2">Price: ₹${place.price || 0}</p>
                <p><small>Capacity: ${place.capacity || "N/A"}</small></p>
                <span class="text-warning">
  ⭐ ${place.avgRating || 0} (${place.reviewCount || 0} reviews)
</span>

              </div>
            </div>
          </div>
        `;
      });
    }

    $("#ownerPlacesList").html(html);
  } catch (err) {
    console.error("Error loading owner places:", err);
  }
}

// ================================
// Load Owner Bookings
// ================================
async function loadOwnerBookings() {
  try {
    const res = await fetch(`${API_URL}/owner/bookings/${window.currentUser._id}`);
    const body= await res.json();
    const bookings = body.data
    if (!Array.isArray(bookings)) {
      console.error("Invalid bookings response:", bookings);
      return;
    }

    let html = "";

    if (bookings.length === 0) {
      html = `<p class="text-muted text-center mt-3">No bookings found for your places.</p>`;
    } else {
      bookings.forEach((b) => {
        const statusClass =
          b.status === "Pending"
            ? "bg-warning text-dark"
            : b.status === "Confirmed"
            ? "bg-success"
            : "bg-danger";

        html += `
          <div class="booking-item border p-3 mb-3 rounded shadow-sm">
            <h5>${b.place?.name || "Unknown Place"}</h5>
            <p class="mb-1">${b.place?.address || ""}</p>
            <p>Booked by: ${b.user?.username || "Unknown User"}</p>
            <span class="badge ${statusClass}">${b.status}</span>
            ${
      b.rating > 0
        ? `
        <div class="mt-3 d-flex align-items-center">
          <strong class="me-2 text-dark">Rating:</strong>
          <div>
            ${'<i class="bi bi-star-fill text-warning me-1"></i>'.repeat(b.rating)}
            ${'<i class="bi bi-star text-muted me-1"></i>'.repeat(5 - b.rating)}
            <span class="ms-1 fw-semibold">${b.rating}/5</span>
          </div>
        </div>
        `
        : ""
    }

    <!-- 💬 Review -->
    ${
      b.review !=""
        ? `
        <div class="mt-2 p-2 bg-light rounded border-start border-3 border-primary">
          <p class="mb-0 text-secondary fst-italic">
            <i class="bi bi-chat-quote text-primary me-1"></i> ${b.review}
          </p>
        </div>
        `
        : ""
    }

            ${
              b.status === "Pending"
                ? `
              <div class="mt-2">
                <button class="btn btn-success btn-sm accept-booking" data-id="${b._id}">Accept</button>
                <button class="btn btn-danger btn-sm reject-booking" data-id="${b._id}">Reject</button>
              </div>`
                : ""
            }
          </div>
        `;
      });
    }

    $("#ownerBookingsList").html(html);
  } catch (err) {
    console.error("Error loading owner bookings:", err);
  }
}

// ================================
// Update Pending Bookings Count
// ================================
function updatePendingBookingsCount() {
  const count = $(".booking-item .badge.bg-warning").length;
  $("#pendingBookingsCount").text(count);
}

// ================================
// Handle Booking Actions (Accept / Reject)
// ================================
$(document).on("click", ".accept-booking, .reject-booking", async function () {
  const bookingId = $(this).data("id");
  const newStatus = $(this).hasClass("accept-booking") ? "Confirmed" : "Rejected";

  try {
    const res = await fetch(`${API_URL}/bookings/${bookingId}/status`, {
  method: "PUT",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ status: newStatus }),
});


    if (res.ok) {
      alert(`Booking ${newStatus.toLowerCase()} successfully`);
      await loadOwnerBookings();
      updatePendingBookingsCount();
    } else {
      const data = await res.json();
      alert(`Error updating booking: ${data.error || "Unknown error"}`);
    }
  } catch (err) {
    console.error("Error updating booking:", err);
  }
});

$(document).on("submit", "#owneraddAllForm", async function (e) {
  e.preventDefault();

  const payload = {
  // Category & subcategory (strings)
  categoryName: $("#owneraddAllCategoryName").val().trim(),
  subcategoryName: $("#owneraddAllSubcategoryName").val().trim(),

  ownerEmail: window.currentUser.email,

  // Place info — names chosen to match backend: locationName/locationAddress/locationCity
  locationName: $("#owneraddAllLocationName").val().trim(),
  locationAddress: $("#owneraddAllLocationAddress").val().trim(),
  locationCity: $("#owneraddAllLocationCity").val().trim(),

  // Extra fields you requested
  description: $("#owneraddAllDescription").val().trim(),
  price: Number($("#owneraddAllPrice").val() || 0),
  image_url: $("#owneraddAllImageURL").val().trim()
};



  console.log(payload)
  try {
    const res = await fetch(`${API_URL}/owner/add-place`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await res.json();

    if (!res.ok) throw new Error(data.message);

    $("#owneraddAllSuccess").removeClass("hidden");
    $("#owneraddAllForm")[0].reset();

    setTimeout(() => {
      $("#owneraddAllSuccess").addClass("hidden");
      $(".menu-item[data-section='addPlace']").click();
      loadAdminCategories();
    }, 1500);

  } catch (err) {
    console.error("Add place error:", err);
    alert("Failed to add place: " + err.message);
  }
});

// ================================
// Logout
// ================================
$("#ownerLogout, #ownerLogoutMenu").click(function () {
  logout();
});
