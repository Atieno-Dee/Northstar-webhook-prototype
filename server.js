const express = require("express");
const crypto = require("crypto");

const app = express();

const SECRET = "my-test-secret";

app.use(express.json());

app.post("/webhook", (req, res) => {
    const signature = req.headers["x-webhook-signature"];

    const payload = JSON.stringify(req.body);

    const expectedSignature = crypto
        .createHmac("sha256", SECRET)
        .update(payload)
        .digest("hex");

    if (signature !== expectedSignature) {
        return res.status(401).json({
            message: "Invalid webhook signature"
        });
    }

    res.json({
        message: "Webhook verified successfully",
        data: req.body
    });
});

app.listen(3000, () => {
    console.log("Webhook server running on port 3000");
});