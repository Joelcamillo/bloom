// Clock pill shown permanently at the top of each secondary screen.
// Same origin as the notch, so it reads the 24h setting from shared localStorage.
const el = document.getElementById("clock")!;
const tick = () => {
	el.textContent = new Date().toLocaleTimeString([], {
		hour: "2-digit",
		minute: "2-digit",
		hour12: localStorage.getItem("bloom-time-format-24h") !== "true"
	});
};
tick();
setInterval(tick, 1000);
