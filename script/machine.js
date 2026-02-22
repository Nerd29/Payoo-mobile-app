function showOnly(id){
    // console.log('show clicked')
    const addMoney=document.getElementById('add-money')
    const cashOut=document.getElementById('cash-out')
    const sendMoney=document.getElementById('Send-Money')
    const getBonus=document.getElementById('Get-Bonus')
    const history=document.getElementById('history')
    // const addMoney=document.getElementById('add-money')
    // const addMoney=document.getElementById('add-money')
    addMoney.classList.add('hidden')
    cashOut.classList.add('hidden')
    sendMoney.classList.add('hidden')
    getBonus.classList.add('hidden')
    history.classList.add('hidden')

    const selected=document.getElementById(id)
    selected.classList.remove('hidden')

    

}