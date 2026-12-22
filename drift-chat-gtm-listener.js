/* Drift Chat listener by MD Niamul - mdniamul.com */
/* Free basic version for the Drift (Salesloft) chat and chatbot widget. Uses
   Drift's own widget API (drift.on) and pushes one dataLayer event,
   drift_chat, with chat_action: chat_started (once per conversation),
   email_captured, phone_captured, meeting_booked, chat_opened,
   visitor_message (with is_first_message) and agent_message, plus the Drift
   conversation_id. Works whether GTM loads before or after Drift. It never
   sends the visitor's email, phone or message text. */
(function () {
  if (window.__mdnDriftListener) return; // tag fired twice: keep one copy
  window.__mdnDriftListener = true;
  window.dataLayer = window.dataLayer || [];

  var EVENT = 'drift_chat';
  var mem = {}, bound = false;
  function push(action, extra) {
    var d = { event: EVENT, chat_action: action, conversation_id: '', is_first_message: false, page_path: location.pathname };
    for (var k in extra) if (extra.hasOwnProperty(k)) d[k] = extra[k];
    window.dataLayer.push(d);
  }
  function once(key) { // once per browser session
    try { if (sessionStorage.getItem('mdn_drift_' + key)) return false; sessionStorage.setItem('mdn_drift_' + key, '1'); } catch (e) {}
    if (mem[key]) return false;
    mem[key] = 1;
    return true;
  }
  function cid(e) { return e && (e.conversationId || (e.data && e.data.conversationId)) ? String(e.conversationId || e.data.conversationId) : ''; }
  function bind() {
    var d = window.drift;
    if (bound || !d || typeof d.on !== 'function') return;
    bound = true;
    d.on('ready', function () {
      d.on('startConversation', function (e) { var c = cid(e); if (once('started_' + c)) push('chat_started', { conversation_id: c }); });
      d.on('emailCapture', function (e) { var c = cid(e); if (once('email_' + c)) push('email_captured', { conversation_id: c }); });
      d.on('phoneCapture', function (e) { var c = cid(e); if (once('phone_' + c)) push('phone_captured', { conversation_id: c }); });
      d.on('scheduling:meetingBooked', function (e) { push('meeting_booked', { conversation_id: cid(e) }); });
      d.on('chatOpen', function () { if (once('open_' + location.pathname)) push('chat_opened', {}); });
      d.on('message:sent', function (e) { push('visitor_message', { conversation_id: cid(e), is_first_message: once('first_msg') }); });
      d.on('message', function (e) { push('agent_message', { conversation_id: cid(e) }); });
    });
  }
  bind();
  var tries = 0, t = setInterval(function () { bind(); if (bound || ++tries > 40) clearInterval(t); }, 500);
})();
