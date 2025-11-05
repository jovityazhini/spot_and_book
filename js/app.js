const API_URL = "http://localhost:5000/api"; 
async function loginUser(email, password) {
  const res = await fetch('http://localhost:5000/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  const data = await res.json();
  return data;
}

// Example: get all places
async function loadPlaces() {
  const res = await fetch('http://localhost:5000/api/places');
  const data = await res.json();
  // render data in your HTML
}

// Main Application File - Core Functionality and Navigation
let currentUser = null; 


$(document).ready(function() {
    // Initialize home page
    showHomePage();
    
    // Section Management
    function showHomePage() {
        $("#homePage").removeClass("hidden");
        $("#authSection").addClass("hidden");
        $("#locationSection").addClass("hidden");
        $("#dashboardSection").addClass("hidden");
    }
    
    window.showAuthSection = function() {
        $("#homePage").addClass("hidden");
        $("#authSection").removeClass("hidden");
        $("#locationSection").addClass("hidden");
        $("#dashboardSection").addClass("hidden");
    };
    
    window.showSection = function(section) {
        $("#homePage").addClass("hidden");
        $("#authSection").addClass("hidden");
        $("#locationSection").addClass("hidden");
        $("#dashboardSection").addClass("hidden");
        
        if (section === "location") {
            $("#locationSection").removeClass("hidden");
        } else if (section === "dashboard") {
            $("#dashboardSection").removeClass("hidden");
        } else {
            showHomePage();
        }
    };
    
    // Menu Navigation for Dashboard
    $(".menu-item").click(function(e) {
        // Prevent default if it's a link
        e.preventDefault();
        
        const section = $(this).data("section");
        
        // Don't highlight logout items
        if (section !== "logout") {
            $(this).siblings().removeClass("active");
            $(this).addClass("active");
        }
        
        if (section === "logout") {
            logout();
        } 
        else if (section === "addPlace" && $("#ownerDashboard").is(":visible")) {
            
            $("#ownerBookingsSection").addClass("hidden");
            $("#ownerPlacesSection").addClass("hidden");
            $("#ownerAddSection").removeClass("hidden");
        }
        else if (section === "bookings" && $("#ownerDashboard").is(":visible")) {
            $("#ownerAddSection").addClass("hidden");
            $("#ownerPlacesSection").addClass("hidden");
            $("#ownerBookingsSection").removeClass("hidden");
            loadOwnerBookings();
        } 
        else if (section === "places" && $("#ownerDashboard").is(":visible")) {
            $("#ownerAddSection").addClass("hidden");
            $("#ownerBookingsSection").addClass("hidden");
            $("#ownerPlacesSection").removeClass("hidden");
            loadOwnerPlaces();
        } 
         else if (section === "places" && $("#adminDashboard").is(":visible")) {
            $("#adminAddAllSection").addClass("hidden");
            $("#adminUsersSection").addClass("hidden");
            $("#adminPlacesSection").removeClass("hidden");
            loadAdminCategories();
        } else if (section === "addall" && $("#adminDashboard").is(":visible")) {
            $("#adminPlacesSection").addClass("hidden");
            $("#adminUsersSection").addClass("hidden");
            $("#adminAddAllSection").removeClass("hidden");
        } else if (section === "places" && $("#userDashboard").is(":visible")) {
            $("#userPlacesSection").removeClass("hidden");
            $("#userBookSection").addClass("hidden");
            $("#userPastBookingsSection").addClass("hidden");
        } else if (section === "book" && $("#userDashboard").is(":visible")) {
            $("#userPlacesSection").addClass("hidden");
            $("#userBookSection").removeClass("hidden");
            $("#userPastBookingsSection").addClass("hidden");
        } else if (section === "past-bookings" && $("#userDashboard").is(":visible")) {
            $("#userPlacesSection").addClass("hidden");
            $("#userBookSection").addClass("hidden");
            $("#userPastBookingsSection").removeClass("hidden");
        }
        else if (section === "users") {
            $("#adminPlacesSection").addClass("hidden");
            $("#adminAddAllSection").addClass("hidden");
    $("#adminUsersSection").removeClass("hidden");
    loadAdminUsers(); // 👈 load users when this tab is clicked
  }
    });
    
    // Category Navigation
    $(document).on("click", ".view-category", function() {
        const categoryId = $(this).data("id");
        currentCategory = categoryId;
        
        if ($("#adminDashboard").is(":visible")) {
            loadAdminPlacesByCategory(categoryId);
        } else if ($("#userDashboard").is(":visible")) {
            loadUserPlacesByCategory(categoryId);
        }
    });
    
    // Go back to categories from places view
    $(document).on("click", ".menu-item[data-section='places']", function() {
        if ($("#adminDashboard").is(":visible")) {
            if (!$("#adminCategoriesList").hasClass("hidden")) {
                loadAdminCategories();
            } else {
                loadAdminCategories();
            }
        } else if ($("#userDashboard").is(":visible")) {
            if (!$("#userCategoriesList").hasClass("hidden")) {
                loadUserCategories();
            } else {
                loadUserCategories();
            }
        }
    });
    
    // Logout function
    window.logout = function() {
        currentUser = null;
        showHomePage();
        $(".user-only").removeClass("show");
        
        // Reset all forms
        $("#loginForm")[0].reset();
        $("#signupForm")[0].reset();
        $("#loginAlert").addClass("hidden");
        $(".validation-error").text("");
        $(".form-control").css("border-color", "#e2e8f0").css("border-width", "1px");
    };
});