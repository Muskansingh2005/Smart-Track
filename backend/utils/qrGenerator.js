const QRCode = require("qrcode");

async function generateQRCode(text) {
  // returns data URL (image) for frontend display
  return await QRCode.toDataURL(text);
}

module.exports = { generateQRCode };
