
var records = []
var editIndex = -1
var first = document.getElementById("one")
var second = document.getElementById("two")
var third = document.getElementById("three")
function pop(editing) {
    document.getElementById("welcome").style.display = "none";
    document.getElementById("table").style.display = "none";
    document.getElementById("record").style.display = "none";
    var popd = document.createElement("div");
    popd.id = "popup";
    popd.innerHTML =
        "<h1>ENTER YOUR DETAILS</h1><br><br>" +
        "Name:<input type='text' id='name' placeholder='Enter your name' ><br><br>" +
        "Date of birth:<input type='date' id='dob'><br><br>" +
        "Gender:" +
        " <input type='radio' name='gender' value='male'>Male" +
        "<input type='radio' name='gender' value='female'>Female<br><br>" +
        "Mobile number: <input type='number' id='mobile' placeholder='Enter your mobile number'><br><br>" +
        "Email id:<input type='email' id='email' placeholder='Enter your email id'><br><br>";

    var btn = document.createElement("button");
    btn.textContent = "submit";
    btn.onclick = submitform;
    popd.appendChild(btn);
    document.getElementById("popup-area").appendChild(popd);

    if (editing == true && editIndex > -1) {
        var r = records[editIndex]
        document.getElementById("name").value = r.name;
        document.getElementById("dob").value = r.dob;
        document.getElementById("mobile").value = r.mobile;
        document.getElementById("email").value = r.email;
        document.querySelector("input[name='gender'][value='" + r.gender + "']").checked = true;
    }
}
function submitform() {

    var name = document.getElementById("name").value
    var date = document.getElementById("dob").value
    var genderEl = document.querySelector('input[name="gender"]:checked');
    var mobile = document.getElementById("mobile").value
    var email = document.getElementById("email").value

    if (!name) {
        alert("Please enter the name");
        return;
    }
    if (!date) {
        alert("Please select the date ");
        return;
    }
    if (!genderEl) {
        alert("Please select a gender");
        return;
    }
    if (!mobile) {
        alert("Please enter the mobile number ");
        return;
    }
    if (!email) {
        alert("Please enter the emailid ");
        return;
    }
    var data = {
        name: name,
        dob: date,
        gender: genderEl.value,
        mobile: mobile,
        email: email
    }
    if (editIndex > -1) {
        records[editIndex] = data;
        editIndex = -1
    } else { records.push(data) }

    renderTable();

    document.getElementById("popup").remove();
    document.getElementById("welcome").style.display = "block";
    document.getElementById("table").style.display = "block";
    document.getElementById("record").style.display = "none";
}
function renderTable() {
    var details = document.getElementById("details");
    details.innerHTML = "";

    if (records.length === 0) return;

    var table = document.createElement("table");
    var head = table.insertRow();
    ["Name", "Date of birth", "Gender", "Mobile Number", "Email Id"].forEach(function (h) {
        var th = document.createElement("th");
        th.textContent = h;
        head.appendChild(th);
    });
    records.forEach(function (rec, index) {
        var row = table.insertRow();
        [rec.name, rec.dob, rec.gender, rec.mobile].forEach(function (value) {
            row.insertCell().textContent = value;
        });
        var emailCell = row.insertCell();

        var emailText = document.createElement("span");
        emailText.textContent = rec.email;
        emailCell.appendChild(emailText);

        var actions = document.createElement("span");
        actions.style.marginLeft = "15px";
        actions.style.visibility = "hidden";

        var editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";
        editBtn.onclick = function () { editRecord(index); };

        var delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.className = "delete-btn";
        delBtn.onclick = function () { deleteRecord(index); };

        actions.appendChild(editBtn);
        actions.appendChild(delBtn);
        emailCell.appendChild(actions);
        row.onmouseenter = function () { actions.style.visibility = "visible"; };
        row.onmouseleave = function () { actions.style.visibility = "hidden"; };
    });

    details.appendChild(table);
}

function editRecord(index) {
    editIndex = index;
    document.getElementById("details").innerHTML = "";
    pop(true);
}
function deleteRecord(index) {
    if (confirm("Are you sure you want to delete this record?")) {
        records.splice(index, 1);
        renderTable();
    }
}



