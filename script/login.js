// console.log('hello')


const loginBTN=document.getElementById('login-btn').addEventListener('click',function(){
    // console.log('login button clicked')
    const inputNumber=document.getElementById('number-btn')
const inputBtn=inputNumber.value ;
console.log(inputBtn)


const digitalNumber=document.getElementById('digit-btn')
const digitalBtn=digitalNumber.value ;
console.log(digitalBtn)

if(inputBtn=="01858642997" && digitalBtn=='9029'){
    alert('Login Successful!!!!')

    window.location.assign("indexhome.html");
}
else{
    alert('Login Failed!!!')
    inputNumber.value="";
    digitalNumber.value="";
    return;
}


})