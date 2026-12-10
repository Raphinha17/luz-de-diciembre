// Todo lo personal se cambia aquí. Las fechas usan la hora del celular.
// En textos largos usa comillas invertidas ` ` y escribe los saltos de línea tal cual.
const CONFIG = {
  nombre: "Vanessa",
  inicio: "2024-07-01T00:00:00",      // desde cuándo son novios
  desbloqueo: "2026-12-11T00:00:00",  // cuándo se abre la carta de cumpleaños
  audio: "assets/audio.mp3",

  // Frases de la primera pantalla; aparecen una a una
  intro: ["Hice algo para ti…", "Pero antes…"],

  // Frase para las 21:00–05:59 (saludo y pantalla "noche")
  noche: "Buenas noches, mi amor. Descansa, que aquí sigo pensando en ti.",

  fotos: [
    { src: "assets/fotos/01.jpg", frase: "Mi lugar favorito: junto a tu mejilla." },
    { src: "assets/fotos/02.jpg", frase: "Tu voz y mi guitarra, juntas." },
    { src: "assets/fotos/03.jpg", frase: "Hasta vestidos igual nos vemos bien." },
    { src: "assets/fotos/04.jpg", frase: "Juntos, compartiendo lo que amamos." },
    { src: "assets/fotos/05.jpg", frase: "Demasiado geniales para sonreír." },
    { src: "assets/fotos/06.jpg", frase: "Esa carita vale más que mil flores." },
    { src: "assets/fotos/07.jpg", frase: "Hasta cansados, contigo quiero estar." },
    { src: "assets/fotos/08.jpg", frase: "Desde arriba, todo es mejor contigo." },
    { src: "assets/fotos/09.jpg", frase: "Elegantes, y tú la más bonita." },
    { src: "assets/fotos/10.jpg", frase: "Serios por fuera, enamorados por dentro." },
    { src: "assets/fotos/11.jpg", frase: "Cabeza con cabeza, corazón con corazón." },
    { src: "assets/fotos/12.jpg", frase: "Un corazón hecho entre los dos." },
    { src: "assets/fotos/13.jpg", frase: "Te levantaría mil veces para mirarte." },
    { src: "assets/fotos/14.jpg", frase: "Tú, yo y una cascada detrás." },
    { src: "assets/fotos/15.jpg", frase: "Combinados hasta en los abrazos." },
    { src: "assets/fotos/16.jpg", frase: "Tu sonrisa entre flores, mi favorita." },
  ],

  carta: `Vanessa:

Hoy cumples un año más y no puedo evitar sentirme agradecido de estar a tu lado. Desde el 1 de julio de 2024 han pasado más de 890 días, y en cada uno me has dado una razón más para quererte. Aunque la distancia nos deja pocas vacaciones juntos, cada vez que te veo siento que cada día de espera valió la pena.

Gracias por compartir tu vida conmigo: tu tiempo, tus alegrías, tus días buenos y también los difíciles. Gracias por confiarme tu corazón, que es lo más valioso que alguien puede dar.

Entre tantos recuerdos, uno de mis favoritos es cuando subimos cerros como el Agujerado: ir paso a paso y llegar juntos hasta arriba. Así quiero seguir, subiendo contigo cada cerro que venga, de tu mano.

Admiro tu forma de ser. Eres amable y amorosa con todos, y por eso quien te conoce te quiere. A tu lado siento amor y confianza, y me haces querer ser mejor persona cada día.

Este año te deseo lo mejor: que al terminar la prepa salgas adelante con todas tus metas y tus sueños. Sé que lo vas a lograr, y quiero estar ahí para celebrarlo contigo.

Te amo con toda mi alma, hoy y todos los días.

Feliz cumpleaños, mi amor.`,

  // Una distinta cada día ("Frase de hoy") y las tarjetas de "Razones"
  razones: [
    "Porque eres amable y amorosa con todos, y por eso quien te conoce te quiere.",
    "Porque a tu lado siento amor y confianza.",
    "Porque subir cerros contigo, como el Agujerado, es de mis mejores recuerdos.",
    "Porque la distancia no ha cambiado ni un poco lo que siento por ti.",
    "Porque me das ganas de ser mejor persona cada día.",
    "Porque compartes tu vida conmigo, y eso vale más que cualquier regalo.",
    "Porque cocinas con cariño, y todo lo que haces con amor se nota.",
    "Porque cada vez que nos vemos, el tiempo se me pasa demasiado rápido.",
    "Porque contigo puedo ser yo mismo.",
    "Porque me hace feliz verte lograr tus metas.",
    "Porque en tus días buenos y en los difíciles, quiero estar a tu lado.",
    "Porque pensar en ti me arregla el día.",
    "Porque contigo todo se siente más ligero.",
    "Porque tu forma de ser hace mejor a la gente que te rodea.",
    "Porque confío en ti con todo mi corazón.",
    "Porque aprendí que esperar vale la pena cuando es por ti.",
    "Porque contigo hasta lo más sencillo se vuelve un buen plan.",
    "Porque me haces sentir querido tal como soy.",
    "Porque eres mi persona favorita para contarle todo.",
    "Porque cada día que pasa, te quiero un poquito más.",
    "Porque sé que vas a llegar muy lejos, y quiero verlo de cerca.",
    "Porque contigo el futuro me emociona.",
    "Porque tu cariño se siente aunque estemos lejos.",
    "Porque cuando estoy cansado, pensar en ti me da fuerzas.",
    "Porque me enseñaste lo bonito que es querer de verdad.",
    "Porque contigo aprendo a ser más paciente.",
    "Porque quiero celebrar contigo cada logro, grande o pequeño.",
    "Porque contigo cualquier cerro se siente más fácil de subir.",
    "Porque tu forma de querer es sincera, y eso no se encuentra todos los días.",
    "Porque simplemente te amo con toda mi alma.",
  ],

  // "Ábrelo cuando…": agrega las que quieras
  cartas: [
    { titulo: "Ábrelo cuando me extrañes", texto: "Cierra los ojos y piensa en mí, porque yo hago lo mismo contigo. La distancia es solo un tramo del camino, y cada día de espera nos acerca a vernos. Te llevo conmigo a todas partes, mi amor." },
    { titulo: "Ábrelo cuando tengas un mal día", texto: "Respira. Los días malos pasan, y tú eres más fuerte de lo que crees. Aunque sea desde lejos, aquí estoy para escucharte. Mañana volverá a salir el sol, y yo seguiré orgulloso de ti." },
    { titulo: "Ábrelo cuando falte poco para vernos", texto: "¡Ya casi! Estoy contando los días igual que tú. Cuando por fin nos veamos, quiero abrazarte fuerte y que el tiempo se detenga un ratito. Prepárate, porque voy con muchísimas ganas de verte." },
    { titulo: "Ábrelo cuando dudes de lo increíble que eres", texto: "Eres amable, amorosa y capaz de todo lo que te propongas. Si alguna vez lo dudas, recuerda que yo veo en ti a una persona extraordinaria, y que no hay nadie como tú." },
    { titulo: "Ábrelo cuando quieras reír", texto: "Ríete un poquito, aunque sea por obligación. Imagina que estoy ahí haciendo mi mejor cara de payaso para sacarte una sonrisa. Tu risa me alegra el día." },
    { titulo: "Ábrelo cuando no puedas dormir", texto: "Deja el celular, cierra los ojos y respira profundo. Piensa en algo bonito, como nuestro próximo cerro juntos. Yo estoy pensando en ti. Descansa, mi amor, y que sueñes bonito." },
    { titulo: "Ábrelo cuando estés estresada por la escuela", texto: "Has llegado hasta aquí con esfuerzo, y eso nadie te lo quita. Un paso a la vez, como en los cerros. Descansa un momento, toma agua y vuelve con calma. Confío en ti." },
    { titulo: "Ábrelo cuando cumplas una meta", texto: "¡Felicidades, mi amor! Sabía que lo lograrías. Celebra, porque te lo ganaste. Hoy llegaste a otra cima, y yo estoy aquí aplaudiéndote muy fuerte." },
    { titulo: "Ábrelo cuando te sientas sola", texto: "No estás sola, aunque estemos lejos. Estoy contigo en cada mensaje y en cada pensamiento. Quien te quiere de verdad, como yo, siempre va a estar de tu lado." },
    { titulo: "Ábrelo cuando cocines algo rico", texto: "Sé que te encanta cocinar y que lo que preparas lo haces con cariño. Disfrútalo mucho, y algún día guárdame un plato. Me encantaría probarlo." },
    { titulo: "Ábrelo cuando quieras saber cuánto te amo", texto: "Te amo con toda mi alma, y cada día más. Gracias por compartir tu vida conmigo. Si alguna vez lo dudas, vuelve a leer esto: eres un regalo en mi vida." },
  ],
};
