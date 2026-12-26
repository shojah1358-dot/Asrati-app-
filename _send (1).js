// Shared OneSignal sender (the key stays on the server)
module.exports = (ids, title, text, extra = {}) =>
  fetch('https://api.onesignal.com/notifications?c=push', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Key ${process.env.ONESIGNAL_API_KEY}` },
    body: JSON.stringify({
      app_id: process.env.ONESIGNAL_APP_ID,
      target_channel: 'push',
      include_aliases: { external_id: ids.map(id => 'asrati-' + id) },
      headings: { en: title, ar: title },
      contents: { en: text, ar: text },
      ...extra
    })
  });
