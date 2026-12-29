// Datos de los juegos.
// "fotos": número de capturas (img/<id>-1.jpg, -2.jpg...). El orden de la lista es el orden en la web.
window.JUEGOS = [
  { id: 'vine-knight', mundo: "vespera", lugar: "Las ruinas hundidas de Véspera", controles: [["Moverse","A / D"],["Saltar","Espacio"],["Latigazo","J"],["Impulso","Mayús"],["Liana gancho","K"],["Hechizo","L"],["Curarse","Q"],["Forma del Vacío","R"],["Hablar o usar","E"],["Mapa","M"]],
    titulo: 'Vine Knight', acento: '#8fb4f2', fondo: '#101a33', sello: 'Glirbi Games con Froku Studios',
    genero: 'Metroidvania con parkour', version: '5.1.0', peso: '75 MB', fotos: 3,
    frase: 'Un caballero con cabeza de calabaza y un brazo de liana cae a un mundo que ya se apagó.',
    texto: 'Explora un mundo abierto y melancólico trepando, saltando y columpiándote con tu liana. Los guardianes tardan en aparecer, y tus decisiones llevan a finales distintos.',
    puntos: ['Mundo abierto conectado', 'Cuatro dificultades, incluida una sola vida', 'Dilemas y varios finales'] },
  { id: 'lithio', mundo: "vespera", lugar: "El pozo bajo el pueblo", controles: [["Moverse","W A S D"],["Bastón","Clic"],["Fósforo","Clic derecho"],["Esquivar","Espacio"],["Remate","Q"],["Robar la llama, hablar","E"]],
    titulo: 'Lithio', acento: '#f5b04c', fondo: '#241038', sello: 'Froku Studios',
    genero: 'Roguelite de acción', version: '2.1.1', peso: '75 MB', fotos: 3,
    frase: 'Trece pisos para decidir a quién le devuelves la luz.',
    texto: 'Darío «El Mechero» cae al pozo con un bastón y unos fósforos. Róbale la llama a quien se tambalea, cambia tu remate según el fuego que lleves y baja un piso más.',
    puntos: ['Combate rápido con contraataques', 'Cada llama cambia tu remate', 'Teclado y ratón o mando'] },
  { id: 'lost-company', mundo: "tankia", lugar: "El despacho presidencial", controles: [["Moverse","W A S D"],["Correr","Mayús"],["Apuntar","Clic derecho"],["Disparar","Clic"],["Granada","G"],["Pedir un bombardeo","T"],["Pilotar un avión","U"],["Contestar llamadas","Y / N"]],
    titulo: 'Lost Company', acento: '#f0a35e', fondo: '#2a2018', sello: 'Froku Studios',
    genero: 'Guerra y estrategia', version: '0.8.0', peso: '75 MB', fotos: 4,
    frase: 'Eres el presidente. También puedes bajar al frente.',
    texto: 'Dirige Tankia desde tu despacho mientras los generales te traen malas noticias. Cuando los informes no basten, ponte en las botas de un soldado y pelea por cada barrio.',
    puntos: ['Del despacho a la batalla en la misma partida', 'Edificios que se derrumban', 'Ciudades, bosques y nieve'] },
  { id: 'vespera', mundo: "vespera", lugar: "El pueblo y su último farol", controles: [["Moverse","W A S D"],["Tajo","Clic"],["Golpe cargado","Mantener y soltar"],["Esquivar y estocada","Espacio"],["Llamarada","Clic derecho"],["Curarse","Mantener F"]],
    titulo: 'Véspera', subtitulo: 'El último farol', acento: '#e9b765', fondo: '#12142c', sello: 'Froku Studios',
    genero: 'Roguelite en píxel', version: '0.16.0', peso: '76 MB', fotos: 3,
    frase: 'La noche es larga. Queda un farol encendido.',
    texto: 'Fantasía medieval oscura, sala a sala. Combate exigente, jefes que no perdonan y un mundo que no te explica más de lo necesario.',
    puntos: ['Salas distintas en cada partida', 'Armas, desvíos y rachas', 'Arte en píxel hecho por código'] },
  { id: 'closing-time', mundo: "tankia", lugar: "Stanford, 1997", controles: [["Moverse","W A S D"],["Correr","Mayús"],["Agacharse","C"],["Linterna","F"],["Interactuar","E"],["Archivos","Tab"],["Plano","M"]],
    titulo: 'Closing Time', acento: '#c9d3df', fondo: '#15191f', sello: 'Froku Studios',
    genero: 'Survival horror', version: '0.4.0', peso: '79 MB', fotos: 2,
    frase: 'El centro comercial ya cerró. Martin sigue dentro.',
    texto: 'Un terror con alma de PS2 en los pasillos del Stanford Galleria. Examina documentos con tus manos, recorre tiendas vacías y no te fíes de los maniquíes.',
    puntos: ['Estética de PlayStation 2', 'Documentos que puedes girar y revisar', 'Primer nivel jugable'] },
  { id: 'fuga', mundo: "tankia", lugar: "La isla de Little Faucet, 2004", controles: [["Andar y conducir","W A S D"],["Correr","Mayús"],["Disparar o golpear","Clic"],["Subir al coche, hablar","E"],["Freno de mano","Espacio"],["Claxon","H"],["Mapa","M"]],
    titulo: 'FUGA', subtitulo: 'Little Faucet, 2004', acento: '#ffd84a', fondo: '#1c3327', sello: 'Froku Studios',
    genero: 'Crimen en mundo abierto', version: '0.1.0', peso: '75 MB', fotos: 4,
    frase: 'Una isla pequeña, muchas deudas y un coche que no es tuyo.',
    texto: 'Recorre Little Faucet a pie o en cualquier coche que encuentres abierto. Cumple encargos, escapa de la policía y averigua qué le pasó a tu tío Oskar.',
    puntos: ['Isla abierta con playa, puerto y centro', 'Campaña de once misiones', 'Estilo retro en píxel'] },
  { id: 'splatter-lab', mundo: null, lugar: null, controles: [["Mover la cámara","W A S D"],["Girar la cámara","Clic derecho"],["Usar la herramienta","Clic"],["Zoom","Rueda"],["Cámara lenta","Espacio"],["Limpiar la escena","R"]],
    titulo: 'Splatter Lab', acento: '#ff6b62', fondo: '#2a0f12', sello: 'Froku Studios', adulto: true,
    genero: 'Sandbox de físicas', version: '1.3.0', peso: '75 MB', fotos: 2,
    frase: 'Un laboratorio, muñecos de trapo y ninguna supervisión.',
    texto: 'Un patio de pruebas con muñecos que tropiezan, se levantan y reaccionan a todo lo que les hagas. Contiene violencia exagerada: solo para adultos.',
    puntos: ['Muñecos con física activa', 'Sin objetivos: experimenta', 'Solo para mayores de 18'] },
];

