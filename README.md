# Drift Chat GTM Event Listener

**Free Google Tag Manager listener for Drift chat tracking. It fires drift_chat when a visitor starts a chat, gives an email or phone, or books a meeting in a Drift playbook, so you can track chat leads in GA4, Google Ads and Meta.**

![Drift Chat GTM Event Listener](docs/banner.png)

**Full guide, install video and copy button:** https://mdniamul.com/gtm-event-listeners/drift-chat-gtm-listener/

---

## What it does

The Drift widget comes with Drift's widget API (`window.drift`). After `drift.on('ready')` this listener binds to its events (`startConversation`, `emailCapture`, `phoneCapture`, `scheduling:meetingBooked`, `chatOpen`, `message:sent`, `message`) and pushes:

```js
{
  event: 'drift_chat',
  chat_action: 'email_captured',
  conversation_id: '3812345678',
  is_first_message: false,
  page_path: '/pricing/'
}
```

Built-in safety:

- chat_started, email_captured and phone_captured count once per conversation, chat_opened once per page
- Works whether GTM loads before or after Drift
- One copy only when the tag fires twice
- Never sends email, phone or message text

## Install in 6 steps

1. Keep the Drift widget code on your site.
2. **GTM → Tags → New → Custom HTML.** Paste [`drift-chat-gtm-listener.html`](drift-chat-gtm-listener.html), trigger **All Pages**.
3. **Triggers → New → Custom Event**, event name `drift_chat`, condition `chat_action` matches RegEx `^(email_captured|phone_captured|meeting_booked)$`.
4. **Variables → New → Data Layer Variable**: `chat_action`, `conversation_id`, `is_first_message`.
5. Fire your **GA4 event**, **Google Ads conversion** or **Meta Pixel** `Lead` on that trigger.
6. **Preview**, start a test chat, give a test email, check `email_captured` fires once, then **Publish**.

## Files

| File | What it is |
|---|---|
| `drift-chat-gtm-listener.html` | Ready to paste into a GTM Custom HTML tag |
| `drift-chat-gtm-listener.js` | Same code without the `<script>` tags |
| `examples/sample-datalayer-output.json` | What the push looks like |

## Videos

- Install the free code: https://mdniamul.com/gtm-event-listeners/drift-chat-gtm-listener/#install-video
- What the advanced version collects: https://mdniamul.com/gtm-event-listeners/drift-chat-gtm-listener/#advanced

## Need more data? Advanced version

The **advanced version** adds playbook and campaign IDs, meeting time, length and owner, reply time, message counts, SHA-256 hashed email and phone from Drift's capture steps, UTM values, every ad click ID, first-party cookies, IP location and a unique `event_id`, ready for Google Ads Enhanced Conversions, Meta CAPI, TikTok Events API and server-side GTM.

It comes with a setup video, a PDF guide and a GTM import file in your client portal. Price on request:

- WhatsApp: https://api.whatsapp.com/send?phone=8801776485758
- Book a call: https://calendly.com/mdniamul
- All listeners: https://mdniamul.com/gtm-event-listeners/

Want another tool tracked? Try the free [form tracking listener generator](https://mdniamul.com/free-form-tracking-listener-generator/). Want it done for you? See my [Google Ads tracking specialist](https://mdniamul.com/google-ads-tracking-specialist/) and [server-side tracking service](https://mdniamul.com/server-side-tracking-service/) pages.

## Troubleshooting

- **No event:** the Drift widget is not on this page. Check `window.drift` in the console.
- **No email_captured:** the playbook has no email capture step.
- **See what Drift sends:** `drift.on('ready', () => ['startConversation','emailCapture','scheduling:meetingBooked'].forEach(n => drift.on(n, e => console.log(n, e))));`

## About

Built by **[MD Niamul](https://mdniamul.com)**, GoHighLevel & AI Agent Automation, Marketing Attribution and Server-Side Tracking Specialist. Founder of Digital Soldier Agency and official Stape partner.

[Website](https://mdniamul.com) · [Free GTM listeners](https://mdniamul.com/gtm-event-listeners/) · [Book a call](https://calendly.com/mdniamul) · [LinkedIn](https://linkedin.com/in/mdniamul)

## License

MIT. Free to use on your own and your clients' sites. See [LICENSE](LICENSE). Drift is a trademark of its owner. This project is not made by Drift.
