# 🥁 Drum Machine

Proyecto de práctica: crear una **Drum Machine** usando **HTML, CSS y JavaScript**.

El objetivo es construir una aplicación similar al ejemplo de freeCodeCamp, pero **con tu propio estilo visual**.

---

# 🎯 Objetivo

Crear una aplicación que permita **reproducir sonidos de batería** al:

* Hacer **click en los pads**
* Presionar **teclas del teclado**

Además, debe mostrar en pantalla el **nombre del sonido reproducido**.

---

# 📋 Requisitos del proyecto

## 1️⃣ Contenedor principal

Debe existir un `div` con el siguiente id:

```
#drum-machine
```

Este contenedor debe **incluir todos los demás elementos de la aplicación**.

---

## 2️⃣ Banco de pads

Dentro de `#drum-machine` debe existir otro `div` con el id:

```
#pad-bank
```

Este contenedor tendrá **los 9 pads de batería**.

---

## 3️⃣ Display

Dentro de `#drum-machine` también debe existir un elemento:

```
<p id="display"></p>
```

Este elemento se utilizará para **mostrar el nombre del sonido que se reproduce**.

---

# 🥁 Drum Pads

Dentro de `#pad-bank` deben existir **9 pads clickeables**.

Cada pad debe:

* Tener la clase:

```
drum-pad
```

* Tener un **id único** que describa el sonido.

* Tener como **texto interno** una de estas teclas:

```
Q W E
A S D
Z X C
```

⚠️ **Los pads deben estar exactamente en ese orden.**

---

# 🔊 Audio de cada pad

Cada `.drum-pad` debe contener un elemento:

```
<audio>
```

con:

* class:

```
clip
```

* atributo `src` con el link del sonido

* un `id` que corresponda con la **letra del pad**

Ejemplo:

```
<div class="drum-pad" id="Heater-1">
  Q
  <audio class="clip" id="Q" src="audio-url"></audio>
</div>
```

---

# 🖱️ Interacción con click

Cuando el usuario **hace click en un `.drum-pad`**:

* Se debe reproducir el audio contenido en el elemento `audio`.

---

# ⌨️ Interacción con teclado

Cuando el usuario presiona una tecla del teclado:

```
Q W E A S D Z X C
```

Debe reproducirse el **audio correspondiente al pad**.

Ejemplo:

```
Presionar Q → reproduce el pad con la letra Q
```

---

# 📺 Display de sonido

Cada vez que se active un pad:

* Se debe mostrar un **texto único** en:

```
#display
```

Ejemplo:

```
Heater 1
Kick
Snare
Clap
```

Cada sonido debe tener **un nombre diferente**.

---

# 🎵 Audios disponibles

Puedes usar estos audios de freeCodeCamp:

```
https://cdn.freecodecamp.org/curriculum/drum/Heater-1.mp3
https://cdn.freecodecamp.org/curriculum/drum/Heater-2.mp3
https://cdn.freecodecamp.org/curriculum/drum/Heater-3.mp3
https://cdn.freecodecamp.org/curriculum/drum/Heater-4_1.mp3
https://cdn.freecodecamp.org/curriculum/drum/Heater-6.mp3
https://cdn.freecodecamp.org/curriculum/drum/Dsc_Oh.mp3
https://cdn.freecodecamp.org/curriculum/drum/Kick_n_Hat.mp3
https://cdn.freecodecamp.org/curriculum/drum/RP4_KICK_1.mp3
https://cdn.freecodecamp.org/curriculum/drum/Cev_H2.mp3
```

---

# 🧠 Recomendación de estructura del proyecto

```
drum-machine/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

---

# ⭐ Extra (opcional pero recomendado)

Podés agregar mejoras como:

* Animación al presionar pads
* Efectos visuales
* Diseño responsive
* Estilo tipo **MPC / Beat Machine**

---

# 🚀 Resultado esperado

Tu aplicación debe permitir:

✔ reproducir sonidos con **click**
✔ reproducir sonidos con **teclado**
✔ mostrar el **nombre del sonido** en pantalla
✔ pasar todos los **tests de freeCodeCamp**

---


