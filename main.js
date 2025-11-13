
// Render charts on the Impacts page if canvas exists
function renderCharts(){
  if(typeof Chart === 'undefined') return;
  const ctx1 = document.getElementById('chart-sources');
  if(ctx1){
    new Chart(ctx1, {
      type: 'pie',
      data: {
        labels: ['Academic Pressure','Parental Expectations','Social Media','Peer Pressure','Relationships','Health Issues'],
        datasets: [{ data: [35,20,15,12,10,8], tension:0.3}]
      }
    });
  }
  const ctx2 = document.getElementById('chart-symptoms');
  if(ctx2){
    new Chart(ctx2, {
      type: 'bar',
      data: {
        labels: ['Headache','Insomnia','Fatigue','Digestive','Appetite Loss'],
        datasets: [{ data: [70,65,80,50,55], barPercentage:0.6 }]
      },
      options: { scales: { y: { beginAtZero:true } } }
    });
  }
  const ctx3 = document.getElementById('chart-stress-perf');
  if(ctx3){
    new Chart(ctx3, {
      type: 'line',
      data: { labels: ['10%','30%','50%','70%','90%'], datasets:[{ label:'Avg Performance', data:[90,80,65,50,35], fill:false }] },
      options: { scales: { y: { beginAtZero:true, max:100 } } }
    });
  }
}

document.addEventListener('DOMContentLoaded', renderCharts);
