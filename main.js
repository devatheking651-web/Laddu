async function loadMessage() {
  try {
    const response = await fetch("/api/message");
    if (!response.ok) throw new Error("Message unavailable");
    const result = await response.json();
    if (!result.success || !result.data) return;

    const data = result.data;
    document.getElementById("romanticMessage").textContent =
      `${data.title}\n${data.line1}\n${data.line2}`;
    document.getElementById("subtitle").textContent = data.subtitle;
  } catch (error) {
    console.error("Unable to load message:", error);
  }
}
loadMessage();
