document.getElementById('lookup').addEventListener('click', async () => {
    const username = document.getElementById('username').value.trim();
    const result = document.getElementById('result');
  
    if (!username) return (result.textContent = "Enter a username.");
  
    const clientId = "gky3gvnl2o5v2x26xrw5i79hs17nrk"; // Replace with your Twitch Client ID
    const token = "mnf1kuo5jswc8ff5nk6pzepyr69kyn"; 
    try {
      const res = await fetch(`https://api.twitch.tv/helix/users?login=${username}`, {
        headers: {
          'Client-ID': clientId,
          'Authorization': `Bearer ${token}`
        }
      });
  
      const data = await res.json();
  
      if (data.data.length > 0) {
        result.textContent = `User ID: ${data.data[0].id}`;
      } else {
        result.textContent = "User not found.";
      }
    } catch (err) {
      console.error(err);
      result.textContent = "Error fetching user ID.";
    }
  });
  