const texts = [
	"Bentar, Bentar..",
	"Jangan Skip Dulu 😆",
	"Aku Heran deh<br>Sama Kamu..",
	"Kok Bisa yaa? 🤔",
	"Makin Hari..",
	"Makin Cantik ajaa 😋💓",
];
function mulaiTeksDelay(){
  setTimeout(() => {
    showElements();
    teksAnimasi(texts[currentIndex], 15);
  }, 300); // Teks 1
  setTimeout(() => {
    nextSection(15);
  }, 1050); // Teks 2  
  setTimeout(() => {
    nextSection(18);
  }, 2100); // Teks 3
  setTimeout(() => {
    nextSection(15);
  }, 3600); // Teks 4
  setTimeout(() => {
    nextSection(15);
  }, 4300); // Teks 5
  setTimeout(() => {
    nextSection(22);
  }, 5000); // Teks 6
}