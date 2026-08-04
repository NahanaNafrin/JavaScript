

 async function login(){
  var payload={
    username:document.getElementById("username").value,
    password:document.getElementById("password").value
  }
  var response = await fetch('https://dummyjson.com/auth/login',{
    method:'POST',
    headers:{
      'Content-Type':'application/json'
    },
    body:JSON.stringify(payload)
  })
  if(response.status==200){
    var data = await response.json();
    localStorage.setItem("Token_new",data.accessToken)
    console.log("success")
  }else{
    document.getElementById("errormessage").innerText="Invalid credentials"
  }
  console.log(response,data)
  console.log("Token",data.accessToken)
}