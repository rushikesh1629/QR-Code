const pdfURL = "https://unique-dango-bd8530.netlify.app/cafe-menu.pdf";

new QRCode(document.getElementById("qrcode"), {
  text: pdfURL,
  width: 200,
  height: 200,
  colorDark: "#000000",
  colorLight: "#ffffff",
  correctLevel: QRCode.CorrectLevel.H
});
