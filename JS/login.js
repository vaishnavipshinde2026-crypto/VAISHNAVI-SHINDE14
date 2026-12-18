document.getElementById('loginForm').addEventListener('submit',
  function(e)
{  
  e.preventDefault();

  const username= document.getElementById('username').value.trim();
  const password =document.getElementById('password').value.trim();

  const usernameError =document.getElementById('usernameerror');
  const passwordError =document.getElementById('passworderror');

  usernameError.textContent= '';
  passwordError.textContent='';

  let isValid =true;

  if (username=== ' ')
      {   
        usernameError.textContent ='username is required.';
        isValid=false;

      } else if (username.length < 3) { 
        usernameError.textContent ='username must be atleast 3 characters';
        isValid=false;
        
      } else if (username.length > 15) { 
        usernameError.textContent ='username can not exceed 15 character';
        isValid=false;

      }else if (!/^[a-zA-Z0-9]+$/.test(username)) { 
        usernameError.textContent ='username mustbe alphabet only.';
        isValid=false;
      }



  if(password==='')
      {   
        passwordError.textContent ='password is required';
        isValid=false;

      } else if (password.length< 3) { 
        passwordError.textContent ='password must be atleast 6 characters';
        isValid=false;
        
      } else if (password.length> 15) { 
        passwordError.textContent ='password can not exceed 20 character';
        isValid=false;

      }else if (!/[a-z]/.test(password)) { 
        passwordError.textContent ='password must contain at least one uppercase.';
        isValid=false; 

      }else if (!/[0-9]/.test(password)){
        passwordError.textContent='password contain atleast one digit';
        isValid=false;

      }else if (/\s/.test(password)){
        passwordError.textContent='password can not contain spaces';
        isValid=false;

      }
      }

      if (isValid)
      {  
        alert('login succesful');
      }
  



});