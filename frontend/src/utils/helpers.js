export const AQI_COLORS = {
  1: '#00e676',
  2: '#ffee58',
  3: '#ffa726',
  4: '#ef5350',
  5: '#ab47bc'
};

export const AQI_LABELS = {
  1: 'Good',
  2: 'Fair',
  3: 'Moderate',
  4: 'Poor',
  5: 'Very Poor'
};

export const getAQIColor = (value) => AQI_COLORS[value] || '#888';
export const getAQILabel = (value) => AQI_LABELS[value] || 'Unknown';

export const getTempColor = (temp) => {
  if (temp < 0) return '#90caf9';
  if (temp < 10) return '#64b5f6';
  if (temp < 20) return '#4db6ac';
  if (temp < 30) return '#ffb74d';
  if (temp < 38) return '#ff7043';
  return '#e53935';
};

export const formatNumber = (n) => {
  if (!n) return 'N/A';
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`;
  return n.toString();
};

export const formatDate = (d) => {
  if (!d) return 'N/A';
  return new Date(d).toLocaleString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
};
