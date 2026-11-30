// Fechas de la semana y consultas sobre el menú (MENU_SEMANA, en js/datos.js).
// Se carga antes que datos.js, porque ese archivo usa estas fechas para armar el menú.

// Fecha del teléfono en formato "AAAA-MM-DD" (sin convertir a otra zona horaria).
function obtenerFechaDeHoy(hoy = new Date()) {
  const dos = (numero) => String(numero).padStart(2, "0");
  return `${hoy.getFullYear()}-${dos(hoy.getMonth() + 1)}-${dos(hoy.getDate())}`;
}

// Fechas de lunes a viernes de la semana de "hoy", en formato "AAAA-MM-DD".
// En sábado y domingo es la semana que terminó ese viernes, no la siguiente.
function obtenerFechasDeLaSemana(hoy = new Date()) {
  // getDay() empieza en domingo (0); así el lunes queda en 0 y el domingo en 6
  const diasDesdeElLunes = (hoy.getDay() + 6) % 7;
  const lunes = hoy.getDate() - diasDesdeElLunes;
  // Date acomoda solo los cambios de mes y de año
  return [0, 1, 2, 3, 4].map((posicion) =>
    obtenerFechaDeHoy(new Date(hoy.getFullYear(), hoy.getMonth(), lunes + posicion)),
  );
}

// Devuelve el día cuya fecha ("AAAA-MM-DD") coincide, o null si no existe.
function obtenerMenuDelDia(fecha) {
  return Object.values(MENU_SEMANA).find((dia) => dia.fecha === fecha) ?? null;
}

// Devuelve el platillo con ese id en el menú de esa fecha ("AAAA-MM-DD").
// Es null si ese día no existe o no tiene el platillo.
function obtenerPlatillo(id, fecha) {
  const categorias = obtenerMenuDelDia(fecha)?.categorias ?? [];
  const platillos = categorias.flatMap((categoria) => categoria.platillos);
  return platillos.find((platillo) => platillo.id === id) ?? null;
}

// Busca un platillo en toda la semana, empezando por la fecha preferida.
// Devuelve { platillo, fecha } o null.
function buscarPlatilloEnSemana(id, fechaPreferida) {
  const fechas = [fechaPreferida, ...Object.values(MENU_SEMANA).map((dia) => dia.fecha)];
  const fecha = fechas.find((una) => obtenerPlatillo(id, una));
  return fecha ? { platillo: obtenerPlatillo(id, fecha), fecha } : null;
}

// Fecha más reciente de la semana que tiene menú.
function obtenerUltimaFechaConMenu() {
  return Object.values(MENU_SEMANA)
    .map((dia) => dia.fecha)
    .sort()
    .at(-1);
}
