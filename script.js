const qrForm = document.getElementById('qr-form');
const qrcodeContainer = document.getElementById('qrcode');
const downloadBtn = document.getElementById('download');
let qrCode;

qrForm.addEventListener('submit', function(event) {
 event.preventDefault();

 const name = document.getElementById('name').value;
 const mobile = document.getElementById('mobile').value;
 const email = document.getElementById('email').value;
 const linkedin = document.getElementById('linkedin').value;
 const website = document.getElementById('website').value;

 const vCardData = `BEGIN:VCARD
VERSION:3.0
N:${name}
TEL;TYPE=CELL:${mobile}
EMAIL:${email}
URL;TYPE=linkedin:${linkedin}
URL:${website}
END:VCARD`;

 // Clear previous QR code
 if (qrCode) {
 qrcodeContainer.innerHTML = '';
 }

 // Generate new QR code
 qrCode = new QRCode(qrcodeContainer, {
 text: vCardData,
 width: 256,
 height: 256,
 correctLevel : QRCode.CorrectLevel.H
 });

 // Show download button
 downloadBtn.style.display = 'block';
});

downloadBtn.addEventListener('click', function() {
 const qrImage = qrcodeContainer.querySelector('img');
 const downloadLink = document.createElement('a');
 downloadLink.href = qrImage.src;
 downloadLink.download = 'qrcode.png';
 downloadLink.click();
});