function login(event) { 
    event.preventDefault();
    const typedemail = document.getElementById('loginEmail').value;
    const typedpassword = document.getElementById('loginPassword').value;
    
    const userstext = localStorage.getItem('userslist') || '[]'; 
    const users = JSON.parse(userstext);
    
    const inputemail = document.getElementById('loginEmail');
    const inputpassword = document.getElementById('loginPassword');
    const userfound = users.find(user =>
        user.email === typedemail && user.password === typedpassword
    );
    if (userfound) {
        alert('Login completed successfully');
        window.location.href = 'success.html';
    } else {
        inputemail.value = '';
        inputpassword.value = '';
        inputemail.placeholder = 'Incorrect username or password';
        inputpassword.placeholder = 'Incorrect username or password';
        inputemail.classList.add('error');
        inputpassword.classList.add('error');
    }
}
