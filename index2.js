// add money
const pinNumber = 1234;

const transactionData = []

// reuseable code for input filled
function reuseableConnected (id){
    const connected = document.getElementById(id).value
    return connected;
}

// reuseable code for available balance 
function reuseableConnected1 (id){
    const connected1 = parseInt(document.getElementById(id).innerText)
    return connected1;
}

// reuseable code for last line of input filled
function reuseableConnected2 (value){
    document.getElementById('available-balance').innerText = value
}

// reuseable code for card toggle
function reuseableConnected3(id){
    const forms = document.getElementsByClassName('toggle-form')

    for(const form of forms){
        form.style.display = 'none'
    }

    document.getElementById(id).style.display = 'block' 
}

// reuseable code for card color toggle
function reuseableConnected4(id){
    const formBtns = document.getElementsByClassName('form-btn')
    for(const formBtn of formBtns){
        formBtn.classList.remove('bg-[#0874f21a]')        
    }
    document.getElementById(id).classList.add('bg-[#0874f21a]')
}

// log out button
document.getElementById('logout-btn').addEventListener('click', function(){
    window.location.href="./index.html"
})

// add money
document.getElementById('add-money').addEventListener('click', function(event){
    event.preventDefault()
    const bank = reuseableConnected('bank')
    const accountNumber = reuseableConnected('account-number')
    const amount = parseInt( reuseableConnected('add-amount'))
    const pin =  parseInt( reuseableConnected('add-pin'))

    const availableBalance = reuseableConnected1('available-balance')

    if(amount <=0 ){
        alert('Invalid amount')
        return;
    }

    if(accountNumber.length !== 11){
        alert('Please Enter 11 Digit Account Number')
        return;
    }
    if(pin !== pinNumber){
        alert('Please Enter This Pin "1234" ')
        return;
    }

    const totalNewAvailableBalace = amount + availableBalance

   reuseableConnected2 (totalNewAvailableBalace)

   alert("🎉 Add Money Successfully!")

    const data = {
        name: "Add Money",
        time: new Date().toLocaleTimeString()
    }

    transactionData.push(data)

    // reset dropdown
    document.getElementById('bank').selectedIndex = 0   
    document.getElementById('account-number').value = ""
    document.getElementById('add-amount').value = ""
    document.getElementById('add-pin').value = ""

})

// Cashout money
const pinNumberTransferMoney = 1234;
document.getElementById('withdraw-money').addEventListener('click', function(){
    const withdrawAccountNumber =  reuseableConnected('withdraw-account-number')
    const withdrawAddAmount = parseInt( reuseableConnected('withdraw-add-amount'))
    const withdrawAddPin = parseInt( reuseableConnected('withdraw-add-pin'))

    const availableBalance = reuseableConnected1('available-balance')

    if(withdrawAddAmount <= 0 || withdrawAddAmount > availableBalance){
        alert('Invalid amount')
        return;
    }

    if(withdrawAccountNumber.length !== 11){
        alert('Please Enter 11 Digit Account Number')
        return;
    }
    if(withdrawAddPin !== pinNumberTransferMoney){
        alert('Please Enter This Pin "1234" ')
        return;
    }

    const remaingAmount = availableBalance - withdrawAddAmount

    reuseableConnected2 (remaingAmount)

    alert("🎉 Cashout Money Successfully!")

    const data = {
        name: "Cashout Money",
        time: new Date().toLocaleTimeString()
    }

    transactionData.push(data)

    // reset dropdown
    document.getElementById('withdraw-account-number').value = ""
    document.getElementById('withdraw-add-amount').value = ""
    document.getElementById('withdraw-add-pin').value = ""
})

// transfer money
const pinNumbers = 1234;
document.getElementById('transfer-money').addEventListener('click', function(){
    const withdrawAccountNumber =  reuseableConnected('transfer-account-number')
    const withdrawAddAmount = parseInt( reuseableConnected('transfer-add-amount'))
    const withdrawAddPin = parseInt( reuseableConnected('transfer-add-pin'))

    const availableBalance = reuseableConnected1('available-balance')

    if(withdrawAddAmount <= 0 || withdrawAddAmount > availableBalance){
        alert('Invalid amount')
        return;
    }

    if(withdrawAccountNumber.length !== 11){
        alert('Please Enter 11 Digit Account Number')
        return;
    }
    if(withdrawAddPin !== pinNumbers){
        alert('Please Enter This Pin "1234" ')
        return;
    }

    const remaingAmount = availableBalance - withdrawAddAmount

    reuseableConnected2 (remaingAmount)

    alert("🎉 Transfer Money Successfully!")

    const data = {
        name: "Transfer Money",
        time: new Date().toLocaleTimeString()
    }

    transactionData.push(data)

    // reset dropdown
    document.getElementById('transfer-account-number').value = ""
    document.getElementById('transfer-add-amount').value = ""
    document.getElementById('transfer-add-pin').value = ""
})


