function Guvi(name, aadhar, email, type) {
    this.name = name;
    this.aadhar = aadhar;
    this.email = email;
    this.type = type;
}
display.prototype.validate = function (guvi) {
    if (guvi.name.length < 2 || guvi.aadhar.length !== 12 || guvi.email.length < 5) {
        return false;
    }
    else {
        return true;
    }
}
display.prototype.clear = function () {
    let guviform = document.getElementById('registerForm');
    guviform.reset();
}
display.prototype.add = function (guvi) {
    let tableBody = document.getElementById('tableBody');
    let uilist = `<tr>
    <td>${guvi.name}</td>
    <td>${guvi.aadhar}</td>
    <td>${guvi.email}</td>
    <td>${guvi.type}</td>
    </tr>`;
    tableBody.innerHTML += uilist;
}
display.prototype.show = function (type, displayMessage) {
    let message = document.getElementById('showmessage');
    message.innerHTML = `<div class="alert alert-${type}" role="alert">
  ${displayMessage}
</div>`
    setTimeout(function () {
        message.innerHTML = ''
    }, 3000)
}

let guviform = document.getElementById('registerform');
guviform.addEventListener('submit', GuviFormSubmit);

function GuviFormSubmit(e) {
    e.preventDefault()
    console.log('form is getting submitted');
    let name = document.getElementById('name').value;
    let aadhar = document.getElementById('aadhar').value;
    let email = document.getElementById('email').value;
    let male = document.getElementById('male');
    let female = document.getElementById('female');
    console.log(name, aadhar, email, male, female);
    let type;
    if (male.checked) {
        type = male.value;
    }
    else if (female.checked) {
        type = female.value;
    }
    
    let data = new Guvi(name, aadhar, email, type);
    console.log(data);
    let displayObj= new display();
    if (displayObj.validate(data)) {
        displayObj.add(data)
        displayObj.clear()
        displayObj.show('success', 'Registration is successful')
    }
    else {
        displayObj.show('danger', 'Registration is failed pleasefill out the form properly...')
        displayObj.clear()
    }
}



function display() { }