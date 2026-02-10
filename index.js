const { GoogleGenerativeAI } = require("@google/generative-ai");
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const express = require("express");
const app = express();
app.use(express.json());
function isPrime(num) {
  if (num < 2) return false;
  for (let i = 2; i * i <= num; i++) {
    if (num % i === 0) return false;
  }
  return true;
}

function gcd(a, b) {
  while (b !== 0) {
    const temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}
function lcm(a, b) {
  return (a * b) / gcd(a, b);
}

app.get("/health", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: "tanishka1146.be23@chitkara.edu.in"
  });
});

app.post("/bfhl", async (req, res) => {

  const body = req.body;
  const keys = Object.keys(body);

  if (keys.length !== 1) {
    return res.status(400).json({
      is_success: false,
      message: "Exactly one key is required"
    });
  }
  const key = keys[0];
  const value = body[key];
  if (key === "fibonacci") {
    if (typeof value !== "number" || value < 0) {
      return res.status(422).json({
        is_success: false,
        message: "Fibonacci value must be a non-negative number"
      });
    }

    const fib = [];
    for (let i = 0; i < value; i++) {
      if (i === 0) fib.push(0);
      else if (i === 1) fib.push(1);
      else fib.push(fib[i - 1] + fib[i - 2]);
    }

    return res.status(200).json({
      is_success: true,
      official_email: "tanishka1146.be23@chitkara.edu.in",
      data: fib
    });
  }
  if (key === "prime") {
    if (!Array.isArray(value)) {
      return res.status(422).json({
        is_success: false,
        message: "Prime value must be an array"
      });
    }

    const primes = value.filter(
      (num) => typeof num === "number" && isPrime(num)
    );

    return res.status(200).json({
      is_success: true,
      official_email: "tanishka1146.be23@chitkara.edu.in",
      data: primes
    });
  }
  if (key === "hcf") {
    if (!Array.isArray(value) || value.length === 0) {
      return res.status(422).json({
        is_success: false,
        message: "HCF value must be a non-empty array"
      });
    }

    let result = value[0];
    for (let i = 1; i < value.length; i++) {
      result = gcd(result, value[i]);
    }

    return res.status(200).json({
      is_success: true,
      official_email: "tanishka1146.be23@chitkara.edu.in",
      data: result
    });
  }

  if (key === "lcm") {
    if (!Array.isArray(value) || value.length === 0) {
      return res.status(422).json({
        is_success: false,
        message: "LCM value must be a non-empty array"
      });
    }

    let result = value[0];
    for (let i = 1; i < value.length; i++) {
      result = lcm(result, value[i]);
    }

    return res.status(200).json({
      is_success: true,
      official_email: "tanishka1146.be23@chitkara.edu.in",
      data: result
    });
  }

// 🔹 AI Text Analysis (Mocked)
if (key === "text") {
  if (typeof value !== "string") {
    return res.status(422).json({
      is_success: false,
      message: "Text must be a string"
    });
  }

  return res.status(200).json({
    is_success: true,
    official_email: "tanishka1146.be23@chitkara.edu.in",
    data: `AI processed text: ${value}`
  });
}
  return res.status(400).json({
    is_success: false,
    message: "Unsupported key"
  });
});


const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
