const fs = require('fs');

async function test() {
  const form = new FormData();
  form.append('name', 'Test');
  form.append('email', 'testnative3@example.com');
  form.append('password', '1234');
  form.append('role', 'farmer');
  form.append('landDetails', '123');
  
  fs.writeFileSync('dummy.jpg', 'dummy');
  const buffer = fs.readFileSync('dummy.jpg');
  form.append('certificate', new Blob([buffer], { type: 'image/jpeg' }), 'dummy.jpg');
  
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
test();
