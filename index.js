
const form = document.querySelector('#form');
const msg = document.querySelector('#message');

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.querySelector("#name").value;
    const password = document.querySelector("#password").value;
    const email = document.querySelector("#email").value;

    const f = {
        name,
        password,
        email
    };

    try {
        const res = await fetch(
            'http://localhost:3000/api/v1/submit',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(f)
            }
        );

        const data = await res.json();

        if (res.ok && data.success) {
            msg.textContent = 'Form submitted successfully!';
            msg.style.color = 'green';
            console.log(data)
            form.reset();
        } else {
            msg.textContent = data.message || 'Submission failed!';
            msg.style.color = 'red';
        }

    } catch (error) {
        msg.textContent = 'Server error!';
        msg.style.color = 'red';

        console.error(error);
    }
});
