const express = require('express');
const nodemailer = require('nodemailer');
const contactRouter = express.Router();

// transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "sourabhsinghgsc@gmail.com",
    pass: process.env.EMAIL_PASS
  }
});

// route
contactRouter.post("/", async (req, res) => {

  const { name, email, message } = req.body;

  try {

    await transporter.sendMail({
      from: "Portfolio Contact Form",

      replyTo: email,

      to: "sourabhsinghgsc@gmail.com",
      subject: `New Contact Form Message from ${name}`,
      text: `
        Name: ${name}
        Email: ${email}
        Message: ${message}
      `,
    });

    res.send("Email sent successfully ✅");

  } catch (err) {

    res.status(500).send("Email sending failed ❌");

  }

});

module.exports = contactRouter;