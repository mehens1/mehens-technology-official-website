import express from 'express'
import cors from 'cors'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import { MailtrapClient } from 'mailtrap'
import dotenv from 'dotenv'

dotenv.config()

const __dirname = dirname(fileURLToPath(import.meta.url))
const app = express()
const isProd = process.env.NODE_ENV === 'production'
const PORT = process.env.PORT || (isProd ? 3000 : 3001)

app.use(express.json())
app.use(cors({ origin: isProd ? false : 'http://localhost:5173' }))

if (isProd) {
  app.use(express.static(join(__dirname, 'dist')))
}

app.post('/api/contact', async (req, res) => {
  const { name, email, phone, service, message } = req.body

  if (!name || !email || !message || !service) {
    return res.status(400).json({ error: 'Missing required fields.' })
  }

  const token = process.env.MAILTRAP_TOKEN
  const senderEmail = process.env.MAILTRAP_SENDER_EMAIL

  if (!token || !senderEmail) {
    console.error('Mailtrap env vars not set.')
    return res.status(500).json({ error: 'Server configuration error.' })
  }

  const client = new MailtrapClient({ token })

  try {
    await client.send({
      from: { name: 'Mehens Technologies Website', email: senderEmail },
      to: [{ email: 'contact@mehenstechnology.com' }],
      subject: `New Enquiry: ${service} — ${name}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#0f1729;color:#e2e8f0;border-radius:12px;overflow:hidden;">
          <div style="background:linear-gradient(135deg,#29c4f8,#1171b4);padding:32px 40px;">
            <h1 style="margin:0;color:#fff;font-size:22px;">New Contact Form Submission</h1>
            <p style="margin:6px 0 0;color:rgba(255,255,255,0.85);font-size:14px;">Mehens Technologies — mehenstechnology.com</p>
          </div>
          <div style="padding:32px 40px;">
            <table style="width:100%;border-collapse:collapse;">
              <tr>
                <td style="padding:10px 0;border-bottom:1px solid #1e2d4a;color:#94a3b8;font-size:13px;width:120px;">Full Name</td>
                <td style="padding:10px 0;border-bottom:1px solid #1e2d4a;font-weight:600;">${name}</td>
              </tr>
              <tr>
                <td style="padding:10px 0;border-bottom:1px solid #1e2d4a;color:#94a3b8;font-size:13px;">Email</td>
                <td style="padding:10px 0;border-bottom:1px solid #1e2d4a;"><a href="mailto:${email}" style="color:#29c4f8;">${email}</a></td>
              </tr>
              <tr>
                <td style="padding:10px 0;border-bottom:1px solid #1e2d4a;color:#94a3b8;font-size:13px;">Phone</td>
                <td style="padding:10px 0;border-bottom:1px solid #1e2d4a;">${phone || '—'}</td>
              </tr>
              <tr>
                <td style="padding:10px 0;border-bottom:1px solid #1e2d4a;color:#94a3b8;font-size:13px;">Service</td>
                <td style="padding:10px 0;border-bottom:1px solid #1e2d4a;">
                  <span style="background:#29c4f820;color:#29c4f8;padding:3px 10px;border-radius:20px;font-size:13px;">${service}</span>
                </td>
              </tr>
            </table>

            <div style="margin-top:24px;">
              <p style="color:#94a3b8;font-size:13px;margin:0 0 8px;">Message</p>
              <div style="background:#1e2d4a;border-radius:8px;padding:16px;font-size:14px;line-height:1.7;white-space:pre-wrap;">${message}</div>
            </div>

            <div style="margin-top:28px;text-align:center;">
              <a href="mailto:${email}" style="background:linear-gradient(135deg,#29c4f8,#1171b4);color:#fff;text-decoration:none;padding:12px 28px;border-radius:8px;font-size:14px;font-weight:600;">Reply to ${name}</a>
            </div>
          </div>
          <div style="padding:20px 40px;background:#0a1020;text-align:center;font-size:12px;color:#475569;">
            This message was sent from the contact form on mehenstechnology.com
          </div>
        </div>
      `,
    })

    res.json({ ok: true })
  } catch (err) {
    console.error('Mailtrap error:', err)
    res.status(500).json({ error: 'Failed to send message. Please try again.' })
  }
})

if (isProd) {
  app.get('*', (_req, res) => {
    res.sendFile(join(__dirname, 'dist', 'index.html'))
  })
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} [${isProd ? 'production' : 'development'}]`)
})
