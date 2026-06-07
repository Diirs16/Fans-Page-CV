# Documentacion del proyecto

Este proyecto esta organizado por carpetas para separar estructura, estilos, funcionalidades e imagenes.

## Estructura de carpetas

```text
html/
  index.html

css/
  styles.css
  mejoras.css
  animaciones.css

javascript/
  script.js
  interacciones.js
  animaciones.js

imagenes/
```

## html/index.html

Contiene la estructura principal de la pagina.

Incluye:

- Encabezado principal con nombre, descripcion y botones.
- Navegacion hacia las secciones internas.
- Boton para cambiar entre tema claro y oscuro.
- Secciones de perfil, habilidades, proceso, proyectos y contacto.
- Elementos que JavaScript usa para agregar interactividad, como la barra de progreso, el canvas de fondo y el efecto de luz del cursor.

## css/styles.css

Contiene el diseno base de la pagina.

Define:

- Colores principales mediante variables CSS.
- Fondo general.
- Distribucion del hero, paneles, tarjetas y secciones.
- Tipografias, botones, chips de habilidades y enlaces sociales.
- Diseno responsive para pantallas pequenas.

## css/mejoras.css

Contiene mejoras visuales y de experiencia.

Incluye:

- Tema oscuro con otros colores de fondo y texto.
- Barra superior de progreso al hacer scroll.
- Luz suave que sigue el cursor.
- Estilo del boton de cambio de tema.
- Efecto de escritura en el cargo profesional.
- Tarjeta de estado del perfil.
- Habilidades seleccionables.
- Seccion tipo timeline para mostrar el proceso de trabajo.

## css/animaciones.css

Contiene animaciones visuales adicionales.

Incluye:

- Canvas de fondo para particulas.
- Efecto 3D en tarjetas.
- Brillo dinamico en tarjetas al pasar el mouse.
- Insignia flotante "JS activo".
- Reglas para reducir animaciones si el usuario tiene configurado reducir movimiento.

## javascript/script.js

Contiene los datos principales del perfil y crea contenido dinamico.

Hace lo siguiente:

- Guarda la informacion del perfil en un objeto llamado `profile`.
- Inserta nombre, descripcion, biografia, experiencia, tecnologia principal y ubicacion en el HTML.
- Crea dinamicamente los chips de habilidades.
- Crea las tarjetas de proyectos/enfoque.
- Crea los enlaces de contacto.
- Corrige el enlace de Gmail para que funcione con `mailto:`.

## javascript/interacciones.js

Contiene las funciones de interactividad general.

Hace lo siguiente:

- Aplica efecto de escritura al cargo profesional.
- Permite seleccionar habilidades con clic, Enter o barra espaciadora.
- Agrega animacion de aparicion al hacer scroll.
- Actualiza la barra de progreso segun el avance de la pagina.
- Cambia entre tema claro y oscuro.
- Guarda el tema elegido en `localStorage`.
- Marca en la navegacion la seccion activa.
- Mueve una luz suave siguiendo el cursor.

## javascript/animaciones.js

Contiene animaciones mas avanzadas.

Hace lo siguiente:

- Dibuja particulas animadas en un canvas.
- Conecta particulas cercanas con lineas suaves.
- Ajusta el canvas al tamano de la pantalla.
- Agrega efecto de inclinacion 3D a tarjetas.
- Cambia la posicion del brillo interno segun el mouse.
- Agrega una insignia flotante dentro de la tarjeta de perfil.

## Flujo de carga

El HTML carga primero los estilos base, luego las mejoras y por ultimo las animaciones:

```html
<link rel="stylesheet" href="../css/styles.css">
<link rel="stylesheet" href="../css/mejoras.css">
<link rel="stylesheet" href="../css/animaciones.css">
```

Tambien carga primero el JavaScript de datos, luego las interacciones y al final las animaciones:

```html
<script src="../javascript/script.js"></script>
<script src="../javascript/interacciones.js"></script>
<script src="../javascript/animaciones.js"></script>
```

Ese orden es importante porque `interacciones.js` y `animaciones.js` usan elementos que primero crea o llena `script.js`.
