
const zarovka = document.getElementById('zarovka');
const rozsvitBtn = document.getElementById('rozsvit');
const zhasniBtn = document.getElementById('zhasni');



rozsvitBtn.addEventListener('click', () => {
	zarovka.src = 'roz_zar.png';
	zarovka.style.filter = 'drop-shadow(0 0 40px #ffd700)';
});

zhasniBtn.addEventListener('click', () => {
	zarovka.src = 'zhasn_zar.png';
	zarovka.style.filter = 'drop-shadow(0 0 10px #8882) grayscale(60%)';
});

// Pro lepší UX: rozsvítit žárovku i klávesou Enter na tlačítku
[rozsvitBtn, zhasniBtn].forEach(btn => {
	btn.addEventListener('keyup', e => {
		if (e.key === 'Enter' || e.key === ' ') btn.click();
	});
});
