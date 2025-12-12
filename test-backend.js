async function testBackend() {
    try {
        console.log('Testing Create Order...');
        const res = await fetch('http://localhost:5000/api/create-order', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ amount: 100, currency: 'INR' })
        });

        if (res.ok) {
            const data = await res.json();
            console.log('Success:', data);
        } else {
            console.error('Error Status:', res.status);
            const text = await res.text();
            console.error('Error Body:', text);
        }
    } catch (error) {
        console.error('Fetch Failed:', error);
    }
}

testBackend();
