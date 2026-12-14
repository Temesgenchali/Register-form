// 1. Initialize Supabase (Replace with your actual credentials)
const SUPABASE_URL = 'https://dlupkzpughnizqquokvt.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRsdXBrenB1Z2huaXpxcXVva3Z0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcyODQ1NTAsImV4cCI6MjExMjg2MDU1MH0.tYHGEX18xCuoyBBHHZzavUNTbQAcPEJxVw5YXQCj-3I';
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// 2. Select DOM Elements
const signupForm = document.getElementById('signup-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const submitBtn = document.getElementById('submit-btn');
const statusMessage = document.getElementById('status-message');

// Helper function to show messages
function showMessage(text, type) {
  statusMessage.textContent = text;
  statusMessage.className = `status-message ${type}`;
}

// 3. Handle Form Submission
signupForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  statusMessage.style.display = 'none';

  const fullName = nameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  // --- Client-Side Validation ---
  if (fullName.length < 2) {
    showMessage('Please enter your full name (at least 2 characters).', 'error');
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    showMessage('Please enter a valid email address.', 'error');
    return;
  }

  if (password.length < 6) {
    showMessage('Password must be at least 6 characters long.', 'error');
    return;
  }

  // --- Supabase Authentication ---
  submitBtn.disabled = true;
  submitBtn.textContent = 'Creating account...';

  try {
    const { data, error } = await supabaseClient.auth.signUp({
      email: email,
      password: password,
      options: {
        data: {
          full_name: fullName // Saves the user's name in user_metadata
        }
      }
    });

    if (error) {
      throw error;
    }

    showMessage('Success! Check your email to confirm your account.', 'success');
    signupForm.reset();

  } catch (err) {
    showMessage(err.message || 'An error occurred during sign up.', 'error');
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Sign Up';
  }
});
