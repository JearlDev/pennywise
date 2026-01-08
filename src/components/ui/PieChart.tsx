type PieChartData = {
  label: string;
  value: number;
  color: string;
};

type PieChartProps = {
  data: PieChartData[];
  size?: number;
};

export default function PieChart({ data, size = 200 }: PieChartProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0);

  let currentAngle = 0;
  const slices = data.map((item) => {
    const percentage = (item.value / total) * 100;
    const angle = (percentage / 100) * 360;
    const startAngle = currentAngle;
    currentAngle += angle;

    return {
      ...item,
      percentage,
      startAngle,
      angle,
    };
  });

  const createSlicePath = (startAngle: number, angle: number) => {
    const startRad = (startAngle - 90) * (Math.PI / 180);
    const endRad = (startAngle + angle - 90) * (Math.PI / 180);
    const radius = 50;

    const x1 = 50 + radius * Math.cos(startRad);
    const y1 = 50 + radius * Math.sin(startRad);
    const x2 = 50 + radius * Math.cos(endRad);
    const y2 = 50 + radius * Math.sin(endRad);

    const largeArc = angle > 180 ? 1 : 0;

    return `M 50 50 L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`;
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className="transform -rotate-90"
    >
      {slices.map((slice, index) => (
        <path
          key={index}
          d={createSlicePath(slice.startAngle, slice.angle)}
          fill={slice.color}
          className="transition-opacity hover:opacity-80"
        />
      ))}
    </svg>
  );
}
