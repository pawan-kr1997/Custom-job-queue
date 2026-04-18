const container = document.getElementById('chart');

const chart = LightweightCharts.createChart(container, {
  width: container.clientWidth,
  height: container.clientHeight,

  layout: {
    background: { color: '#ffffff' },
    textColor: '#6b7280',
  },

  leftPriceScale: {
    visible: false,
  },

  rightPriceScale: {
    visible: true,
    borderColor: '#e5e7eb',
  },

  grid: {
    vertLines: { visible: false },
    horzLines: { visible: true, color: '#e5e7eb' },
  },

  timeScale: {
    timeVisible: true,
    secondsVisible: true,
    borderColor: '#e5e7eb',
  },

  handleScroll: false,
  handleScale: false,
});

chart.subscribeCrosshairMove(param => {
  const pending = param.seriesPrices.get(pendingSeries);
  const success = param.seriesPrices.get(successSeries);
  const failed = param.seriesPrices.get(failedSeries);

  document.getElementById('pending-val').textContent = pending ?? '-';
  document.getElementById('success-val').textContent = success ?? '-';
  document.getElementById('failed-val').textContent = failed ?? '-';
});

const pendingSeries = chart.addLineSeries({
  color: '#f59e0b',
  lineWidth: 1.5,
  lastValueVisible: false,
  priceLineVisible: false,
  lineType: 2,
});

const successSeries = chart.addLineSeries({
  color: '#10b981',
  lineWidth: 1.5,
  lastValueVisible: false,
  priceLineVisible: false,
  lineType: 2,
});

const failedSeries = chart.addLineSeries({
  color: '#ef4444',
  lineWidth: 1.5,
  lastValueVisible: false,
  priceLineVisible: false,
  lineType: 2,
});

function addData() {
  const now = Math.floor(Date.now() / 1000);

  const pending = Math.floor(Math.random() * 10);
  const success = Math.floor(Math.random() * 50);
  const failed = Math.floor(Math.random() * 5);

  // ✅ smooth incremental updates
  pendingSeries.update({ time: now, value: pending });
  successSeries.update({ time: now, value: success });
  failedSeries.update({ time: now, value: failed });
}

// simulate real-time
setInterval(addData, 1000);

// handle resize
window.addEventListener('resize', () => {
  chart.applyOptions({
    width: container.clientWidth,
    height: container.clientHeight,
  });
});

//List

const listContainer = document.getElementById('job-list');

function addJob(job) {
  const item = document.createElement('div');
  item.className = 'list-item';

  item.innerHTML = `
    <span class="time">[${job.time}]</span>
    <span class="status ${job.status}">${job.status}</span>
    <span class="message">${job.message}</span>
  `;

  listContainer.appendChild(item);
}

setInterval(() => {
  addJob({
    time: new Date().toLocaleTimeString(),
    status: ['complete', 'failed', 'processing'][Math.floor(Math.random() * 3)],
    message: ['#Job-128 processed in 42ms', '#Job-129 running (userId=42)', '#Job-130 timeout (500ms)', '#Job-130 retry 1/3'][
      Math.floor(Math.random() * 3)
    ],
  });
}, 2000);
