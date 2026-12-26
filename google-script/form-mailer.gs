// Paste this into a new project at script.google.com while signed in as devndis.work@gmail.com.
// It can only send email to the address below.
const TO = 'devndis.work@gmail.com'

function doPost(e) {
  const d = JSON.parse(e.postData.contents)
  MailApp.sendEmail({ to: TO, subject: d.subject, body: d.text, replyTo: d.replyTo, name: 'DEVNDIS website' })
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON)
}

// Choose "sendTest" and press Run once: it asks for permission and sends you a test email.
function sendTest() {
  MailApp.sendEmail({ to: TO, subject: 'DEVNDIS website test', body: 'It works. Now deploy this script as a web app.', name: 'DEVNDIS website' })
}
