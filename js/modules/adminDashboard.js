
function loadAdminDashboard() {
  $("#adminName").text(window.currentUser?.username || "Admin");
  $("#adminDashboard").removeClass("hidden");
  $("#ownerDashboard, #userDashboard").addClass("hidden");
  showSection("dashboard");
  loadAdminCategories();
}

// ✅ Load all users and owners
async function loadAdminUsers() {
  try {
    const res = await fetch(`${API_URL}/admin/users`);
    const data = await res.json();

    if (!res.ok) throw new Error(data.message);

    const users = data.users || [];
    let html = "";

    if (users.length === 0) {
      html = `<tr><td colspan="6" class="text-center text-muted">No users found</td></tr>`;
    } else {
      users.forEach((user, i) => {
        html += `
          <tr>
            <td>${i + 1}</td>
            <td>${user.username || "—"}</td>
            <td>${user.email || "—"}</td>
            <td><span class="badge bg-${user.role === 'owner' ? 'primary' : user.role === 'admin' ? 'success' : 'secondary'}">${user.role}</span></td>
            <td>${user.location || "—"}</td>
            <td>
              <button class="btn btn-sm btn-danger delete-user" data-id="${user._id}">
                <i class="bi bi-trash"></i>
              </button>
            </td>
          </tr>`;
      });
    }

    $("#adminUsersTableBody").html(html);
  } catch (err) {
    console.error("Error loading users:", err);
    $("#adminUsersTableBody").html(`<tr><td colspan="6" class="text-danger text-center">Failed to load users</td></tr>`);
  }
}

// ✅ Delete user
$(document).on("click", ".delete-user", async function () {
  const id = $(this).data("id");
  if (!confirm("Are you sure you want to delete this user?")) return;

  try {
    const res = await fetch(`${API_URL}/admin/user/${id}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);

    alert("User deleted successfully!");
    loadAdminUsers();
  } catch (err) {
    console.error("Delete user error:", err);
    alert("Failed to delete user: " + err.message);
  }
});

// ✅ Load all categories (with count)
async function loadAdminCategories() {
  try {
    const res = await fetch(`${API_URL}/admin/categories`);
    const data = await res.json();

    if (!res.ok) throw new Error(data.message || "Failed to load categories");

    const categories = data.categories || [];
    let html = "";

    if (categories.length === 0) {
      html = `<p class="text-center text-muted mt-4">No categories available yet.</p>`;
    } else {
      categories.forEach(cat => {
        html += `
          <div class="col-md-4 mb-4">
            <div class="card category-card">
              <div class="position-relative">
                <img src="${cat.image_url || 'placeholder.png'}" class="card-img-top category-image" alt="${cat.name}">
                <span class="location-badge">${cat.name}</span>
              </div>
              <div class="card-body">
                <h5>${cat.name}</h5>
                <p class="text-muted">${cat.count} place${cat.count !== 1 ? 's' : ''}</p>
                <button class="btn btn-sm btn-primary view-category" data-id="${cat._id}">View Places</button>
              </div>
            </div>
          </div>`;
      });
    }

    $("#adminCategoriesList").html(html);
    $("#adminPlacesList").addClass("hidden");
    $("#adminCategoriesList").removeClass("hidden");

  } catch (err) {
    console.error(err);
    $("#adminCategoriesList").html("<p class='text-danger'>Error loading categories</p>");
  }
}

// ✅ Load places by category
async function loadAdminPlacesByCategory(categoryId) {
  try {
    const res = await fetch(`${API_URL}/admin/places/${categoryId}`);
    const data = await res.json();

    if (!res.ok) throw new Error(data.message);

    const places = data.places || [];
    let html = "";

    if (places.length === 0) {
      html = `<div class='col-12 text-center mt-4 text-muted'>No places in this category.</div>`;
    } else {
      places.forEach(place => {
        html += `
          <div class="col-md-4 mb-4">
            <div class="card location-card">
              <img src="${place.image_url}" class="card-img-top" alt="${place.name}">
              <div class="card-body">
                <h5>${place.name}</h5>
                <p><strong>Owner:</strong> ${place.owner?.username || "Unknown"}</p>
                <p><i class="bi bi-geo-alt"></i> ${place.address}, ${place.location}</p>
                <p><strong>Price:</strong> ₹${place.price}</p>
                <button class="btn btn-sm btn-danger delete-place" data-id="${place._id}">Delete</button>
              </div>
            </div>
          </div>`;
      });
    }

    $("#adminPlacesList").html(html);
    $("#adminCategoriesList").addClass("hidden");
    $("#adminPlacesList").removeClass("hidden");

  } catch (err) {
    console.error("Error:", err);
    $("#adminPlacesList").html("<p class='text-danger'>Failed to load places</p>");
  }
}

// ✅ Submit form (Add All)
$(document).on("submit", "#addAllForm", async function (e) {
  e.preventDefault();

  const payload = {
  // Category & subcategory (strings)
  categoryName: $("#addAllCategoryName").val().trim(),
  subcategoryName: $("#addAllSubcategoryName").val().trim(),

  // Owner info
  ownerName: $("#addAllOwnerName").val().trim(),
  ownerEmail: $("#addAllOwnerEmail").val().trim(),
  ownerPhone: $("#addAllOwnerPhone").val().trim(),

  // Place info — names chosen to match backend: locationName/locationAddress/locationCity
  locationName: $("#addAllLocationName").val().trim(),
  locationAddress: $("#addAllLocationAddress").val().trim(),
  locationCity: $("#addAllLocationCity").val().trim(),

  // Extra fields you requested
  description: $("#addAllDescription").val().trim(),
  price: Number($("#addAllPrice").val() || 0),
  image_url: $("#addAllImageURL").val().trim()
};



  console.log(payload)
  try {
    const res = await fetch(`${API_URL}/admin/add-all`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await res.json();

    if (!res.ok) throw new Error(data.message);

    $("#addAllSuccess").removeClass("hidden");
    $("#addAllForm")[0].reset();

    setTimeout(() => {
      $("#addAllSuccess").addClass("hidden");
      $(".menu-item[data-section='places']").click();
      loadAdminCategories();
    }, 1500);

  } catch (err) {
    console.error("Add place error:", err);
    alert("Failed to add place: " + err.message);
  }
});

// ✅ Delete place
$(document).on("click", ".delete-place", async function () {
  const id = $(this).data("id");
  if (!confirm("Delete this place?")) return;

  try {
    const res = await fetch(`${API_URL}/admin/place/${id}`, { method: "DELETE" });
    if (res.ok) {
      alert("Place deleted successfully!");
      loadAdminCategories();
    }
  } catch (err) {
    console.error("Delete error:", err);
  }
});

// ✅ View category
$(document).on("click", ".view-category", function () {
  const categoryId = $(this).data("id");
  loadAdminPlacesByCategory(categoryId);
});

// ✅ Logout
$("#adminLogout, #adminLogoutMenu").click(() => logout());
