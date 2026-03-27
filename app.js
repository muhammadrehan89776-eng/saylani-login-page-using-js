var arr = [];

function showLogin() {
    document.getElementById("login-form").style.display = "block";
    document.getElementById("create-password").style.display = "none";

    document.getElementById("login-tab").classList.add("active");
    document.getElementById("create-tab").classList.remove("active");
}

function showCreate() {
    document.getElementById("login-form").style.display = "none";
    document.getElementById("create-password").style.display = "block";

    document.getElementById("create-tab").classList.add("active");
    document.getElementById("login-tab").classList.remove("active");
}

function createPassword() {
    var createCNIC = document.getElementById("create-cnic").value.trim();
    var dob = document.getElementById("dob").value;
    var createPass = document.getElementById("create-pass").value.trim();

    if (createCNIC === '' && dob === '' && createPass === '') {
        alert("Please fill all fields");
        return;
    } else if (createCNIC === '') {
        alert("Enter your CNIC");
        return;
    } else if (dob === '') {
        alert("Enter your date of birth");
        return;
    } else if (createPass === '') {
        alert("Enter your password");
        return;
    } else if (createCNIC.length !== 13 || isNaN(createCNIC)) {
        alert("CNIC must be 13 digits only");
        return;
    }

    var object = { createCNIC, dob, createPass };
    arr.push(object);

    alert("Account Created Sucessfully!");
    localStorage.setItem("data", JSON.stringify(object));
    document.getElementById("create-password").style.display = 'none';
    document.getElementById("login-form").style.display = 'block';
    showLogin();
    document.getElementById("create-cnic").value = '';
    document.getElementById("dob").value = '';
    document.getElementById("create-pass").value = '';
}

function login() {
    var loginCNIC = document.getElementById("login-cnic").value.trim();
    var loginPass = document.getElementById("login-pass").value.trim();

    var storedData = localStorage.getItem("data");

    console.log("Login Input CNIC:", loginCNIC);
    console.log("Login Input Pass:", loginPass);
    console.log("Stored Data:", storedData);

    if (!storedData) {
        alert("No account found. Please create password first.");
        return;
    }

    storedData = JSON.parse(storedData);

    if (loginCNIC === storedData.createCNIC.trim() && loginPass === storedData.createPass.trim()) {
        alert("Login Successfully!");
        document.getElementById("login-form").style.display = 'none';
        document.getElementById("create-password").style.display = 'none';
        document.getElementById("btn").style.display = 'none';
        document.getElementById("logo").style.display = 'none';
        document.getElementById("h3").style.display = 'none';
        document.getElementById("login-tab").style.display = 'none';
        document.getElementById("create-tab").style.display = 'none';
        document.getElementById("h1").style.display = 'block';
        document.getElementById("login-cnic").value = '';
        document.getElementById("login-pass").value = '';
    } else {
        alert("CNIC or Password is incorrect!");
    }

}