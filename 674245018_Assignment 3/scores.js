let scores = [78, 92, 45, 67, 88, 54, 39, 81, 95, 72];

let result = "<h3>คะแนนทั้งหมด</h3>";
result += scores.join(", ") + "<br><br>";

let total = 0;

let pass = 0;
let fail = 0;

for (let i = 0; i < scores.length; i++) {
    total += scores[i];

    if (scores[i] >= 50) {
        pass++;
    } else {
        fail++;
    }
}

let average = total / scores.length;

result += "<b>คะแนนรวม:</b> " + total + "<br>";
result += "<b>คะแนนเฉลี่ย:</b> " + average.toFixed(2) + "<br>";
result += "<b>จำนวนคนที่สอบผ่าน:</b> " + pass + " คน<br>";
result += "<b>จำนวนคนที่สอบไม่ผ่าน:</b> " + fail + " คน";

document.getElementById("result").innerHTML = result;