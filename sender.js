const crypto = require("crypto");

const http = require("http");

const secret = "my-test-secret";

const data = {
  productId: "NS-SHOES-001",
  stock: 8
};

const payload = JSON.stringify(data);

const signature = crypto
  .createHmac("sha256", secret)
  .update(payload)
  .digest("hex");

 console.log("Signature:", signature);

const options = {
  hostname: "localhost",
  port: 3000,
  path: "/webhook",
  method: "POST",
  headers: {
    "Content-Type": "application/json",
   "x-webhook-signature": signature
  }
};

const request = http.request(options, (response) => {
  let result = "";

  response.on("data", (chunk) => {
    result += chunk;
  });

  response.on("end", () => {
    console.log("Server response:", result);
  });
});

request.on("error", (error) => {
  console.error("Error:", error.message);
});

request.write(payload);
request.end();