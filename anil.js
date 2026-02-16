function showYear() {
  let branch = document.getElementById("branch").value;

  if (branch !== "") {
    document.getElementById("yearBox").style.display = "block";
  }
}

function showSemester() {
  let year = document.getElementById("year").value;
  let semBox = document.getElementById("semBox");
  let semesterSelect = document.getElementById("semester");

  semesterSelect.innerHTML = "<option value=''>-- Choose Semester --</option>";

  if (year === "1st") {
    addSemesters(["1st Sem", "2nd Sem"]);
  }
  else if (year === "2nd") {
    addSemesters(["3rd Sem", "4th Sem"]);
  }
  else if (year === "3rd") {
    addSemesters(["5th Sem", "6th Sem"]);
  }
  else if (year === "4th") {
    addSemesters(["7th Sem", "8th Sem"]);
  }

  semBox.style.display = "block";
}

function addSemesters(semList) {
  let semesterSelect = document.getElementById("semester");

  semList.forEach(sem => {
    let option = document.createElement("option");
    option.text = sem;
    option.value = sem;
    semesterSelect.add(option);
  });
}

function showDownload() {
  let semester = document.getElementById("semester").value;

  if (semester !== "") {
    document.getElementById("downloadBox").style.display = "block";
  }
}

function downloadPaper() {
  let branch = document.getElementById("branch").value;
  let year = document.getElementById("year").value;
  let semester = document.getElementById("semester").value;

  document.getElementById("result").innerHTML =
    "📄 Downloading Question Paper for " + branch + " - " + year + " (" + semester + ")";
}

function downloadSolution() {
  let branch = document.getElementById("branch").value;
  let year = document.getElementById("year").value;
  let semester = document.getElementById("semester").value;

  document.getElementById("result").innerHTML =
    "✅ Downloading Solution for " + branch + " - " + year + " (" + semester + ")";
}