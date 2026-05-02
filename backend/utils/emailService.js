import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});

export const sendEmail = async (options) => {
  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to: options.to,
    subject: options.subject,
    html: options.html
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('Email sent successfully');
  } catch (error) {
    console.error('Email send error:', error);
    throw error;
  }
};

export const sendBookingConfirmation = async (booking, user, trip) => {
  const html = `
    <h1>Booking Confirmation</h1>
    <p>Dear ${user.name},</p>
    <p>Your booking has been confirmed!</p>
    <h2>Booking Details</h2>
    <p><strong>Booking ID:</strong> ${booking._id}</p>
    <p><strong>Trip:</strong> ${trip.title}</p>
    <p><strong>Destination:</strong> ${trip.destination}</p>
    <p><strong>Total Amount:</strong> $${booking.totalAmount}</p>
    <p><strong>Number of Travelers:</strong> ${booking.travelers.length}</p>
    <p>Thank you for choosing TrekTrove!</p>
  `;

  await sendEmail({
    to: user.email,
    subject: 'Booking Confirmation - TrekTrove',
    html
  });
};

export const sendWelcomeEmail = async (user) => {
  const html = `
    <h1>Welcome to TrekTrove!</h1>
    <p>Dear ${user.name},</p>
    <p>Thank you for registering with TrekTrove. We're excited to help you plan your next adventure!</p>
    <p>You can now browse our trips and make bookings through your account.</p>
    <p>Happy travels!</p>
  `;

  await sendEmail({
    to: user.email,
    subject: 'Welcome to TrekTrove',
    html
  });
};
