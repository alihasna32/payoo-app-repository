// login button
document.getElementById('loginButton').addEventListener('click', function(event){
    event.preventDefault()
    const mobileNumber = 1234567890
    const pinNumber = 1234

    const mobileNumberValue = parseInt(document.getElementById('mobile-Number').value)

    const pinNumberValue = parseInt(document.getElementById('pin-Number').value)

    console.log(mobileNumberValue,pinNumberValue)


    if(mobileNumberValue === mobileNumber && pinNumberValue === pinNumber){
        window.location.href="./index2.html"
    }
    else(
        alert('mobileNumber = 1234567890 and pinNumber = 1234')
    )


})