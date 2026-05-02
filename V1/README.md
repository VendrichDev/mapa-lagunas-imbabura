# 🗺️ Mapa Interactivo — Lagos y Lagunas de Imbabura

**Asignatura:** Realidad Nacional  
**Carrera:** Ingeniería en Software  
**Facultad:** Facultad de Ingenierías en Ciencias Aplicadas (FICA)  
**Universidad:** Universidad Técnica del Norte (UTN)  
**Autor:** Kevin Chávez Armas  
**Semestre:** Segundo semestre  

---

## 📌 Descripción del proyecto

Este proyecto es una tarea de la asignatura **Realidad Nacional**, cuyo enfoque es el estudio del territorio ecuatoriano desde una perspectiva de las ciencias sociales y la geografía humana.

El trabajo consiste en un **mapa interactivo web** que visualiza los principales cuerpos lacustres de la **provincia de Imbabura**, en la sierra norte del Ecuador. Cada laguna o lago incluye información geográfica, ecológica e histórica que permite conocer la riqueza hídrica y cultural de la región.

> ℹ️ Este es un trabajo práctico de ciencias sociales. El objetivo central es la investigación, recopilación y presentación de información geográfica sobre Imbabura, no el desarrollo de software.

---

## 🌊 Cuerpos lacustres incluidos

| Laguna / Lago | Cantón | Tipo | Altitud |
|---|---|---|---|
| Laguna de San Pablo | Otavalo | Tectónico-glacial | 2.660 msnm |
| Laguna Cuicocha | Cotacachi | Cratérico-volcánico | 3.070 msnm |
| Laguna Yahuarcocha | Ibarra | Tectónico | 2.192 msnm |
| Laguna Puruhanta | Pimampiro | Glacial | 2.900 msnm |
| Lagunas de Piñán | Urcuquí | Glacial | 3.300 msnm |
| Laguna Cubilche | Otavalo | Cratérico | 3.836 msnm |
| Caricocha *(Complejo Mojanda)* | Otavalo | Glacial-volcánico | 3.714 msnm |
| Huarmicocha *(Complejo Mojanda)* | Otavalo | Glacial | 3.720 msnm |
| Yanacocha *(Complejo Mojanda)* | Otavalo | Glacial | 3.740 msnm |

---

## 🤖 Uso de Inteligencia Artificial

Este proyecto utilizó **Claude (Anthropic)** como herramienta de asistencia en el desarrollo de la interfaz web. El uso de IA se declara de forma transparente conforme a los principios de honestidad académica.

Sin embargo, el rol del autor no fue simplemente ejecutar prompts. El proceso de desarrollo implicó:

- **Investigación y curación del contenido:** la selección de los 9 cuerpos lacustres, la búsqueda y verificación de coordenadas geográficas, la recopilación de fotografías y la revisión de la información descriptiva de cada laguna fueron realizadas íntegramente por el autor.
- **Toma de decisiones de diseño:** decisiones como la paleta de colores, la jerarquía visual, el agrupamiento del Complejo Mojanda y la estructura general de la interfaz surgieron de criterio propio.
- **Iteración y corrección:** a lo largo del desarrollo se identificaron y reportaron errores concretos — coordenadas incorrectas, superposición de popups, imágenes repetidas — y se dirigió su corrección. La IA no detectó estos problemas por sí sola.
- **Refactorización arquitectónica:** la decisión de separar el proyecto en módulos ES6 (`index.html`, `css/`, `js/`, `data/`) siguiendo principios de Separación de Preocupaciones fue una decisión consciente del autor, orientada a mantener buenas prácticas de ingeniería.

La IA actuó como herramienta de implementación. El criterio, la dirección y el resultado final son responsabilidad del autor.

---

## 📚 Referencias bibliográficas

Las siguientes fuentes fueron consultadas para elaborar las descripciones geográficas e históricas de cada cuerpo lacustre, en formato **APA 7.ª edición**:

