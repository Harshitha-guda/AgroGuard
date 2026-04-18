const fs = require('fs');

async function testRegister() {
    const FormData = require('form-data');
    const form = new FormData();
    form.append('name', 'Test User');
    form.append('email', 'testuser@example.com');
    form.append('password', 'password123');
    form.append('role', 'farmer');
    form.append('landDetails', '123 Test Ave');
    
    // Ensure we have a dummy file
    fs.writeFileSync('dummy.jpg', 'dummy image content');
    form.append('certificate', fs.createReadStream('dummy.jpg'));

    try {
        const response = await fetch('http://localhost:5000/api/auth/register', {
            method: 'POST',
            body: form,
            headers: form.getHeaders()
        });
        const data = await response.json();
        console.log("Status:", response.status);
        console.log("Response:", data);
    } catch (err) {
        console.error("Error:", err);
    }
}
testRegister();
