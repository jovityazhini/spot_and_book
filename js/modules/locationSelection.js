// Location Selection Module (MongoDB + Node.js Version)

$(document).ready(function () {

  // 🔹 Confirm Location (Save to User Profile)
  $("#confirmLocation").click(async function () {
  const location = $("#locationInput").val()?.trim();

  if (!location) {
    alert("Please enter a location.");
    return;
  }

  if (!window.currentUser || !window.currentUser._id) {
    alert("User not logged in.");
    return;
  }

  try {
    const res = await fetch(`${API_URL}/users/update-location`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ location,id:window.currentUser._id }),
    });

    // ✅ Safely handle both JSON and non-JSON responses
    let data;
    try {
      data = await res.json();
    } catch {
      data = null; // backend didn’t return JSON
    }

    if (!res.ok) {
      const msg = data?.message || "Failed to update location.";
      alert(msg);
      console.error("Error updating location:", msg);
      return;
    }

    // ✅ Update current user locally
    if (data?.user) {
      window.currentUser = data.user;
    } else {
      window.currentUser.location = location;
    }

    alert("Location updated successfully!");
    loadUserDashboard();

  } catch (err) {
    console.error("Network error:", err);
    alert("Could not connect to server. Please try again.");
  }
});


  // 🔹 Location suggestion selection
  $(document).on("click", ".location-suggestion", function () {
    const city = $(this).data("city");
    $("#locationInput").val(city);
    $("#locationSuggestions").html("");
  });

  // 🔹 User location input suggestions
  $("#userLocationInput").on("input", function () {
    const input = $(this).val().toLowerCase();
    const suggestions = ["Madurai", "Chennai", "Coimbatore", "Viruthunagar"];
    const filtered = suggestions.filter((city) =>
      city.toLowerCase().includes(input)
    );

    let html = "";
    filtered.forEach((city) => {
      html += `<div class="location-suggestion" data-city="${city}">${city}</div>`;
    });

    $("#userLocationSuggestions").html(html);
  });

  // 🔹 User location suggestion selection
  $(document).on("click", "#userLocationSuggestions .location-suggestion", function () {
    const city = $(this).data("city");
    $("#userLocationInput").val(city);
    $("#userLocationSuggestions").html("");
  });

  // 🔹 Find places for user (based on location)
  $("#findUserPlaces").click(async function () {
    const location = $("#userLocationInput").val();

          loadUserPlaces(location);
  });
});
