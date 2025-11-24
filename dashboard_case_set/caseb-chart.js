// caseSet-chart.js
document.addEventListener('DOMContentLoaded', () => {
  const ctx = document.getElementById('dailyChart');
  if (!ctx) return;

  // label วัน (ตัวอย่าง 7 วัน)
  const labels = [
    'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'
  ];

  // ข้อมูลตัวอย่าง OK / NG
  const okData =  [210, 195, 180, 160, 150, 140, 130];
  const ngData =  [10,   15,  12,  18,  20,  17,  14];

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        {
          label: 'OK',
          data: okData,
          backgroundColor: 'rgba(72, 132, 255, 0.9)',
          borderRadius: 4,
          maxBarThickness: 30
        },
        {
          label: 'NG',
          data: ngData,
          backgroundColor: 'rgba(255, 99, 132, 0.9)',
          borderRadius: 4,
          maxBarThickness: 30
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: 'index',
        intersect: false
      },
      plugins: {
        legend: {
          position: 'right',
          labels: {
            boxWidth: 14,
            boxHeight: 14,
            padding: 12
          }
        },
        tooltip: {
          callbacks: {
            label: ctx => `${ctx.dataset.label}: ${ctx.parsed.y} pcs`
          }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { font: { size: 11 } }
        },
        y: {
          beginAtZero: true,
          grid: { color: '#e5edff' },
          ticks: { stepSize: 50, font: { size: 11 } },
          title: {
            display: true,
            text: 'Parts (pcs)',
            font: { size: 12 }
          }
        }
      }
    }
  });
});
