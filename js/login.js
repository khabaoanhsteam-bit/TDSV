window.addEventListener("load", async () => {
  await Clerk.load();

  const loginContainer = document.getElementById("clerk-login");

  if (Clerk.user) {
    window.location.href = "index.html";
    return;
  }

  Clerk.mountSignIn(loginContainer);

  Clerk.addListener(({ user }) => {
    if (user) {
      window.location.href = "index.html";
    }
  });
});
