function calculateGrade() {
    const name = document.getElementById('studentName').value;
    const marks1 = parseInt(document.getElementById('marks1').value);
    const marks2 = parseInt(document.getElementById('marks2').value);
    const marks3 = parseInt(document.getElementById('marks3').value);
    const marks4 = parseInt(document.getElementById('marks4').value);

    const total = marks1 + marks2 + marks3 + marks4;
    const average = (total / 4).toFixed(2);

    let grade = '';

    if (average >= 90) {
        grade = 'A';
    } else if (average >= 80) {
        grade = 'B';
    } else if (average >= 70) {
        grade = 'C';
    } else if (average >= 50) {
        grade = 'D';
    } else {
        grade = 'F';
    }

    document.getElementById('result').innerHTML = `
        <h3>Result for ${name}</h3>
        <p><strong>Total Marks:</strong> ${total}</p>
        <p><strong>Average Marks:</strong> ${average}</p>
        <p><strong>Grade:</strong> ${grade}</p>
    `;
}
