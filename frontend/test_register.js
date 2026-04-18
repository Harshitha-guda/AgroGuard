const axios = require('axios');
const fs = require('fs');
const FormData = require('form-data');

async function test() {
  const form = new FormData();
  form.append('name', 'Test');
  form.append('email', 'test3@test.com');
  form.append('password', '1234');
  form.append('role', 'farmer');
  form.append('landDetails', '123');
  fs.writeFileSync('dummy.jpg', 'dummy');
  form.append('certificate', fs.createReadStream('dummy.jpg'));
  
  try {
    const res = await axios.post('http://localhost:5000/api/auth/register', form, {
      headers: form.getHeaders()
    });
    console.log("SUCCESS:", res.data);
  } catch (err) {
    console.log("ERROR:", err.response ? err.response.data : err.message);
  }
}
test();
