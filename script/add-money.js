document.getElementById('add-money-btn').addEventListener('click',function(){
    // 1.account Number taken and verify
    
    const bankAccount=document.getElementById("bank-name")
    const bankName=bankAccount.value 
    // console.log(bankName)

    if(bankName=="Select a bank"){
        alert("Please select a bank")
        return;
    }
    const accountNumber = document.getElementById('account-number')
    const accountCheck = accountNumber.value ;
    console.log(accountCheck)
    if(accountCheck.length!==11 || accountCheck!=="01858642997"){
        alert('Wrong Account Number')
        return;
    }


    // 2.Cash Amount calculate
    const addAmountBtn=document.getElementById('add-amount-btn')
    const mainBalance=document.getElementById('Main-balance')
    const balanceCheck=mainBalance.innerText
    console.log(balanceCheck)

    const addAmountCheck=addAmountBtn.value 
    console.log(addAmountCheck)

    const newBalance=Number(balanceCheck)+Number(addAmountCheck)
    if(newBalance<0){
        alert('Insufficient Amount!!!!')
        return;
    }
    else{
    console.log(newBalance)
    }
// // 3.Pin check
    const digitBtn= document.getElementById('add-money-digit-btn')
    const digit=digitBtn.value 
    console.log(digit)
    if(digit==="9029"){
        alert(`Add money successful from 
            ${bankName} 
            at ${new Date()}`)     //Template literal format
       mainBalance.innerText=newBalance;
    //    transaction history
       const history=document.getElementById('history-container')
       const newHistory=document.createElement('div')
   
       newHistory.innerHTML=`<div class="bg-neutral/50 p-5">Add money successful from 
              ${bankName} ,Account No:${accountCheck}
              at ${new Date()}</div>`
        history.append(newHistory)
    }
    else{
        alert('Incorrect Pin!!')
        return;
     }


})