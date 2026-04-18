const flowData = [
  {
    tag: "Step 1",
    title: "Create Your Profile",
    description:
      "Register as a donor or recipient. Provide your blood type and health details to join our verified network.",
    bullets: ["Donor or recipient registration", "Blood type and health details", "Verified network access"]
  },
  {
    tag: "Step 2",
    title: "Smart Queue Entry",
    description:
      "Submit a blood request or availability. Our Multilevel Queue instantly prioritizes urgent and rare cases.",
    bullets: ["Submit request or availability", "Multilevel Queue priority", "Urgent and rare cases first"]
  },
  {
    tag: "Step 3",
    title: "Automated Matching",
    description:
      "The Rule-Based Algorithm verifies ABO/Rh compatibility and notifies the best-matched donor instantly.",
    bullets: ["ABO/Rh compatibility", "Best-matched donor alert", "Instant notification"]
  }
];

const roleData = {
  user: {
    title: "User Journey",
    summary: "Creates blood request, tracks approval, and sees donor status updates.",
    chips: ["Create Request", "Track Status", "Receive Confirmation"]
  },
  hospital: {
    title: "Hospital Admin Journey",
    summary: "Reviews requests, sets urgency, notifies donors, and monitors donation queues.",
    chips: ["Validate Request", "Adjust Priority", "Manage Capacity"]
  },
  donor: {
    title: "Donor Journey",
    summary: "Receives invitation, accepts request, and schedules donation at available time slots.",
    chips: ["Get Alert", "Accept or Decline", "Schedule Donation"]
  }
};

const flowSteps = document.querySelectorAll(".flow-step");
const panelTag = document.querySelector(".panel-tag");
const panelTitle = document.getElementById("panelTitle");
const panelDescription = document.getElementById("panelDescription");
const panelBullets = document.getElementById("panelBullets");

const roleTabs = document.querySelectorAll(".role-tab");
const roleTitle = document.getElementById("roleTitle");
const roleSummary = document.getElementById("roleSummary");
const roleChips = document.getElementById("roleChips");

const layoutNavButtons = document.querySelectorAll(".layout-btn");
const layoutTitle = document.getElementById("layoutTitle");
const layoutDescription = document.getElementById("layoutDescription");
const layoutMockStage = document.getElementById("layoutMockStage");

function buildUserSidebar(activeKey = "dashboard", unreadCount = 2) {
  const isActive = (key) => (activeKey === key ? "active" : "");

  return `
    <aside class="sidebar-modern d-flex flex-column" id="mainSidebar">
      <div class="p-4 pb-0">
        <div class="text-center mb-4">
          <div class="brand-logo-placeholder mb-2">InstaDugo</div>
          <h4 class="fw-bold text-black-800 mb-0">Hello, User!</h4>
          <small class="fw-bold text-black-50">InstaDugo System</small>
        </div>
      </div>

      <div class="sidebar-nav-container flex-grow-1 px-4 py-2 d-flex flex-column" style="overflow-y: auto;">
        <nav class="nav flex-column gap-3 mb-4">
          <a href="#" class="nav-link d-flex align-items-center ${isActive("dashboard")}"><i class="bi bi-grid-1x2-fill me-2"></i> Dashboard</a>
          <a href="#" class="nav-link d-flex align-items-center ${isActive("invitations")}"><i class="bi bi-envelope-fill me-2"></i> Invitations</a>
          <a href="#" class="nav-link d-flex align-items-center ${isActive("requests")}"><i class="bi bi-droplet-fill me-2"></i> Request Blood</a>
          <a href="#" class="nav-link d-flex align-items-center ${isActive("schedule")}"><i class="bi bi-heart-pulse-fill me-2"></i> Donate / Schedule</a>
          <a href="#" class="nav-link d-flex justify-content-between align-items-center">
            <span><i class="bi bi-bell-fill me-2"></i> Notifications</span>
            <span class="badge bg-danger rounded-pill">${unreadCount}</span>
          </a>
          <hr class="my-2">
          <a href="#" class="nav-link d-flex align-items-center ${isActive("profile")}"><i class="bi bi-person-circle me-2"></i> My Profile</a>
        </nav>

        <div class="mt-auto pt-4 pb-4 sidebar-footer">
          <button class="btn btn-outline-danger w-100 d-flex align-items-center justify-content-center gap-2 py-2" type="button">
            <i class="bi bi-box-arrow-right"></i>
            <span class="fw-bold">Logout</span>
          </button>
        </div>
      </div>
    </aside>
  `;
}

