import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import Razorpay from 'razorpay';
import crypto from 'crypto';
import nodemailer from 'nodemailer';

const app = express();
app.use(express.json());
app.use(cors());

// Initialize Razorpay
const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Routes
app.get('/', (req, res) => {
    res.send('Improps Backend Running');
});

// Create Order Endpoint
app.post('/api/create-order', async (req, res) => {
    try {
        const { amount, currency = 'INR' } = req.body;

        const options = {
            amount: amount * 100, // Razorpay works in smallest currency unit (paise)
            currency,
            receipt: `order_${Date.now()}`,
        };

        const order = await razorpay.orders.create(options);
        res.json(order);
    } catch (error) {
        console.error('Error creating order:', error);
        res.status(500).json({ error: 'Failed to create order' });
    }
});

// Verify Payment & Send Email Endpoint
app.post('/api/verify-payment', async (req, res) => {
    try {
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
            orderDetails
        } = req.body;

        // Verify Signature
        const body = razorpay_order_id + "|" + razorpay_payment_id;
        const expectedSignature = crypto
            .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
            .update(body.toString())
            .digest('hex');

        if (expectedSignature !== razorpay_signature) {
            return res.status(400).json({ status: 'failure', message: 'Invalid Signature' });
        }

        // Send Email to Seller
        await sendOrderEmail(orderDetails);

        res.json({ status: 'success', message: 'Payment verified and email sent' });
    } catch (error) {
        console.error('Error verifying payment:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// Email Helper Function
async function sendOrderEmail(data) {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        console.warn('Email credentials missing, skipping email.');
        return;
    }

    const transporter = nodemailer.createTransport({
        service: 'gmail', // Or your preferred provider
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
    });

    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: 'seller@improps.com', // In real app, make this dynamic or config
        subject: `New Order Received - ${data.customer.email}`,
        html: `
            <h2>New Order Alert</h2>
            <p><strong>Customer:</strong> ${data.customer.email}</p>
            <p><strong>Address:</strong> ${data.customer.address}</p>
            <h3>Items:</h3>
            <ul>
                ${data.items.map(item => `<li>${item.name} x ${item.quantity} - ₹${item.price}</li>`).join('')}
            </ul>
            <h3>Total: ₹${data.total}</h3>
            <p><strong>Payment ID:</strong> ${data.paymentId}</p>
        `
    };

    await transporter.sendMail(mailOptions);
    console.log('Order email sent to seller');
}

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
