    let role = prompt("Enter your role (Admin, Manager, Employee, Intern):");
    let experience = parseInt(prompt("Enter your years of experience:"));
    let department = prompt("Enter your department (e.g., IT, HR, Sales, etc.):");

    if (role === "Admin") {
      alert("Access Granted");
    } else if (role === "Manager"  && experience >= 2) {
      alert("Access Granted");
    } else if (role === "Employee" && experience > 3 && (department === "IT" || department === "HR")) {
      alert("Access Granted");
    } else if (role === "Intern") {
      alert("Access Denied");
    } else {
      alert("Access Denied");
    }