window.MUNDOS = [
  { id: 'tankia', nombre: 'Tankia', imagen: 'img/fuga-fondo.jpg', fondo: '#1c3327', acento: '#ffd84a',
    texto: 'Un país inventado en mitad del Atlántico, con sus propias marcas, su moneda y su policía. Lo hemos recorrido de noche, en coche robado y desde el sillón del presidente.' },
  { id: 'vespera', nombre: 'Véspera', imagen: 'img/vespera-fondo.jpg', fondo: '#12142c', acento: '#e9b765',
    texto: 'Un pueblo donde la noche duraba lo justo, hasta que una tarde se pararon todos los relojes. Tres juegos cuentan qué pasó después, y ninguno lo cuenta igual.' },
];
// Buscador de la portada: lo que apetece y el juego que toca
window.GANAS = [
  ['pasar miedo de noche', 'closing-time', 'Apaga la luz y ponte audífonos. El centro comercial hace el resto.'],
  ['perderme en un mundo triste', 'vine-knight', 'Trepa, cae y vuelve a trepar. Nadie te dirá por dónde se va.'],
  ['pelear rápido y sin parar', 'lithio', 'Bastón, fósforo y trece pisos hacia abajo.'],
  ['sufrir con jefes difíciles', 'vespera', 'Vas a perder. Luego vas a perder un poco menos.'],
  ['mandar en un país', 'lost-company', 'Firma, llama, decide. Y si sale mal, baja tú a arreglarlo.'],
  ['huir de la policía', 'fuga', 'La isla es pequeña, así que conduce bien.'],
  ['romper cosas sin motivo', 'splatter-lab', 'No hay misión ni puntuación. Solo para mayores de 18.'],
];

