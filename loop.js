let loginBtn = document.getElementById('loginBtn');
let username = document.getElementById('username');
let password = document.getElementById('password');

loginBtn.addEventListener('click', function(){
  if(!username.value || !password.value){
    return alert('Username atau password harus di isi!');}

  if(password.value != 'Ale'){
    alert('Username atau Password Salah');
    return 1;
  }
  alert('hallo')
});
