import { useEffect, useState } from 'react'
import { fetchProjectMetrics } from './api';

import './App.css'
import { Line } from 'react-chartjs-2';
import {   Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import GraficoDeBarras from './GraficoDeBarras';

type Project = {
  nombre: string;
  tareasCompletadas: number;
  bugsReportados: number;
  horasRegistradas: number;
};

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

function App() {
  // Create a state variable to hold project data
  const [projects, setProjects] = useState<Project[]>([]);

  // Use a side effect to fetch project data when the component mounts call fetchProjectsMetrics that can be exported from api.ts
  useEffect(() => {
    fetchProjectMetrics().then((data) => setProjects(data as Project[]));
  }, []);

// Render the dashboard title
// Render a bar chart using react-chartjs-2 to display the number of completed tasks for each project


const data = {
  labels: projects.map((project) => project.nombre),
  datasets: [
    {
      label: 'Tareas Completadas',
      data: projects.map((project) => project.tareasCompletadas),
      backgroundColor: 'rgba(54, 162, 235, 0.5)',
    },
  ],
};

const options = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top' as const,
    },
    title: {
      display: true,
      text: 'Tareas Completadas por Proyecto',
    },
  },
};



//Render a line chart component that shows the bugs reported by project.
const lineData = {
  labels: projects.map((project) => project.nombre),
  datasets: [
    {
      label: 'Bugs Reportados',
      data: projects.map((project) => project.bugsReportados),
      borderColor: 'rgba(255, 99, 132, 1)',
      backgroundColor: 'rgba(255, 99, 132, 0.2)',
      fill: true,
      tension: 0.4,
    },
  ],
};

const lineOptions = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top' as const,
    },
    title: {
      display: true,
      text: 'Bugs Reportados por Proyecto',
    },
  },
};


return (
    <>
      <h1>Dashboard de Proyectos</h1>

      {projects.length > 0 ? (
        <>
          <GraficoDeBarras titulo="Tareas Completadas por Proyecto" datos={data} options={options} />
          <Line data={lineData} options={lineOptions} />

          <h2>Resumen de Proyectos</h2>
          <table style={{ margin: '0 auto', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={{ border: '1px solid #ccc', padding: '8px' }}>Nombre</th>
                <th style={{ border: '1px solid #ccc', padding: '8px' }}>Tareas Completadas</th>
                <th style={{ border: '1px solid #ccc', padding: '8px' }}>Bugs Reportados</th>
                <th style={{ border: '1px solid #ccc', padding: '8px' }}>Horas Registradas</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((p) => (
                <tr key={p.nombre}>
                  <td style={{ border: '1px solid #ccc', padding: '8px' }}>{p.nombre}</td>
                  <td style={{ border: '1px solid #ccc', padding: '8px' }}>{p.tareasCompletadas}</td>
                  <td style={{ border: '1px solid #ccc', padding: '8px' }}>{p.bugsReportados}</td>
                  <td style={{ border: '1px solid #ccc', padding: '8px' }}>{p.horasRegistradas}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      ) : (
        <p>Cargando datos...</p>
      )}
    </>
  )
}

export default App
