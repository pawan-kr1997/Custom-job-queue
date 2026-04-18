const chart = echarts.init(document.getElementById('chart'));

const option = {
  tooltip: {
    trigger: 'axis',
  },

  legend: {
    top: 0,
  },

  xAxis: {
    type: 'time',
    splitNumber: 5,
    axisLabel: {
      hideOverlap: true,
    },
  },

  yAxis: {
    type: 'value',
    position: 'right',
  },

  series: [
    {
      name: 'Pending',
      type: 'line',
      showSymbol: false,
      smooth: true,
      lineStyle: { color: '#f59e0b' },
      itemStyle: { color: '#f59e0b' },
      data: [],
    },
    {
      name: 'Success',
      type: 'line',
      showSymbol: false,
      smooth: true,
      lineStyle: { color: '#10b981' },
      itemStyle: { color: '#10b981' },
      data: [],
    },
    {
      name: 'Failed',
      type: 'line',
      showSymbol: false,
      smooth: true,
      lineStyle: { color: '#ef4444' },
      itemStyle: { color: '#ef4444' },
      data: [],
    },
  ],
};

chart.setOption(option);

const WINDOW_SIZE = 20 * 1000;

function addData() {
  const now = new Date();

  option.series[0].data.push([now, Math.random() * 10]);
  option.series[1].data.push([now, Math.random() * 50]);
  option.series[2].data.push([now, Math.random() * 5]);

  const start = new Date(now - WINDOW_SIZE);

  chart.setOption({
    series: option.series,
    xAxis: {
      min: start,
      max: now,
    },
  });
}

setInterval(addData, 1000);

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