function buildHospitalSidebar(activeKey = "dashboard") {
  const isActive = (key) => (activeKey === key ? "active" : "");

  return `
    <aside class="sidebar-modern d-flex flex-column" id="adminSidebar">
      <div class="p-4 pb-0">
        <div class="text-center mb-4">
          <div class="brand-logo-placeholder mb-2">InstaDugo</div>
          <h4 class="fw-bold text-black-800 mb-0">Hospital Admin</h4>
          <small class="fw-bold text-black-50">InstaDugo System</small>
        </div>
      </div>

      <div class="sidebar-nav-container flex-grow-1 px-4 py-2 d-flex flex-column" style="overflow-y: auto;">
        <nav class="nav flex-column gap-3 mb-4">
          <a href="#" class="nav-link d-flex align-items-center ${isActive("dashboard")}"><i class="bi bi-speedometer2 me-2"></i> Dashboard</a>
          <a href="#" class="nav-link d-flex align-items-center ${isActive("requests")}"><i class="bi bi-droplet-fill me-2"></i> Blood Requests</a>
          <a href="#" class="nav-link d-flex align-items-center ${isActive("donations")}"><i class="bi bi-heart-pulse-fill me-2"></i> Donations</a>
          <a href="#" class="nav-link d-flex align-items-center ${isActive("manageusers")}"><i class="bi bi-people me-2"></i> Manage Users</a>
          <a href="#" class="nav-link d-flex align-items-center ${isActive("reports")}"><i class="bi bi-clipboard-data me-2"></i> Reports</a>
          <hr class="my-2">
          <a href="#" class="nav-link d-flex align-items-center ${isActive("profile")}"><i class="bi bi-person-circle me-2"></i> Profile</a>
        </nav>

        <div class="mt-auto pt-4 pb-4 sidebar-footer">
          <button class="btn btn-outline-danger w-100 d-flex align-items-center justify-content-center gap-2 py-2" type="button">
            <i class="bi bi-box-arrow-right"></i>
            <span class="fw-bold">Logout</span>
          </button>
        </div>
      </div>
    </aside>
  `;
}

