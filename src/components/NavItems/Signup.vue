<template>
  <div class="signup-page">
    <div class="signup-box">
      <h2>Create Account</h2>

      <form>
        <input type="text" placeholder="Full Name" required />
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />
        <button type="submit">Sign Up</button>
      </form>

      <p class="login-text">
        Already have an account?
        <router-link to="#" class="login-link">Login</router-link>
      </p>
    </div>
  </div>
</template>

<style scoped>
.signup-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;

  padding: 10px;
}

.signup-box {
  width: 350px;
  background: #ffffff;
  padding: 35px 28px;
  border-radius: 16px;
  text-align: center;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.12);
  transition: transform .3s ease;
}

.signup-box:hover {
  transform: translateY(-4px);
}

h2 {
  margin-bottom: 18px;
  color: #222;
  font-size: 24px;
  font-weight: 600;
}

form {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

input {
  padding: 12px 14px;
  border: 2px solid transparent;
  background-color: #f4f4f4;
  border-radius: 10px;
  font-size: 15px;
  outline: none;
  transition: 0.25s ease;
}

input:focus {
  border-color: #fc8019;
  background-color: #fff;
  box-shadow: 0 0 8px rgba(252, 128, 25, 0.3);
}

button {
  background-color: #fc8019;
  color: #fff;
  padding: 12px;
  border: none;
  border-radius: 10px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.25s ease;
}

button:hover {
  background-color: #e9710e;
  transform: translateY(-2px);
}

.login-text {
  margin-top: 14px;
  font-size: 14px;
  color: #333;
}

.login-link {
  color: #e85d04;
  font-weight: bold;
  text-decoration: none;
  margin-left: 4px;
}

.login-link:hover {
  text-decoration: underline;
}
</style>

