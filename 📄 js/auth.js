function login(){
    const role = document.getElementById("role").value;

    if(role === "admin"){
        window.location.href = "dashboard-admin.html";
    } else {
        window.location.href = "dashboard-user.html";
    }
}
