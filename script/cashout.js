const cashoutBtn = document.getElementById('cashout-btn').addEventListener('click',function(){
    // 1.Agent Number taken and verify
    const numberBtn = document.getElementById('number-btn')
    const numberCheck = numberBtn.value ;
    console.log(numberCheck)
    if(numberCheck.length!==11 || numberCheck!=="01823511555"){
        alert('Wrong Agent Number')
        return;
    }


    // 2.Cash Amount calculate
    const amountBtn=document.getElementById('Amount-btn')
    const mainBalance=document.getElementById('Main-balance')
    const balanceCheck=mainBalance.innerText
    console.log(balanceCheck)

    const amountCheck=amountBtn.value 
    console.log(amountCheck)

    const newBalance=Number(balanceCheck)-Number(amountCheck)
    if(newBalance<0){
        alert('Insufficient Amount!!!!')
        return;
    }
    else{
    console.log(newBalance)
    }
// 3.Pin check
    const digitBtn= document.getElementById('digit-btn')
    const digit=digitBtn.value 
    console.log(digit)
    if(digit==="9029"){
        alert('Cashout Successful!!!')
       mainBalance.innerText=newBalance;

        const history=document.getElementById('history-container')
       const newHistory=document.createElement('div')
   
       newHistory.innerHTML=`<div class="bg-neutral/50 p-5"> Cash out ${amountCheck} Taka successful from 
             Account No: ${"01858642997"}  
              at ${new Date()}</div>`
        history.append(newHistory)
    }
    else{
        alert('Incorrect Pin!!')
        return;
    }

})