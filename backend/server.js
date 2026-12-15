
import express from "express";
import cors from "cors";
import "dotenv/config";
import { randomUUID } from "crypto";

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_URL
}));

app.use(express.json());

const CASHFREE_URL =
  process.env.CASHFREE_ENV === "PRODUCTION"
    ? "https://api.cashfree.com/pg"
    : "https://sandbox.cashfree.com/pg";

app.get("/", (req, res) => {
  res.send("AMAZOMTEC STORE Backend is running");
});

app.post("/api/create-order", async (req, res) => {
  try {
    const { amount, name, phone, email } = req.body;

    if (!amount || Number(amount) <= 0 ||
        !name || !phone || !/^[0-9]{10}$/.test(phone)) {
      return res.status(400).json({
        error: "Valid amount, name and 10-digit phone required"
      });
    }

    const orderId = "AMZ_" + randomUUID().replaceAll("-", "");

    const response = await fetch(`${CASHFREE_URL}/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-version": "2025-01-01",
        "x-client-id": process.env.CASHFREE_APP_ID,
        "x-client-secret": process.env.CASHFREE_SECRET_KEY
      },
      body: JSON.stringify({
        order_id: orderId,
        order_amount: Number(Number(amount).toFixed(2)),
        order_currency: "INR",
        customer_details: {
          customer_id: "AMZ_" + phone,
          customer_name: name,
          customer_phone: phone,
          customer_email: email || "customer@example.com"
        },
        order_meta: {
          return_url: process.env.RETURN_URL
        }
      })
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(400).json({
        error: data.message || "Cashfree order failed"
      });
    }

    res.json({
      order_id: data.order_id,
      payment_session_id: data.payment_session_id
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
});

app.get("/api/verify-order/:orderId", async (req, res) => {
  try {
    const response = await fetch(
      `${CASHFREE_URL}/orders/${encodeURIComponent(req.params.orderId)}`,
      {
        headers: {
          "x-api-version": "2025-01-01",
          "x-client-id": process.env.CASHFREE_APP_ID,
          "x-client-secret": process.env.CASHFREE_SECRET_KEY
        }
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(400).json({ error: "Verification failed" });
    }

    res.json({
      order_id: data.order_id,
      order_status: data.order_status,
      payment_status: data.order_status === "PAID" ? "SUCCESS" : "PENDING"
    });

  } catch (error) {
    res.status(500).json({ error: "Verification error" });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`AMAZOMTEC Backend running on port ${PORT}`);
});
