var jpdbBaseURL = "http://api.login2explore.com:5577";
var jpdbIRL = "/api/irl";
var jpdbIML = "/api/iml";
var schoolDBName = "SCHOOL-DB";
var studentRelationName = "STUDENT-TABLE";
var connToken = "YOUR_CONNECTION_TOKEN"; // Replace with your actual JPDB connection token

// Initialize form state on page load
$(document).ready(function () {
    resetForm();
});

function saveRecNo2LS(jsonObj) {
    var lvData = JSON.parse(jsonObj.data);
    localStorage.setItem("recno", lvData.rec_no);
}

function getRollNoAsJsonObj() {
    var rollNo = $("#rollNo").val().trim();
    var jsonStr = {
        id: rollNo
    };
    return JSON.stringify(jsonStr);
}

function disableAllFields() {
    $("#fullName").prop("disabled", true);
    $("#studentClass").prop("disabled", true);
    $("#birthDate").prop("disabled", true);
    $("#address").prop("disabled", true);
    $("#enrollmentDate").prop("disabled", true);
}

function enableAllFields() {
    $("#fullName").prop("disabled", false);
    $("#studentClass").prop("disabled", false);
    $("#birthDate").prop("disabled", false);
    $("#address").prop("disabled", false);
    $("#enrollmentDate").prop("disabled", false);
}

function resetForm() {
    $("#rollNo").val("");
    $("#fullName").val("");
    $("#studentClass").val("");
    $("#birthDate").val("");
    $("#address").val("");
    $("#enrollmentDate").val("");

    $("#rollNo").prop("disabled", false);
    disableAllFields();

    $("#save").prop("disabled", true);
    $("#update").prop("disabled", true);
    $("#reset").prop("disabled", true);

    $("#rollNo").focus();
}

function fillData(jsonObj) {
    saveRecNo2LS(jsonObj);
    var record = JSON.parse(jsonObj.data).record;
    $("#fullName").val(record.fullName);
    $("#studentClass").val(record.studentClass);
    $("#birthDate").val(record.birthDate);
    $("#address").val(record.address);
    $("#enrollmentDate").val(record.enrollmentDate);
}

function validateData() {
    var rollNo = $("#rollNo").val().trim();
    var fullName = $("#fullName").val().trim();
    var studentClass = $("#studentClass").val().trim();
    var birthDate = $("#birthDate").val().trim();
    var address = $("#address").val().trim();
    var enrollmentDate = $("#enrollmentDate").val().trim();

    if (rollNo === "") {
        alert("Roll No is missing");
        $("#rollNo").focus();
        return "";
    }
    if (fullName === "") {
        alert("Full Name is missing");
        $("#fullName").focus();
        return "";
    }
    if (studentClass === "") {
        alert("Class is missing");
        $("#studentClass").focus();
        return "";
    }
    if (birthDate === "") {
        alert("Birth Date is missing");
        $("#birthDate").focus();
        return "";
    }
    if (address === "") {
        alert("Address is missing");
        $("#address").focus();
        return "";
    }
    if (enrollmentDate === "") {
        alert("Enrollment Date is missing");
        $("#enrollmentDate").focus();
        return "";
    }

    var jsonStrObj = {
        id: rollNo,
        fullName: fullName,
        studentClass: studentClass,
        birthDate: birthDate,
        address: address,
        enrollmentDate: enrollmentDate
    };
    return JSON.stringify(jsonStrObj);
}

function getStudent() {
    var rollNoJsonObj = getRollNoAsJsonObj();
    var getRequest = createGET_BY_KEYRequest(connToken, schoolDBName, studentRelationName, rollNoJsonObj);

    jQuery.ajaxSetup({ async: false });
    var resJsonObj = executeCommandAtGivenBaseUrl(getRequest, jpdbBaseURL, jpdbIRL);
    jQuery.ajaxSetup({ async: true });

    if (resJsonObj.status === 400) {
        // Primary key does not exist -> Enable Save & Reset
        enableAllFields();
        $("#save").prop("disabled", false);
        $("#reset").prop("disabled", false);
        $("#update").prop("disabled", true);
        $("#fullName").focus();
    } else if (resJsonObj.status === 200) {
        // Primary key exists -> Display data, disable PK, enable Update & Reset
        $("#rollNo").prop("disabled", true);
        fillData(resJsonObj);
        enableAllFields();
        $("#save").prop("disabled", true);
        $("#update").prop("disabled", false);
        $("#reset").prop("disabled", false);
        $("#fullName").focus();
    }
}

function saveData() {
    var jsonStrObj = validateData();
    if (jsonStrObj === "") {
        return "";
    }
    var putRequest = createPUTRequest(connToken, jsonStrObj, schoolDBName, studentRelationName);

    jQuery.ajaxSetup({ async: false });
    var resJsonObj = executeCommandAtGivenBaseUrl(putRequest, jpdbBaseURL, jpdbIML);
    jQuery.ajaxSetup({ async: true });

    alert("Record saved successfully!");
    resetForm();
}

function updateData() {
    $("#update").prop("disabled", true);
    var jsonChg = validateData();
    if (jsonChg === "") {
        $("#update").prop("disabled", false);
        return "";
    }
    var updateRequest = createUPDATERecordRequest(
        connToken,
        jsonChg,
        schoolDBName,
        studentRelationName,
        localStorage.getItem("recno")
    );

    jQuery.ajaxSetup({ async: false });
    var resJsonObj = executeCommandAtGivenBaseUrl(updateRequest, jpdbBaseURL, jpdbIML);
    jQuery.ajaxSetup({ async: true });

    alert("Record updated successfully!");
    resetForm();
}
