var user = prompt("0 dan 20 gacha son tanlang");

var random = Math.trunc(Math.random() * 21);

if (user == random) {
    alert("Siz yuttingiz!");
} else {
    alert("Siz yutqazdingiz! Random son: " + random);
}