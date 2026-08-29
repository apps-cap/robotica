// Siembra de datos de DEMOSTRACIÓN: alumnos, coaches, retos, evaluaciones,
// asistencia y equipos ficticios pero realistas, para presentar la plataforma
// ya "con información" sin tocar una base con alumnos reales.
//
// Por seguridad, este script se niega a correr si DATABASE_URL apunta a
// "dev.db" (la base de producción del taller). Corre esto contra una base
// aparte, por ejemplo:
//
//   1. En tu .env, cambia temporalmente:
//        DATABASE_URL="file:./demo.db"
//   2. npx prisma migrate deploy
//   3. npm run seed:demo
//   4. Cuando termines la demo, regresa DATABASE_URL a "file:./dev.db"
//      (el archivo dev.db original no se toca en ningún momento).

const { PrismaClient } = require('@prisma/client');

const dbUrl = (process.env.DATABASE_URL || '').trim();
if (/dev\.db(["']|$)/.test(dbUrl)) {
  console.error('✋ DATABASE_URL apunta a "dev.db" (tu base real del taller).');
  console.error('   Este script solo debe correr contra una base de DEMO aparte.');
  console.error('   Cambia DATABASE_URL en tu .env a algo como "file:./demo.db",');
  console.error('   corre "npx prisma migrate deploy" y vuelve a intentar.');
  process.exit(1);
}

const prisma = new PrismaClient();

const HABILIDADES = [
  { nombre: 'Pensamiento secuencial (2-6 pasos)', categoria: 'Cognitiva', grado: 'K3' },
  { nombre: 'Motricidad fina y gruesa en construcción', categoria: 'Técnica', grado: 'K3' },
  { nombre: 'Expresión oral del proceso', categoria: 'Socioemocional', grado: 'K3' },
  { nombre: 'Tolerancia a la frustración', categoria: 'Socioemocional', grado: 'K3' },

  { nombre: 'Programación por bloques: secuencias y bucles', categoria: 'Técnica', grado: 'PRIMARIA_1_2' },
  { nombre: 'Uso de un sensor (movimiento, luz o inclinación)', categoria: 'Técnica', grado: 'PRIMARIA_1_2' },
  { nombre: 'Depuración guiada de errores', categoria: 'Cognitiva', grado: 'PRIMARIA_1_2' },
  { nombre: 'Trabajo colaborativo con roles definidos', categoria: 'Socioemocional', grado: 'PRIMARIA_1_2' },
  { nombre: 'Comunicación del proceso de diseño', categoria: 'Socioemocional', grado: 'PRIMARIA_1_2' },

  { nombre: 'Programación estructurada (condicionales anidados, bucles, variables)', categoria: 'Técnica', grado: 'PRIMARIA_4' },
  { nombre: 'Ingeniería de sensores y actuadores', categoria: 'Técnica', grado: 'PRIMARIA_4' },
  { nombre: 'Metodología de proyecto de innovación (Infomatrix)', categoria: 'Cognitiva', grado: 'PRIMARIA_4' },
  { nombre: 'Trabajo en equipo con roles de competencia', categoria: 'Socioemocional', grado: 'PRIMARIA_4' },
];

const COACHES = [
  { email: 'coach.k3@demo.taller-robotica.mx', nombre: 'Coach Renata Salcido', rol: 'PROFESOR', grado: 'K3' },
  { email: 'coach.primaria12@demo.taller-robotica.mx', nombre: 'Coach Iván Márquez', rol: 'PROFESOR', grado: 'PRIMARIA_1_2' },
  { email: 'coach.primaria4@demo.taller-robotica.mx', nombre: 'Coach Daniela Fuentes', rol: 'PROFESOR', grado: 'PRIMARIA_4' },
];

const RETOS_POR_GRADO = {
  K3: [
    {
      titulo: 'Construye tu primer robot con ruedas',
      descripcion: 'Ensamble guiado de un vehículo simple con motor y ruedas usando piezas grandes.',
      periodo: 'P1',
      tipo: 'INDIVIDUAL',
      habilidades: ['Pensamiento secuencial (2-6 pasos)', 'Motricidad fina y gruesa en construcción'],
    },
    {
      titulo: 'El laberinto sensorial',
      descripcion: 'En parejas, los alumnos guían su robot por un laberinto explicando cada paso en voz alta.',
      periodo: 'P2',
      tipo: 'EQUIPO',
      habilidades: ['Expresión oral del proceso', 'Tolerancia a la frustración'],
    },
  ],
  PRIMARIA_1_2: [
    {
      titulo: 'Sigue la línea: reto de sensores',
      descripcion: 'Programación por bloques de un robot seguidor de línea con un sensor de luz.',
      periodo: 'P1',
      tipo: 'INDIVIDUAL',
      habilidades: ['Programación por bloques: secuencias y bucles', 'Uso de un sensor (movimiento, luz o inclinación)'],
    },
    {
      titulo: 'Misión rescate en equipo',
      descripcion: 'Equipos de 3 alumnos resuelven un reto de rescate con roles definidos y depuran errores en conjunto.',
      periodo: 'P2',
      tipo: 'EQUIPO',
      habilidades: ['Trabajo colaborativo con roles definidos', 'Comunicación del proceso de diseño', 'Depuración guiada de errores'],
    },
  ],
  PRIMARIA_4: [
    {
      titulo: 'RoboMission: clasificación de objetos',
      descripcion: 'Reto individual de clasificación de objetos por color usando sensores y programación estructurada.',
      periodo: 'P1',
      tipo: 'INDIVIDUAL',
      habilidades: ['Programación estructurada (condicionales anidados, bucles, variables)', 'Ingeniería de sensores y actuadores'],
    },
    {
      titulo: 'Proyecto de innovación WRO Future Engineers',
      descripcion: 'Proyecto en equipo con metodología de innovación orientado a la categoría Future Engineers.',
      periodo: 'P2',
      tipo: 'EQUIPO',
      habilidades: ['Metodología de proyecto de innovación (Infomatrix)', 'Trabajo en equipo con roles de competencia'],
    },
  ],
};

const ALUMNOS_POR_GRADO = {
  K3: [
    'Valentina Cruz', 'Mateo Reyes', 'Regina Flores', 'Emiliano Vargas',
    'Ximena Castillo', 'Santiago Morales', 'Renata Ibarra', 'Leonardo Salinas',
  ],
  PRIMARIA_1_2: [
    'Luciana Domínguez', 'Emiliano Rosales', 'Camila Aguilar', 'Diego Núñez',
    'Valeria Campos', 'Iker Solís', 'Fernanda Guzmán', 'Bruno Cabrera',
  ],
  PRIMARIA_4: [
    'Sebastián Delgado', 'Mariana Ochoa', 'Rodrigo Paredes', 'Ana Sofía Vega',
    'Joaquín Medina', 'Daniela Ríos', 'Emilio Cárdenas', 'Paola Estrada',
  ],
};

const EQUIPO_CONFIG = {
  K3: { nombre: 'Robo Explorers K3', categoria: 'RoboMission Elementary', estado: 'CANDIDATO', cupo: 3 },
  PRIMARIA_1_2: {
    nombre: 'Circuit Kids 1-2', categoria: 'RoboMission Elementary', estado: 'SELECCIONADO', cupo: 3,
    justificacion: 'Seleccionados por consistencia en puntaje, asistencia sobresaliente y disponibilidad confirmada por sus familias.',
  },
  PRIMARIA_4: { nombre: 'WRO Future Engineers P4', categoria: 'Future Engineers', estado: 'CANDIDATO', cupo: 4 },
};

const ROLES_EQUIPO = ['Capitán', 'Programador', 'Diseñador', 'Comunicación'];

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickRubrica(tier) {
  const rango = tier === 'alto' ? [3, 4] : tier === 'medio' ? [2, 4] : [1, 3];
  const scores = {
    funcionalidad: randInt(rango[0], rango[1]),
    procesoDiseno: randInt(rango[0], rango[1]),
    trabajoColaborativo: randInt(rango[0], rango[1]),
    comunicacion: randInt(rango[0], rango[1]),
    creatividad: randInt(rango[0], rango[1]),
  };
  const puntajeTotal = Object.values(scores).reduce((a, b) => a + b, 0);
  return { ...scores, puntajeTotal };
}

function tierPorIndice(idx) {
  if (idx < 2) return 'alto';
  if (idx < 6) return 'medio';
  return 'desarrollo';
}

function fechaHaceDias(dias) {
  const d = new Date();
  d.setDate(d.getDate() - dias);
  return d;
}

async function main() {
  console.log('== Sembrando datos de DEMO ==');

  console.log('Catálogo de habilidades...');
  for (const h of HABILIDADES) {
    const existente = await prisma.habilidad.findFirst({ where: { nombre: h.nombre, grado: h.grado } });
    if (!existente) await prisma.habilidad.create({ data: h });
  }
  const habilidadesDb = await prisma.habilidad.findMany();
  const habilidadPorNombre = new Map(habilidadesDb.map((h) => [h.nombre, h]));

  const adminEmail = process.env.ADMIN_EMAIL;
  if (adminEmail) {
    console.log(`Usuario ADMIN: ${adminEmail}`);
    await prisma.usuario.upsert({
      where: { email: adminEmail },
      update: { rol: 'ADMIN' },
      create: { email: adminEmail, nombre: 'Administrador', rol: 'ADMIN' },
    });
  }

  console.log('Coaches por grado...');
  for (const c of COACHES) {
    await prisma.usuario.upsert({ where: { email: c.email }, update: c, create: c });
  }
  const coachPorGrado = new Map(COACHES.map((c) => [c.grado, c]));

  for (const grado of Object.keys(ALUMNOS_POR_GRADO)) {
    console.log(`\n--- ${grado} ---`);
    const coach = await prisma.usuario.findUnique({ where: { email: coachPorGrado.get(grado).email } });

    console.log('Retos...');
    const retosCreados = [];
    for (const r of RETOS_POR_GRADO[grado]) {
      let reto = await prisma.reto.findFirst({ where: { titulo: r.titulo, grado } });
      if (!reto) {
        reto = await prisma.reto.create({
          data: {
            titulo: r.titulo,
            descripcion: r.descripcion,
            grado,
            periodo: r.periodo,
            tipo: r.tipo,
            creadoPorEmail: coach.email,
            habilidades: {
              create: r.habilidades
                .map((nombre) => habilidadPorNombre.get(nombre))
                .filter(Boolean)
                .map((h) => ({ habilidadId: h.id })),
            },
          },
        });
      }
      retosCreados.push(reto);
    }

    console.log('Alumnos, evaluaciones y asistencia...');
    const nombres = ALUMNOS_POR_GRADO[grado];
    const alumnosCreados = [];
    for (let i = 0; i < nombres.length; i++) {
      const nombre = nombres[i];
      let alumno = await prisma.alumno.findFirst({ where: { nombre, grado } });
      if (!alumno) {
        const tier = tierPorIndice(i);
        alumno = await prisma.alumno.create({
          data: {
            nombre,
            grado,
            grupo: grado === 'K3' ? 'A' : i % 2 === 0 ? 'A' : 'B',
            tutorNombre: `Familia ${nombre.split(' ').slice(-1)[0]}`,
            tutorContacto: `demo.tutor${i + 1}.${grado.toLowerCase()}@ejemplo.mx`,
            disponibleExtracurricular: tier !== 'desarrollo',
            avalFamilia: tier === 'alto' || (tier === 'medio' && i % 2 === 0),
            asistenciaNota: randInt(6, 10),
          },
        });
      }
      alumnosCreados.push({ alumno, tier: tierPorIndice(i) });

      // Evaluaciones: un intento por reto, y un segundo intento (mejora) en el primer reto para los mejores.
      for (let r = 0; r < retosCreados.length; r++) {
        const reto = retosCreados[r];
        const yaExiste = await prisma.intento.findFirst({ where: { alumnoId: alumno.id, retoId: reto.id } });
        if (yaExiste) continue;
        const rubrica = pickRubrica(tierPorIndice(i));
        await prisma.intento.create({
          data: {
            retoId: reto.id,
            alumnoId: alumno.id,
            ...rubrica,
            tiempoSegundos: randInt(90, 420),
            evaluadoPorEmail: coach.email,
            fecha: fechaHaceDias(35 - r * 15),
          },
        });

        if (r === 0 && tierPorIndice(i) === 'alto') {
          const mejora = pickRubrica('alto');
          await prisma.intento.create({
            data: {
              retoId: reto.id,
              alumnoId: alumno.id,
              ...mejora,
              tiempoSegundos: randInt(70, 300),
              evaluadoPorEmail: coach.email,
              fecha: fechaHaceDias(10),
            },
          });
        }
      }

      // Asistencia: 8 sesiones a lo largo de las últimas semanas.
      const totalAsistencias = await prisma.asistencia.count({ where: { alumnoId: alumno.id } });
      if (totalAsistencias === 0) {
        for (let s = 0; s < 8; s++) {
          const roll = Math.random();
          const estado = roll < 0.78 ? 'PRESENTE' : roll < 0.92 ? 'RETARDO' : 'AUSENTE';
          await prisma.asistencia.create({
            data: {
              alumnoId: alumno.id,
              fecha: fechaHaceDias(s * 7),
              estado,
              registradoPorEmail: coach.email,
            },
          });
        }
      }
    }

    console.log('Equipo representativo...');
    const cfg = EQUIPO_CONFIG[grado];
    let equipo = await prisma.equipo.findFirst({ where: { nombre: cfg.nombre } });
    if (!equipo) {
      // Rankea por promedio de puntaje real ya insertado, igual que /seleccion.
      const promedios = [];
      for (const { alumno } of alumnosCreados) {
        const intentos = await prisma.intento.findMany({ where: { alumnoId: alumno.id } });
        const promedio = intentos.length ? intentos.reduce((s, x) => s + x.puntajeTotal, 0) / intentos.length : 0;
        promedios.push({ alumno, promedio });
      }
      promedios.sort((a, b) => b.promedio - a.promedio);
      const top = promedios.slice(0, cfg.cupo);

      equipo = await prisma.equipo.create({
        data: {
          nombre: cfg.nombre,
          evento: 'WRO_MEXICO',
          categoria: cfg.categoria,
          grado,
          estado: cfg.estado,
          fechaSeleccion: cfg.estado === 'SELECCIONADO' ? fechaHaceDias(5) : null,
          justificacion: cfg.justificacion || null,
          coachId: coach.id,
          miembros: {
            create: top.map((t, idx) => ({ alumnoId: t.alumno.id, rol: ROLES_EQUIPO[idx] || 'Integrante' })),
          },
        },
      });
    }
    console.log(`Equipo "${equipo.nombre}" (${cfg.estado}) con ${cfg.cupo} integrantes.`);
  }

  console.log('\n== Datos de demo listos ==');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