// Textos largos de cada ficha: historia (párrafos) y cómo se juega (título, explicación)
window.TEXTOS = {
  'vine-knight': { historia: [
    'Cucurbia era una ciudad que crecía. Cada otoño se plantaba, cada invierno se dormía y cada primavera se volvía a empezar. Pero su Rey tuvo miedo del invierno y una noche de cosecha mandó parar el reloj. Sin mañana, nada creció y nada murió.',
    'Cien años después, en el rincón más olvidado de la muralla, cae la última semilla. Tiene cabeza de calabaza, un brazo de liana y ninguna prisa por contar lo que recuerda.'],
    juego: [['Un mapa que se abre a tu manera','Noventa salas repartidas en diez zonas conectadas. Las habilidades están escondidas en el escenario, y varias puedes encontrarlas en el orden que quieras.'],
    ['Parkour con liana','Impúlsate, agárrate a las paredes, engánchate y salta dos veces. Moverse bien es tan importante como pelear.'],
    ['Decidir pesa','Tras vencer a un jefe eliges entre quedarte su fuerza o quedarte con él. Lo que hagas cambia el mundo y lleva a uno de cinco finales.'],
    ['Todo se rompe','Fachadas, muebles y muros se agrietan y se vienen abajo a golpes. Lo que destruyes sigue roto cuando vuelves.']] },
  lithio: { historia: [
    'Una tarde, a las seis y cuarenta y siete, todos los relojes del pueblo se pararon a la vez. Darío «El Mechero», ladrón de luz de profesión, acudió a una cita junto al pozo con su socio Rizzo, un zorro al que quería como a un hermano.',
    'Rizzo lo empujó. Abajo hay trece pisos, un comprador que paga por peso y algo que respira en lo oscuro.'],
    juego: [['La luz es tu arma','Las sombras solo reciben daño si las alumbras, y todo corre más cuando está oscuro. Hasta los muebles que dejas sin luz demasiado tiempo se vuelven monstruos.'],
    ['Golpes que encadenan','Cuatro golpes de bastón, giro cargado, fósforos y un esquive que corta cualquier ataque. Esquiva justo a tiempo y devuelves el doble.'],
    ['Robar llamas tiene precio','Quitarle la luz a un vecino caído te cura y te hace más fuerte, pero Darío se oscurece y se le nota en la cara.'],
    ['Un pueblo de doce casas','Cada vez que mueres se apaga una casa y queda un objeto para tu siguiente intento.']] },
  'lost-company': { historia: [
    'Tankia es un país inventado en mitad del Atlántico, y tú acabas de sentarte en su despacho presidencial. El Dominio de Kárdax ha empezado a invadir el mundo y los teléfonos no paran de sonar.',
    'Tus generales entran con noticias y cada uno te aconseja algo distinto. Las ciudades del mapa caen si tardas demasiado, y tarde o temprano querrás ver el frente con tus propios ojos.'],
    juego: [['Gobernar desde el despacho','Contesta llamadas de emergencia, lee el correo, manda aviones, dirige la fábrica y da un discurso al país. Solo tienes uno por partida, así que elige bien el día.'],
    ['Bajar a la batalla','Pelea en primera persona por cada sector, con refuerzos y contraataques. Si cae tu soldado, sigues con otro de la escuadra.'],
    ['Soldados con nombre','Cada uno tiene su rango y su carácter. Carga a los heridos hasta el hospital y luego lee las cartas de sus familias.'],
    ['Ciudades que se vienen abajo','Los edificios tienen interior, se rompen por piezas y se derrumban. El final depende de las ciudades y los civiles que salves.']] },
  vespera: { historia: [
    'Antes de los reyes, la noche no tenía orillas. Entonces alguien encendió el Vésper. Ahora esa luz se apaga, y trece faroleros que debían pasar por la posada no llegaron nunca.',
    'Tú eres el siguiente. Llevas una máscara, un farol y muy poco aceite, y en el Castillo del Principio hay alguien esperando a ver qué escondes debajo.'],
    juego: [['Combate que castiga y enseña','Tajos, golpes cargados, desvíos y una llamarada que gasta el mismo aceite con el que te curas. Decide para qué lo quieres.'],
    ['Lugares muy distintos','Bosque marchito, catacumbas, una catedral de cera, ciénaga, fragua y tierras de nieve o de sal. Cada sitio tiene su música, su clima y sus trampas.'],
    ['Dioses, reliquias y tratos','Recoge dones de dioses antiguos, arma tu bolsa con armaduras y pociones, y para en las aldeas antes de cada jefe.'],
    ['Un mundo con memoria','Los vecinos recuerdan lo que hiciste, los guardias te oyen y los enemigos siguen tu rastro de sangre.']] },
  'closing-time': { historia: [
    'Martin Holloway administra el Stanford Galleria, un centro comercial de tres plantas en una ciudad que se fue vaciando. Es reservado, responsable y conoce cada pasillo, o eso creía.',
    'Una noche, a la hora del cierre, las puertas se sellan con Martin dentro. Walt, el vigilante, sabe más de lo que dice. Y en las cámaras hay un visitante que nadie recuerda haber dejado entrar.'],
    juego: [['No eres un héroe de acción','Martin no pelea. Observa, se esconde y huye cuando toca.'],
    ['Lee con las manos','Los documentos son objetos: gíralos, míralos por detrás y busca lo que alguien quiso tachar.'],
    ['Un edificio creíble','Cine, tiendas, almacenes y pasillos de servicio que encajan entre sí, con un plano que tendrás que aprender.'],
    ['Como en 2006','Cámara, menús y texturas pensados como un juego de PlayStation 2 de la época. La sangre se usa poco; el silencio, mucho.']] },
  fuga: { historia: [
    'Nilo Varsk tiene 24 años y llega a Little Faucet en el ferri de las cinco. Su tío Oskar le mandó una postal: «Ven, aquí hay trabajo». Cuando baja del barco, Oskar lleva un mes desaparecido.',
    'Merla Obdan, dueña de la taberna La Llave de Paso, le ofrece ayuda. En esta isla todo el mundo le debe algo a Merla, y ahora Nilo también.'],
    juego: [['Una isla entera para ti','Playa, puerto, centro y barrios que recorres a pie, en coche o en hidroavión, con día y noche.'],
    ['La fuga de Oskar','Once misiones con principio, final y créditos. Empiezas cobrando deudas y acabas metido en algo bastante peor.'],
    ['Seis estrellas','La policía de Tankia te busca, te detiene y te dispara si insistes. Despístala o escóndete hasta que se enfríe.'],
    ['Tankia en 2004','Marcas inventadas, coches con nombre propio y un cibercafé en la esquina.']] },
  'splatter-lab': { historia: [
    'Aquí no hay héroes ni una historia que salvar. Hay un laboratorio subterráneo, gente de trapo que pasea sin sospechar nada y una caja de herramientas muy poco responsable.'],
    juego: [['Cuerpos que reaccionan','Se tambalean, caen, se retuercen e intentan levantarse. Ninguna caída sale igual que la anterior.'],
    ['Monta tu propia escena','Coloca personas y objetos, cuélgalos del techo con una cuerda o déjalos fijos en la postura que quieras.'],
    ['Causa y efecto','Lanza una granada, espera dos segundos y pico y mira qué pasa. Luego prueba con un barril al lado.']] },
};

