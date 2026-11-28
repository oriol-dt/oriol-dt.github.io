const updateProjectProgress = (startDateStr, endDateStr, barId, textId) => {
    const start = new Date(startDateStr).getTime();
    const end = new Date(endDateStr).getTime();
    const now = new Date().getTime();

    const total = end - start;
    const elapsed = now - start;

    let percentage = (elapsed / total) * 100;
    percentage = Math.min(Math.max(percentage, 0), 100);

    const bar = document.getElementById(barId);
    const text = document.getElementById(textId);

    if (bar && text) {
        bar.style.width = percentage.toFixed(2) + "%";

        if (now < start) {
            text.innerText = "Próximamente...";
            bar.style.width = "0%";
        } else {
            text.innerText = percentage.toFixed(2) + '% completado';
        }
    }
};

const runAllProgress = () => {
    // Proyecto 1: Finalización en diciembre de 2026
    updateProjectProgress('2026-12-01T00:00:00', '2026-12-31T00:00:00', 'progressBar1', 'progressText1');
    // Proyecto 2: Finalización en enero de 2027
    updateProjectProgress('2027-01-01T00:00:00', '2027-01-31T00:00:00', 'progressBar2', 'progressText2');
};

setInterval(runAllProgress, 1000);
runAllProgress();