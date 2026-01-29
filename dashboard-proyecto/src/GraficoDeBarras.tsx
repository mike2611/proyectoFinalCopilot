import { Bar } from 'react-chartjs-2';

type GraficoDeBarrasProps = {
  titulo: string;
  datos: any;
  options?: any;
};

export default function GraficoDeBarras({ titulo, datos, options }: GraficoDeBarrasProps) {
  const defaultOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: titulo,
      },
    },
  };
  return <Bar data={datos} options={options ?? defaultOptions} />;
}
