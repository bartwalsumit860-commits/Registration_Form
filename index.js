const form = document.querySelector('#form')
const msg = document.querySelector('#message')

form.addEventListener('submit', async(e)=>{
    e.preventDefault();

    const name = document.querySelector("#name")
    const password = document.querySelector("#password")
    const email = document.querySelector("#email")

    const form = {
        "name":name,
        "password":password,
        "email":email
    }

    try{
        const res = await axios.post(
            'http://localhost:8000/api/v1/submit',
            form,
            "headers"{"Content-Type":'application/json'}
        )

        if(res.sucess){
            msg.textContent = 'Form Submitted sucessfull'
            msg.style.color = 'green'
            form.reset()
        }else{
            msg.textContent = 'Submition error(duplicate or something I guess)';
            msg.style.color = 'red'
        }

    }catch(error){
        msg.textContent = 'Server error';
        msg.style.color = 'red';

        console.log(error)
    }
});