### Información geográfica y ecológica

Ministerio del Ambiente, Agua y Transición Ecológica del Ecuador. (2022). *Reserva Ecológica Cotacachi-Cayapas*. https://www.ambiente.gob.ec

Ministerio del Ambiente, Agua y Transición Ecológica del Ecuador. (2021). *Reserva Ecológica Cayambe-Coca*. https://www.ambiente.gob.ec

OpenStreetMap contributors. (2024). *Datos geoespaciales de la provincia de Imbabura*. OpenStreetMap Foundation. https://www.openstreetmap.org

CARTO. (2024). *Basemap Dark Matter* [Servicio de teselas cartográficas]. https://carto.com

Gobierno Autónomo Descentralizado de Imbabura. (2023). *Plan de desarrollo y ordenamiento territorial de Imbabura*. https://www.imbabura.gob.ec

### Fotografías

Las imágenes utilizadas en el mapa corresponden a las siguientes fuentes:

- **Laguna de San Pablo:** Wikimedia Commons. (s.f.). *Muelle del lago San Pablo* [Fotografía]. https://commons.wikimedia.org/wiki/File:Muelle_del_lago_San_Pablo.jpg — Licencia CC BY-SA.

- **Laguna Cuicocha:** Wikimedia Commons. (s.f.). *Laguna de Cuicocha 01* [Fotografía]. https://commons.wikimedia.org/wiki/File:Laguna_de_Cuicocha_01.jpg — Licencia CC BY-SA.

- **Laguna Yahuarcocha:** Wikimedia Commons. (s.f.). *Pan American Sprint Canoe Championships* [Fotografía]. https://commons.wikimedia.org/wiki/File:Pan_American_Sprint_Canoe_Championships_(36953729994).jpg — Licencia CC BY-SA.

- **Caricocha:** Wikimedia Commons. (s.f.). *I Mojanda 0810* [Fotografía]. https://commons.wikimedia.org/wiki/File:I_Mojanda_0810_(17)_(17293602992).jpg — Licencia CC BY-SA.

- **Huarmicocha:** Shoestring Nature. (2018). *Mojanda lakes* [Fotografía]. https://shoestringnature.dk

- **Yanacocha:** WikiLoc. (s.f.). *Yanacocha, Mojanda* [Fotografía]. https://www.wikiloc.com

- **Laguna Puruhanta:** Not Your Average American. (2020). *Laguna Puruhanta* [Fotografía]. https://www.notyouraverageamerican.es

- **Lagunas de Piñán:** Cotacachi Travel. (s.f.). *Lagunas de Piñán* [Fotografía]. https://www.cotacachi.travel

- **Laguna Cubilche:** Wikimedia Commons. (s.f.). *Cubilche Ecuador 1011* [Fotografía]. https://commons.wikimedia.org/wiki/File:Cubilche_Ecuador_1011.jpg — Licencia CC BY-SA.

### Herramientas de desarrollo

Aguilera, V. et al. (2023). *Leaflet.js v1.9.4* [Biblioteca de software]. https://leafletjs.com

Anthropic. (2025). *Claude* [Modelo de lenguaje de inteligencia artificial]. https://www.anthropic.com

Nominatim / OpenStreetMap. (2024). *Geocoding API — límites provinciales del Ecuador*. https://nominatim.openstreetmap.org

---

## 🛠️ Tecnologías utilizadas

- HTML5 / CSS3 / JavaScript (ES6 Modules)
- [Leaflet.js](https://leafletjs.com/) — mapas interactivos
- [CartoDB Dark Matter](https://carto.com/) — capa base del mapa
- [Nominatim API](https://nominatim.openstreetmap.org/) — contorno geográfico provincial
- [Google Fonts](https://fonts.google.com/) — tipografías Cormorant Garamond y Sora

---

*Universidad Técnica del Norte · FICA · Ingeniería en Software · 2025*
