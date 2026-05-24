const express = require(`express`);
const app = express();
require(`dotenv`).config();
const bodyParser = require(`body-parser`);
const cors = require(`cors`);
const rateLimit = require('express-rate-limit');
const { SendContactMail } = require(`./utilitis/sendMail`);
const port = process.env.port || 8000;




const allowedOrigin = process.env.ALLOWED_ORIGIN
;

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || origin === allowedOrigin) {
        callback(null, true);
      } else {
        callback(new Error(`NOT ALLOWED BY CORS`));
      }
    },
  }),
);

app.use(bodyParser.json());
app.use(express.json());



const contactLimit = rateLimit({
  windowMs : 24 * 60 * 60 * 1000,
  max: 2,
  message: {error: `Too many messages sent. Please try again later.`}
})


app.post(`/contact`, contactLimit, async (req, res) => {
  const { email, contact, project } = req.body;

  try {
    if (!email || !project || !contact) {
      return res.status(400).json({ error: `Please Complete Required Field` });
    } 
    
    else if(project.length > 1000 || contact.length > 200){
      return res.status(400).json({ error: "Input exceeds allowed length" });
    }
    
    else {
      await SendContactMail({ email, contact, project });

      return res.status(200).json({
        message: `Message Sent Successfully`,
      });
    }
  } catch (error) {
    console.error(error)
    return res.status(500).json({error: `Server Error`})
  }
});
app.listen(port, () => {
  console.log(`app listening on ${port}`);
});
