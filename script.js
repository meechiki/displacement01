let chart;

document.getElementById('inputForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const u = parseFloat(document.getElementById('u').value);
    const a = parseFloat(document.getElementById('a').value);
    const t = parseFloat(document.getElementById('t').value);
    const intervals = parseInt(document.getElementById('interval').value);

    // 1. คำนวณ Displacement ณ เวลา t
    const displacement = u * t + 0.5 * a * t * t;
    document.getElementById('s').value = displacement.toFixed(2);

    // 2. ขยายเวลาเป็น 2 เท่า (2 * t)
    const totalTime = 2 * t;
    const data = [];

    for (let i = 0; i <= intervals; i++) {
        const time = (totalTime / intervals) * i;
        const s = u * time + 0.5 * a * time * time;
        data.push({ x: time, y: s });
    }

    const ctx = document.getElementById('myChart').getContext('2d');
    const pointColors = data.map(point => Math.abs(point.x - t) < (totalTime / intervals / 2) ? 'red' : 'rgba(75, 192, 192, 1)');

    if (chart) {
        chart.data.datasets[0].data = data;
        chart.data.datasets[0].pointBackgroundColor = pointColors;
        chart.update();
    } else {
        chart = new Chart(ctx, {
            type: 'scatter',
            data: {
                datasets: [{
                    label: 's = ut + (1/2)at^2',
                    data: data,
                    backgroundColor: 'rgba(75, 192, 192, 1)',
                    borderColor: 'rgba(75, 192, 192, 1)',
                    showLine: true,
                    fill: false,
                    pointRadius: 5,
                    pointBackgroundColor: pointColors
                }]
            },
            options: {
                scales: {
                    x: {
                        type: 'linear',
                        position: 'bottom',
                        title: {
                            display: true,
                            text: 'Time (t)'
                        }
                    },
                    y: {
                        title: {
                            display: true,
                            text: 'Displacement (s)'
                        }
                    }
                }
            }
        });
    }
});