export async function sendMessageToBot(message) {
  try {
    const res = await fetch("http://127.0.0.1:8000/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message }),
    });

    if (!res.ok) {
      throw new Error("Backend error");
    }

    const data = await res.json();
    return data.response;
  } catch (error) {
    console.error(error);
    return "Sorry, I’m having trouble connecting right now 💜";
  }
}
