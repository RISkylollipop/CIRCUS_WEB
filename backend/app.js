const express = require(`express`);
const app = express();
require(`dotenv`).config();
const bodyParser = require(`body-parser`);
const cors = require(`cors`);
const { SendContactMail } = require(`./utilitis/sendMail`);
const port = process.env.port || 8000;

// const allowedOrigin = `http://localhost:5175/`;
// app.use(
//   cors({
//     origin: (origin, callback) => {
//       if (!origin || allowedOrigin.includes(origin)) {
//         callback(null, true);
//       } else {
//         callback(new Error(`NOT ALLOWED BY CORS`));
//       }
//     },
//   }),
// );

app.use(cors())
app.use(bodyParser.json());
app.use(express.json());

app.post(`/contact`, async (req, res) => {
  const { email, contact, project } = req.body;
  console.log(req.body);
  try {
    if (!email || !project || !contact) {
      return res.status(401).json({ error: `Please Complete Required Field` });
    } else {
      await SendContactMail({ email, contact, project });
      console.log(`All request Processed`);   
      return res.status(200).json({
        message: `message Email Sent`,
      });
    }
  } catch (error) {
    console.error(error)
    return res.status(400).json({error: `Server Error`})
  }
});
app.listen(port, () => {
  console.log(`app listening on ${port}`);
});
