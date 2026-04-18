const fs = require('fs');

async function testTxt() {
  const form = new FormData();
  form.append('name', 'Test');
  form.append('email', 'testtxt@example.com');
  form.append('password', '1234');
  form.append('role', 'farmer');
  form.append('landDetails', '123');
  
  fs.writeFileSync('dummy.txt', 'dummy txt');
  const buffer = fs.readFileSync('dummy.txt');
  form.append('certificate', new Blob([buffer], { type: 'text/plain' }), 'dummy.txt');
  
  try {
    const res = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      body: form
    });
    const data = await res.text();
    console.log("Status:", res.status);
    console.log("Response:", data);
  } catch (err) {
    console.log("Error:", err);
  }
}
testTxt();
