const {Resend} = require(`resend`)
require(`dotenv`).config()

const resendKey = process.env.RESEND_API_KEY

const resend = new Resend(resendKey)

const fromCircus = "CirCus_Project <noreply@mail.kwarapolydata.com.ng>";
const MyMail = process.env.MYMAIL
const MyCompanyMail = process.env.MY_COMPANY_MAIL;


async function SendContactMail({ email, contact, project }) {
    try {
        const { data, err } = await resend.emails.send({
            from: fromCircus,
            to: MyMail,
            subject: `New Project Inquiry from ${email}`,
            cc: MyCompanyMail,
            html: `
                <!DOCTYPE html>
                <html>
                <head>
                  <meta charset="UTF-8">
                  <meta name="viewport" content="width=device-width, initial-scale=1.0">
                </head>
                <body style="margin:0;padding:0;background:#f4f4f4;font-family:'Helvetica Neue',Arial,sans-serif">

                  <div style="max-width:560px;margin:40px auto;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.08)">

                    <!-- Header -->
                    <div style="background:#0a0a0a;padding:28px 32px;text-align:center">
                      <p style="font-size:22px;color:#00f0a8;margin:0;font-weight:700;letter-spacing:1px">CirCus Web</p>
                      <p style="font-size:11px;color:rgba(255,255,255,0.4);margin:4px 0 0;letter-spacing:2px;text-transform:uppercase">New Project Inquiry</p>
                    </div>

                    <!-- Alert Banner -->
                    <div style="background:#00f0a8;padding:10px 32px;text-align:center">
                      <p style="font-size:12px;font-weight:700;color:#0a0a0a;margin:0;letter-spacing:1px;text-transform:uppercase">📧 Someone wants to work with you</p>
                    </div>

                    <!-- Body -->
                    <div style="padding:32px">

                      <!-- Sender Info -->
                      <p style="font-size:13px;font-weight:700;color:#888;letter-spacing:1px;text-transform:uppercase;margin:0 0 12px">Sender Details</p>

                      <table style="width:100%;border-collapse:collapse;margin-bottom:24px">
                        <tr>
                          <td style="padding:10px 14px;background:#f9f9f9;border-radius:6px 6px 0 0;border-bottom:1px solid #f0f0f0;width:120px">
                            <span style="font-size:11px;font-weight:700;color:#888;text-transform:uppercase;letter-spacing:0.5px">Email</span>
                          </td>
                          <td style="padding:10px 14px;background:#f9f9f9;border-radius:6px 6px 0 0;border-bottom:1px solid #f0f0f0">
                            <a href="mailto:${email}" style="font-size:13px;color:#00b37a;text-decoration:none;font-weight:600">${email}</a>
                          </td>
                        </tr>
                        <tr>
                          <td style="padding:10px 14px;background:#f9f9f9;border-radius:0 0 6px 6px">
                            <span style="font-size:11px;font-weight:700;color:#888;text-transform:uppercase;letter-spacing:0.5px">Reach via</span>
                          </td>
                          <td style="padding:10px 14px;background:#f9f9f9;border-radius:0 0 6px 6px">
                            <span style="font-size:13px;color:#333">${contact || "Not provided"}</span>
                          </td>
                        </tr>
                      </table>

                      <!-- Project Description -->
                      <p style="font-size:13px;font-weight:700;color:#888;letter-spacing:1px;text-transform:uppercase;margin:0 0 12px">Project Description</p>

                      <div style="background:#f9f9f9;border-left:3px solid #00f0a8;border-radius:0 8px 8px 0;padding:16px 20px;margin-bottom:28px">
                        <p style="font-size:14px;color:#333;line-height:1.8;margin:0;white-space:pre-wrap">${project}</p>
                      </div>

                      <!-- CTA -->
                      <div style="text-align:center">
                        <a href="mailto:${email}" style="display:inline-block;background:#0a0a0a;color:#00f0a8;text-decoration:none;padding:12px 28px;border-radius:8px;font-size:13px;font-weight:700;letter-spacing:0.5px">
                          Reply to ${email}
                        </a>
                      </div>

                    </div>

                    <!-- Footer -->
                    <div style="background:#f9f9f9;padding:16px 32px;border-top:1px solid #f0f0f0;text-align:center">
                      <p style="font-size:11px;color:#aaa;margin:0">This message was sent via your portfolio contact form</p>
                      <p style="font-size:11px;color:#aaa;margin:4px 0 0">CirCus Web · Full Stack Development</p>
                    </div>

                  </div>
                </body>
                </html>
            `
        });

        if (data) {
            console.log(`Project Mail 📧 Email sent to ${MyMail} and ${MyCompanyMail} is in copy`);
        } else {
            console.log(err);
        }
    } catch (error) {
        console.log(error);
        console.error(error);
    }
}

module.exports = {
    SendContactMail
}