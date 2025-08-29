const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

// Hardcoded user details (replace with yours)
const FULL_NAME = "bhumika_roy";   // lowercase full name
const DOB = "25032003";            // ddmmyyyy
const EMAIL = "bhumika0325@gmail.com";
const ROLL_NUMBER = "22BCE1171";

// Helper function for concat_string
function buildConcatString(alphabets) {
  return alphabets
    .join("")
    .split("")
    .reverse()
    .map((ch, idx) => (idx % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase()))
    .join("");
}

// POST /bfhl route
app.post("/bfhl", (req, res) => {
  try {
    const { data } = req.body;

    if (!Array.isArray(data)) {
      return res.status(400).json({
        is_success: false,
        message: "Invalid input. 'data' must be an array."
      });
    }

    let odd_numbers = [];
    let even_numbers = [];
    let alphabets = [];
    let special_characters = [];
    let sum = 0;

    data.forEach(item => {
      if (/^-?\d+$/.test(item)) { // check if number (allows negative)
        let num = parseInt(item, 10);
        if (num % 2 === 0) {
          even_numbers.push(item);
        } else {
          odd_numbers.push(item);
        }
        sum += num;
      } else if (/^[a-zA-Z]+$/.test(item)) {
        alphabets.push(item.toUpperCase());
      } else {
        special_characters.push(item);
      }
    });

    const concat_string = buildConcatString(alphabets);

    res.status(200).json({
      is_success: true,
      user_id: `${FULL_NAME}_${DOB}`,
      email: EMAIL,
      roll_number: ROLL_NUMBER,
      odd_numbers,
      even_numbers,
      alphabets,
      special_characters,
      sum: sum.toString(),
      concat_string
    });
  } catch (error) {
    res.status(500).json({ is_success: false, error: error.message });
  }
});

// GET /bfhl route (for browser check)
app.get("/bfhl", (req, res) => {
  res.json({
    message: "GET /bfhl is working ",
    hint: "Use POST /bfhl with { data: [...] } to test full functionality"
  });
});

// health check
app.get("/", (req, res) => {
  res.send("BFHL API is running ");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