function wrapDashboardShell(sidebarHtml, bodyHtml) {
  return `
    <div class="dashboard-preview-shell">
      ${sidebarHtml}
      <main class="content-area">
        ${bodyHtml}
      </main>
    </div>
  `;
}
const layoutPages = {
  login: {
    title: "Login Screen",
    description: "Replicates the centered login card with the same header, form, and footer links as the real site.",
    html: `
      <div class="container d-flex align-items-center justify-content-center min-vh-100">
        <div class="row justify-content-center w-100">
          <div class="col-lg-6">
            <div class="glass-card shadow-lg p-4 p-md-5">
              <div class="text-center mb-4">
                <h3 class="fw-bold mb-1">Login to InstaDugo</h3>
                <p class="small text-muted mb-0">Access your donor account and manage your donations</p>
              </div>
              <div class="card-body p-0">
                <div class="row g-3">
                  <div class="col-12">
                    <label class="form-label fw-semibold">Email Address</label>
                    <input class="form-control" value="user@example.com" readonly />
                  </div>
                  <div class="col-12">
                    <label class="form-label fw-semibold">Password</label>
                    <div class="input-group">
                      <input class="form-control" value="********" readonly />
                      <button class="btn btn-outline-secondary" type="button"><i class="bi bi-eye"></i></button>
                    </div>
                  </div>
                  <div class="col-12 d-flex justify-content-between align-items-center">
                    <div class="form-check"><input class="form-check-input" type="checkbox" checked /><label class="form-check-label">Remember Me</label></div>
                    <span class="small text-danger">Forgot Your Password?</span>
                  </div>
                  <div class="col-12 mt-3"><button class="btn btn-danger w-100 py-2 fw-bold shadow-sm">Login</button></div>
                  <div class="col-12 mt-3 text-center"><p class="small text-muted mb-0">Don’t have an account? <button class="btn btn-link p-0 align-baseline text-danger fw-bold text-decoration-none" type="button">Register Now</button></p></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  },
  register: {
    title: "Register Screen",
    description: "Matches the official donor registration card with the same form order and confirmation controls.",
    html: `
      <div class="container py-5">
        <div class="row justify-content-center">
          <div class="col-lg-7">
            <div class="glass-card shadow-lg p-4 p-md-5">
              <div class="card-header">
                <h3 class="fw-bold mb-1">Blood Donor Registration</h3>
                <p class="small mb-0">Your contribution can save up to three lives.</p>
              </div>
              <div class="card-body mt-4">
                <div class="row g-3">
                  <div class="col-12"><label class="form-label">Full Name</label><input class="form-control" value="Juan Dela Cruz" readonly /></div>
                  <div class="col-12"><label class="form-label">Email Address</label><input class="form-control" value="juan@email.com" readonly /></div>
                  <div class="col-md-6 mb-3"><label class="form-label">Password</label><div class="input-group"><input class="form-control" value="********" readonly /><button class="btn btn-outline-secondary" type="button"><i class="bi bi-eye"></i></button></div></div>
                  <div class="col-md-6 mb-3"><label class="form-label">Confirm Password</label><div class="input-group"><input class="form-control" value="********" readonly /><button class="btn btn-outline-secondary" type="button"><i class="bi bi-eye"></i></button></div></div>
                  <div class="col-md-8"><label class="form-label">Contact Number</label><div class="input-group"><span class="input-group-text bg-light">+63</span><input class="form-control" value="9123456789" readonly /></div></div>
                  <div class="col-md-4"><label class="form-label">Age</label><input class="form-control" value="21" readonly /></div>
                  <div class="col-md-6"><label class="form-label">Sex</label><div class="d-flex gap-3 pt-2"><span class="badge-mock badge-info-mock">Male</span><span class="badge-mock">Female</span></div></div>
                  <div class="col-md-6"><label class="form-label">Blood Type</label><select class="form-select"><option selected>O+</option></select></div>
                  <div class="col-12"><label class="form-label">Address (City/Barangay)</label><textarea class="form-control" rows="2" readonly>Cavite City</textarea></div>
                  <div class="col-12 mt-4"><button class="btn btn-danger w-100 py-3 fw-bold shadow-sm">Register</button><div class="col-12 mt-3"><div class="form-check"><input class="form-check-input" type="checkbox" checked /><label class="form-check-label small text-muted">I agree that my information will be used solely for blood donation scheduling and compatibility matching in accordance with data privacy regulations.</label></div></div></div>
                  <div class="col-12 mt-3 text-center"><p class="small text-muted mb-0">Already have an account? <button class="btn btn-link p-0 align-baseline text-danger fw-bold text-decoration-none" type="button">Login here</button></p></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  },
  userDashboard: {
    title: "User Dashboard",
    description: "Matches the actual user dashboard sections: action header, donors table, invitations, requests, donations, and profile cards.",
    html: `
      ${wrapDashboardShell(
        buildUserSidebar("dashboard", 2),
        `
      <div class="container py-4">
        <div class="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-4">
          <div>
            <h3 class="fw-bold mb-0 text-uppercase tracking-wide">Dashboard</h3>
            <p class="text-muted small"> Monday, 14 April 2026</p>
          </div>
          <div class="d-flex gap-2 w-100" style="max-width: 400px;">
            <button class="btn btn-danger rounded-pill shadow-sm d-flex flex-fill align-items-center justify-content-center py-2 px-3" type="button"><i class="bi bi-droplet-half fs-5 me-2"></i><span>Request</span></button>
            <button class="btn btn-dark rounded-pill shadow-sm d-flex flex-fill align-items-center justify-content-center py-2 px-3" type="button"><i class="bi bi-heart-pulse-fill me-2"></i><span>Schedule</span></button>
          </div>
        </div>
        <div class="row g-4">
          <div class="col-lg-8">
            <div class="glass-card mb-4 border-0 shadow-sm">
              <div class="d-flex justify-content-between align-items-center mb-3"><h5 class="fw-bold mb-0">System-Recommended Compatible Donors</h5><button class="badge rounded-pill bg-light text-dark border" type="button">Matching Blood Type: O+</button></div>
              <div class="table-responsive">
                <table class="table table-hover align-middle">
                  <thead class="table-light"><tr><th>Donor ID</th><th>Blood Type</th><th>Availability</th><th class="text-end">Action</th></tr></thead>
                  <tbody><tr><td class="fw-semibold"><span class="text-muted">#</span>O+-0012</td><td><span class="text-danger fw-bold">O+</span></td><td><span class="badge rounded-pill bg-success-subtle text-success">Available</span></td><td class="text-end"><button class="btn btn-sm btn-outline-danger rounded-pill px-3" type="button">Send Request</button></td></tr></tbody>
                </table>
              </div>
            </div>
            <div class="glass-card border-0 shadow-sm" id="invitations-section">
              <ul class="nav nav-pills mb-3" id="pills-tab" role="tablist"><li class="nav-item"><button class="nav-link active rounded-pill btn-sm me-2 d-flex align-items-center gap-2">Invitations</button></li><li class="nav-item"><button class="nav-link rounded-pill btn-sm me-2 d-flex align-items-center gap-2">My Requests</button></li><li class="nav-item"><button class="nav-link rounded-pill btn-sm d-flex align-items-center gap-2">My Donations</button></li></ul>
              <div class="tab-content"><div class="tab-pane fade show active"><div class="table-responsive"><table class="table table-hover align-middle"><thead class="table-light"><tr><th>Date</th><th>Requester & Hospital</th><th>Urgency</th><th>Status</th><th class="text-end">Action</th></tr></thead><tbody><tr><td class="small text-muted">Apr 14, 2026</td><td><div class="fw-bold">John Carlo M Sanchez</div><div class="small text-muted"><i class="bi bi-geo-alt"></i> EAC Cavite</div></td><td><span class="badge bg-danger text-uppercase" style="font-size: .65rem;">Emergency</span></td><td><span class="badge rounded-pill bg-warning-subtle text-warning text-uppercase" style="font-size: .7rem;">pending</span></td><td class="text-end"><div class="d-flex gap-2 justify-content-end"><button class="btn btn-sm btn-outline-dark rounded-pill px-3">View</button><button class="btn btn-sm btn-success rounded-pill px-3">Accept</button><button class="btn btn-sm btn-outline-secondary rounded-pill px-3">Decline</button></div></td></tr></tbody></table></div></div></div>
            </div>
          </div>
          <div class="col-lg-4">
            <div class="glass-card profile-status-card profile-card-red text-center mb-4 border-0 shadow-sm pt-4">
              <div class="profile-avatar bg-white text-danger rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3 shadow" style="width:80px;height:80px; font-size: 1.5rem;">J</div>
              <h5 class="mb-0 fw-bold text-white">John Carlo M Sanchez</h5>
              <p class="small text-white opacity-75 mb-4">johncarlo.sanchez@email.com</p>
              <div class="row g-0 border-top bg-white text-dark rounded-bottom overflow-hidden"><div class="col-6 border-end p-3 text-center"><small class="text-muted d-block">Blood Type</small><span class="fw-bold text-danger fs-5">O+</span></div><div class="col-6 p-3 text-center"><small class="text-muted d-block">Status</small><span class="fw-bold text-success">Eligible</span></div></div>
            </div>
            <div class="glass-card border-0 shadow-sm"><h6 class="fw-bold mb-3">Quick Overview</h6><div class="d-flex align-items-center mb-3"><div class="icon-box bg-danger-subtle text-danger rounded p-2 me-3"><i class="bi bi-envelope"></i></div><div><div class="fw-bold">1</div><small class="text-muted">Pending Invitation</small></div></div><div class="d-flex align-items-center"><div class="icon-box bg-danger-subtle text-danger rounded p-2 me-3"><i class="bi bi-heart-pulse-fill"></i></div><div><div class="fw-bold">0</div><small class="text-muted">Upcoming Donations</small></div></div></div>
          </div>
        </div>
      </div>
        `
      )}
    `
  },
  hospitalDashboard: {
    title: "Hospital Dashboard",
    description: "Matches the official hospital dashboard header, stats row, and tabbed queue sections.",
    html: `
      ${wrapDashboardShell(
        buildHospitalSidebar("dashboard"),
        `
      <div class="container py-4">
        <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3"><div><h3 class="fw-bold text-dark mb-1">Hospital Management</h3><p class="text-muted small mb-0">Monitor blood requests, donor schedules, and user activity.</p></div><button class="badge bg-danger px-3 py-2 shadow-sm rounded-pill" type="button"><i class="bi bi-calendar-check me-2"></i> Apr 14, 2026</button></div>
        <div class="row g-3 mb-4 stats-row"><div class="col-md-3 col-6"><div class="glass-card h-100 mb-0"><div class="icon-box"><i class="bi bi-exclamation-diamond-fill"></i></div><div class="text-part"><small class="text-muted">Emergency Requests</small><h5 class="fw-bold mb-0">12</h5></div></div></div><div class="col-md-3 col-6"><div class="glass-card h-100 mb-0"><div class="icon-box"><i class="bi bi-arrow-up-circle-fill"></i></div><div class="text-part"><small class="text-muted">High Requests</small><h5 class="fw-bold mb-0">18</h5></div></div></div><div class="col-md-3 col-6"><div class="glass-card h-100 mb-0"><div class="icon-box"><i class="bi bi-dot"></i></div><div class="text-part"><small class="text-muted">Normal Requests</small><h5 class="fw-bold mb-0">21</h5></div></div></div><div class="col-md-3 col-6"><div class="glass-card h-100 mb-0"><div class="icon-box"><i class="bi bi-heart-pulse-fill"></i></div><div class="text-part"><small class="text-muted">Today Donations</small><h5 class="fw-bold mb-0">16</h5></div></div></div></div>
        <div class="glass-card mb-4"><ul class="nav nav-pills mb-4 gap-2 p-1" role="tablist"><li class="nav-item"><button class="nav-link active rounded-pill px-4">Urgent Requests</button></li><li class="nav-item"><button class="nav-link rounded-pill px-4">Donations</button></li><li class="nav-item"><button class="nav-link rounded-pill px-4">User Directory</button></li></ul><div class="tab-content"><div class="tab-pane fade show active"><div class="p-0 p-md-2"><div class="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2"><div><h5 class="fw-bold mb-1"><i class="bi bi-droplet-fill text-danger me-2"></i>Urgent Blood Requests</h5><p class="text-muted small mb-0">High-priority queue based on urgency.</p></div><a class="btn btn-sm btn-outline-danger rounded-pill px-3">View All</a></div><div class="table-responsive"><table class="table table-hover align-middle mb-0"><thead><tr><th>ID / Date</th><th class="text-center">Type</th><th class="hide-mobile">Qty</th><th>Urgency</th><th class="hide-mobile">Deadline</th><th class="text-end">Status</th></tr></thead><tbody><tr><td><strong>#204</strong><br><small class="text-muted">2 hours ago</small></td><td class="text-center"><span class="badge bg-danger px-3 py-2">O+</span></td><td class="hide-mobile">1 Units</td><td><span class="badge rounded-pill bg-danger-subtle text-danger">Emergency</span></td><td class="hide-mobile">Apr 18</td><td class="text-end"><span class="badge bg-info-subtle text-info rounded-pill">Pending</span></td></tr></tbody></table></div></div></div></div></div>
      </div>
        `
      )}
    `
  },
  requestQueue: {
    title: "Hospital Request Queue",
    description: "Matches the official queue page with blood filters, live priority tabs, actions, and history view.",
    html: `
      ${wrapDashboardShell(
        buildHospitalSidebar("requests"),
        `
      <div class="container py-4">
        <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3"><div><h3 class="fw-bold text-dark mb-1">Blood Request Management</h3><p class="text-muted small">Manage live queues by priority level.</p></div><div class="d-flex gap-2 flex-wrap"><select class="form-select form-select-sm" style="width: 120px;"><option>All Types</option><option>O+</option><option>A+</option></select><span class="badge bg-blood-gradient rounded-pill px-3 py-2 shadow-sm"><i class="bi bi-activity me-2"></i> Active: <strong>51</strong></span></div></div>
        <ul class="nav nav-pills mb-4 gap-2" role="tablist"><li class="nav-item"><button class="nav-link active rounded-pill px-4 shadow-sm"><i class="bi bi-list-stars me-2"></i>Live Queue</button></li><li class="nav-item"><button class="nav-link rounded-pill px-4 shadow-sm"><i class="bi bi-clock-history me-2"></i>History</button></li></ul>
        <div class="glass-card border-0 shadow-sm p-4">
          <ul class="nav nav-pills nav-fill mb-4 gap-3 p-2 bg-light rounded-4" role="tablist"><li class="nav-item"><button class="nav-link active d-flex align-items-center justify-content-center flex-column py-3 rounded-4 border-0 shadow-sm" style="background: linear-gradient(135deg, #e63946 0%, #9b1c1c 100%); color: white;"><span class="small text-uppercase fw-black letter-spacing-1 opacity-75">Emergency</span><div class="d-flex align-items-center mt-1"><h2 class="mb-0 fw-bold">12</h2></div></button></li><li class="nav-item"><button class="nav-link d-flex align-items-center justify-content-center flex-column py-3 rounded-4 border-0 shadow-sm" style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); color: white;"><span class="small text-uppercase fw-black letter-spacing-1 opacity-75">High</span><div class="d-flex align-items-center mt-1"><h2 class="mb-0 fw-bold">18</h2></div></button></li><li class="nav-item"><button class="nav-link d-flex align-items-center justify-content-center flex-column py-3 rounded-4 border-0 shadow-sm" style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white;"><span class="small text-uppercase fw-black letter-spacing-1 opacity-75">Normal</span><div class="d-flex align-items-center mt-1"><h2 class="mb-0 fw-bold">21</h2></div></button></li></ul>
          <div class="table-responsive"><table class="table table-hover align-middle mb-0"><thead><tr><th class="ps-3">Requester & Type</th><th>Blood Info</th><th>Target Donor</th><th class="hide-mobile">Timeline</th><th>Status</th><th class="text-end pe-3">Actions</th></tr></thead><tbody><tr class="request-row row-emergency" data-blood-type="O+"><td class="ps-3 py-3"><div class="d-flex align-items-center gap-3"><div class="requester-avatar">J</div><div><div class="fw-semibold text-dark lh-1 mb-1">John Carlo M Sanchez</div><div class="d-flex align-items-center gap-2"><span class="badge bg-secondary-subtle text-secondary border-0 small" style="font-size: 0.7rem;">PUBLIC REQ</span></div></div></div></td><td><span class="badge bg-blood-subtle text-blood border border-blood-subtle rounded-pill px-3 py-1 mb-1 d-inline-block"><i class="bi bi-droplet-fill me-1"></i>O+</span><div class="text-muted small ps-1 fw-semibold">1 Units</div></td><td><span class="text-muted small italic">Searching...</span></td><td class="hide-mobile"><div class="fw-semibold text-dark small">Apr 18, 2026</div></td><td><span class="status-badge status-pending">Pending</span></td><td class="text-end pe-4"><div class="action-stack"><button class="btn-action success"><i class="bi bi-check2-circle"></i><span>Approve</span></button><button class="btn-match"><i class="bi bi-person-plus-fill"></i><span>Match</span></button><button class="btn-action info"><i class="bi bi-eye"></i><span>Details</span></button></div></td></tr></tbody></table></div>
        </div>
      </div>
        `
      )}
    `
  },
  manageUsers: {
    title: "Manage Users",
    description: "Matches the hospital user-management page with filters, stats, table rows, and the add-user modal experience.",
    html: `
      ${wrapDashboardShell(
        buildHospitalSidebar("manageusers"),
        `
      <div class="container py-4">
        <div class="glass-card border-0 shadow-sm p-4">
          <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
            <div><h5 class="fw-bold mb-0"><i class="bi bi-people-fill text-danger me-2"></i>User Management</h5><p class="text-muted small mb-0">Manage donors and recipients accounts.</p></div>
            <div class="d-flex gap-2 flex-wrap"><div class="input-group shadow-sm" style="max-width: 250px;"><span class="input-group-text bg-white border-end-0 rounded-start-pill"><i class="bi bi-search text-muted"></i></span><input type="text" class="form-control border-start-0 rounded-end-pill" value="Search users..." readonly /></div><select class="form-select form-select-sm shadow-sm" style="width: 120px;"><option>All Blood Types</option><option>O+</option></select><button class="btn btn-danger rounded-pill px-4 shadow-sm"><i class="bi bi-person-plus-fill me-2"></i>Add User</button></div>
          </div>
          <div class="row g-3 mb-4"><div class="col-md-6"><div class="card border-0 bg-primary bg-opacity-10"><div class="card-body"><div class="d-flex align-items-center"><div class="me-3"><i class="bi bi-people fs-2 text-primary"></i></div><div><h3 class="mb-0 fw-bold">24</h3><small class="text-muted">Total Users</small></div></div></div></div></div><div class="col-md-6"><div class="card border-0 bg-success bg-opacity-10"><div class="card-body"><div class="d-flex align-items-center"><div class="me-3"><i class="bi bi-check-circle fs-2 text-success"></i></div><div><h3 class="mb-0 fw-bold">18</h3><small class="text-muted">Eligible Donors</small></div></div></div></div></div></div>
          <div class="table-responsive"><table class="table table-hover align-middle mb-0"><thead class="bg-light"><tr><th class="ps-4">User Details</th><th>Blood Type</th><th>Status</th><th>Joined Date</th></tr></thead><tbody><tr><td class="ps-4"><div class="d-flex align-items-center"><div class="avatar-sm me-3 bg-danger-subtle rounded-circle d-flex align-items-center justify-content-center text-danger fw-bold" style="width: 40px; height: 40px;">J</div><div><div class="fw-bold text-dark">John Carlo M Sanchez</div><div class="text-muted small">johncarlo.sanchez@email.com</div></div></div></td><td><span class="badge bg-light text-danger border border-danger px-2"><i class="bi bi-droplet-fill me-1"></i>O+</span></td><td><span class="badge bg-success-subtle text-success border border-success px-2">Eligible</span></td><td class="small text-muted">Apr 12, 2026</td></tr></tbody></table></div>
          <div class="mt-4 d-flex justify-content-between align-items-center"><p class="text-muted small mb-0">Showing 1 out of 24 users</p><nav></nav></div>
        </div>
      </div>
        `
      )}
    `
  },
  donorSchedule: {
    title: "Donor Schedule Page",
    description: "Matches the official donate-and-schedule page with alerts, disabled fieldset flow, and donation history table.",
    html: `
      ${wrapDashboardShell(
        buildUserSidebar("schedule", 2),
        `
      <div class="container py-4">
        <h3 class="fw-bold mb-0 text-uppercase tracking-wide">DONATE &amp; SCHEDULE APPOINTMENT</h3>
        <div class="glass-card mb-4 mt-3"><div class="alert alert-success">Request accepted successfully.</div><div class="alert alert-warning border-0 shadow-sm mb-4"><i class="fas fa-exclamation-triangle me-2"></i>You are not eligible to donate yet. You can schedule again after <strong>May 30, 2026</strong>.</div><form><fieldset><div class="row g-3"><div class="col-md-6"><label>Hospital / Blood Center</label><select class="form-select"><option selected>EAC Cavite Hospital</option></select></div><div class="col-md-3"><label>Date of Donation</label><input type="date" class="form-control" value="2026-04-20" /></div><div class="col-md-3"><label>Time</label><select class="form-select"><option>10:00:00</option></select></div><div class="col-md-4"><label>Blood Type</label><input type="text" class="form-control" value="O+" disabled></div><div class="col-12"><label>Health Declaration / Notes</label><textarea class="form-control" rows="3" placeholder="Optional">No issues.</textarea></div><div class="col-12 d-grid"><button class="btn btn-danger rounded-pill">Schedule Donation</button></div></div></fieldset></form></div>
        <div class="glass-card mb-4"><h5 class="fw-bold mb-3">My Donation History</h5><table class="table table-hover"><thead><tr><th>Date</th><th>Hospital</th><th>Blood Type</th><th>Status</th><th>Action</th></tr></thead><tbody><tr><td>Apr 12, 2026</td><td class="small">EAC Cavite Hospital</td><td>O+</td><td><span class="badge bg-info">Scheduled</span></td><td><button class="btn btn-sm btn-link text-danger p-0">Cancel</button></td></tr></tbody></table></div>
      </div>
        `
      )}
    `
  },
  userRequestBlood: {
    title: "Request Blood Page",
    description: "Matches the official user request form with urgency and queue visibility.",
    html: `
      ${wrapDashboardShell(
        buildUserSidebar("requests", 2),
        `
      <div class="container py-4">
        <h3 class="fw-bold mb-0 text-uppercase tracking-wide">REQUEST BLOOD</h3>
        <div class="glass-card mt-3 mb-4">
          <div class="row g-3">
            <div class="col-md-4"><label class="form-label">Blood Type Needed</label><select class="form-select"><option>O+</option><option>A+</option></select></div>
            <div class="col-md-3"><label class="form-label">Units</label><input class="form-control" type="number" value="1" /></div>
            <div class="col-md-5"><label class="form-label">Date Needed</label><input class="form-control" type="date" value="2026-04-20" /></div>
            <div class="col-md-4"><label class="form-label">Urgency</label><select class="form-select"><option>Emergency</option><option>High</option><option>Normal</option></select></div>
            <div class="col-md-8"><label class="form-label">Hospital / Location</label><input class="form-control" value="EAC Cavite Hospital" /></div>
            <div class="col-12"><label class="form-label">Reason / Notes</label><textarea class="form-control" rows="3">Urgent surgery case.</textarea></div>
            <div class="col-12 d-grid"><button class="btn btn-danger rounded-pill">Submit Blood Request</button></div>
          </div>
        </div>
        <div class="glass-card mb-4">
          <h5 class="fw-bold mb-3">My Recent Requests</h5>
          <div class="table-responsive">
            <table class="table table-hover align-middle mb-0">
              <thead><tr><th>ID</th><th>Blood Type</th><th>Urgency</th><th>Status</th><th>Date Needed</th></tr></thead>
              <tbody><tr><td>#204</td><td><span class="text-danger fw-bold">O+</span></td><td><span class="badge bg-danger">Emergency</span></td><td><span class="badge bg-warning-subtle text-warning">Pending</span></td><td>Apr 20, 2026</td></tr></tbody>
            </table>
          </div>
        </div>
      </div>
        `
      )}
    `
  },
  hospitalDonations: {
    title: "Hospital Donations Page",
    description: "Matches the donation queue view for scheduled and completed donor appointments.",
    html: `
      ${wrapDashboardShell(
        buildHospitalSidebar("donations"),
        `
      <div class="container py-4">
        <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3"><div><h3 class="fw-bold text-dark mb-1">Donations</h3><p class="text-muted small mb-0">Track daily donor appointments and completion status.</p></div><button class="btn btn-outline-danger rounded-pill px-3">Export</button></div>
        <div class="glass-card mb-4">
          <h5 class="fw-bold mb-3">Today's Donation Queue</h5>
          <div class="table-responsive">
            <table class="table table-hover align-middle mb-0">
              <thead><tr><th>Donor</th><th>Schedule</th><th>Blood Type</th><th>Status</th><th class="text-end">Action</th></tr></thead>
              <tbody>
                <tr><td><strong>John Carlo M Sanchez</strong><br><small class="text-muted">johncarlo.sanchez@email.com</small></td><td>Apr 16, 2026<br><small class="text-muted">10:00 AM</small></td><td><span class="badge bg-danger px-3 py-2">O+</span></td><td><span class="badge bg-info-subtle text-info rounded-pill">Scheduled</span></td><td class="text-end"><button class="btn btn-sm btn-success rounded-pill">Done</button></td></tr>
                <tr><td><strong>Jules Reyes</strong><br><small class="text-muted">jules@email.com</small></td><td>Apr 16, 2026<br><small class="text-muted">11:00 AM</small></td><td><span class="badge bg-danger px-3 py-2">A+</span></td><td><span class="badge bg-success-subtle text-success rounded-pill">Completed</span></td><td class="text-end"><span class="text-muted small">-</span></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
        `
      )}
    `
  },
  hospitalReports: {
    title: "Hospital Reports Page",
    description: "Matches the reporting view with summary cards and period filters.",
    html: `
      ${wrapDashboardShell(
        buildHospitalSidebar("reports"),
        `
      <div class="container py-4">
        <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3"><div><h3 class="fw-bold text-dark mb-1">Reports</h3><p class="text-muted small mb-0">Monthly blood request and donation performance metrics.</p></div><div class="d-flex gap-2"><select class="form-select form-select-sm" style="width: 150px;"><option>April 2026</option><option>March 2026</option></select><button class="btn btn-danger rounded-pill px-3">Generate</button></div></div>
        <div class="row g-3 mb-4 stats-row"><div class="col-md-3 col-6"><div class="glass-card h-100 mb-0"><div class="icon-box"><i class="bi bi-clipboard-data"></i></div><div class="text-part"><small class="text-muted">Total Requests</small><h5 class="fw-bold mb-0">124</h5></div></div></div><div class="col-md-3 col-6"><div class="glass-card h-100 mb-0"><div class="icon-box"><i class="bi bi-heart-pulse-fill"></i></div><div class="text-part"><small class="text-muted">Completed Donations</small><h5 class="fw-bold mb-0">89</h5></div></div></div><div class="col-md-3 col-6"><div class="glass-card h-100 mb-0"><div class="icon-box"><i class="bi bi-graph-up-arrow"></i></div><div class="text-part"><small class="text-muted">Fulfillment Rate</small><h5 class="fw-bold mb-0">71%</h5></div></div></div><div class="col-md-3 col-6"><div class="glass-card h-100 mb-0"><div class="icon-box"><i class="bi bi-exclamation-diamond-fill"></i></div><div class="text-part"><small class="text-muted">Emergency Cases</small><h5 class="fw-bold mb-0">22</h5></div></div></div></div>
        <div class="glass-card mb-4"><h5 class="fw-bold mb-3">Top Requested Blood Types</h5><div class="table-responsive"><table class="table table-hover align-middle mb-0"><thead><tr><th>Blood Type</th><th>Requests</th><th>Fulfilled</th><th>Open</th></tr></thead><tbody><tr><td class="fw-bold text-danger">O+</td><td>42</td><td>30</td><td>12</td></tr><tr><td class="fw-bold text-danger">A+</td><td>31</td><td>25</td><td>6</td></tr></tbody></table></div></div>
      </div>
        `
      )}
    `
  },
  userProfile: {
    title: "User Profile Page",
    description: "Matches the user profile details and eligibility indicators.",
    html: `
      ${wrapDashboardShell(
        buildUserSidebar("profile", 2),
        `
      <div class="container py-4">
        <h3 class="fw-bold mb-3">My Profile</h3>
        <div class="row g-4">
          <div class="col-lg-4"><div class="glass-card profile-card-red text-center"><div class="profile-avatar bg-white text-danger rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3 shadow" style="width:80px;height:80px;font-size:1.5rem;">J</div><h5 class="mb-1 text-white fw-bold">John Carlo M Sanchez</h5><p class="small text-white opacity-75">johncarlo.sanchez@email.com</p><div class="row g-0 border-top bg-white text-dark rounded-bottom overflow-hidden"><div class="col-6 border-end p-3 text-center"><small class="text-muted d-block">Blood Type</small><span class="fw-bold text-danger fs-5">O+</span></div><div class="col-6 p-3 text-center"><small class="text-muted d-block">Status</small><span class="fw-bold text-success">Eligible</span></div></div></div></div>
          <div class="col-lg-8"><div class="glass-card"><h5 class="fw-bold mb-3">Personal Information</h5><div class="row g-3"><div class="col-md-6"><label class="form-label">Full Name</label><input class="form-control" value="John Carlo M Sanchez" /></div><div class="col-md-6"><label class="form-label">Contact</label><input class="form-control" value="09123456789" /></div><div class="col-md-6"><label class="form-label">Email</label><input class="form-control" value="johncarlo.sanchez@email.com" /></div><div class="col-md-6"><label class="form-label">Address</label><input class="form-control" value="Cavite City" /></div><div class="col-12 d-flex justify-content-end"><button class="btn btn-danger rounded-pill px-4">Update Profile</button></div></div></div></div>
        </div>
      </div>
        `
      )}
    `
  },
  hospitalProfile: {
    title: "Hospital Profile Page",
    description: "Matches the hospital profile and organization details page.",
    html: `
      ${wrapDashboardShell(
        buildHospitalSidebar("profile"),
        `
      <div class="container py-4">
        <h3 class="fw-bold mb-3">Hospital Profile</h3>
        <div class="glass-card">
          <div class="row g-3">
            <div class="col-md-6"><label class="form-label">Hospital Name</label><input class="form-control" value="EAC Cavite Hospital" /></div>
            <div class="col-md-6"><label class="form-label">Email</label><input class="form-control" value="admin@eac-hospital.com" /></div>
            <div class="col-md-6"><label class="form-label">Phone</label><input class="form-control" value="(046) 123-4567" /></div>
            <div class="col-md-6"><label class="form-label">Address</label><input class="form-control" value="Cavite City, Philippines" /></div>
            <div class="col-12"><label class="form-label">Description</label><textarea class="form-control" rows="3">Regional blood center and emergency transfusion support.</textarea></div>
            <div class="col-12 d-flex justify-content-end"><button class="btn btn-danger rounded-pill px-4">Save Changes</button></div>
          </div>
        </div>
      </div>
        `
      )}
    `
  }
};

