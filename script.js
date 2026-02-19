// Developed by Ubaidulla
// Cognifyz Internship – Task 7

// GitHub API
async function getGitHubProfile() {
  const username = document.getElementById("username").value.trim();
  const profileDiv = document.getElementById("profile");

  if (!username) {
    alert("Enter a username");
    return;
  }

  profileDiv.innerHTML = "Loading...";

  try {
    const res = await fetch(`https://api.github.com/users/${username}`);
    if (!res.ok) throw new Error("User not found");

    const data = await res.json();

    profileDiv.innerHTML = `
      <img src="${data.avatar_url}">
      <h3>${data.name || "No Name"}</h3>
      <p><strong>Username:</strong> ${data.login}</p>
      <p><strong>Public Repos:</strong> ${data.public_repos}</p>
      <p><strong>Followers:</strong> ${data.followers}</p>
      <a href="${data.html_url}" target="_blank">View Profile</a>
    `;
  } catch (err) {
    profileDiv.innerHTML = "Profile not found.";
  }
}

// Quote API
async function getQuote() {
  const quoteP = document.getElementById("quote");
  quoteP.textContent = "Loading quote...";

  try {
    const res = await fetch("https://api.quotable.io/random");
    const data = await res.json();
    quoteP.textContent = `"${data.content}" — ${data.author}`;
  } catch {
    quoteP.textContent = "Failed to load quote.";
  }
}
