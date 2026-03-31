document.getElementById('copyBtn').addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  
  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    function: copyFBStory
  });
});

function copyFBStory() {
  // ෆේස්බුක් පෝස්ට් එකේ ටෙක්ස්ට් එක ඇති CSS class එක හඳුනාගැනීම
  const selectors = [
    'div[data-ad-preview="message"]', 
    'div[role="article"] div[dir="auto"]'
  ];
  
  let postText = "";
  for (let s of selectors) {
    const element = document.querySelector(s);
    if (element) {
      postText = element.innerText;
      break;
    }
  }

  if (postText) {
    navigator.clipboard.writeText(postText).then(() => {
      alert("Story copied to clipboard!");
    });
  } else {
    alert("Could not find the story text.");
  }
}
