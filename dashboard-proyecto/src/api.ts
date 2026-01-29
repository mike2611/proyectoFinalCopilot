export async function fetchProjectMetrics() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          nombre: "Proyecto A",
          tareasCompletadas: 120,
          bugsReportados: 15,
          horasRegistradas: 300,
        },
        {
          nombre: "Proyecto B",
          tareasCompletadas: 80,
          bugsReportados: 8,
          horasRegistradas: 200,
        },
        {
          nombre: "Proyecto C",
          tareasCompletadas: 150,
          bugsReportados: 20,
          horasRegistradas: 400,
        },
      ]);
    }, 1000);
  });
}