const nodemailer = require('nodemailer');

// Create test account and send demo email

  // Create transporter with test credentials

  const transporter = nodemailer.createTransport({
   service: "gmail",
    auth: {
      user:" vivekkamannavar@klebcahubli.in",
      pass: "xsuw llkl ctfq vqwm",
    }
  });

  // Send test email
  transporter.sendMail({
    from: 'vivekkamannavar@gmail.com',
    to: 'sachintamashetti2005@gmail.com',
    subject: 'Nodemailer Demo',
    text: 'Hello! This is a test email.',
    html: '<h1>hi this is real mail</h1><p>This is a test email.</p>'
  }, (error, info) => {
    if (error) {
      console.log('Error:', error.message);
    } else {
      console.log('✅ Email sent successfully!');
      console.log('Preview URL:', nodemailer.getTestMessageUrl(info));
    }
  });