// get bonus
const getBonusCoupon = 'Iam a cow';
const bonus = 1000;

document.getElementById('coupon-money').addEventListener('click', function(event){
    event.preventDefault()
    const getBonusInput = reuseableConnected ('coupon')
    const availableBalance = reuseableConnected1('available-balance')

    if(getBonusInput === getBonusCoupon ){
        const newBalance = availableBalance + bonus
        reuseableConnected2(newBalance)

        // also push it to transactions
        const data = {
            name: "Bonus Received",
            time: new Date().toLocaleTimeString()
        }
        transactionData.push(data)

        alert("🎉 Bonus added Successfully!")
    } else {
        alert("❌ Invalid coupon code!")
    }

    document.getElementById('coupon').value = ""
})

// pay Bill
document.getElementById('pay-money').addEventListener('click', function(event){
    event.preventDefault()
    const bank = reuseableConnected('bank')
    const accountNumber = reuseableConnected('pay-number')
    const amount = parseInt( reuseableConnected('pay-amount'))
    const pin =  parseInt( reuseableConnected('pay-pin'))

    const availableBalance = reuseableConnected1('available-balance')

    if(amount <=0 ){
        alert('Invalid amount')
        return;
    }

    if(accountNumber.length !== 11){
        alert('Please Enter 11 Digit Account Number')
        return;
    }
    if(pin !== pinNumber){
        alert('Please Enter This Pin "1234" ')
        return;
    }

    const totalNewAvailableBalace = availableBalance - amount

   reuseableConnected2 (totalNewAvailableBalace)

    alert("🎉 PayBill Successfully!")

    const data = {
        name: "Pay Bill",
        time: new Date().toLocaleTimeString()
    }

    transactionData.push(data)

    // reset dropdown
    document.getElementById('bank').selectedIndex = 0   
    document.getElementById('pay-number').value = ""
    document.getElementById('pay-amount').value = ""
    document.getElementById('pay-pin').value = ""
})

// transactions delete
document.getElementById('delete').addEventListener('click', function(){
    // clear array
    transactionData.length = 0  

    // clear UI
    document.getElementById('transaction-card').innerHTML = ""
})

// transactions
document.getElementById('transaction-money-toggle').addEventListener('click', function(){
    const TransactionInfo = document.getElementById('transaction-card')

        TransactionInfo.innerHTML = ""

    for(const data of transactionData){
        const div = document.createElement('div')
        div.innerHTML= `        
            <div class="flex justify-between max-w-[490px] p-3 bg-white mx-auto">

            <div class="flex ">
                <div class="mr-3 flex items-center">
                    <img class="w-8" src="./image/wallet1.png" alt="">
                </div>
            <div>
                <h1>${data.name}</h1>
                <p>${data.time}</p>
            </div>
            </div>

            <div class="flex items-center">
                <i class="fa-solid fa-ellipsis-vertical"></i>
            </div>
        </div>        
        `
        TransactionInfo.appendChild(div)

    }
})


// togging for input section 1
document.getElementById('add-money-toggle').addEventListener('click', function(event){
    
    reuseableConnected3('add-money-section')

    reuseableConnected4('add-money-toggle')
})

// togging for input section 2
document.getElementById('cashout-money-toggle').addEventListener('click', function(event){
    
     reuseableConnected3('cashout-money-section')

    reuseableConnected4('cashout-money-toggle')
})

// togging for input section 3
document.getElementById('transfer-money-toggle').addEventListener('click', function(event){
    
     reuseableConnected3('transfer-money-section')

     reuseableConnected4('transfer-money-toggle')
})

// togging for input section 4
document.getElementById('get-money-toggle').addEventListener('click', function(event){
    
    reuseableConnected3('coupon-money-section')

    reuseableConnected4('get-money-toggle')
})

// togging for input section 5
document.getElementById('pay-money-toggle').addEventListener('click', function(event){
    
    reuseableConnected3('pay-money-section')

    reuseableConnected4('pay-money-toggle')
})

// togging for input section 6
document.getElementById('transaction-money-toggle').addEventListener('click', function(event){
    
    reuseableConnected3('transaction-money-section')

    reuseableConnected4('transaction-money-toggle')
})