function updateLayoutPreview(key) {
  const page = layoutPages[key];
  if (!page || !layoutTitle || !layoutDescription || !layoutMockStage) {
    return;
  }

  layoutTitle.textContent = page.title;
  layoutDescription.textContent = page.description;
  layoutMockStage.innerHTML = page.html;

  layoutNavButtons.forEach((button) => button.classList.remove("is-active"));
  document.querySelector(`.layout-btn[data-layout="${key}"]`)?.classList.add("is-active");
}

function updateFlow(stepIndex) {
  if (!panelTag || !panelTitle || !panelDescription || !panelBullets || flowSteps.length === 0) {
    return;
  }

  const item = flowData[stepIndex];
  panelTag.textContent = item.tag;
  panelTitle.textContent = item.title;
  panelDescription.textContent = item.description;
  panelBullets.innerHTML = "";
  item.bullets.forEach((bullet) => {
    const li = document.createElement("li");
    li.textContent = bullet;
    panelBullets.appendChild(li);
  });

  flowSteps.forEach((el) => el.classList.remove("is-active"));
  flowSteps[stepIndex].classList.add("is-active");
}

flowSteps.forEach((step) => {
  step.addEventListener("click", () => {
    updateFlow(Number(step.dataset.step));
  });
});

function updateRole(role) {
  if (!roleTitle || !roleSummary || !roleChips || roleTabs.length === 0) {
    return;
  }

  const item = roleData[role];
  if (!item) {
    return;
  }

  roleTitle.textContent = item.title;
  roleSummary.textContent = item.summary;
  roleChips.innerHTML = "";
  item.chips.forEach((chip) => {
    const span = document.createElement("span");
    span.className = "chip";
    span.textContent = chip;
    roleChips.appendChild(span);
  });

  roleTabs.forEach((tab) => tab.classList.remove("is-active"));
  document.querySelector(`[data-role="${role}"]`).classList.add("is-active");
}

roleTabs.forEach((tab) => {
  tab.addEventListener("click", () => updateRole(tab.dataset.role));
});

layoutNavButtons.forEach((button) => {
  button.addEventListener("click", () => {
    updateLayoutPreview(button.dataset.layout);
  });
});

if (flowSteps.length > 0) {
  updateFlow(0);
}

if (roleTabs.length > 0) {
  updateRole("user");
}

if (layoutNavButtons.length > 0) {
  updateLayoutPreview("login");
}

