function register(event) {
    event.preventDefault();
    const email = document.getElementById('regemail').value;
    const password = document.getElementById('regpassword').value;
    if (email === '' || password === '') {
        alert('fill in all fields');
        return;
    }
    const userstext = localStorage.getItem('userslist') || '[]';
    const users = JSON.parse(userstext);
    const userexist = users.find(user => user.email === email);
    if (userexist) {
        alert('This email has already been registered.');
        return;
    }
    const newuser = {
        email: email,
        password: password
    };
    users.push(newuser);
    localStorage.setItem('userslist', JSON.stringify(users));
    window.location.href = 'index.html';
}
