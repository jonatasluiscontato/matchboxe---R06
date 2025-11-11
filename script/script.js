document.querySelectorAll('.match').forEach(btn => {
  btn.addEventListener('click', () => {
    alert("🔥 Match realizado com sucesso!");
  });
});

document.querySelectorAll('.bet').forEach(btn => {
  btn.addEventListener('click', () => {
    alert("💰 50 Fight Coins apostados com sucesso!");
  });
});
