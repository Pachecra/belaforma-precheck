(function () {
  const iframe = document.createElement("iframe");
  iframe.src = "https://DEIN-VERCEL-LINK.vercel.app/embed";
  iframe.style.position = "fixed";
  iframe.style.bottom = "20px";
  iframe.style.right = "20px";
  iframe.style.width = "400px";
  iframe.style.height = "600px";
  iframe.style.border = "none";
  iframe.style.zIndex = "9999";
  document.body.appendChild(iframe);
})();
