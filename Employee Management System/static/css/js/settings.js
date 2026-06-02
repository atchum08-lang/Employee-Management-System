const currentUser = {
    name: '{{ current_user.name if current_user else "" }}',
    email: '{{ current_user.email if current_user else "" }}',
    phone: '{{ current_user.phone if current_user else "" }}',
    department: '{{ current_user.department if current_user else "" }}'
  };

  const forms = {
    profile: `
      <h2>Profile Settings</h2>
      <div class="profile-icon"><i class="fa-solid fa-circle-user"></i></div>
      <form action="/update_profile" method="POST">
        <div class="form-group">
          <label>Full Name</label>
          <input type="text" name="fullname" value="${currentUser.name}" required>
        </div>
        <div class="form-group">
          <label>Email</label>
          <input type="email" name="email" value="${currentUser.email}" required>
        </div>
        <div class="form-group">
          <label>Phone</label>
          <input type="tel" name="phone" value="${currentUser.phone}" required>
        </div>
        <div class="form-group">
          <label>Department</label>
          <select name="department" required>
            <option value="">Select Department</option>
            <option value="Engineering" ${currentUser.department === 'Engineering'? 'selected' : ''}>Engineering</option>
            <option value="HR" ${currentUser.department === 'HR'? 'selected' : ''}>HR</option>
            <option value="Sales" ${currentUser.department === 'Sales'? 'selected' : ''}>Sales</option>
            <option value="Development" ${currentUser.department === 'Development'? 'selected' : ''}>Development</option>
          </select>
        </div>
        <button class="btn" type="submit">Update Profile</button>
      </form>
    `,
    
    password: `
      <h2>Change Password</h2>
      <div class="profile-icon"><i class="fa-solid fa-lock"></i></div>
      <form action="/change_password" method="POST">
        <div class="form-group">
          <label>Current Password</label>
          <input type="password" name="current_password" required>
        </div>
        <div class="form-group">
          <label>New Password</label>
          <input type="password" name="new_password" required>
        </div>
        <div class="form-group">
          <label>Confirm New Password</label>
          <input type="password" name="confirm_password" required>
        </div>
        <button class="btn" type="submit">Update Password</button>
      </form>
    `,
    
    notification: `
      <h2>Notification Settings</h2>
      <div class="profile-icon"><i class="fa-solid fa-bell"></i></div>
      <form>
        <div class="toggle-group">
          <label>Email Notifications</label>
          <input type="checkbox" checked>
        </div>
        <div class="toggle-group">
          <label>Leave Requests</label>
          <input type="checkbox" checked>
        </div>
        <div class="toggle-group">
          <label>Attendance Alerts</label>
          <input type="checkbox">
        </div>
        <button class="btn" type="submit">Save Settings</button>
      </form>
    `,
    
    system: `
      <h2>System Settings</h2>
      <div class="profile-icon"><i class="fa-solid fa-database"></i></div>
      <form>
        <div class="form-group">
          <label>Company Name</label>
          <input type="text" value="Frontierwox Technologies">
        </div>
        <div class="form-group">
          <label>Time Zone</label>
          <select>
            <option>Asia/Kolkata</option>
            <option>UTC</option>
          </select>
        </div>
        <button class="btn" type="submit">Save Changes</button>
      </form>
    `
  };

  // Default load profile tab
  contentArea.innerHTML = forms.profile;

  // Tab click event
  tabItems.forEach(item => {
    item.addEventListener('click', function() {
      // Remove active from all
      tabItems.forEach(i => i.classList.remove('active-tab'));
      // Add active to clicked
      this.classList.add('active-tab');
      
      // Change content
      const tabName = this.getAttribute('data-tab');
      contentArea.innerHTML = forms[tabName];
    });
  });