// Repositorio de GitHub para los comentarios ("usuario/repositorio"). Vacío: se deduce solo si la web está en usuario.github.io/repositorio.
window.REPO = '';
const VENTANAS = 'Windows portable';
// [versión, archivo dentro de la carpeta juegos/ (o un enlace https completo), tamaño, para quién es]
window.DESCARGAS = [
  { id: 'vine-knight', titulo: 'Vine Knight', version: '5.1.0', archivos: [[VENTANAS, 'VineKnight-5.1.0-Portable.exe', '75 MB', 'Doble clic y a jugar']] },
  { id: 'lithio', titulo: 'Lithio', version: '2.1.1', archivos: [[VENTANAS, 'Lithio-2.1.1-Portable.exe', '75 MB', 'Doble clic y a jugar']] },
  { id: 'lost-company', titulo: 'Lost Company', version: '0.8.0', archivos: [[VENTANAS, 'LostCompany-0.8.0-Portable.exe', '75 MB', 'Doble clic y a jugar']] },
  { id: 'vespera', titulo: 'Véspera', version: '0.16.0', archivos: [[VENTANAS, 'Vespera-0.16.0-Portable.exe', '76 MB', 'Doble clic y a jugar'], ['Celular Android', 'Vespera-0.16.0-Android.apk', '1,6 MB', 'Con controles táctiles'], ['Ligera para Discord', 'Vespera-0.16.0-Discord.exe', '1,6 MB', 'Tan pequeña que cabe en un mensaje. Usa Edge o Chrome']] },
  { id: 'closing-time', titulo: 'Closing Time', version: '0.4.0', archivos: [[VENTANAS, 'ClosingTime-0.4.0-Portable.exe', '79 MB', 'Doble clic y a jugar']] },
  { id: 'fuga', titulo: 'FUGA', version: '0.1.0', archivos: [[VENTANAS, 'FUGA-0.1.0-Portable.exe', '75 MB', 'Doble clic y a jugar']] },
  { id: 'splatter-lab', titulo: 'Splatter Lab', version: '1.3.0', archivos: [[VENTANAS, 'SplatterLab-1.3.0-Portable.exe', '75 MB', 'Solo mayores de 18']] },
  { id: 'behind-fables', titulo: 'Behind Fables', version: '0.9.6', archivos: [[VENTANAS, 'BehindFables-0.9.6-Portable.exe', '77 MB', 'Capítulo I']] },
];
// Lo último de cada juego
window.NOVEDADES = [
  ['vine-knight', '5.1', 'Ahora todo se rompe', 'Fachadas, objetos y muros se agrietan, pierden trozos y se caen si les quitas el apoyo. El juego recuerda cada destrozo.'],
  ['lost-company', '0.8', 'La guerra se vuelve mundial', 'Treinta y seis ciudades con su país. En cada partida se sortean enemigos y aliados, y puedes invadir saltando en paracaídas.'],
  ['lithio', '2.1', 'Cartas que se funden', 'Hay 41 cartas y 28 fusiones, catorce criaturas nuevas y un carrito de tienda en cada piso. Además, a Darío ya se le notan las heridas.'],
  ['vespera', '0.16', 'El dios Orvael, rehecho', 'Es gigantesco, arde por dentro y trae tres ataques nuevos. También cambia por completo la escena de su final.'],
];
