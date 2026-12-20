const formatFullDate = (dateStr) => {
    const date = new Date(dateStr);
    return new Intl.DateTimeFormat('es-ES', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    }).format(date);
};

const updateProjectProgress = ({
                                   id,
                                   name,
                                   url,
                                   isCompleted,
                                   startDateStr,
                                    endDateStr
}) => {
    const start = new Date(startDateStr).getTime();
    const end = new Date(endDateStr).getTime();
    const now = new Date().getTime();

    const total = end - start;
    if (total <= 0) return;

    const elapsed = now - start;
    const percentage = (elapsed / total) * 100;

    const titleEl = document.getElementById(`projectTitle${id}`);
    const bar = document.getElementById(`progressBar${id}`);
    const barContainer = bar ? bar.parentElement : null;
    const text = document.getElementById(`progressText${id}`);
    const datesSpan = document.getElementById(`project${id}-progress`);
    const actionEl = document.getElementById(`projectAction${id}`);

    if (text) {
        text.classList.remove('status-completed', 'status-delayed');
    }
    if (actionEl) {
        actionEl.innerHTML = '';
    }

   if (now < start) {
       if (datesSpan) {
           datesSpan.innerText = `Inicio: ${formatFullDate(startDateStr)}`;
       }
       if (text) {
           text.innerText = 'Próximamente...';
       }
       if (barContainer) {
           barContainer.style.display = 'none';
       }
       return;
   }

   if (now > end) {
       if (titleEl && name) {
           titleEl.innerText = name;
       }
       if (datesSpan) {
           datesSpan.innerText = `${formatFullDate(startDateStr)} - ${formatFullDate(endDateStr)}`;
       }
       if (barContainer) {
           barContainer.style.display = 'none';
       }

       if (isCompleted) {
           if (text) {
               text.innerText = 'Completado';
               text.classList.add('status-completed');
           }
           if (actionEl && url) {
               const link = document.createElement('a');
               link.href = url;
               link.target = '_blank';
               link.rel = 'noopener noreferrer';
               link.className = 'btn-project';
               link.innerText = 'Visitar proyecto';
               actionEl.appendChild(link);
           }
       } else if (text) {
           text.innerText = 'Atrasado';
           text.classList.add('status-delayed');
       }
       return;
   }

   if (datesSpan) {
       datesSpan.innerText = `${formatFullDate(startDateStr)} - ${formatFullDate(endDateStr)}`;
   }
   if (barContainer) {
       barContainer.style.display = '';
   }
   if (bar) {
       bar.style.width = `${percentage.toFixed(2)}%`;
   }
   if (text) {
       text.innerText = `${percentage.toFixed(2)}% completado`;
   }
};

const runAllProgress = () => {
    // Proyecto 1: Finalización en enero de 2027
    updateProjectProgress({
        id: 1,
        name: 'NexusOps (MERN)',
        url: '#',
        isCompleted: false,
        startDateStr: '2027-01-01T00:00:00',
        endDateStr: '2027-01-31T00:00:00'
    });
    // Proyecto 2: Finalización en febrero de 2027
    updateProjectProgress({
        id: 2,
        name: 'NexusOps (Java)',
        url: '#',
        isCompleted: false,
        startDateStr: '2027-02-01T00:00:00',
        endDateStr: '2027-02-28T00:00:00'
    });
};

setInterval(runAllProgress, 1000);
runAllProgress();