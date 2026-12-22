// Batería de ejercicios: Resolución secuencial de problemas (250 ejercicios de 2 y 3 operaciones)
window.DATOS_BATERIAS = {
  "baterias": [
    {
      "id": "Secuencia_Problemas_Pasos_250",
      "titulo": "Resolución secuencial de problemas (250 ejercicios de 2 y 3 pasos)",
      "ejercicios": [
        {
          "id": 1,
          "operaciones": 2,
          "enunciado": "Aitana tiene 17 €. Le da 5 € a Hugo. Con lo que le queda, compra cromos que valen 4 € cada uno. ¿Cuántos cromos compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Aitana al principio?",
              "opciones": [
                "17 €",
                "12 €",
                "5 €",
                "4 €"
              ],
              "correcta": 0,
              "ayuda": "Lee la primera frase del problema: 'Aitana tiene 17 €'.",
              "resultado": "Dato inicial: Aitana tiene 17 €"
            },
            {
              "pregunta": "¿Qué hace Aitana después?",
              "opciones": [
                "Le da dinero a Hugo",
                "Compra un juguete",
                "Guarda el dinero en la hucha",
                "Encuentra dinero en el suelo"
              ],
              "correcta": 0,
              "ayuda": "Fíjate en la segunda frase: 'Le da 5 € a Hugo.'.",
              "resultado": "Primera acción: le da dinero a hugo"
            },
            {
              "pregunta": "¿Cuánto dinero le da a Hugo?",
              "opciones": [
                "12 €",
                "5 €",
                "4 €",
                "17 €"
              ],
              "correcta": 1,
              "ayuda": "El enunciado indica la cantidad de 5 €.",
              "resultado": "Cantidad: 5 €"
            },
            {
              "pregunta": "Si tenía 17 € y gasta o da 5 €, ¿cuánto dinero le queda? (17 - 5)",
              "opciones": [
                "12 €",
                "22 €",
                "5 €",
                "4 €"
              ],
              "correcta": 0,
              "ayuda": "Resta los 5 € al dinero inicial (17 €): 17 - 5 = 12.",
              "resultado": "17 € - 5 € = 12 € le quedan a Aitana"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Aitana tiene 17 € y compra cromos de 4 €.",
                "Aitana tiene 4 € y compra 12 cromos.",
                "Aitana tiene 5 € y compra 4 cromos.",
                "Aitana tiene 12 € y los gasta en comprar cromos a 4 € cada uno."
              ],
              "correcta": 3,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (12 €).",
              "resultado": "Nuevo enunciado: Aitana tiene 12 € y los gasta en comprar cromos a 4 € cada uno."
            },
            {
              "pregunta": "Si tiene 12 € y cada cromo vale 4 €, ¿cuántos cromos compra? (12 ÷ 4)",
              "opciones": [
                "3 cromos",
                "4 cromos",
                "16 cromos",
                "8 cromos"
              ],
              "correcta": 0,
              "ayuda": "Reparte los 12 € en grupos de 4 € (12 ÷ 4 = 3).",
              "resultado": "12 ÷ 4 = 3 cromos compra en total"
            }
          ]
        },
        {
          "id": 2,
          "operaciones": 2,
          "enunciado": "Jimena tiene 16 flores. Se le caen 4. Con las que le quedan, hace ramos de 2 flores. ¿Cuántos ramos hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas flores tiene Jimena al principio?",
              "opciones": [
                "12 flores",
                "16 flores",
                "4 flores",
                "2 flores"
              ],
              "correcta": 1,
              "ayuda": "Mira el inicio del enunciado: 'Jimena tiene 16 flores'.",
              "resultado": "Dato inicial: 16 flores"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Se le caen flores",
                "Guarda todas sus flores",
                "Compra más flores",
                "Encuentra flores"
              ],
              "correcta": 0,
              "ayuda": "Lee la segunda frase: 'Se le caen 4'.",
              "resultado": "Primera acción: se le caen 4 flores"
            },
            {
              "pregunta": "Si tenía 16 flores y se le caen 4, ¿cuántas le quedan? (16 - 4)",
              "opciones": [
                "20 flores",
                "2 flores",
                "4 flores",
                "12 flores"
              ],
              "correcta": 3,
              "ayuda": "Al quitar 4 de 16, restamos: 16 - 4 = 12.",
              "resultado": "16 - 4 = 12 flores le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Jimena tiene 12 flores y hace ramos de 2 flores.",
                "Jimena tiene 16 flores y hace ramos de 4.",
                "Jimena pierde 2 flores y le quedan 12.",
                "Jimena tiene 4 flores y hace ramos de 2."
              ],
              "correcta": 0,
              "ayuda": "Junta las flores que le han quedado (12) con la pregunta final.",
              "resultado": "Nuevo enunciado: Jimena tiene 12 flores y hace ramos de 2 flores."
            },
            {
              "pregunta": "¿Cuántos ramos de 2 puede hacer con 12 flores? (12 ÷ 2)",
              "opciones": [
                "10 ramos",
                "2 ramos",
                "14 ramos",
                "6 ramos"
              ],
              "correcta": 3,
              "ayuda": "Divide 12 entre 2 (12 ÷ 2 = 6).",
              "resultado": "12 ÷ 2 = 6 ramos hace Jimena"
            }
          ]
        },
        {
          "id": 3,
          "operaciones": 2,
          "enunciado": "Claudia compra 6 cajas de lápices. En cada una hay 5 lápices. Después regala 18 lápices. ¿Cuántas lápices le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Claudia al principio?",
              "opciones": [
                "5 cajas de lápices con 6 lápices",
                "6 cajas de lápices con 5 lápices cada una",
                "1 caja con 30 lápices",
                "18 cajas de lápices con 5 lápices"
              ],
              "correcta": 1,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 6 cajas de lápices de 5 lápices"
            },
            {
              "pregunta": "¿Cuántas lápices tiene en total al principio? (6 × 5)",
              "opciones": [
                "30 lápices",
                "12 lápices",
                "11 lápices",
                "10 lápices"
              ],
              "correcta": 0,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 6 × 5 = 30.",
              "resultado": "6 × 5 = 30 lápices tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Claudia?",
              "opciones": [
                "Regala 6 lápices",
                "Compra 18 cajas más",
                "Regala 5 lápices",
                "Regala 18 lápices"
              ],
              "correcta": 3,
              "ayuda": "Fíjate en la tercera frase: 'Después regala 18 lápices'.",
              "resultado": "Siguiente acción: regala 18 lápices"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Claudia tiene 30 lápices y compra 18 más.",
                "Claudia tiene 6 lápices y regala 18.",
                "Claudia tiene 30 lápices y regala 18.",
                "Claudia tiene 11 lápices y regala 18."
              ],
              "correcta": 2,
              "ayuda": "Usa el total que calculaste (30) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Claudia tiene 30 lápices y regala 18."
            },
            {
              "pregunta": "Si tiene 30 lápices y regala 18, ¿cuántas le quedan? (30 - 18)",
              "opciones": [
                "18 lápices",
                "12 lápices",
                "29 lápices",
                "48 lápices"
              ],
              "correcta": 1,
              "ayuda": "Resta 18 al total inicial (30): 30 - 18 = 12.",
              "resultado": "30 - 18 = 12 lápices le quedan"
            }
          ]
        },
        {
          "id": 4,
          "operaciones": 3,
          "enunciado": "En un autobús van 25 personas. En la primera parada bajan 5 personas. En la segunda parada suben 10 personas. ¿Cuántos personas hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos personas hay al principio?",
              "opciones": [
                "10 personas",
                "20 personas",
                "5 personas",
                "25 personas"
              ],
              "correcta": 3,
              "ayuda": "Mira el primer dato del problema: 'En un autobús van 25 personas'.",
              "resultado": "Dato inicial: 25 personas"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "Bajan 5 personas",
                "Suben 5 personas",
                "Bajan 10 personas",
                "No cambia nada"
              ],
              "correcta": 0,
              "ayuda": "Lee la segunda frase: 'En la primera parada bajan 5 personas'.",
              "resultado": "Primera acción: en la primera parada bajan 5 personas"
            },
            {
              "pregunta": "Si había 25 personas y se quitan 5, ¿cuántos quedan? (25 - 5)",
              "opciones": [
                "26 personas",
                "10 personas",
                "20 personas",
                "30 personas"
              ],
              "correcta": 2,
              "ayuda": "Resta los 5 a los 25 que había al principio: 25 - 5 = 20.",
              "resultado": "25 - 5 = 20 personas quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En un autobús van 20 personas y en la primera parada bajan 10.",
                "En un autobús van 5 personas y en la segunda parada suben 10.",
                "En un autobús van 25 personas y en la segunda parada suben 10.",
                "En un autobús van 20 personas y en la segunda parada suben 10."
              ],
              "correcta": 3,
              "ayuda": "Sustituye toda la primera parte por 'En un autobús van 20 personas' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En un autobús van 20 personas y en la segunda parada suben 10."
            },
            {
              "pregunta": "Si hay 20 personas y se añaden 10, ¿cuántos hay al final? (20 + 10)",
              "opciones": [
                "10 personas",
                "20 personas",
                "30 personas",
                "35 personas"
              ],
              "correcta": 2,
              "ayuda": "Suma los 10 que llegan a los 20 que había: 20 + 10 = 30.",
              "resultado": "20 + 10 = 30 personas hay al final"
            }
          ]
        },
        {
          "id": 5,
          "operaciones": 3,
          "enunciado": "Lucía tiene 32 €. Compra un juego de 11 € y un cinturón de 6 €. Con el dinero que le sobra, compra cuentos de 3 € cada uno. ¿Cuántos cuentos compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Lucía al principio?",
              "opciones": [
                "17 €",
                "15 €",
                "11 €",
                "32 €"
              ],
              "correcta": 3,
              "ayuda": "Lee la primera frase: 'Lucía tiene 32 €'.",
              "resultado": "Dato inicial: 32 €"
            },
            {
              "pregunta": "Primero compra un juego (11 €) y un cinturón (6 €). ¿Cuánto gasta en total entre las dos cosas? (11 + 6)",
              "opciones": [
                "17 €",
                "32 €",
                "5 €",
                "15 €"
              ],
              "correcta": 0,
              "ayuda": "Suma los dos precios: 11 + 6 = 17 €.",
              "resultado": "Gasto inicial: 11 € + 6 € = 17 €"
            },
            {
              "pregunta": "Si tenía 32 € y ha gastado 17 €, ¿cuánto dinero le sobra? (32 - 17)",
              "opciones": [
                "3 €",
                "17 €",
                "49 €",
                "15 €"
              ],
              "correcta": 3,
              "ayuda": "Resta lo que se ha gastado (17 €) al dinero que tenía al principio (32 €).",
              "resultado": "32 € - 17 € = 15 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Lucía tiene 17 € y compra cuentos de 3 €.",
                "Lucía tiene 15 € y compra 3 cuentos.",
                "Lucía tiene 15 € y compra cuentos de 3 € cada uno.",
                "Lucía tiene 32 € y compra cuentos de 3 €."
              ],
              "correcta": 2,
              "ayuda": "Usa el dinero que le ha sobrado (15 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Lucía tiene 15 € y compra cuentos de 3 € cada uno."
            },
            {
              "pregunta": "Con 15 €, ¿cuántos cuentos de 3 € puede comprar? (15 ÷ 3)",
              "opciones": [
                "18 cuentos",
                "3 cuentos",
                "5 cuentos",
                "12 cuentos"
              ],
              "correcta": 2,
              "ayuda": "Divide 15 entre 3 (15 ÷ 3 = 5).",
              "resultado": "15 ÷ 3 = 5 cuentos compra Lucía"
            }
          ]
        },
        {
          "id": 6,
          "operaciones": 2,
          "enunciado": "Pablo tiene 29 €. Le da 15 € a Marta. Con lo que le queda, compra chapas que valen 2 € cada una. ¿Cuántos chapas compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Pablo al principio?",
              "opciones": [
                "2 €",
                "29 €",
                "15 €",
                "14 €"
              ],
              "correcta": 1,
              "ayuda": "Lee la primera frase del problema: 'Pablo tiene 29 €'.",
              "resultado": "Dato inicial: Pablo tiene 29 €"
            },
            {
              "pregunta": "¿Qué hace Pablo después?",
              "opciones": [
                "Compra un juguete",
                "Encuentra dinero en el suelo",
                "Le da dinero a Marta",
                "Guarda el dinero en la hucha"
              ],
              "correcta": 2,
              "ayuda": "Fíjate en la segunda frase: 'Le da 15 € a Marta.'.",
              "resultado": "Primera acción: le da dinero a marta"
            },
            {
              "pregunta": "¿Cuánto dinero le da a Marta?",
              "opciones": [
                "29 €",
                "15 €",
                "2 €",
                "14 €"
              ],
              "correcta": 1,
              "ayuda": "El enunciado indica la cantidad de 15 €.",
              "resultado": "Cantidad: 15 €"
            },
            {
              "pregunta": "Si tenía 29 € y gasta o da 15 €, ¿cuánto dinero le queda? (29 - 15)",
              "opciones": [
                "15 €",
                "44 €",
                "2 €",
                "14 €"
              ],
              "correcta": 3,
              "ayuda": "Resta los 15 € al dinero inicial (29 €): 29 - 15 = 14.",
              "resultado": "29 € - 15 € = 14 € le quedan a Pablo"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Pablo tiene 2 € y compra 14 chapas.",
                "Pablo tiene 14 € y los gasta en comprar chapas a 2 € cada una.",
                "Pablo tiene 29 € y compra chapas de 2 €.",
                "Pablo tiene 15 € y compra 2 chapas."
              ],
              "correcta": 1,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (14 €).",
              "resultado": "Nuevo enunciado: Pablo tiene 14 € y los gasta en comprar chapas a 2 € cada una."
            },
            {
              "pregunta": "Si tiene 14 € y cada chapa vale 2 €, ¿cuántos chapas compra? (14 ÷ 2)",
              "opciones": [
                "2 chapas",
                "7 chapas",
                "12 chapas",
                "16 chapas"
              ],
              "correcta": 1,
              "ayuda": "Reparte los 14 € en grupos de 2 € (14 ÷ 2 = 7).",
              "resultado": "14 ÷ 2 = 7 chapas compra en total"
            }
          ]
        },
        {
          "id": 7,
          "operaciones": 2,
          "enunciado": "Aitana tiene 30 cartas. Se le caen 9. Con las que le quedan, hace montones de 3 cartas. ¿Cuántos montones hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas cartas tiene Aitana al principio?",
              "opciones": [
                "3 cartas",
                "9 cartas",
                "30 cartas",
                "21 cartas"
              ],
              "correcta": 2,
              "ayuda": "Mira el inicio del enunciado: 'Aitana tiene 30 cartas'.",
              "resultado": "Dato inicial: 30 cartas"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Guarda todas sus cartas",
                "Se le caen cartas",
                "Compra más cartas",
                "Encuentra cartas"
              ],
              "correcta": 1,
              "ayuda": "Lee la segunda frase: 'Se le caen 9'.",
              "resultado": "Primera acción: se le caen 9 cartas"
            },
            {
              "pregunta": "Si tenía 30 cartas y se le caen 9, ¿cuántas le quedan? (30 - 9)",
              "opciones": [
                "9 cartas",
                "3 cartas",
                "21 cartas",
                "39 cartas"
              ],
              "correcta": 2,
              "ayuda": "Al quitar 9 de 30, restamos: 30 - 9 = 21.",
              "resultado": "30 - 9 = 21 cartas le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Aitana tiene 21 cartas y hace montones de 3 cartas.",
                "Aitana tiene 9 cartas y hace montones de 3.",
                "Aitana pierde 3 cartas y le quedan 21.",
                "Aitana tiene 30 cartas y hace montones de 9."
              ],
              "correcta": 0,
              "ayuda": "Junta las cartas que le han quedado (21) con la pregunta final.",
              "resultado": "Nuevo enunciado: Aitana tiene 21 cartas y hace montones de 3 cartas."
            },
            {
              "pregunta": "¿Cuántos montones de 3 puede hacer con 21 cartas? (21 ÷ 3)",
              "opciones": [
                "18 montones",
                "3 montones",
                "7 montones",
                "24 montones"
              ],
              "correcta": 2,
              "ayuda": "Divide 21 entre 3 (21 ÷ 3 = 7).",
              "resultado": "21 ÷ 3 = 7 montones hace Aitana"
            }
          ]
        },
        {
          "id": 8,
          "operaciones": 2,
          "enunciado": "Noa compra 3 bolsas de magdalenas. En cada una hay 3 magdalenas. Después reparte 2 magdalenas. ¿Cuántas magdalenas le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Noa al principio?",
              "opciones": [
                "3 bolsas de magdalenas con 3 magdalenas cada una",
                "2 bolsas de magdalenas con 3 magdalenas",
                "1 caja con 9 magdalenas",
                "3 bolsas de magdalenas con 3 magdalenas"
              ],
              "correcta": 0,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 3 bolsas de magdalenas de 3 magdalenas"
            },
            {
              "pregunta": "¿Cuántas magdalenas tiene en total al principio? (3 × 3)",
              "opciones": [
                "6 magdalenas",
                "17 magdalenas",
                "9 magdalenas",
                "12 magdalenas"
              ],
              "correcta": 2,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 3 × 3 = 9.",
              "resultado": "3 × 3 = 9 magdalenas tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Noa?",
              "opciones": [
                "Regala 3 magdalenas",
                "Compra 2 cajas más",
                "Reparte 3 magdalenas",
                "Reparte 2 magdalenas"
              ],
              "correcta": 3,
              "ayuda": "Fíjate en la tercera frase: 'Después reparte 2 magdalenas'.",
              "resultado": "Siguiente acción: reparte 2 magdalenas"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Noa tiene 9 magdalenas y reparte 2.",
                "Noa tiene 6 magdalenas y reparte 2.",
                "Noa tiene 3 magdalenas y reparte 2.",
                "Noa tiene 9 magdalenas y compra 2 más."
              ],
              "correcta": 0,
              "ayuda": "Usa el total que calculaste (9) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Noa tiene 9 magdalenas y reparte 2."
            },
            {
              "pregunta": "Si tiene 9 magdalenas y reparte 2, ¿cuántas le quedan? (9 - 2)",
              "opciones": [
                "8 magdalenas",
                "2 magdalenas",
                "11 magdalenas",
                "7 magdalenas"
              ],
              "correcta": 3,
              "ayuda": "Resta 2 al total inicial (9): 9 - 2 = 7.",
              "resultado": "9 - 2 = 7 magdalenas le quedan"
            }
          ]
        },
        {
          "id": 9,
          "operaciones": 3,
          "enunciado": "En una cesta hay 20 manzanas. Se sacan 12 manzanas. Se meten 7 manzanas. ¿Cuántos manzanas hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos manzanas hay al principio?",
              "opciones": [
                "12 manzanas",
                "7 manzanas",
                "8 manzanas",
                "20 manzanas"
              ],
              "correcta": 3,
              "ayuda": "Mira el primer dato del problema: 'En una cesta hay 20 manzanas'.",
              "resultado": "Dato inicial: 20 manzanas"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "No cambia nada",
                "Sacan 12 manzanas",
                "Meten 12 manzanas",
                "Sacan 7 manzanas"
              ],
              "correcta": 1,
              "ayuda": "Lee la segunda frase: 'Se sacan 12 manzanas'.",
              "resultado": "Primera acción: se sacan 12 manzanas"
            },
            {
              "pregunta": "Si había 20 manzanas y se quitan 12, ¿cuántos quedan? (20 - 12)",
              "opciones": [
                "15 manzanas",
                "32 manzanas",
                "8 manzanas",
                "7 manzanas"
              ],
              "correcta": 2,
              "ayuda": "Resta los 12 a los 20 que había al principio: 20 - 12 = 8.",
              "resultado": "20 - 12 = 8 manzanas quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En una cesta hay 8 manzanas y se sacan 7.",
                "En una cesta hay 20 manzanas y se meten 7.",
                "En una cesta hay 12 manzanas y se meten 7.",
                "En una cesta hay 8 manzanas y se meten 7."
              ],
              "correcta": 3,
              "ayuda": "Sustituye toda la primera parte por 'En una cesta hay 8 manzanas' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En una cesta hay 8 manzanas y se meten 7."
            },
            {
              "pregunta": "Si hay 8 manzanas y se añaden 7, ¿cuántos hay al final? (8 + 7)",
              "opciones": [
                "1 manzanas",
                "8 manzanas",
                "27 manzanas",
                "15 manzanas"
              ],
              "correcta": 3,
              "ayuda": "Suma los 7 que llegan a los 8 que había: 8 + 7 = 15.",
              "resultado": "8 + 7 = 15 manzanas hay al final"
            }
          ]
        },
        {
          "id": 10,
          "operaciones": 3,
          "enunciado": "Diego tiene 21 €. Compra un libro de 8 € y un llavero de 3 €. Con el dinero que le sobra, compra libretas de 2 € cada una. ¿Cuántos libretas compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Diego al principio?",
              "opciones": [
                "21 €",
                "11 €",
                "8 €",
                "10 €"
              ],
              "correcta": 0,
              "ayuda": "Lee la primera frase: 'Diego tiene 21 €'.",
              "resultado": "Dato inicial: 21 €"
            },
            {
              "pregunta": "Primero compra un libro (8 €) y un llavero (3 €). ¿Cuánto gasta en total entre las dos cosas? (8 + 3)",
              "opciones": [
                "5 €",
                "21 €",
                "11 €",
                "10 €"
              ],
              "correcta": 2,
              "ayuda": "Suma los dos precios: 8 + 3 = 11 €.",
              "resultado": "Gasto inicial: 8 € + 3 € = 11 €"
            },
            {
              "pregunta": "Si tenía 21 € y ha gastado 11 €, ¿cuánto dinero le sobra? (21 - 11)",
              "opciones": [
                "2 €",
                "11 €",
                "10 €",
                "32 €"
              ],
              "correcta": 2,
              "ayuda": "Resta lo que se ha gastado (11 €) al dinero que tenía al principio (21 €).",
              "resultado": "21 € - 11 € = 10 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Diego tiene 10 € y compra 2 libretas.",
                "Diego tiene 11 € y compra libretas de 2 €.",
                "Diego tiene 21 € y compra libretas de 2 €.",
                "Diego tiene 10 € y compra libretas de 2 € cada una."
              ],
              "correcta": 3,
              "ayuda": "Usa el dinero que le ha sobrado (10 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Diego tiene 10 € y compra libretas de 2 € cada una."
            },
            {
              "pregunta": "Con 10 €, ¿cuántos libretas de 2 € puede comprar? (10 ÷ 2)",
              "opciones": [
                "8 libretas",
                "2 libretas",
                "5 libretas",
                "12 libretas"
              ],
              "correcta": 2,
              "ayuda": "Divide 10 entre 2 (10 ÷ 2 = 5).",
              "resultado": "10 ÷ 2 = 5 libretas compra Diego"
            }
          ]
        },
        {
          "id": 11,
          "operaciones": 2,
          "enunciado": "Adrián tiene 42 €. Le da 12 € a Candela. Con lo que le queda, compra gomas de borrar que valen 5 € cada una. ¿Cuántos gomas de borrar compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Adrián al principio?",
              "opciones": [
                "42 €",
                "12 €",
                "5 €",
                "30 €"
              ],
              "correcta": 0,
              "ayuda": "Lee la primera frase del problema: 'Adrián tiene 42 €'.",
              "resultado": "Dato inicial: Adrián tiene 42 €"
            },
            {
              "pregunta": "¿Qué hace Adrián después?",
              "opciones": [
                "Guarda el dinero en la hucha",
                "Encuentra dinero en el suelo",
                "Compra un juguete",
                "Le da dinero a Candela"
              ],
              "correcta": 3,
              "ayuda": "Fíjate en la segunda frase: 'Le da 12 € a Candela.'.",
              "resultado": "Primera acción: le da dinero a candela"
            },
            {
              "pregunta": "¿Cuánto dinero le da a Candela?",
              "opciones": [
                "30 €",
                "12 €",
                "5 €",
                "42 €"
              ],
              "correcta": 1,
              "ayuda": "El enunciado indica la cantidad de 12 €.",
              "resultado": "Cantidad: 12 €"
            },
            {
              "pregunta": "Si tenía 42 € y gasta o da 12 €, ¿cuánto dinero le queda? (42 - 12)",
              "opciones": [
                "54 €",
                "5 €",
                "12 €",
                "30 €"
              ],
              "correcta": 3,
              "ayuda": "Resta los 12 € al dinero inicial (42 €): 42 - 12 = 30.",
              "resultado": "42 € - 12 € = 30 € le quedan a Adrián"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Adrián tiene 12 € y compra 5 gomas de borrar.",
                "Adrián tiene 5 € y compra 30 gomas de borrar.",
                "Adrián tiene 30 € y los gasta en comprar gomas de borrar a 5 € cada una.",
                "Adrián tiene 42 € y compra gomas de borrar de 5 €."
              ],
              "correcta": 2,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (30 €).",
              "resultado": "Nuevo enunciado: Adrián tiene 30 € y los gasta en comprar gomas de borrar a 5 € cada una."
            },
            {
              "pregunta": "Si tiene 30 € y cada goma vale 5 €, ¿cuántos gomas de borrar compra? (30 ÷ 5)",
              "opciones": [
                "5 gomas de borrar",
                "25 gomas de borrar",
                "6 gomas de borrar",
                "35 gomas de borrar"
              ],
              "correcta": 2,
              "ayuda": "Reparte los 30 € en grupos de 5 € (30 ÷ 5 = 6).",
              "resultado": "30 ÷ 5 = 6 gomas de borrar compra en total"
            }
          ]
        },
        {
          "id": 12,
          "operaciones": 2,
          "enunciado": "Adrián tiene 30 galletas. Pierde 5. Con las que le quedan, las guarda en platos de 5 galletas. ¿Cuántos platos hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas galletas tiene Adrián al principio?",
              "opciones": [
                "25 galletas",
                "30 galletas",
                "34 galletas",
                "5 galletas"
              ],
              "correcta": 1,
              "ayuda": "Mira el inicio del enunciado: 'Adrián tiene 30 galletas'.",
              "resultado": "Dato inicial: 30 galletas"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Guarda todas sus galletas",
                "Compra más galletas",
                "Pierde galletas",
                "Encuentra galletas"
              ],
              "correcta": 2,
              "ayuda": "Lee la segunda frase: 'Pierde 5'.",
              "resultado": "Primera acción: pierde 5 galletas"
            },
            {
              "pregunta": "Si tenía 30 galletas y pierde 5, ¿cuántas le quedan? (30 - 5)",
              "opciones": [
                "25 galletas",
                "5 galletas",
                "35 galletas",
                "22 galletas"
              ],
              "correcta": 0,
              "ayuda": "Al quitar 5 de 30, restamos: 30 - 5 = 25.",
              "resultado": "30 - 5 = 25 galletas le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Adrián tiene 5 galletas y las guarda en platos de 5.",
                "Adrián tiene 25 galletas y las guarda en platos de 5 galletas.",
                "Adrián tiene 30 galletas y las guarda en platos de 5.",
                "Adrián pierde 5 galletas y le quedan 25."
              ],
              "correcta": 1,
              "ayuda": "Junta las galletas que le han quedado (25) con la pregunta final.",
              "resultado": "Nuevo enunciado: Adrián tiene 25 galletas y las guarda en platos de 5 galletas."
            },
            {
              "pregunta": "¿Cuántos platos de 5 puede hacer con 25 galletas? (25 ÷ 5)",
              "opciones": [
                "5 platos",
                "13 platos",
                "20 platos",
                "30 platos"
              ],
              "correcta": 0,
              "ayuda": "Divide 25 entre 5 (25 ÷ 5 = 5).",
              "resultado": "25 ÷ 5 = 5 platos hace Adrián"
            }
          ]
        },
        {
          "id": 13,
          "operaciones": 2,
          "enunciado": "David compra 6 bolsas de magdalenas. En cada una hay 4 magdalenas. Después reparte 19 magdalenas. ¿Cuántas magdalenas le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra David al principio?",
              "opciones": [
                "4 bolsas de magdalenas con 6 magdalenas",
                "1 caja con 24 magdalenas",
                "19 bolsas de magdalenas con 4 magdalenas",
                "6 bolsas de magdalenas con 4 magdalenas cada una"
              ],
              "correcta": 3,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 6 bolsas de magdalenas de 4 magdalenas"
            },
            {
              "pregunta": "¿Cuántas magdalenas tiene en total al principio? (6 × 4)",
              "opciones": [
                "24 magdalenas",
                "10 magdalenas",
                "12 magdalenas",
                "8 magdalenas"
              ],
              "correcta": 0,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 6 × 4 = 24.",
              "resultado": "6 × 4 = 24 magdalenas tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después David?",
              "opciones": [
                "Reparte 19 magdalenas",
                "Regala 4 magdalenas",
                "Reparte 6 magdalenas",
                "Compra 19 cajas más"
              ],
              "correcta": 0,
              "ayuda": "Fíjate en la tercera frase: 'Después reparte 19 magdalenas'.",
              "resultado": "Siguiente acción: reparte 19 magdalenas"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "David tiene 24 magdalenas y reparte 19.",
                "David tiene 10 magdalenas y reparte 19.",
                "David tiene 24 magdalenas y compra 19 más.",
                "David tiene 6 magdalenas y reparte 19."
              ],
              "correcta": 0,
              "ayuda": "Usa el total que calculaste (24) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: David tiene 24 magdalenas y reparte 19."
            },
            {
              "pregunta": "Si tiene 24 magdalenas y reparte 19, ¿cuántas le quedan? (24 - 19)",
              "opciones": [
                "43 magdalenas",
                "23 magdalenas",
                "19 magdalenas",
                "5 magdalenas"
              ],
              "correcta": 3,
              "ayuda": "Resta 19 al total inicial (24): 24 - 19 = 5.",
              "resultado": "24 - 19 = 5 magdalenas le quedan"
            }
          ]
        },
        {
          "id": 14,
          "operaciones": 3,
          "enunciado": "En un tren viajan 16 pasajeros. En una estación bajan 10 pasajeros. En la siguiente estación suben 6 pasajeros. ¿Cuántos pasajeros hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos pasajeros hay al principio?",
              "opciones": [
                "6 pasajeros",
                "10 pasajeros",
                "16 pasajeros",
                "22 pasajeros"
              ],
              "correcta": 2,
              "ayuda": "Mira el primer dato del problema: 'En un tren viajan 16 pasajeros'.",
              "resultado": "Dato inicial: 16 pasajeros"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "Suben 10 pasajeros",
                "No cambia nada",
                "Bajan 10 pasajeros",
                "Bajan 6 pasajeros"
              ],
              "correcta": 2,
              "ayuda": "Lee la segunda frase: 'En una estación bajan 10 pasajeros'.",
              "resultado": "Primera acción: en una estación bajan 10 pasajeros"
            },
            {
              "pregunta": "Si había 16 pasajeros y se quitan 10, ¿cuántos quedan? (16 - 10)",
              "opciones": [
                "11 pasajeros",
                "12 pasajeros",
                "6 pasajeros",
                "26 pasajeros"
              ],
              "correcta": 2,
              "ayuda": "Resta los 10 a los 16 que había al principio: 16 - 10 = 6.",
              "resultado": "16 - 10 = 6 pasajeros quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En un tren viajan 16 pasajeros y en la siguiente estación suben 6.",
                "En un tren viajan 6 pasajeros y en una estación bajan 6.",
                "En un tren viajan 6 pasajeros y en la siguiente estación suben 6.",
                "En un tren viajan 10 pasajeros y en la siguiente estación suben 6."
              ],
              "correcta": 2,
              "ayuda": "Sustituye toda la primera parte por 'En un tren viajan 6 pasajeros' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En un tren viajan 6 pasajeros y en la siguiente estación suben 6."
            },
            {
              "pregunta": "Si hay 6 pasajeros y se añaden 6, ¿cuántos hay al final? (6 + 6)",
              "opciones": [
                "6 pasajeros",
                "13 pasajeros",
                "22 pasajeros",
                "12 pasajeros"
              ],
              "correcta": 3,
              "ayuda": "Suma los 6 que llegan a los 6 que había: 6 + 6 = 12.",
              "resultado": "6 + 6 = 12 pasajeros hay al final"
            }
          ]
        },
        {
          "id": 15,
          "operaciones": 3,
          "enunciado": "Óscar tiene 24 €. Compra una gorra de 6 € y un cinturón de 6 €. Con el dinero que le sobra, compra sobres de 3 € cada uno. ¿Cuántos sobres compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Óscar al principio?",
              "opciones": [
                "12 €",
                "6 €",
                "24 €",
                "30 €"
              ],
              "correcta": 2,
              "ayuda": "Lee la primera frase: 'Óscar tiene 24 €'.",
              "resultado": "Dato inicial: 24 €"
            },
            {
              "pregunta": "Primero compra una gorra (6 €) y un cinturón (6 €). ¿Cuánto gasta en total entre las dos cosas? (6 + 6)",
              "opciones": [
                "22 €",
                "24 €",
                "12 €",
                "20 €"
              ],
              "correcta": 2,
              "ayuda": "Suma los dos precios: 6 + 6 = 12 €.",
              "resultado": "Gasto inicial: 6 € + 6 € = 12 €"
            },
            {
              "pregunta": "Si tenía 24 € y ha gastado 12 €, ¿cuánto dinero le sobra? (24 - 12)",
              "opciones": [
                "14 €",
                "12 €",
                "36 €",
                "3 €"
              ],
              "correcta": 1,
              "ayuda": "Resta lo que se ha gastado (12 €) al dinero que tenía al principio (24 €).",
              "resultado": "24 € - 12 € = 12 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Óscar tiene 12 € y compra sobres de 3 €.",
                "Óscar tiene 24 € y compra sobres de 3 €.",
                "Óscar tiene 12 € y compra 3 sobres.",
                "Óscar tiene 12 € y compra sobres de 3 € cada uno."
              ],
              "correcta": 3,
              "ayuda": "Usa el dinero que le ha sobrado (12 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Óscar tiene 12 € y compra sobres de 3 € cada uno."
            },
            {
              "pregunta": "Con 12 €, ¿cuántos sobres de 3 € puede comprar? (12 ÷ 3)",
              "opciones": [
                "15 sobres",
                "4 sobres",
                "9 sobres",
                "3 sobres"
              ],
              "correcta": 1,
              "ayuda": "Divide 12 entre 3 (12 ÷ 3 = 4).",
              "resultado": "12 ÷ 3 = 4 sobres compra Óscar"
            }
          ]
        },
        {
          "id": 16,
          "operaciones": 2,
          "enunciado": "Marcos tiene 12 €. Le da 4 € a Gonzalo. Con lo que le queda, compra helados que valen 4 € cada uno. ¿Cuántos helados compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Marcos al principio?",
              "opciones": [
                "8 €",
                "9 €",
                "4 €",
                "12 €"
              ],
              "correcta": 3,
              "ayuda": "Lee la primera frase del problema: 'Marcos tiene 12 €'.",
              "resultado": "Dato inicial: Marcos tiene 12 €"
            },
            {
              "pregunta": "¿Qué hace Marcos después?",
              "opciones": [
                "Guarda el dinero en la hucha",
                "Compra un juguete",
                "Encuentra dinero en el suelo",
                "Le da dinero a Gonzalo"
              ],
              "correcta": 3,
              "ayuda": "Fíjate en la segunda frase: 'Le da 4 € a Gonzalo.'.",
              "resultado": "Primera acción: le da dinero a gonzalo"
            },
            {
              "pregunta": "¿Cuánto dinero le da a Gonzalo?",
              "opciones": [
                "4 €",
                "12 €",
                "9 €",
                "8 €"
              ],
              "correcta": 0,
              "ayuda": "El enunciado indica la cantidad de 4 €.",
              "resultado": "Cantidad: 4 €"
            },
            {
              "pregunta": "Si tenía 12 € y gasta o da 4 €, ¿cuánto dinero le queda? (12 - 4)",
              "opciones": [
                "16 €",
                "4 €",
                "8 €",
                "13 €"
              ],
              "correcta": 2,
              "ayuda": "Resta los 4 € al dinero inicial (12 €): 12 - 4 = 8.",
              "resultado": "12 € - 4 € = 8 € le quedan a Marcos"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Marcos tiene 12 € y compra helados de 4 €.",
                "Marcos tiene 4 € y compra 4 helados.",
                "Marcos tiene 8 € y los gasta en comprar helados a 4 € cada uno.",
                "Marcos tiene 4 € y compra 8 helados."
              ],
              "correcta": 2,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (8 €).",
              "resultado": "Nuevo enunciado: Marcos tiene 8 € y los gasta en comprar helados a 4 € cada uno."
            },
            {
              "pregunta": "Si tiene 8 € y cada helado vale 4 €, ¿cuántos helados compra? (8 ÷ 4)",
              "opciones": [
                "3 helados",
                "2 helados",
                "12 helados",
                "4 helados"
              ],
              "correcta": 1,
              "ayuda": "Reparte los 8 € en grupos de 4 € (8 ÷ 4 = 2).",
              "resultado": "8 ÷ 4 = 2 helados compra en total"
            }
          ]
        },
        {
          "id": 17,
          "operaciones": 2,
          "enunciado": "Sergio tiene 9 fichas. Regala 3. Con las que le quedan, forma equipos de 2 fichas. ¿Cuántos equipos hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas fichas tiene Sergio al principio?",
              "opciones": [
                "2 fichas",
                "6 fichas",
                "3 fichas",
                "9 fichas"
              ],
              "correcta": 3,
              "ayuda": "Mira el inicio del enunciado: 'Sergio tiene 9 fichas'.",
              "resultado": "Dato inicial: 9 fichas"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Guarda todas sus fichas",
                "Encuentra fichas",
                "Compra más fichas",
                "Regala fichas"
              ],
              "correcta": 3,
              "ayuda": "Lee la segunda frase: 'Regala 3'.",
              "resultado": "Primera acción: regala 3 fichas"
            },
            {
              "pregunta": "Si tenía 9 fichas y regala 3, ¿cuántas le quedan? (9 - 3)",
              "opciones": [
                "3 fichas",
                "6 fichas",
                "2 fichas",
                "12 fichas"
              ],
              "correcta": 1,
              "ayuda": "Al quitar 3 de 9, restamos: 9 - 3 = 6.",
              "resultado": "9 - 3 = 6 fichas le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Sergio tiene 6 fichas y forma equipos de 2 fichas.",
                "Sergio pierde 2 fichas y le quedan 6.",
                "Sergio tiene 9 fichas y forma equipos de 3.",
                "Sergio tiene 3 fichas y forma equipos de 2."
              ],
              "correcta": 0,
              "ayuda": "Junta las fichas que le han quedado (6) con la pregunta final.",
              "resultado": "Nuevo enunciado: Sergio tiene 6 fichas y forma equipos de 2 fichas."
            },
            {
              "pregunta": "¿Cuántos equipos de 2 puede hacer con 6 fichas? (6 ÷ 2)",
              "opciones": [
                "2 equipos",
                "3 equipos",
                "4 equipos",
                "8 equipos"
              ],
              "correcta": 1,
              "ayuda": "Divide 6 entre 2 (6 ÷ 2 = 3).",
              "resultado": "6 ÷ 2 = 3 equipos hace Sergio"
            }
          ]
        },
        {
          "id": 18,
          "operaciones": 2,
          "enunciado": "Manuel compra 3 cajas de galletas. En cada una hay 6 galletas. Después se come 11 galletas. ¿Cuántas galletas le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Manuel al principio?",
              "opciones": [
                "1 caja con 18 galletas",
                "6 cajas de galletas con 3 galletas",
                "3 cajas de galletas con 6 galletas cada una",
                "11 cajas de galletas con 6 galletas"
              ],
              "correcta": 2,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 3 cajas de galletas de 6 galletas"
            },
            {
              "pregunta": "¿Cuántas galletas tiene en total al principio? (3 × 6)",
              "opciones": [
                "18 galletas",
                "9 galletas",
                "6 galletas",
                "12 galletas"
              ],
              "correcta": 0,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 3 × 6 = 18.",
              "resultado": "3 × 6 = 18 galletas tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Manuel?",
              "opciones": [
                "Se come 3 galletas",
                "Regala 6 galletas",
                "Compra 11 cajas más",
                "Se come 11 galletas"
              ],
              "correcta": 3,
              "ayuda": "Fíjate en la tercera frase: 'Después se come 11 galletas'.",
              "resultado": "Siguiente acción: se come 11 galletas"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Manuel tiene 18 galletas y se come 11.",
                "Manuel tiene 9 galletas y se come 11.",
                "Manuel tiene 3 galletas y se come 11.",
                "Manuel tiene 18 galletas y compra 11 más."
              ],
              "correcta": 0,
              "ayuda": "Usa el total que calculaste (18) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Manuel tiene 18 galletas y se come 11."
            },
            {
              "pregunta": "Si tiene 18 galletas y se come 11, ¿cuántas le quedan? (18 - 11)",
              "opciones": [
                "11 galletas",
                "7 galletas",
                "29 galletas",
                "17 galletas"
              ],
              "correcta": 1,
              "ayuda": "Resta 11 al total inicial (18): 18 - 11 = 7.",
              "resultado": "18 - 11 = 7 galletas le quedan"
            }
          ]
        },
        {
          "id": 19,
          "operaciones": 3,
          "enunciado": "En un autobús van 11 personas. En la primera parada bajan 5 personas. En la segunda parada suben 2 personas. ¿Cuántos personas hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos personas hay al principio?",
              "opciones": [
                "5 personas",
                "11 personas",
                "6 personas",
                "2 personas"
              ],
              "correcta": 1,
              "ayuda": "Mira el primer dato del problema: 'En un autobús van 11 personas'.",
              "resultado": "Dato inicial: 11 personas"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "Bajan 2 personas",
                "Bajan 5 personas",
                "No cambia nada",
                "Suben 5 personas"
              ],
              "correcta": 1,
              "ayuda": "Lee la segunda frase: 'En la primera parada bajan 5 personas'.",
              "resultado": "Primera acción: en la primera parada bajan 5 personas"
            },
            {
              "pregunta": "Si había 11 personas y se quitan 5, ¿cuántos quedan? (11 - 5)",
              "opciones": [
                "8 personas",
                "6 personas",
                "16 personas",
                "2 personas"
              ],
              "correcta": 1,
              "ayuda": "Resta los 5 a los 11 que había al principio: 11 - 5 = 6.",
              "resultado": "11 - 5 = 6 personas quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En un autobús van 6 personas y en la segunda parada suben 2.",
                "En un autobús van 11 personas y en la segunda parada suben 2.",
                "En un autobús van 5 personas y en la segunda parada suben 2.",
                "En un autobús van 6 personas y en la primera parada bajan 2."
              ],
              "correcta": 0,
              "ayuda": "Sustituye toda la primera parte por 'En un autobús van 6 personas' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En un autobús van 6 personas y en la segunda parada suben 2."
            },
            {
              "pregunta": "Si hay 6 personas y se añaden 2, ¿cuántos hay al final? (6 + 2)",
              "opciones": [
                "4 personas",
                "6 personas",
                "8 personas",
                "13 personas"
              ],
              "correcta": 2,
              "ayuda": "Suma los 2 que llegan a los 6 que había: 6 + 2 = 8.",
              "resultado": "6 + 2 = 8 personas hay al final"
            }
          ]
        },
        {
          "id": 20,
          "operaciones": 3,
          "enunciado": "Sara tiene 21 €. Compra un juego de 11 € y un cinturón de 6 €. Con el dinero que le sobra, compra cuentos de 2 € cada uno. ¿Cuántos cuentos compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Sara al principio?",
              "opciones": [
                "11 €",
                "4 €",
                "17 €",
                "21 €"
              ],
              "correcta": 3,
              "ayuda": "Lee la primera frase: 'Sara tiene 21 €'.",
              "resultado": "Dato inicial: 21 €"
            },
            {
              "pregunta": "Primero compra un juego (11 €) y un cinturón (6 €). ¿Cuánto gasta en total entre las dos cosas? (11 + 6)",
              "opciones": [
                "21 €",
                "5 €",
                "4 €",
                "17 €"
              ],
              "correcta": 3,
              "ayuda": "Suma los dos precios: 11 + 6 = 17 €.",
              "resultado": "Gasto inicial: 11 € + 6 € = 17 €"
            },
            {
              "pregunta": "Si tenía 21 € y ha gastado 17 €, ¿cuánto dinero le sobra? (21 - 17)",
              "opciones": [
                "4 €",
                "2 €",
                "38 €",
                "17 €"
              ],
              "correcta": 0,
              "ayuda": "Resta lo que se ha gastado (17 €) al dinero que tenía al principio (21 €).",
              "resultado": "21 € - 17 € = 4 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Sara tiene 4 € y compra 2 cuentos.",
                "Sara tiene 21 € y compra cuentos de 2 €.",
                "Sara tiene 4 € y compra cuentos de 2 € cada uno.",
                "Sara tiene 17 € y compra cuentos de 2 €."
              ],
              "correcta": 2,
              "ayuda": "Usa el dinero que le ha sobrado (4 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Sara tiene 4 € y compra cuentos de 2 € cada uno."
            },
            {
              "pregunta": "Con 4 €, ¿cuántos cuentos de 2 € puede comprar? (4 ÷ 2)",
              "opciones": [
                "7 cuentos",
                "6 cuentos",
                "12 cuentos",
                "2 cuentos"
              ],
              "correcta": 3,
              "ayuda": "Divide 4 entre 2 (4 ÷ 2 = 2).",
              "resultado": "4 ÷ 2 = 2 cuentos compra Sara"
            }
          ]
        },
        {
          "id": 21,
          "operaciones": 2,
          "enunciado": "Emma tiene 29 €. Le da 5 € a Sara. Con lo que le queda, compra chapas que valen 4 € cada una. ¿Cuántos chapas compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Emma al principio?",
              "opciones": [
                "5 €",
                "24 €",
                "4 €",
                "29 €"
              ],
              "correcta": 3,
              "ayuda": "Lee la primera frase del problema: 'Emma tiene 29 €'.",
              "resultado": "Dato inicial: Emma tiene 29 €"
            },
            {
              "pregunta": "¿Qué hace Emma después?",
              "opciones": [
                "Le da dinero a Sara",
                "Compra un juguete",
                "Encuentra dinero en el suelo",
                "Guarda el dinero en la hucha"
              ],
              "correcta": 0,
              "ayuda": "Fíjate en la segunda frase: 'Le da 5 € a Sara.'.",
              "resultado": "Primera acción: le da dinero a sara"
            },
            {
              "pregunta": "¿Cuánto dinero le da a Sara?",
              "opciones": [
                "5 €",
                "29 €",
                "24 €",
                "4 €"
              ],
              "correcta": 0,
              "ayuda": "El enunciado indica la cantidad de 5 €.",
              "resultado": "Cantidad: 5 €"
            },
            {
              "pregunta": "Si tenía 29 € y gasta o da 5 €, ¿cuánto dinero le queda? (29 - 5)",
              "opciones": [
                "24 €",
                "5 €",
                "4 €",
                "34 €"
              ],
              "correcta": 0,
              "ayuda": "Resta los 5 € al dinero inicial (29 €): 29 - 5 = 24.",
              "resultado": "29 € - 5 € = 24 € le quedan a Emma"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Emma tiene 5 € y compra 4 chapas.",
                "Emma tiene 29 € y compra chapas de 4 €.",
                "Emma tiene 4 € y compra 24 chapas.",
                "Emma tiene 24 € y los gasta en comprar chapas a 4 € cada una."
              ],
              "correcta": 3,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (24 €).",
              "resultado": "Nuevo enunciado: Emma tiene 24 € y los gasta en comprar chapas a 4 € cada una."
            },
            {
              "pregunta": "Si tiene 24 € y cada chapa vale 4 €, ¿cuántos chapas compra? (24 ÷ 4)",
              "opciones": [
                "28 chapas",
                "4 chapas",
                "20 chapas",
                "6 chapas"
              ],
              "correcta": 3,
              "ayuda": "Reparte los 24 € en grupos de 4 € (24 ÷ 4 = 6).",
              "resultado": "24 ÷ 4 = 6 chapas compra en total"
            }
          ]
        },
        {
          "id": 22,
          "operaciones": 2,
          "enunciado": "Ana tiene 8 cartas. Pierde 2. Con las que le quedan, hace montones de 3 cartas. ¿Cuántos montones hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas cartas tiene Ana al principio?",
              "opciones": [
                "6 cartas",
                "3 cartas",
                "8 cartas",
                "2 cartas"
              ],
              "correcta": 2,
              "ayuda": "Mira el inicio del enunciado: 'Ana tiene 8 cartas'.",
              "resultado": "Dato inicial: 8 cartas"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Pierde cartas",
                "Encuentra cartas",
                "Compra más cartas",
                "Guarda todas sus cartas"
              ],
              "correcta": 0,
              "ayuda": "Lee la segunda frase: 'Pierde 2'.",
              "resultado": "Primera acción: pierde 2 cartas"
            },
            {
              "pregunta": "Si tenía 8 cartas y pierde 2, ¿cuántas le quedan? (8 - 2)",
              "opciones": [
                "3 cartas",
                "10 cartas",
                "6 cartas",
                "2 cartas"
              ],
              "correcta": 2,
              "ayuda": "Al quitar 2 de 8, restamos: 8 - 2 = 6.",
              "resultado": "8 - 2 = 6 cartas le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Ana tiene 8 cartas y hace montones de 2.",
                "Ana tiene 6 cartas y hace montones de 3 cartas.",
                "Ana pierde 3 cartas y le quedan 6.",
                "Ana tiene 2 cartas y hace montones de 3."
              ],
              "correcta": 1,
              "ayuda": "Junta las cartas que le han quedado (6) con la pregunta final.",
              "resultado": "Nuevo enunciado: Ana tiene 6 cartas y hace montones de 3 cartas."
            },
            {
              "pregunta": "¿Cuántos montones de 3 puede hacer con 6 cartas? (6 ÷ 3)",
              "opciones": [
                "2 montones",
                "9 montones",
                "4 montones",
                "3 montones"
              ],
              "correcta": 0,
              "ayuda": "Divide 6 entre 3 (6 ÷ 3 = 2).",
              "resultado": "6 ÷ 3 = 2 montones hace Ana"
            }
          ]
        },
        {
          "id": 23,
          "operaciones": 2,
          "enunciado": "Carlos compra 6 bandejas de pasteles. En cada una hay 5 pasteles. Después vende 5 pasteles. ¿Cuántas pasteles le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Carlos al principio?",
              "opciones": [
                "5 bandejas de pasteles con 6 pasteles",
                "1 caja con 30 pasteles",
                "5 bandejas de pasteles con 5 pasteles",
                "6 bandejas de pasteles con 5 pasteles cada una"
              ],
              "correcta": 3,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 6 bandejas de pasteles de 5 pasteles"
            },
            {
              "pregunta": "¿Cuántas pasteles tiene en total al principio? (6 × 5)",
              "opciones": [
                "11 pasteles",
                "10 pasteles",
                "12 pasteles",
                "30 pasteles"
              ],
              "correcta": 3,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 6 × 5 = 30.",
              "resultado": "6 × 5 = 30 pasteles tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Carlos?",
              "opciones": [
                "Compra 5 cajas más",
                "Regala 5 pasteles",
                "Vende 5 pasteles",
                "Vende 6 pasteles"
              ],
              "correcta": 2,
              "ayuda": "Fíjate en la tercera frase: 'Después vende 5 pasteles'.",
              "resultado": "Siguiente acción: vende 5 pasteles"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Carlos tiene 30 pasteles y compra 5 más.",
                "Carlos tiene 11 pasteles y vende 5.",
                "Carlos tiene 6 pasteles y vende 5.",
                "Carlos tiene 30 pasteles y vende 5."
              ],
              "correcta": 3,
              "ayuda": "Usa el total que calculaste (30) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Carlos tiene 30 pasteles y vende 5."
            },
            {
              "pregunta": "Si tiene 30 pasteles y vende 5, ¿cuántas le quedan? (30 - 5)",
              "opciones": [
                "35 pasteles",
                "29 pasteles",
                "25 pasteles",
                "5 pasteles"
              ],
              "correcta": 2,
              "ayuda": "Resta 5 al total inicial (30): 30 - 5 = 25.",
              "resultado": "30 - 5 = 25 pasteles le quedan"
            }
          ]
        },
        {
          "id": 24,
          "operaciones": 3,
          "enunciado": "En una cesta hay 11 manzanas. Se sacan 5 manzanas. Se meten 11 manzanas. ¿Cuántos manzanas hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos manzanas hay al principio?",
              "opciones": [
                "5 manzanas",
                "11 manzanas",
                "6 manzanas",
                "8 manzanas"
              ],
              "correcta": 1,
              "ayuda": "Mira el primer dato del problema: 'En una cesta hay 11 manzanas'.",
              "resultado": "Dato inicial: 11 manzanas"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "Sacan 11 manzanas",
                "Sacan 5 manzanas",
                "No cambia nada",
                "Meten 5 manzanas"
              ],
              "correcta": 1,
              "ayuda": "Lee la segunda frase: 'Se sacan 5 manzanas'.",
              "resultado": "Primera acción: se sacan 5 manzanas"
            },
            {
              "pregunta": "Si había 11 manzanas y se quitan 5, ¿cuántos quedan? (11 - 5)",
              "opciones": [
                "16 manzanas",
                "17 manzanas",
                "11 manzanas",
                "6 manzanas"
              ],
              "correcta": 3,
              "ayuda": "Resta los 5 a los 11 que había al principio: 11 - 5 = 6.",
              "resultado": "11 - 5 = 6 manzanas quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En una cesta hay 11 manzanas y se meten 11.",
                "En una cesta hay 6 manzanas y se sacan 11.",
                "En una cesta hay 5 manzanas y se meten 11.",
                "En una cesta hay 6 manzanas y se meten 11."
              ],
              "correcta": 3,
              "ayuda": "Sustituye toda la primera parte por 'En una cesta hay 6 manzanas' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En una cesta hay 6 manzanas y se meten 11."
            },
            {
              "pregunta": "Si hay 6 manzanas y se añaden 11, ¿cuántos hay al final? (6 + 11)",
              "opciones": [
                "12 manzanas",
                "22 manzanas",
                "17 manzanas",
                "6 manzanas"
              ],
              "correcta": 2,
              "ayuda": "Suma los 11 que llegan a los 6 que había: 6 + 11 = 17.",
              "resultado": "6 + 11 = 17 manzanas hay al final"
            }
          ]
        },
        {
          "id": 25,
          "operaciones": 3,
          "enunciado": "Paula tiene 25 €. Compra una gorra de 6 € y unos calcetines de 4 €. Con el dinero que le sobra, compra libretas de 3 € cada una. ¿Cuántos libretas compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Paula al principio?",
              "opciones": [
                "25 €",
                "10 €",
                "6 €",
                "15 €"
              ],
              "correcta": 0,
              "ayuda": "Lee la primera frase: 'Paula tiene 25 €'.",
              "resultado": "Dato inicial: 25 €"
            },
            {
              "pregunta": "Primero compra una gorra (6 €) y unos calcetines (4 €). ¿Cuánto gasta en total entre las dos cosas? (6 + 4)",
              "opciones": [
                "25 €",
                "10 €",
                "2 €",
                "15 €"
              ],
              "correcta": 1,
              "ayuda": "Suma los dos precios: 6 + 4 = 10 €.",
              "resultado": "Gasto inicial: 6 € + 4 € = 10 €"
            },
            {
              "pregunta": "Si tenía 25 € y ha gastado 10 €, ¿cuánto dinero le sobra? (25 - 10)",
              "opciones": [
                "3 €",
                "10 €",
                "15 €",
                "35 €"
              ],
              "correcta": 2,
              "ayuda": "Resta lo que se ha gastado (10 €) al dinero que tenía al principio (25 €).",
              "resultado": "25 € - 10 € = 15 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Paula tiene 10 € y compra libretas de 3 €.",
                "Paula tiene 25 € y compra libretas de 3 €.",
                "Paula tiene 15 € y compra libretas de 3 € cada una.",
                "Paula tiene 15 € y compra 3 libretas."
              ],
              "correcta": 2,
              "ayuda": "Usa el dinero que le ha sobrado (15 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Paula tiene 15 € y compra libretas de 3 € cada una."
            },
            {
              "pregunta": "Con 15 €, ¿cuántos libretas de 3 € puede comprar? (15 ÷ 3)",
              "opciones": [
                "5 libretas",
                "18 libretas",
                "3 libretas",
                "12 libretas"
              ],
              "correcta": 0,
              "ayuda": "Divide 15 entre 3 (15 ÷ 3 = 5).",
              "resultado": "15 ÷ 3 = 5 libretas compra Paula"
            }
          ]
        },
        {
          "id": 26,
          "operaciones": 2,
          "enunciado": "Lucas tiene 25 €. Compra un cuento que cuesta 10 €. Con lo que le queda, compra lápices que valen 3 € cada uno. ¿Cuántos lápices compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Lucas al principio?",
              "opciones": [
                "25 €",
                "15 €",
                "3 €",
                "10 €"
              ],
              "correcta": 0,
              "ayuda": "Lee la primera frase del problema: 'Lucas tiene 25 €'.",
              "resultado": "Dato inicial: Lucas tiene 25 €"
            },
            {
              "pregunta": "¿Qué hace Lucas después?",
              "opciones": [
                "Pierde su cartera",
                "Le regala dinero a Marcos",
                "Compra un cuento",
                "Encuentra dinero en el suelo"
              ],
              "correcta": 2,
              "ayuda": "Fíjate en la segunda frase: 'Compra un cuento que cuesta 10 €.'.",
              "resultado": "Primera acción: compra un cuento"
            },
            {
              "pregunta": "¿Cuánto cuesta un cuento?",
              "opciones": [
                "15 €",
                "3 €",
                "25 €",
                "10 €"
              ],
              "correcta": 3,
              "ayuda": "El enunciado indica la cantidad de 10 €.",
              "resultado": "Cantidad: 10 €"
            },
            {
              "pregunta": "Si tenía 25 € y gasta o da 10 €, ¿cuánto dinero le queda? (25 - 10)",
              "opciones": [
                "35 €",
                "10 €",
                "15 €",
                "3 €"
              ],
              "correcta": 2,
              "ayuda": "Resta los 10 € al dinero inicial (25 €): 25 - 10 = 15.",
              "resultado": "25 € - 10 € = 15 € le quedan a Lucas"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Lucas tiene 10 € y compra 3 lápices.",
                "Lucas tiene 25 € y compra lápices de 3 €.",
                "Lucas tiene 3 € y compra 15 lápices.",
                "Lucas tiene 15 € y los gasta en comprar lápices a 3 € cada uno."
              ],
              "correcta": 3,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (15 €).",
              "resultado": "Nuevo enunciado: Lucas tiene 15 € y los gasta en comprar lápices a 3 € cada uno."
            },
            {
              "pregunta": "Si tiene 15 € y cada lápiz vale 3 €, ¿cuántos lápices compra? (15 ÷ 3)",
              "opciones": [
                "3 lápices",
                "5 lápices",
                "12 lápices",
                "18 lápices"
              ],
              "correcta": 1,
              "ayuda": "Reparte los 15 € en grupos de 3 € (15 ÷ 3 = 5).",
              "resultado": "15 ÷ 3 = 5 lápices compra en total"
            }
          ]
        },
        {
          "id": 27,
          "operaciones": 2,
          "enunciado": "Laura tiene 13 caramelos. Regala 3. Con las que le quedan, los reparte en bolsas de 2 caramelos. ¿Cuántos bolsas hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas caramelos tiene Laura al principio?",
              "opciones": [
                "3 caramelos",
                "2 caramelos",
                "13 caramelos",
                "10 caramelos"
              ],
              "correcta": 2,
              "ayuda": "Mira el inicio del enunciado: 'Laura tiene 13 caramelos'.",
              "resultado": "Dato inicial: 13 caramelos"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Compra más caramelos",
                "Regala caramelos",
                "Guarda todas sus caramelos",
                "Encuentra caramelos"
              ],
              "correcta": 1,
              "ayuda": "Lee la segunda frase: 'Regala 3'.",
              "resultado": "Primera acción: regala 3 caramelos"
            },
            {
              "pregunta": "Si tenía 13 caramelos y regala 3, ¿cuántas le quedan? (13 - 3)",
              "opciones": [
                "16 caramelos",
                "2 caramelos",
                "3 caramelos",
                "10 caramelos"
              ],
              "correcta": 3,
              "ayuda": "Al quitar 3 de 13, restamos: 13 - 3 = 10.",
              "resultado": "13 - 3 = 10 caramelos le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Laura tiene 10 caramelos y los reparte en bolsas de 2 caramelos.",
                "Laura tiene 3 caramelos y los reparte en bolsas de 2.",
                "Laura tiene 13 caramelos y los reparte en bolsas de 3.",
                "Laura pierde 2 caramelos y le quedan 10."
              ],
              "correcta": 0,
              "ayuda": "Junta las caramelos que le han quedado (10) con la pregunta final.",
              "resultado": "Nuevo enunciado: Laura tiene 10 caramelos y los reparte en bolsas de 2 caramelos."
            },
            {
              "pregunta": "¿Cuántos bolsas de 2 puede hacer con 10 caramelos? (10 ÷ 2)",
              "opciones": [
                "5 bolsas",
                "2 bolsas",
                "12 bolsas",
                "8 bolsas"
              ],
              "correcta": 0,
              "ayuda": "Divide 10 entre 2 (10 ÷ 2 = 5).",
              "resultado": "10 ÷ 2 = 5 bolsas hace Laura"
            }
          ]
        },
        {
          "id": 28,
          "operaciones": 2,
          "enunciado": "Adrián compra 3 paquetes de yogures. En cada una hay 4 yogures. Después se toma 9 yogures. ¿Cuántas yogures le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Adrián al principio?",
              "opciones": [
                "1 caja con 12 yogures",
                "9 paquetes de yogures con 4 yogures",
                "3 paquetes de yogures con 4 yogures cada una",
                "4 paquetes de yogures con 3 yogures"
              ],
              "correcta": 2,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 3 paquetes de yogures de 4 yogures"
            },
            {
              "pregunta": "¿Cuántas yogures tiene en total al principio? (3 × 4)",
              "opciones": [
                "12 yogures",
                "7 yogures",
                "6 yogures",
                "8 yogures"
              ],
              "correcta": 0,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 3 × 4 = 12.",
              "resultado": "3 × 4 = 12 yogures tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Adrián?",
              "opciones": [
                "Se toma 9 yogures",
                "Se toma 3 yogures",
                "Regala 4 yogures",
                "Compra 9 cajas más"
              ],
              "correcta": 0,
              "ayuda": "Fíjate en la tercera frase: 'Después se toma 9 yogures'.",
              "resultado": "Siguiente acción: se toma 9 yogures"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Adrián tiene 3 yogures y se toma 9.",
                "Adrián tiene 12 yogures y compra 9 más.",
                "Adrián tiene 7 yogures y se toma 9.",
                "Adrián tiene 12 yogures y se toma 9."
              ],
              "correcta": 3,
              "ayuda": "Usa el total que calculaste (12) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Adrián tiene 12 yogures y se toma 9."
            },
            {
              "pregunta": "Si tiene 12 yogures y se toma 9, ¿cuántas le quedan? (12 - 9)",
              "opciones": [
                "21 yogures",
                "11 yogures",
                "3 yogures",
                "9 yogures"
              ],
              "correcta": 2,
              "ayuda": "Resta 9 al total inicial (12): 12 - 9 = 3.",
              "resultado": "12 - 9 = 3 yogures le quedan"
            }
          ]
        },
        {
          "id": 29,
          "operaciones": 3,
          "enunciado": "En una tienda hay 19 clientes. Se marchan 15 clientes. Llegan 8 clientes. ¿Cuántos clientes hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos clientes hay al principio?",
              "opciones": [
                "15 clientes",
                "4 clientes",
                "8 clientes",
                "19 clientes"
              ],
              "correcta": 3,
              "ayuda": "Mira el primer dato del problema: 'En una tienda hay 19 clientes'.",
              "resultado": "Dato inicial: 19 clientes"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "Marchan 15 clientes",
                "Marchan 8 clientes",
                "No cambia nada",
                "Llegan 15 clientes"
              ],
              "correcta": 0,
              "ayuda": "Lee la segunda frase: 'Se marchan 15 clientes'.",
              "resultado": "Primera acción: se marchan 15 clientes"
            },
            {
              "pregunta": "Si había 19 clientes y se quitan 15, ¿cuántos quedan? (19 - 15)",
              "opciones": [
                "12 clientes",
                "8 clientes",
                "4 clientes",
                "34 clientes"
              ],
              "correcta": 2,
              "ayuda": "Resta los 15 a los 19 que había al principio: 19 - 15 = 4.",
              "resultado": "19 - 15 = 4 clientes quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En una tienda hay 19 clientes y llegan 8.",
                "En una tienda hay 15 clientes y llegan 8.",
                "En una tienda hay 4 clientes y llegan 8.",
                "En una tienda hay 4 clientes y se marchan 8."
              ],
              "correcta": 2,
              "ayuda": "Sustituye toda la primera parte por 'En una tienda hay 4 clientes' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En una tienda hay 4 clientes y llegan 8."
            },
            {
              "pregunta": "Si hay 4 clientes y se añaden 8, ¿cuántos hay al final? (4 + 8)",
              "opciones": [
                "27 clientes",
                "14 clientes",
                "12 clientes",
                "4 clientes"
              ],
              "correcta": 2,
              "ayuda": "Suma los 8 que llegan a los 4 que había: 4 + 8 = 12.",
              "resultado": "4 + 8 = 12 clientes hay al final"
            }
          ]
        },
        {
          "id": 30,
          "operaciones": 3,
          "enunciado": "Lucas tiene 27 €. Compra una camiseta de 10 € y una bufanda de 7 €. Con el dinero que le sobra, compra rotuladores de 2 € cada uno. ¿Cuántos rotuladores compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Lucas al principio?",
              "opciones": [
                "29 €",
                "27 €",
                "17 €",
                "10 €"
              ],
              "correcta": 1,
              "ayuda": "Lee la primera frase: 'Lucas tiene 27 €'.",
              "resultado": "Dato inicial: 27 €"
            },
            {
              "pregunta": "Primero compra una camiseta (10 €) y una bufanda (7 €). ¿Cuánto gasta en total entre las dos cosas? (10 + 7)",
              "opciones": [
                "10 €",
                "27 €",
                "17 €",
                "3 €"
              ],
              "correcta": 2,
              "ayuda": "Suma los dos precios: 10 + 7 = 17 €.",
              "resultado": "Gasto inicial: 10 € + 7 € = 17 €"
            },
            {
              "pregunta": "Si tenía 27 € y ha gastado 17 €, ¿cuánto dinero le sobra? (27 - 17)",
              "opciones": [
                "10 €",
                "2 €",
                "44 €",
                "17 €"
              ],
              "correcta": 0,
              "ayuda": "Resta lo que se ha gastado (17 €) al dinero que tenía al principio (27 €).",
              "resultado": "27 € - 17 € = 10 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Lucas tiene 27 € y compra rotuladores de 2 €.",
                "Lucas tiene 10 € y compra 2 rotuladores.",
                "Lucas tiene 10 € y compra rotuladores de 2 € cada uno.",
                "Lucas tiene 17 € y compra rotuladores de 2 €."
              ],
              "correcta": 2,
              "ayuda": "Usa el dinero que le ha sobrado (10 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Lucas tiene 10 € y compra rotuladores de 2 € cada uno."
            },
            {
              "pregunta": "Con 10 €, ¿cuántos rotuladores de 2 € puede comprar? (10 ÷ 2)",
              "opciones": [
                "12 rotuladores",
                "2 rotuladores",
                "8 rotuladores",
                "5 rotuladores"
              ],
              "correcta": 3,
              "ayuda": "Divide 10 entre 2 (10 ÷ 2 = 5).",
              "resultado": "10 ÷ 2 = 5 rotuladores compra Lucas"
            }
          ]
        },
        {
          "id": 31,
          "operaciones": 2,
          "enunciado": "Miguel tiene 13 €. Le da 5 € a Óscar. Con lo que le queda, compra chicles que valen 2 € cada uno. ¿Cuántos chicles compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Miguel al principio?",
              "opciones": [
                "2 €",
                "13 €",
                "8 €",
                "5 €"
              ],
              "correcta": 1,
              "ayuda": "Lee la primera frase del problema: 'Miguel tiene 13 €'.",
              "resultado": "Dato inicial: Miguel tiene 13 €"
            },
            {
              "pregunta": "¿Qué hace Miguel después?",
              "opciones": [
                "Guarda el dinero en la hucha",
                "Le da dinero a Óscar",
                "Encuentra dinero en el suelo",
                "Compra un juguete"
              ],
              "correcta": 1,
              "ayuda": "Fíjate en la segunda frase: 'Le da 5 € a Óscar.'.",
              "resultado": "Primera acción: le da dinero a óscar"
            },
            {
              "pregunta": "¿Cuánto dinero le da a Óscar?",
              "opciones": [
                "2 €",
                "8 €",
                "5 €",
                "13 €"
              ],
              "correcta": 2,
              "ayuda": "El enunciado indica la cantidad de 5 €.",
              "resultado": "Cantidad: 5 €"
            },
            {
              "pregunta": "Si tenía 13 € y gasta o da 5 €, ¿cuánto dinero le queda? (13 - 5)",
              "opciones": [
                "18 €",
                "2 €",
                "8 €",
                "5 €"
              ],
              "correcta": 2,
              "ayuda": "Resta los 5 € al dinero inicial (13 €): 13 - 5 = 8.",
              "resultado": "13 € - 5 € = 8 € le quedan a Miguel"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Miguel tiene 8 € y los gasta en comprar chicles a 2 € cada uno.",
                "Miguel tiene 2 € y compra 8 chicles.",
                "Miguel tiene 5 € y compra 2 chicles.",
                "Miguel tiene 13 € y compra chicles de 2 €."
              ],
              "correcta": 0,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (8 €).",
              "resultado": "Nuevo enunciado: Miguel tiene 8 € y los gasta en comprar chicles a 2 € cada uno."
            },
            {
              "pregunta": "Si tiene 8 € y cada chicle vale 2 €, ¿cuántos chicles compra? (8 ÷ 2)",
              "opciones": [
                "2 chicles",
                "4 chicles",
                "10 chicles",
                "6 chicles"
              ],
              "correcta": 1,
              "ayuda": "Reparte los 8 € en grupos de 2 € (8 ÷ 2 = 4).",
              "resultado": "8 ÷ 2 = 4 chicles compra en total"
            }
          ]
        },
        {
          "id": 32,
          "operaciones": 2,
          "enunciado": "Leo tiene 13 caramelos. Regala 7. Con las que le quedan, los reparte en bolsas de 2 caramelos. ¿Cuántos bolsas hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas caramelos tiene Leo al principio?",
              "opciones": [
                "13 caramelos",
                "6 caramelos",
                "7 caramelos",
                "2 caramelos"
              ],
              "correcta": 0,
              "ayuda": "Mira el inicio del enunciado: 'Leo tiene 13 caramelos'.",
              "resultado": "Dato inicial: 13 caramelos"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Compra más caramelos",
                "Guarda todas sus caramelos",
                "Regala caramelos",
                "Encuentra caramelos"
              ],
              "correcta": 2,
              "ayuda": "Lee la segunda frase: 'Regala 7'.",
              "resultado": "Primera acción: regala 7 caramelos"
            },
            {
              "pregunta": "Si tenía 13 caramelos y regala 7, ¿cuántas le quedan? (13 - 7)",
              "opciones": [
                "7 caramelos",
                "20 caramelos",
                "2 caramelos",
                "6 caramelos"
              ],
              "correcta": 3,
              "ayuda": "Al quitar 7 de 13, restamos: 13 - 7 = 6.",
              "resultado": "13 - 7 = 6 caramelos le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Leo tiene 13 caramelos y los reparte en bolsas de 7.",
                "Leo pierde 2 caramelos y le quedan 6.",
                "Leo tiene 6 caramelos y los reparte en bolsas de 2 caramelos.",
                "Leo tiene 7 caramelos y los reparte en bolsas de 2."
              ],
              "correcta": 2,
              "ayuda": "Junta las caramelos que le han quedado (6) con la pregunta final.",
              "resultado": "Nuevo enunciado: Leo tiene 6 caramelos y los reparte en bolsas de 2 caramelos."
            },
            {
              "pregunta": "¿Cuántos bolsas de 2 puede hacer con 6 caramelos? (6 ÷ 2)",
              "opciones": [
                "3 bolsas",
                "4 bolsas",
                "8 bolsas",
                "2 bolsas"
              ],
              "correcta": 0,
              "ayuda": "Divide 6 entre 2 (6 ÷ 2 = 3).",
              "resultado": "6 ÷ 2 = 3 bolsas hace Leo"
            }
          ]
        },
        {
          "id": 33,
          "operaciones": 2,
          "enunciado": "Miguel compra 3 paquetes de cromos. En cada una hay 4 cromos. Después cambia 10 cromos. ¿Cuántas cromos le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Miguel al principio?",
              "opciones": [
                "1 caja con 12 cromos",
                "10 paquetes de cromos con 4 cromos",
                "3 paquetes de cromos con 4 cromos cada una",
                "4 paquetes de cromos con 3 cromos"
              ],
              "correcta": 2,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 3 paquetes de cromos de 4 cromos"
            },
            {
              "pregunta": "¿Cuántas cromos tiene en total al principio? (3 × 4)",
              "opciones": [
                "12 cromos",
                "8 cromos",
                "7 cromos",
                "6 cromos"
              ],
              "correcta": 0,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 3 × 4 = 12.",
              "resultado": "3 × 4 = 12 cromos tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Miguel?",
              "opciones": [
                "Cambia 10 cromos",
                "Compra 10 cajas más",
                "Regala 4 cromos",
                "Cambia 3 cromos"
              ],
              "correcta": 0,
              "ayuda": "Fíjate en la tercera frase: 'Después cambia 10 cromos'.",
              "resultado": "Siguiente acción: cambia 10 cromos"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Miguel tiene 12 cromos y compra 10 más.",
                "Miguel tiene 12 cromos y cambia 10.",
                "Miguel tiene 7 cromos y cambia 10.",
                "Miguel tiene 3 cromos y cambia 10."
              ],
              "correcta": 1,
              "ayuda": "Usa el total que calculaste (12) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Miguel tiene 12 cromos y cambia 10."
            },
            {
              "pregunta": "Si tiene 12 cromos y cambia 10, ¿cuántas le quedan? (12 - 10)",
              "opciones": [
                "2 cromos",
                "22 cromos",
                "10 cromos",
                "11 cromos"
              ],
              "correcta": 0,
              "ayuda": "Resta 10 al total inicial (12): 12 - 10 = 2.",
              "resultado": "12 - 10 = 2 cromos le quedan"
            }
          ]
        },
        {
          "id": 34,
          "operaciones": 3,
          "enunciado": "En un autobús van 14 personas. En la primera parada bajan 7 personas. En la segunda parada suben 4 personas. ¿Cuántos personas hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos personas hay al principio?",
              "opciones": [
                "7 personas",
                "4 personas",
                "19 personas",
                "14 personas"
              ],
              "correcta": 3,
              "ayuda": "Mira el primer dato del problema: 'En un autobús van 14 personas'.",
              "resultado": "Dato inicial: 14 personas"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "Suben 7 personas",
                "No cambia nada",
                "Bajan 4 personas",
                "Bajan 7 personas"
              ],
              "correcta": 3,
              "ayuda": "Lee la segunda frase: 'En la primera parada bajan 7 personas'.",
              "resultado": "Primera acción: en la primera parada bajan 7 personas"
            },
            {
              "pregunta": "Si había 14 personas y se quitan 7, ¿cuántos quedan? (14 - 7)",
              "opciones": [
                "11 personas",
                "4 personas",
                "21 personas",
                "7 personas"
              ],
              "correcta": 3,
              "ayuda": "Resta los 7 a los 14 que había al principio: 14 - 7 = 7.",
              "resultado": "14 - 7 = 7 personas quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En un autobús van 14 personas y en la segunda parada suben 4.",
                "En un autobús van 7 personas y en la segunda parada suben 4.",
                "En un autobús van 7 personas y en la primera parada bajan 4."
              ],
              "correcta": 1,
              "ayuda": "Sustituye toda la primera parte por 'En un autobús van 7 personas' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En un autobús van 7 personas y en la segunda parada suben 4."
            },
            {
              "pregunta": "Si hay 7 personas y se añaden 4, ¿cuántos hay al final? (7 + 4)",
              "opciones": [
                "3 personas",
                "11 personas",
                "18 personas",
                "7 personas"
              ],
              "correcta": 1,
              "ayuda": "Suma los 4 que llegan a los 7 que había: 7 + 4 = 11.",
              "resultado": "7 + 4 = 11 personas hay al final"
            }
          ]
        },
        {
          "id": 35,
          "operaciones": 3,
          "enunciado": "Nora tiene 24 €. Compra un balón de 9 € y un cinturón de 6 €. Con el dinero que le sobra, compra rotuladores de 3 € cada uno. ¿Cuántos rotuladores compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Nora al principio?",
              "opciones": [
                "15 €",
                "24 €",
                "29 €",
                "9 €"
              ],
              "correcta": 1,
              "ayuda": "Lee la primera frase: 'Nora tiene 24 €'.",
              "resultado": "Dato inicial: 24 €"
            },
            {
              "pregunta": "Primero compra un balón (9 €) y un cinturón (6 €). ¿Cuánto gasta en total entre las dos cosas? (9 + 6)",
              "opciones": [
                "24 €",
                "3 €",
                "9 €",
                "15 €"
              ],
              "correcta": 3,
              "ayuda": "Suma los dos precios: 9 + 6 = 15 €.",
              "resultado": "Gasto inicial: 9 € + 6 € = 15 €"
            },
            {
              "pregunta": "Si tenía 24 € y ha gastado 15 €, ¿cuánto dinero le sobra? (24 - 15)",
              "opciones": [
                "15 €",
                "9 €",
                "3 €",
                "39 €"
              ],
              "correcta": 1,
              "ayuda": "Resta lo que se ha gastado (15 €) al dinero que tenía al principio (24 €).",
              "resultado": "24 € - 15 € = 9 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Nora tiene 9 € y compra rotuladores de 3 € cada uno.",
                "Nora tiene 9 € y compra 3 rotuladores.",
                "Nora tiene 24 € y compra rotuladores de 3 €.",
                "Nora tiene 15 € y compra rotuladores de 3 €."
              ],
              "correcta": 0,
              "ayuda": "Usa el dinero que le ha sobrado (9 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Nora tiene 9 € y compra rotuladores de 3 € cada uno."
            },
            {
              "pregunta": "Con 9 €, ¿cuántos rotuladores de 3 € puede comprar? (9 ÷ 3)",
              "opciones": [
                "3 rotuladores",
                "13 rotuladores",
                "6 rotuladores",
                "12 rotuladores"
              ],
              "correcta": 0,
              "ayuda": "Divide 9 entre 3 (9 ÷ 3 = 3).",
              "resultado": "9 ÷ 3 = 3 rotuladores compra Nora"
            }
          ]
        },
        {
          "id": 36,
          "operaciones": 2,
          "enunciado": "Mario tiene 20 €. Compra un cuento que cuesta 10 €. Con lo que le queda, compra bolígrafos que valen 2 € cada uno. ¿Cuántos bolígrafos compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Mario al principio?",
              "opciones": [
                "10 €",
                "2 €",
                "22 €",
                "20 €"
              ],
              "correcta": 3,
              "ayuda": "Lee la primera frase del problema: 'Mario tiene 20 €'.",
              "resultado": "Dato inicial: Mario tiene 20 €"
            },
            {
              "pregunta": "¿Qué hace Mario después?",
              "opciones": [
                "Encuentra dinero en el suelo",
                "Le regala dinero a Sergio",
                "Pierde su cartera",
                "Compra un cuento"
              ],
              "correcta": 3,
              "ayuda": "Fíjate en la segunda frase: 'Compra un cuento que cuesta 10 €.'.",
              "resultado": "Primera acción: compra un cuento"
            },
            {
              "pregunta": "¿Cuánto cuesta un cuento?",
              "opciones": [
                "5 €",
                "10 €",
                "2 €",
                "20 €"
              ],
              "correcta": 1,
              "ayuda": "El enunciado indica la cantidad de 10 €.",
              "resultado": "Cantidad: 10 €"
            },
            {
              "pregunta": "Si tenía 20 € y gasta o da 10 €, ¿cuánto dinero le queda? (20 - 10)",
              "opciones": [
                "30 €",
                "12 €",
                "2 €",
                "10 €"
              ],
              "correcta": 3,
              "ayuda": "Resta los 10 € al dinero inicial (20 €): 20 - 10 = 10.",
              "resultado": "20 € - 10 € = 10 € le quedan a Mario"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Mario tiene 10 € y los gasta en comprar bolígrafos a 2 € cada uno.",
                "Mario tiene 20 € y compra bolígrafos de 2 €.",
                "Mario tiene 10 € y compra 2 bolígrafos.",
                "Mario tiene 2 € y compra 10 bolígrafos."
              ],
              "correcta": 0,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (10 €).",
              "resultado": "Nuevo enunciado: Mario tiene 10 € y los gasta en comprar bolígrafos a 2 € cada uno."
            },
            {
              "pregunta": "Si tiene 10 € y cada bolígrafo vale 2 €, ¿cuántos bolígrafos compra? (10 ÷ 2)",
              "opciones": [
                "5 bolígrafos",
                "8 bolígrafos",
                "2 bolígrafos",
                "12 bolígrafos"
              ],
              "correcta": 0,
              "ayuda": "Reparte los 10 € en grupos de 2 € (10 ÷ 2 = 5).",
              "resultado": "10 ÷ 2 = 5 bolígrafos compra en total"
            }
          ]
        },
        {
          "id": 37,
          "operaciones": 2,
          "enunciado": "Daniel tiene 9 rotuladores. Pierde 3. Con las que le quedan, los mete en botes de 3 rotuladores. ¿Cuántos botes hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas rotuladores tiene Daniel al principio?",
              "opciones": [
                "6 rotuladores",
                "9 rotuladores",
                "3 rotuladores",
                "17 rotuladores"
              ],
              "correcta": 1,
              "ayuda": "Mira el inicio del enunciado: 'Daniel tiene 9 rotuladores'.",
              "resultado": "Dato inicial: 9 rotuladores"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Pierde rotuladores",
                "Compra más rotuladores",
                "Guarda todas sus rotuladores",
                "Encuentra rotuladores"
              ],
              "correcta": 0,
              "ayuda": "Lee la segunda frase: 'Pierde 3'.",
              "resultado": "Primera acción: pierde 3 rotuladores"
            },
            {
              "pregunta": "Si tenía 9 rotuladores y pierde 3, ¿cuántas le quedan? (9 - 3)",
              "opciones": [
                "6 rotuladores",
                "12 rotuladores",
                "3 rotuladores",
                "2 rotuladores"
              ],
              "correcta": 0,
              "ayuda": "Al quitar 3 de 9, restamos: 9 - 3 = 6.",
              "resultado": "9 - 3 = 6 rotuladores le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Daniel tiene 6 rotuladores y los mete en botes de 3 rotuladores.",
                "Daniel pierde 3 rotuladores y le quedan 6.",
                "Daniel tiene 3 rotuladores y los mete en botes de 3.",
                "Daniel tiene 9 rotuladores y los mete en botes de 3."
              ],
              "correcta": 0,
              "ayuda": "Junta las rotuladores que le han quedado (6) con la pregunta final.",
              "resultado": "Nuevo enunciado: Daniel tiene 6 rotuladores y los mete en botes de 3 rotuladores."
            },
            {
              "pregunta": "¿Cuántos botes de 3 puede hacer con 6 rotuladores? (6 ÷ 3)",
              "opciones": [
                "9 botes",
                "3 botes",
                "12 botes",
                "2 botes"
              ],
              "correcta": 3,
              "ayuda": "Divide 6 entre 3 (6 ÷ 3 = 2).",
              "resultado": "6 ÷ 3 = 2 botes hace Daniel"
            }
          ]
        },
        {
          "id": 38,
          "operaciones": 2,
          "enunciado": "Julia compra 4 cajas de galletas. En cada una hay 2 galletas. Después se come 4 galletas. ¿Cuántas galletas le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Julia al principio?",
              "opciones": [
                "4 cajas de galletas con 2 galletas cada una",
                "2 cajas de galletas con 4 galletas",
                "4 cajas de galletas con 2 galletas",
                "1 caja con 8 galletas"
              ],
              "correcta": 0,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 4 cajas de galletas de 2 galletas"
            },
            {
              "pregunta": "¿Cuántas galletas tiene en total al principio? (4 × 2)",
              "opciones": [
                "8 galletas",
                "4 galletas",
                "6 galletas",
                "13 galletas"
              ],
              "correcta": 0,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 4 × 2 = 8.",
              "resultado": "4 × 2 = 8 galletas tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Julia?",
              "opciones": [
                "Compra 4 cajas más",
                "Se come 4 galletas",
                "Regala 2 galletas"
              ],
              "correcta": 1,
              "ayuda": "Fíjate en la tercera frase: 'Después se come 4 galletas'.",
              "resultado": "Siguiente acción: se come 4 galletas"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Julia tiene 8 galletas y compra 4 más.",
                "Julia tiene 6 galletas y se come 4.",
                "Julia tiene 4 galletas y se come 4.",
                "Julia tiene 8 galletas y se come 4."
              ],
              "correcta": 3,
              "ayuda": "Usa el total que calculaste (8) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Julia tiene 8 galletas y se come 4."
            },
            {
              "pregunta": "Si tiene 8 galletas y se come 4, ¿cuántas le quedan? (8 - 4)",
              "opciones": [
                "8 galletas",
                "12 galletas",
                "4 galletas",
                "7 galletas"
              ],
              "correcta": 2,
              "ayuda": "Resta 4 al total inicial (8): 8 - 4 = 4.",
              "resultado": "8 - 4 = 4 galletas le quedan"
            }
          ]
        },
        {
          "id": 39,
          "operaciones": 3,
          "enunciado": "En una cesta hay 11 manzanas. Se sacan 3 manzanas. Se meten 12 manzanas. ¿Cuántos manzanas hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos manzanas hay al principio?",
              "opciones": [
                "12 manzanas",
                "8 manzanas",
                "11 manzanas",
                "3 manzanas"
              ],
              "correcta": 2,
              "ayuda": "Mira el primer dato del problema: 'En una cesta hay 11 manzanas'.",
              "resultado": "Dato inicial: 11 manzanas"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "Meten 3 manzanas",
                "Sacan 3 manzanas",
                "No cambia nada",
                "Sacan 12 manzanas"
              ],
              "correcta": 1,
              "ayuda": "Lee la segunda frase: 'Se sacan 3 manzanas'.",
              "resultado": "Primera acción: se sacan 3 manzanas"
            },
            {
              "pregunta": "Si había 11 manzanas y se quitan 3, ¿cuántos quedan? (11 - 3)",
              "opciones": [
                "20 manzanas",
                "12 manzanas",
                "14 manzanas",
                "8 manzanas"
              ],
              "correcta": 3,
              "ayuda": "Resta los 3 a los 11 que había al principio: 11 - 3 = 8.",
              "resultado": "11 - 3 = 8 manzanas quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En una cesta hay 11 manzanas y se meten 12.",
                "En una cesta hay 8 manzanas y se meten 12.",
                "En una cesta hay 3 manzanas y se meten 12.",
                "En una cesta hay 8 manzanas y se sacan 12."
              ],
              "correcta": 1,
              "ayuda": "Sustituye toda la primera parte por 'En una cesta hay 8 manzanas' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En una cesta hay 8 manzanas y se meten 12."
            },
            {
              "pregunta": "Si hay 8 manzanas y se añaden 12, ¿cuántos hay al final? (8 + 12)",
              "opciones": [
                "8 manzanas",
                "20 manzanas",
                "30 manzanas",
                "23 manzanas"
              ],
              "correcta": 1,
              "ayuda": "Suma los 12 que llegan a los 8 que había: 8 + 12 = 20.",
              "resultado": "8 + 12 = 20 manzanas hay al final"
            }
          ]
        },
        {
          "id": 40,
          "operaciones": 3,
          "enunciado": "Pablo tiene 18 €. Compra un libro de 8 € y un cinturón de 6 €. Con el dinero que le sobra, compra cuentos de 2 € cada uno. ¿Cuántos cuentos compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Pablo al principio?",
              "opciones": [
                "4 €",
                "14 €",
                "8 €",
                "18 €"
              ],
              "correcta": 3,
              "ayuda": "Lee la primera frase: 'Pablo tiene 18 €'.",
              "resultado": "Dato inicial: 18 €"
            },
            {
              "pregunta": "Primero compra un libro (8 €) y un cinturón (6 €). ¿Cuánto gasta en total entre las dos cosas? (8 + 6)",
              "opciones": [
                "4 €",
                "2 €",
                "18 €",
                "14 €"
              ],
              "correcta": 3,
              "ayuda": "Suma los dos precios: 8 + 6 = 14 €.",
              "resultado": "Gasto inicial: 8 € + 6 € = 14 €"
            },
            {
              "pregunta": "Si tenía 18 € y ha gastado 14 €, ¿cuánto dinero le sobra? (18 - 14)",
              "opciones": [
                "14 €",
                "32 €",
                "4 €",
                "2 €"
              ],
              "correcta": 2,
              "ayuda": "Resta lo que se ha gastado (14 €) al dinero que tenía al principio (18 €).",
              "resultado": "18 € - 14 € = 4 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Pablo tiene 18 € y compra cuentos de 2 €.",
                "Pablo tiene 4 € y compra 2 cuentos.",
                "Pablo tiene 14 € y compra cuentos de 2 €.",
                "Pablo tiene 4 € y compra cuentos de 2 € cada uno."
              ],
              "correcta": 3,
              "ayuda": "Usa el dinero que le ha sobrado (4 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Pablo tiene 4 € y compra cuentos de 2 € cada uno."
            },
            {
              "pregunta": "Con 4 €, ¿cuántos cuentos de 2 € puede comprar? (4 ÷ 2)",
              "opciones": [
                "6 cuentos",
                "3 cuentos",
                "2 cuentos",
                "4 cuentos"
              ],
              "correcta": 2,
              "ayuda": "Divide 4 entre 2 (4 ÷ 2 = 2).",
              "resultado": "4 ÷ 2 = 2 cuentos compra Pablo"
            }
          ]
        },
        {
          "id": 41,
          "operaciones": 2,
          "enunciado": "Sofía tiene 35 €. Le da 10 € a Carlos. Con lo que le queda, compra sobres de pegatinas que valen 5 € cada uno. ¿Cuántos sobres de pegatinas compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Sofía al principio?",
              "opciones": [
                "5 €",
                "35 €",
                "25 €",
                "10 €"
              ],
              "correcta": 1,
              "ayuda": "Lee la primera frase del problema: 'Sofía tiene 35 €'.",
              "resultado": "Dato inicial: Sofía tiene 35 €"
            },
            {
              "pregunta": "¿Qué hace Sofía después?",
              "opciones": [
                "Compra un juguete",
                "Encuentra dinero en el suelo",
                "Guarda el dinero en la hucha",
                "Le da dinero a Carlos"
              ],
              "correcta": 3,
              "ayuda": "Fíjate en la segunda frase: 'Le da 10 € a Carlos.'.",
              "resultado": "Primera acción: le da dinero a carlos"
            },
            {
              "pregunta": "¿Cuánto dinero le da a Carlos?",
              "opciones": [
                "35 €",
                "25 €",
                "10 €",
                "5 €"
              ],
              "correcta": 2,
              "ayuda": "El enunciado indica la cantidad de 10 €.",
              "resultado": "Cantidad: 10 €"
            },
            {
              "pregunta": "Si tenía 35 € y gasta o da 10 €, ¿cuánto dinero le queda? (35 - 10)",
              "opciones": [
                "45 €",
                "5 €",
                "10 €",
                "25 €"
              ],
              "correcta": 3,
              "ayuda": "Resta los 10 € al dinero inicial (35 €): 35 - 10 = 25.",
              "resultado": "35 € - 10 € = 25 € le quedan a Sofía"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Sofía tiene 10 € y compra 5 sobres de pegatinas.",
                "Sofía tiene 5 € y compra 25 sobres de pegatinas.",
                "Sofía tiene 25 € y los gasta en comprar sobres de pegatinas a 5 € cada uno.",
                "Sofía tiene 35 € y compra sobres de pegatinas de 5 €."
              ],
              "correcta": 2,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (25 €).",
              "resultado": "Nuevo enunciado: Sofía tiene 25 € y los gasta en comprar sobres de pegatinas a 5 € cada uno."
            },
            {
              "pregunta": "Si tiene 25 € y cada sobre vale 5 €, ¿cuántos sobres de pegatinas compra? (25 ÷ 5)",
              "opciones": [
                "30 sobres de pegatinas",
                "9 sobres de pegatinas",
                "20 sobres de pegatinas",
                "5 sobres de pegatinas"
              ],
              "correcta": 3,
              "ayuda": "Reparte los 25 € en grupos de 5 € (25 ÷ 5 = 5).",
              "resultado": "25 ÷ 5 = 5 sobres de pegatinas compra en total"
            }
          ]
        },
        {
          "id": 42,
          "operaciones": 2,
          "enunciado": "Carmen tiene 8 galletas. Regala 2. Con las que le quedan, las guarda en platos de 2 galletas. ¿Cuántos platos hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas galletas tiene Carmen al principio?",
              "opciones": [
                "14 galletas",
                "6 galletas",
                "8 galletas",
                "2 galletas"
              ],
              "correcta": 2,
              "ayuda": "Mira el inicio del enunciado: 'Carmen tiene 8 galletas'.",
              "resultado": "Dato inicial: 8 galletas"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Regala galletas",
                "Encuentra galletas",
                "Guarda todas sus galletas",
                "Compra más galletas"
              ],
              "correcta": 0,
              "ayuda": "Lee la segunda frase: 'Regala 2'.",
              "resultado": "Primera acción: regala 2 galletas"
            },
            {
              "pregunta": "Si tenía 8 galletas y regala 2, ¿cuántas le quedan? (8 - 2)",
              "opciones": [
                "6 galletas",
                "9 galletas",
                "2 galletas",
                "10 galletas"
              ],
              "correcta": 0,
              "ayuda": "Al quitar 2 de 8, restamos: 8 - 2 = 6.",
              "resultado": "8 - 2 = 6 galletas le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Carmen pierde 2 galletas y le quedan 6.",
                "Carmen tiene 8 galletas y las guarda en platos de 2.",
                "Carmen tiene 6 galletas y las guarda en platos de 2 galletas.",
                "Carmen tiene 2 galletas y las guarda en platos de 2."
              ],
              "correcta": 2,
              "ayuda": "Junta las galletas que le han quedado (6) con la pregunta final.",
              "resultado": "Nuevo enunciado: Carmen tiene 6 galletas y las guarda en platos de 2 galletas."
            },
            {
              "pregunta": "¿Cuántos platos de 2 puede hacer con 6 galletas? (6 ÷ 2)",
              "opciones": [
                "2 platos",
                "4 platos",
                "3 platos",
                "8 platos"
              ],
              "correcta": 2,
              "ayuda": "Divide 6 entre 2 (6 ÷ 2 = 3).",
              "resultado": "6 ÷ 2 = 3 platos hace Carmen"
            }
          ]
        },
        {
          "id": 43,
          "operaciones": 2,
          "enunciado": "Claudia compra 4 paquetes de yogures. En cada una hay 3 yogures. Después se toma 7 yogures. ¿Cuántas yogures le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Claudia al principio?",
              "opciones": [
                "1 caja con 12 yogures",
                "7 paquetes de yogures con 3 yogures",
                "3 paquetes de yogures con 4 yogures",
                "4 paquetes de yogures con 3 yogures cada una"
              ],
              "correcta": 3,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 4 paquetes de yogures de 3 yogures"
            },
            {
              "pregunta": "¿Cuántas yogures tiene en total al principio? (4 × 3)",
              "opciones": [
                "7 yogures",
                "6 yogures",
                "12 yogures",
                "8 yogures"
              ],
              "correcta": 2,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 4 × 3 = 12.",
              "resultado": "4 × 3 = 12 yogures tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Claudia?",
              "opciones": [
                "Se toma 4 yogures",
                "Se toma 7 yogures",
                "Compra 7 cajas más",
                "Regala 3 yogures"
              ],
              "correcta": 1,
              "ayuda": "Fíjate en la tercera frase: 'Después se toma 7 yogures'.",
              "resultado": "Siguiente acción: se toma 7 yogures"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Claudia tiene 4 yogures y se toma 7.",
                "Claudia tiene 12 yogures y compra 7 más.",
                "Claudia tiene 12 yogures y se toma 7.",
                "Claudia tiene 7 yogures y se toma 7."
              ],
              "correcta": 2,
              "ayuda": "Usa el total que calculaste (12) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Claudia tiene 12 yogures y se toma 7."
            },
            {
              "pregunta": "Si tiene 12 yogures y se toma 7, ¿cuántas le quedan? (12 - 7)",
              "opciones": [
                "5 yogures",
                "19 yogures",
                "7 yogures",
                "11 yogures"
              ],
              "correcta": 0,
              "ayuda": "Resta 7 al total inicial (12): 12 - 7 = 5.",
              "resultado": "12 - 7 = 5 yogures le quedan"
            }
          ]
        },
        {
          "id": 44,
          "operaciones": 3,
          "enunciado": "En una biblioteca hay 25 niños. Primero salen 17 niños. Después entran 3 niños. ¿Cuántos niños hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos niños hay al principio?",
              "opciones": [
                "17 niños",
                "25 niños",
                "3 niños",
                "8 niños"
              ],
              "correcta": 1,
              "ayuda": "Mira el primer dato del problema: 'En una biblioteca hay 25 niños'.",
              "resultado": "Dato inicial: 25 niños"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "Entran 17 niños",
                "No cambia nada",
                "Salen 17 niños",
                "Salen 3 niños"
              ],
              "correcta": 2,
              "ayuda": "Lee la segunda frase: 'Primero salen 17 niños'.",
              "resultado": "Primera acción: primero salen 17 niños"
            },
            {
              "pregunta": "Si había 25 niños y se quitan 17, ¿cuántos quedan? (25 - 17)",
              "opciones": [
                "42 niños",
                "11 niños",
                "3 niños",
                "8 niños"
              ],
              "correcta": 3,
              "ayuda": "Resta los 17 a los 25 que había al principio: 25 - 17 = 8.",
              "resultado": "25 - 17 = 8 niños quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En una biblioteca hay 8 niños y primero salen 3.",
                "En una biblioteca hay 17 niños y después entran 3.",
                "En una biblioteca hay 8 niños y después entran 3.",
                "En una biblioteca hay 25 niños y después entran 3."
              ],
              "correcta": 2,
              "ayuda": "Sustituye toda la primera parte por 'En una biblioteca hay 8 niños' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En una biblioteca hay 8 niños y después entran 3."
            },
            {
              "pregunta": "Si hay 8 niños y se añaden 3, ¿cuántos hay al final? (8 + 3)",
              "opciones": [
                "28 niños",
                "8 niños",
                "5 niños",
                "11 niños"
              ],
              "correcta": 3,
              "ayuda": "Suma los 3 que llegan a los 8 que había: 8 + 3 = 11.",
              "resultado": "8 + 3 = 11 niños hay al final"
            }
          ]
        },
        {
          "id": 45,
          "operaciones": 3,
          "enunciado": "Juan tiene 18 €. Compra un libro de 8 € y una taza de 4 €. Con el dinero que le sobra, compra sobres de 3 € cada uno. ¿Cuántos sobres compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Juan al principio?",
              "opciones": [
                "18 €",
                "6 €",
                "12 €",
                "8 €"
              ],
              "correcta": 0,
              "ayuda": "Lee la primera frase: 'Juan tiene 18 €'.",
              "resultado": "Dato inicial: 18 €"
            },
            {
              "pregunta": "Primero compra un libro (8 €) y una taza (4 €). ¿Cuánto gasta en total entre las dos cosas? (8 + 4)",
              "opciones": [
                "18 €",
                "12 €",
                "6 €",
                "4 €"
              ],
              "correcta": 1,
              "ayuda": "Suma los dos precios: 8 + 4 = 12 €.",
              "resultado": "Gasto inicial: 8 € + 4 € = 12 €"
            },
            {
              "pregunta": "Si tenía 18 € y ha gastado 12 €, ¿cuánto dinero le sobra? (18 - 12)",
              "opciones": [
                "3 €",
                "6 €",
                "30 €",
                "12 €"
              ],
              "correcta": 1,
              "ayuda": "Resta lo que se ha gastado (12 €) al dinero que tenía al principio (18 €).",
              "resultado": "18 € - 12 € = 6 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Juan tiene 18 € y compra sobres de 3 €.",
                "Juan tiene 6 € y compra 3 sobres.",
                "Juan tiene 12 € y compra sobres de 3 €.",
                "Juan tiene 6 € y compra sobres de 3 € cada uno."
              ],
              "correcta": 3,
              "ayuda": "Usa el dinero que le ha sobrado (6 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Juan tiene 6 € y compra sobres de 3 € cada uno."
            },
            {
              "pregunta": "Con 6 €, ¿cuántos sobres de 3 € puede comprar? (6 ÷ 3)",
              "opciones": [
                "8 sobres",
                "2 sobres",
                "9 sobres",
                "3 sobres"
              ],
              "correcta": 1,
              "ayuda": "Divide 6 entre 3 (6 ÷ 3 = 2).",
              "resultado": "6 ÷ 3 = 2 sobres compra Juan"
            }
          ]
        },
        {
          "id": 46,
          "operaciones": 2,
          "enunciado": "Marta tiene 21 €. Compra un libro que cuesta 15 €. Con lo que le queda, compra bolígrafos que valen 2 € cada uno. ¿Cuántos bolígrafos compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Marta al principio?",
              "opciones": [
                "15 €",
                "21 €",
                "6 €",
                "2 €"
              ],
              "correcta": 1,
              "ayuda": "Lee la primera frase del problema: 'Marta tiene 21 €'.",
              "resultado": "Dato inicial: Marta tiene 21 €"
            },
            {
              "pregunta": "¿Qué hace Marta después?",
              "opciones": [
                "Pierde su cartera",
                "Encuentra dinero en el suelo",
                "Le regala dinero a Iván",
                "Compra un libro"
              ],
              "correcta": 3,
              "ayuda": "Fíjate en la segunda frase: 'Compra un libro que cuesta 15 €.'.",
              "resultado": "Primera acción: compra un libro"
            },
            {
              "pregunta": "¿Cuánto cuesta un libro?",
              "opciones": [
                "21 €",
                "2 €",
                "15 €",
                "6 €"
              ],
              "correcta": 2,
              "ayuda": "El enunciado indica la cantidad de 15 €.",
              "resultado": "Cantidad: 15 €"
            },
            {
              "pregunta": "Si tenía 21 € y gasta o da 15 €, ¿cuánto dinero le queda? (21 - 15)",
              "opciones": [
                "2 €",
                "36 €",
                "6 €",
                "15 €"
              ],
              "correcta": 2,
              "ayuda": "Resta los 15 € al dinero inicial (21 €): 21 - 15 = 6.",
              "resultado": "21 € - 15 € = 6 € le quedan a Marta"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Marta tiene 15 € y compra 2 bolígrafos.",
                "Marta tiene 2 € y compra 6 bolígrafos.",
                "Marta tiene 21 € y compra bolígrafos de 2 €.",
                "Marta tiene 6 € y los gasta en comprar bolígrafos a 2 € cada uno."
              ],
              "correcta": 3,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (6 €).",
              "resultado": "Nuevo enunciado: Marta tiene 6 € y los gasta en comprar bolígrafos a 2 € cada uno."
            },
            {
              "pregunta": "Si tiene 6 € y cada bolígrafo vale 2 €, ¿cuántos bolígrafos compra? (6 ÷ 2)",
              "opciones": [
                "2 bolígrafos",
                "3 bolígrafos",
                "8 bolígrafos",
                "4 bolígrafos"
              ],
              "correcta": 1,
              "ayuda": "Reparte los 6 € en grupos de 2 € (6 ÷ 2 = 3).",
              "resultado": "6 ÷ 2 = 3 bolígrafos compra en total"
            }
          ]
        },
        {
          "id": 47,
          "operaciones": 2,
          "enunciado": "Valeria tiene 24 canicas. Se le caen 9. Con las que le quedan, hace grupos de 3 canicas. ¿Cuántos grupos hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas canicas tiene Valeria al principio?",
              "opciones": [
                "3 canicas",
                "15 canicas",
                "9 canicas",
                "24 canicas"
              ],
              "correcta": 3,
              "ayuda": "Mira el inicio del enunciado: 'Valeria tiene 24 canicas'.",
              "resultado": "Dato inicial: 24 canicas"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Compra más canicas",
                "Guarda todas sus canicas",
                "Encuentra canicas",
                "Se le caen canicas"
              ],
              "correcta": 3,
              "ayuda": "Lee la segunda frase: 'Se le caen 9'.",
              "resultado": "Primera acción: se le caen 9 canicas"
            },
            {
              "pregunta": "Si tenía 24 canicas y se le caen 9, ¿cuántas le quedan? (24 - 9)",
              "opciones": [
                "9 canicas",
                "15 canicas",
                "3 canicas",
                "33 canicas"
              ],
              "correcta": 1,
              "ayuda": "Al quitar 9 de 24, restamos: 24 - 9 = 15.",
              "resultado": "24 - 9 = 15 canicas le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Valeria tiene 15 canicas y hace grupos de 3 canicas.",
                "Valeria pierde 3 canicas y le quedan 15.",
                "Valeria tiene 24 canicas y hace grupos de 9.",
                "Valeria tiene 9 canicas y hace grupos de 3."
              ],
              "correcta": 0,
              "ayuda": "Junta las canicas que le han quedado (15) con la pregunta final.",
              "resultado": "Nuevo enunciado: Valeria tiene 15 canicas y hace grupos de 3 canicas."
            },
            {
              "pregunta": "¿Cuántos grupos de 3 puede hacer con 15 canicas? (15 ÷ 3)",
              "opciones": [
                "5 grupos",
                "18 grupos",
                "12 grupos",
                "3 grupos"
              ],
              "correcta": 0,
              "ayuda": "Divide 15 entre 3 (15 ÷ 3 = 5).",
              "resultado": "15 ÷ 3 = 5 grupos hace Valeria"
            }
          ]
        },
        {
          "id": 48,
          "operaciones": 2,
          "enunciado": "David compra 6 cajas de bombones. En cada una hay 5 bombones. Después se come 27 bombones. ¿Cuántas bombones le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra David al principio?",
              "opciones": [
                "6 cajas de bombones con 5 bombones cada una",
                "1 caja con 30 bombones",
                "5 cajas de bombones con 6 bombones",
                "27 cajas de bombones con 5 bombones"
              ],
              "correcta": 0,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 6 cajas de bombones de 5 bombones"
            },
            {
              "pregunta": "¿Cuántas bombones tiene en total al principio? (6 × 5)",
              "opciones": [
                "10 bombones",
                "30 bombones",
                "12 bombones",
                "11 bombones"
              ],
              "correcta": 1,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 6 × 5 = 30.",
              "resultado": "6 × 5 = 30 bombones tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después David?",
              "opciones": [
                "Compra 27 cajas más",
                "Se come 27 bombones",
                "Regala 5 bombones",
                "Se come 6 bombones"
              ],
              "correcta": 1,
              "ayuda": "Fíjate en la tercera frase: 'Después se come 27 bombones'.",
              "resultado": "Siguiente acción: se come 27 bombones"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "David tiene 30 bombones y se come 27.",
                "David tiene 6 bombones y se come 27.",
                "David tiene 11 bombones y se come 27.",
                "David tiene 30 bombones y compra 27 más."
              ],
              "correcta": 0,
              "ayuda": "Usa el total que calculaste (30) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: David tiene 30 bombones y se come 27."
            },
            {
              "pregunta": "Si tiene 30 bombones y se come 27, ¿cuántas le quedan? (30 - 27)",
              "opciones": [
                "3 bombones",
                "57 bombones",
                "29 bombones",
                "27 bombones"
              ],
              "correcta": 0,
              "ayuda": "Resta 27 al total inicial (30): 30 - 27 = 3.",
              "resultado": "30 - 27 = 3 bombones le quedan"
            }
          ]
        },
        {
          "id": 49,
          "operaciones": 3,
          "enunciado": "En una tienda hay 25 clientes. Se marchan 7 clientes. Llegan 12 clientes. ¿Cuántos clientes hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos clientes hay al principio?",
              "opciones": [
                "18 clientes",
                "7 clientes",
                "25 clientes",
                "12 clientes"
              ],
              "correcta": 2,
              "ayuda": "Mira el primer dato del problema: 'En una tienda hay 25 clientes'.",
              "resultado": "Dato inicial: 25 clientes"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "Llegan 7 clientes",
                "Marchan 7 clientes",
                "No cambia nada",
                "Marchan 12 clientes"
              ],
              "correcta": 1,
              "ayuda": "Lee la segunda frase: 'Se marchan 7 clientes'.",
              "resultado": "Primera acción: se marchan 7 clientes"
            },
            {
              "pregunta": "Si había 25 clientes y se quitan 7, ¿cuántos quedan? (25 - 7)",
              "opciones": [
                "30 clientes",
                "32 clientes",
                "12 clientes",
                "18 clientes"
              ],
              "correcta": 3,
              "ayuda": "Resta los 7 a los 25 que había al principio: 25 - 7 = 18.",
              "resultado": "25 - 7 = 18 clientes quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En una tienda hay 7 clientes y llegan 12.",
                "En una tienda hay 18 clientes y llegan 12.",
                "En una tienda hay 18 clientes y se marchan 12.",
                "En una tienda hay 25 clientes y llegan 12."
              ],
              "correcta": 1,
              "ayuda": "Sustituye toda la primera parte por 'En una tienda hay 18 clientes' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En una tienda hay 18 clientes y llegan 12."
            },
            {
              "pregunta": "Si hay 18 clientes y se añaden 12, ¿cuántos hay al final? (18 + 12)",
              "opciones": [
                "37 clientes",
                "30 clientes",
                "6 clientes",
                "18 clientes"
              ],
              "correcta": 1,
              "ayuda": "Suma los 12 que llegan a los 18 que había: 18 + 12 = 30.",
              "resultado": "18 + 12 = 30 clientes hay al final"
            }
          ]
        },
        {
          "id": 50,
          "operaciones": 3,
          "enunciado": "Noa tiene 29 €. Compra una mochila de 12 € y una bufanda de 7 €. Con el dinero que le sobra, compra sobres de 2 € cada uno. ¿Cuántos sobres compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Noa al principio?",
              "opciones": [
                "29 €",
                "10 €",
                "19 €",
                "12 €"
              ],
              "correcta": 0,
              "ayuda": "Lee la primera frase: 'Noa tiene 29 €'.",
              "resultado": "Dato inicial: 29 €"
            },
            {
              "pregunta": "Primero compra una mochila (12 €) y una bufanda (7 €). ¿Cuánto gasta en total entre las dos cosas? (12 + 7)",
              "opciones": [
                "19 €",
                "10 €",
                "29 €",
                "5 €"
              ],
              "correcta": 0,
              "ayuda": "Suma los dos precios: 12 + 7 = 19 €.",
              "resultado": "Gasto inicial: 12 € + 7 € = 19 €"
            },
            {
              "pregunta": "Si tenía 29 € y ha gastado 19 €, ¿cuánto dinero le sobra? (29 - 19)",
              "opciones": [
                "48 €",
                "2 €",
                "10 €",
                "19 €"
              ],
              "correcta": 2,
              "ayuda": "Resta lo que se ha gastado (19 €) al dinero que tenía al principio (29 €).",
              "resultado": "29 € - 19 € = 10 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Noa tiene 10 € y compra 2 sobres.",
                "Noa tiene 10 € y compra sobres de 2 € cada uno.",
                "Noa tiene 29 € y compra sobres de 2 €.",
                "Noa tiene 19 € y compra sobres de 2 €."
              ],
              "correcta": 1,
              "ayuda": "Usa el dinero que le ha sobrado (10 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Noa tiene 10 € y compra sobres de 2 € cada uno."
            },
            {
              "pregunta": "Con 10 €, ¿cuántos sobres de 2 € puede comprar? (10 ÷ 2)",
              "opciones": [
                "12 sobres",
                "8 sobres",
                "5 sobres",
                "2 sobres"
              ],
              "correcta": 2,
              "ayuda": "Divide 10 entre 2 (10 ÷ 2 = 5).",
              "resultado": "10 ÷ 2 = 5 sobres compra Noa"
            }
          ]
        },
        {
          "id": 51,
          "operaciones": 2,
          "enunciado": "Iker tiene 19 €. Compra un libro que cuesta 5 €. Con lo que le queda, compra bolígrafos que valen 2 € cada uno. ¿Cuántos bolígrafos compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Iker al principio?",
              "opciones": [
                "19 €",
                "5 €",
                "14 €",
                "2 €"
              ],
              "correcta": 0,
              "ayuda": "Lee la primera frase del problema: 'Iker tiene 19 €'.",
              "resultado": "Dato inicial: Iker tiene 19 €"
            },
            {
              "pregunta": "¿Qué hace Iker después?",
              "opciones": [
                "Pierde su cartera",
                "Compra un libro",
                "Le regala dinero a Pablo",
                "Encuentra dinero en el suelo"
              ],
              "correcta": 1,
              "ayuda": "Fíjate en la segunda frase: 'Compra un libro que cuesta 5 €.'.",
              "resultado": "Primera acción: compra un libro"
            },
            {
              "pregunta": "¿Cuánto cuesta un libro?",
              "opciones": [
                "19 €",
                "5 €",
                "2 €",
                "14 €"
              ],
              "correcta": 1,
              "ayuda": "El enunciado indica la cantidad de 5 €.",
              "resultado": "Cantidad: 5 €"
            },
            {
              "pregunta": "Si tenía 19 € y gasta o da 5 €, ¿cuánto dinero le queda? (19 - 5)",
              "opciones": [
                "5 €",
                "2 €",
                "24 €",
                "14 €"
              ],
              "correcta": 3,
              "ayuda": "Resta los 5 € al dinero inicial (19 €): 19 - 5 = 14.",
              "resultado": "19 € - 5 € = 14 € le quedan a Iker"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Iker tiene 2 € y compra 14 bolígrafos.",
                "Iker tiene 19 € y compra bolígrafos de 2 €.",
                "Iker tiene 14 € y los gasta en comprar bolígrafos a 2 € cada uno.",
                "Iker tiene 5 € y compra 2 bolígrafos."
              ],
              "correcta": 2,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (14 €).",
              "resultado": "Nuevo enunciado: Iker tiene 14 € y los gasta en comprar bolígrafos a 2 € cada uno."
            },
            {
              "pregunta": "Si tiene 14 € y cada bolígrafo vale 2 €, ¿cuántos bolígrafos compra? (14 ÷ 2)",
              "opciones": [
                "12 bolígrafos",
                "2 bolígrafos",
                "16 bolígrafos",
                "7 bolígrafos"
              ],
              "correcta": 3,
              "ayuda": "Reparte los 14 € en grupos de 2 € (14 ÷ 2 = 7).",
              "resultado": "14 ÷ 2 = 7 bolígrafos compra en total"
            }
          ]
        },
        {
          "id": 52,
          "operaciones": 2,
          "enunciado": "Marcos tiene 14 canicas. Regala 2. Con las que le quedan, hace grupos de 3 canicas. ¿Cuántos grupos hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas canicas tiene Marcos al principio?",
              "opciones": [
                "3 canicas",
                "2 canicas",
                "12 canicas",
                "14 canicas"
              ],
              "correcta": 3,
              "ayuda": "Mira el inicio del enunciado: 'Marcos tiene 14 canicas'.",
              "resultado": "Dato inicial: 14 canicas"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Guarda todas sus canicas",
                "Encuentra canicas",
                "Regala canicas",
                "Compra más canicas"
              ],
              "correcta": 2,
              "ayuda": "Lee la segunda frase: 'Regala 2'.",
              "resultado": "Primera acción: regala 2 canicas"
            },
            {
              "pregunta": "Si tenía 14 canicas y regala 2, ¿cuántas le quedan? (14 - 2)",
              "opciones": [
                "2 canicas",
                "16 canicas",
                "3 canicas",
                "12 canicas"
              ],
              "correcta": 3,
              "ayuda": "Al quitar 2 de 14, restamos: 14 - 2 = 12.",
              "resultado": "14 - 2 = 12 canicas le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Marcos pierde 3 canicas y le quedan 12.",
                "Marcos tiene 2 canicas y hace grupos de 3.",
                "Marcos tiene 14 canicas y hace grupos de 2.",
                "Marcos tiene 12 canicas y hace grupos de 3 canicas."
              ],
              "correcta": 3,
              "ayuda": "Junta las canicas que le han quedado (12) con la pregunta final.",
              "resultado": "Nuevo enunciado: Marcos tiene 12 canicas y hace grupos de 3 canicas."
            },
            {
              "pregunta": "¿Cuántos grupos de 3 puede hacer con 12 canicas? (12 ÷ 3)",
              "opciones": [
                "4 grupos",
                "3 grupos",
                "9 grupos",
                "15 grupos"
              ],
              "correcta": 0,
              "ayuda": "Divide 12 entre 3 (12 ÷ 3 = 4).",
              "resultado": "12 ÷ 3 = 4 grupos hace Marcos"
            }
          ]
        },
        {
          "id": 53,
          "operaciones": 2,
          "enunciado": "Marta compra 2 paquetes de cromos. En cada una hay 5 cromos. Después cambia 6 cromos. ¿Cuántas cromos le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Marta al principio?",
              "opciones": [
                "2 paquetes de cromos con 5 cromos cada una",
                "5 paquetes de cromos con 2 cromos",
                "1 caja con 10 cromos",
                "6 paquetes de cromos con 5 cromos"
              ],
              "correcta": 0,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 2 paquetes de cromos de 5 cromos"
            },
            {
              "pregunta": "¿Cuántas cromos tiene en total al principio? (2 × 5)",
              "opciones": [
                "4 cromos",
                "10 cromos",
                "7 cromos",
                "12 cromos"
              ],
              "correcta": 1,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 2 × 5 = 10.",
              "resultado": "2 × 5 = 10 cromos tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Marta?",
              "opciones": [
                "Cambia 6 cromos",
                "Regala 5 cromos",
                "Compra 6 cajas más",
                "Cambia 2 cromos"
              ],
              "correcta": 0,
              "ayuda": "Fíjate en la tercera frase: 'Después cambia 6 cromos'.",
              "resultado": "Siguiente acción: cambia 6 cromos"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Marta tiene 2 cromos y cambia 6.",
                "Marta tiene 10 cromos y cambia 6.",
                "Marta tiene 7 cromos y cambia 6.",
                "Marta tiene 10 cromos y compra 6 más."
              ],
              "correcta": 1,
              "ayuda": "Usa el total que calculaste (10) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Marta tiene 10 cromos y cambia 6."
            },
            {
              "pregunta": "Si tiene 10 cromos y cambia 6, ¿cuántas le quedan? (10 - 6)",
              "opciones": [
                "16 cromos",
                "9 cromos",
                "6 cromos",
                "4 cromos"
              ],
              "correcta": 3,
              "ayuda": "Resta 6 al total inicial (10): 10 - 6 = 4.",
              "resultado": "10 - 6 = 4 cromos le quedan"
            }
          ]
        },
        {
          "id": 54,
          "operaciones": 3,
          "enunciado": "En un tren viajan 14 pasajeros. En una estación bajan 7 pasajeros. En la siguiente estación suben 4 pasajeros. ¿Cuántos pasajeros hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos pasajeros hay al principio?",
              "opciones": [
                "4 pasajeros",
                "7 pasajeros",
                "12 pasajeros",
                "14 pasajeros"
              ],
              "correcta": 3,
              "ayuda": "Mira el primer dato del problema: 'En un tren viajan 14 pasajeros'.",
              "resultado": "Dato inicial: 14 pasajeros"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "Suben 7 pasajeros",
                "Bajan 4 pasajeros",
                "No cambia nada",
                "Bajan 7 pasajeros"
              ],
              "correcta": 3,
              "ayuda": "Lee la segunda frase: 'En una estación bajan 7 pasajeros'.",
              "resultado": "Primera acción: en una estación bajan 7 pasajeros"
            },
            {
              "pregunta": "Si había 14 pasajeros y se quitan 7, ¿cuántos quedan? (14 - 7)",
              "opciones": [
                "4 pasajeros",
                "11 pasajeros",
                "7 pasajeros",
                "21 pasajeros"
              ],
              "correcta": 2,
              "ayuda": "Resta los 7 a los 14 que había al principio: 14 - 7 = 7.",
              "resultado": "14 - 7 = 7 pasajeros quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En un tren viajan 7 pasajeros y en una estación bajan 4.",
                "En un tren viajan 7 pasajeros y en la siguiente estación suben 4.",
                "En un tren viajan 14 pasajeros y en la siguiente estación suben 4."
              ],
              "correcta": 1,
              "ayuda": "Sustituye toda la primera parte por 'En un tren viajan 7 pasajeros' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En un tren viajan 7 pasajeros y en la siguiente estación suben 4."
            },
            {
              "pregunta": "Si hay 7 pasajeros y se añaden 4, ¿cuántos hay al final? (7 + 4)",
              "opciones": [
                "18 pasajeros",
                "7 pasajeros",
                "3 pasajeros",
                "11 pasajeros"
              ],
              "correcta": 3,
              "ayuda": "Suma los 4 que llegan a los 7 que había: 7 + 4 = 11.",
              "resultado": "7 + 4 = 11 pasajeros hay al final"
            }
          ]
        },
        {
          "id": 55,
          "operaciones": 3,
          "enunciado": "Martina tiene 26 €. Compra un libro de 8 € y un llavero de 3 €. Con el dinero que le sobra, compra rotuladores de 3 € cada uno. ¿Cuántos rotuladores compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Martina al principio?",
              "opciones": [
                "26 €",
                "15 €",
                "8 €",
                "11 €"
              ],
              "correcta": 0,
              "ayuda": "Lee la primera frase: 'Martina tiene 26 €'.",
              "resultado": "Dato inicial: 26 €"
            },
            {
              "pregunta": "Primero compra un libro (8 €) y un llavero (3 €). ¿Cuánto gasta en total entre las dos cosas? (8 + 3)",
              "opciones": [
                "15 €",
                "26 €",
                "11 €",
                "5 €"
              ],
              "correcta": 2,
              "ayuda": "Suma los dos precios: 8 + 3 = 11 €.",
              "resultado": "Gasto inicial: 8 € + 3 € = 11 €"
            },
            {
              "pregunta": "Si tenía 26 € y ha gastado 11 €, ¿cuánto dinero le sobra? (26 - 11)",
              "opciones": [
                "15 €",
                "11 €",
                "37 €",
                "3 €"
              ],
              "correcta": 0,
              "ayuda": "Resta lo que se ha gastado (11 €) al dinero que tenía al principio (26 €).",
              "resultado": "26 € - 11 € = 15 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Martina tiene 26 € y compra rotuladores de 3 €.",
                "Martina tiene 11 € y compra rotuladores de 3 €.",
                "Martina tiene 15 € y compra rotuladores de 3 € cada uno.",
                "Martina tiene 15 € y compra 3 rotuladores."
              ],
              "correcta": 2,
              "ayuda": "Usa el dinero que le ha sobrado (15 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Martina tiene 15 € y compra rotuladores de 3 € cada uno."
            },
            {
              "pregunta": "Con 15 €, ¿cuántos rotuladores de 3 € puede comprar? (15 ÷ 3)",
              "opciones": [
                "18 rotuladores",
                "5 rotuladores",
                "3 rotuladores",
                "12 rotuladores"
              ],
              "correcta": 1,
              "ayuda": "Divide 15 entre 3 (15 ÷ 3 = 5).",
              "resultado": "15 ÷ 3 = 5 rotuladores compra Martina"
            }
          ]
        },
        {
          "id": 56,
          "operaciones": 2,
          "enunciado": "Lucas tiene 16 €. Compra un libro que cuesta 4 €. Con lo que le queda, compra postales que valen 3 € cada una. ¿Cuántos postales compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Lucas al principio?",
              "opciones": [
                "12 €",
                "4 €",
                "16 €",
                "3 €"
              ],
              "correcta": 2,
              "ayuda": "Lee la primera frase del problema: 'Lucas tiene 16 €'.",
              "resultado": "Dato inicial: Lucas tiene 16 €"
            },
            {
              "pregunta": "¿Qué hace Lucas después?",
              "opciones": [
                "Le regala dinero a Aitana",
                "Pierde su cartera",
                "Encuentra dinero en el suelo",
                "Compra un libro"
              ],
              "correcta": 3,
              "ayuda": "Fíjate en la segunda frase: 'Compra un libro que cuesta 4 €.'.",
              "resultado": "Primera acción: compra un libro"
            },
            {
              "pregunta": "¿Cuánto cuesta un libro?",
              "opciones": [
                "16 €",
                "3 €",
                "12 €",
                "4 €"
              ],
              "correcta": 3,
              "ayuda": "El enunciado indica la cantidad de 4 €.",
              "resultado": "Cantidad: 4 €"
            },
            {
              "pregunta": "Si tenía 16 € y gasta o da 4 €, ¿cuánto dinero le queda? (16 - 4)",
              "opciones": [
                "3 €",
                "4 €",
                "20 €",
                "12 €"
              ],
              "correcta": 3,
              "ayuda": "Resta los 4 € al dinero inicial (16 €): 16 - 4 = 12.",
              "resultado": "16 € - 4 € = 12 € le quedan a Lucas"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Lucas tiene 4 € y compra 3 postales.",
                "Lucas tiene 3 € y compra 12 postales.",
                "Lucas tiene 16 € y compra postales de 3 €.",
                "Lucas tiene 12 € y los gasta en comprar postales a 3 € cada una."
              ],
              "correcta": 3,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (12 €).",
              "resultado": "Nuevo enunciado: Lucas tiene 12 € y los gasta en comprar postales a 3 € cada una."
            },
            {
              "pregunta": "Si tiene 12 € y cada postal vale 3 €, ¿cuántos postales compra? (12 ÷ 3)",
              "opciones": [
                "9 postales",
                "4 postales",
                "3 postales",
                "15 postales"
              ],
              "correcta": 1,
              "ayuda": "Reparte los 12 € en grupos de 3 € (12 ÷ 3 = 4).",
              "resultado": "12 ÷ 3 = 4 postales compra en total"
            }
          ]
        },
        {
          "id": 57,
          "operaciones": 2,
          "enunciado": "Claudia tiene 14 caramelos. Pierde 8. Con las que le quedan, los reparte en bolsas de 3 caramelos. ¿Cuántos bolsas hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas caramelos tiene Claudia al principio?",
              "opciones": [
                "6 caramelos",
                "14 caramelos",
                "8 caramelos",
                "3 caramelos"
              ],
              "correcta": 1,
              "ayuda": "Mira el inicio del enunciado: 'Claudia tiene 14 caramelos'.",
              "resultado": "Dato inicial: 14 caramelos"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Pierde caramelos",
                "Encuentra caramelos",
                "Compra más caramelos",
                "Guarda todas sus caramelos"
              ],
              "correcta": 0,
              "ayuda": "Lee la segunda frase: 'Pierde 8'.",
              "resultado": "Primera acción: pierde 8 caramelos"
            },
            {
              "pregunta": "Si tenía 14 caramelos y pierde 8, ¿cuántas le quedan? (14 - 8)",
              "opciones": [
                "22 caramelos",
                "8 caramelos",
                "3 caramelos",
                "6 caramelos"
              ],
              "correcta": 3,
              "ayuda": "Al quitar 8 de 14, restamos: 14 - 8 = 6.",
              "resultado": "14 - 8 = 6 caramelos le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Claudia tiene 8 caramelos y los reparte en bolsas de 3.",
                "Claudia tiene 6 caramelos y los reparte en bolsas de 3 caramelos.",
                "Claudia pierde 3 caramelos y le quedan 6.",
                "Claudia tiene 14 caramelos y los reparte en bolsas de 8."
              ],
              "correcta": 1,
              "ayuda": "Junta las caramelos que le han quedado (6) con la pregunta final.",
              "resultado": "Nuevo enunciado: Claudia tiene 6 caramelos y los reparte en bolsas de 3 caramelos."
            },
            {
              "pregunta": "¿Cuántos bolsas de 3 puede hacer con 6 caramelos? (6 ÷ 3)",
              "opciones": [
                "6 bolsas",
                "3 bolsas",
                "9 bolsas",
                "2 bolsas"
              ],
              "correcta": 3,
              "ayuda": "Divide 6 entre 3 (6 ÷ 3 = 2).",
              "resultado": "6 ÷ 3 = 2 bolsas hace Claudia"
            }
          ]
        },
        {
          "id": 58,
          "operaciones": 2,
          "enunciado": "Alejandro compra 5 paquetes de yogures. En cada una hay 5 yogures. Después se toma 3 yogures. ¿Cuántas yogures le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Alejandro al principio?",
              "opciones": [
                "5 paquetes de yogures con 5 yogures cada una",
                "1 caja con 25 yogures",
                "3 paquetes de yogures con 5 yogures",
                "5 paquetes de yogures con 5 yogures"
              ],
              "correcta": 0,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 5 paquetes de yogures de 5 yogures"
            },
            {
              "pregunta": "¿Cuántas yogures tiene en total al principio? (5 × 5)",
              "opciones": [
                "25 yogures",
                "30 yogures",
                "10 yogures",
                "35 yogures"
              ],
              "correcta": 0,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 5 × 5 = 25.",
              "resultado": "5 × 5 = 25 yogures tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Alejandro?",
              "opciones": [
                "Compra 3 cajas más",
                "Se toma 3 yogures",
                "Regala 5 yogures",
                "Se toma 5 yogures"
              ],
              "correcta": 1,
              "ayuda": "Fíjate en la tercera frase: 'Después se toma 3 yogures'.",
              "resultado": "Siguiente acción: se toma 3 yogures"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Alejandro tiene 25 yogures y se toma 3.",
                "Alejandro tiene 25 yogures y compra 3 más.",
                "Alejandro tiene 5 yogures y se toma 3.",
                "Alejandro tiene 10 yogures y se toma 3."
              ],
              "correcta": 0,
              "ayuda": "Usa el total que calculaste (25) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Alejandro tiene 25 yogures y se toma 3."
            },
            {
              "pregunta": "Si tiene 25 yogures y se toma 3, ¿cuántas le quedan? (25 - 3)",
              "opciones": [
                "28 yogures",
                "3 yogures",
                "24 yogures",
                "22 yogures"
              ],
              "correcta": 3,
              "ayuda": "Resta 3 al total inicial (25): 25 - 3 = 22.",
              "resultado": "25 - 3 = 22 yogures le quedan"
            }
          ]
        },
        {
          "id": 59,
          "operaciones": 3,
          "enunciado": "En una tienda hay 24 clientes. Se marchan 13 clientes. Llegan 8 clientes. ¿Cuántos clientes hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos clientes hay al principio?",
              "opciones": [
                "8 clientes",
                "13 clientes",
                "24 clientes",
                "11 clientes"
              ],
              "correcta": 2,
              "ayuda": "Mira el primer dato del problema: 'En una tienda hay 24 clientes'.",
              "resultado": "Dato inicial: 24 clientes"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "No cambia nada",
                "Marchan 8 clientes",
                "Marchan 13 clientes",
                "Llegan 13 clientes"
              ],
              "correcta": 2,
              "ayuda": "Lee la segunda frase: 'Se marchan 13 clientes'.",
              "resultado": "Primera acción: se marchan 13 clientes"
            },
            {
              "pregunta": "Si había 24 clientes y se quitan 13, ¿cuántos quedan? (24 - 13)",
              "opciones": [
                "8 clientes",
                "19 clientes",
                "37 clientes",
                "11 clientes"
              ],
              "correcta": 3,
              "ayuda": "Resta los 13 a los 24 que había al principio: 24 - 13 = 11.",
              "resultado": "24 - 13 = 11 clientes quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En una tienda hay 13 clientes y llegan 8.",
                "En una tienda hay 11 clientes y se marchan 8.",
                "En una tienda hay 11 clientes y llegan 8.",
                "En una tienda hay 24 clientes y llegan 8."
              ],
              "correcta": 2,
              "ayuda": "Sustituye toda la primera parte por 'En una tienda hay 11 clientes' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En una tienda hay 11 clientes y llegan 8."
            },
            {
              "pregunta": "Si hay 11 clientes y se añaden 8, ¿cuántos hay al final? (11 + 8)",
              "opciones": [
                "11 clientes",
                "19 clientes",
                "32 clientes",
                "3 clientes"
              ],
              "correcta": 1,
              "ayuda": "Suma los 8 que llegan a los 11 que había: 11 + 8 = 19.",
              "resultado": "11 + 8 = 19 clientes hay al final"
            }
          ]
        },
        {
          "id": 60,
          "operaciones": 3,
          "enunciado": "Valeria tiene 27 €. Compra una camiseta de 10 € y una bufanda de 7 €. Con el dinero que le sobra, compra libretas de 2 € cada una. ¿Cuántos libretas compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Valeria al principio?",
              "opciones": [
                "27 €",
                "35 €",
                "10 €",
                "17 €"
              ],
              "correcta": 0,
              "ayuda": "Lee la primera frase: 'Valeria tiene 27 €'.",
              "resultado": "Dato inicial: 27 €"
            },
            {
              "pregunta": "Primero compra una camiseta (10 €) y una bufanda (7 €). ¿Cuánto gasta en total entre las dos cosas? (10 + 7)",
              "opciones": [
                "10 €",
                "27 €",
                "3 €",
                "17 €"
              ],
              "correcta": 3,
              "ayuda": "Suma los dos precios: 10 + 7 = 17 €.",
              "resultado": "Gasto inicial: 10 € + 7 € = 17 €"
            },
            {
              "pregunta": "Si tenía 27 € y ha gastado 17 €, ¿cuánto dinero le sobra? (27 - 17)",
              "opciones": [
                "17 €",
                "44 €",
                "2 €",
                "10 €"
              ],
              "correcta": 3,
              "ayuda": "Resta lo que se ha gastado (17 €) al dinero que tenía al principio (27 €).",
              "resultado": "27 € - 17 € = 10 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Valeria tiene 17 € y compra libretas de 2 €.",
                "Valeria tiene 10 € y compra libretas de 2 € cada una.",
                "Valeria tiene 27 € y compra libretas de 2 €.",
                "Valeria tiene 10 € y compra 2 libretas."
              ],
              "correcta": 1,
              "ayuda": "Usa el dinero que le ha sobrado (10 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Valeria tiene 10 € y compra libretas de 2 € cada una."
            },
            {
              "pregunta": "Con 10 €, ¿cuántos libretas de 2 € puede comprar? (10 ÷ 2)",
              "opciones": [
                "12 libretas",
                "8 libretas",
                "5 libretas",
                "2 libretas"
              ],
              "correcta": 2,
              "ayuda": "Divide 10 entre 2 (10 ÷ 2 = 5).",
              "resultado": "10 ÷ 2 = 5 libretas compra Valeria"
            }
          ]
        },
        {
          "id": 61,
          "operaciones": 2,
          "enunciado": "Daniela tiene 21 €. Compra un estuche que cuesta 5 €. Con lo que le queda, compra bolígrafos que valen 2 € cada uno. ¿Cuántos bolígrafos compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Daniela al principio?",
              "opciones": [
                "21 €",
                "16 €",
                "5 €",
                "2 €"
              ],
              "correcta": 0,
              "ayuda": "Lee la primera frase del problema: 'Daniela tiene 21 €'.",
              "resultado": "Dato inicial: Daniela tiene 21 €"
            },
            {
              "pregunta": "¿Qué hace Daniela después?",
              "opciones": [
                "Le regala dinero a Diego",
                "Compra un estuche",
                "Pierde su cartera",
                "Encuentra dinero en el suelo"
              ],
              "correcta": 1,
              "ayuda": "Fíjate en la segunda frase: 'Compra un estuche que cuesta 5 €.'.",
              "resultado": "Primera acción: compra un estuche"
            },
            {
              "pregunta": "¿Cuánto cuesta un estuche?",
              "opciones": [
                "5 €",
                "21 €",
                "2 €",
                "16 €"
              ],
              "correcta": 0,
              "ayuda": "El enunciado indica la cantidad de 5 €.",
              "resultado": "Cantidad: 5 €"
            },
            {
              "pregunta": "Si tenía 21 € y gasta o da 5 €, ¿cuánto dinero le queda? (21 - 5)",
              "opciones": [
                "26 €",
                "16 €",
                "5 €",
                "2 €"
              ],
              "correcta": 1,
              "ayuda": "Resta los 5 € al dinero inicial (21 €): 21 - 5 = 16.",
              "resultado": "21 € - 5 € = 16 € le quedan a Daniela"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Daniela tiene 16 € y los gasta en comprar bolígrafos a 2 € cada uno.",
                "Daniela tiene 2 € y compra 16 bolígrafos.",
                "Daniela tiene 21 € y compra bolígrafos de 2 €.",
                "Daniela tiene 5 € y compra 2 bolígrafos."
              ],
              "correcta": 0,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (16 €).",
              "resultado": "Nuevo enunciado: Daniela tiene 16 € y los gasta en comprar bolígrafos a 2 € cada uno."
            },
            {
              "pregunta": "Si tiene 16 € y cada bolígrafo vale 2 €, ¿cuántos bolígrafos compra? (16 ÷ 2)",
              "opciones": [
                "2 bolígrafos",
                "8 bolígrafos",
                "14 bolígrafos",
                "18 bolígrafos"
              ],
              "correcta": 1,
              "ayuda": "Reparte los 16 € en grupos de 2 € (16 ÷ 2 = 8).",
              "resultado": "16 ÷ 2 = 8 bolígrafos compra en total"
            }
          ]
        },
        {
          "id": 62,
          "operaciones": 2,
          "enunciado": "Valeria tiene 22 caramelos. Se le caen 8. Con las que le quedan, los reparte en bolsas de 2 caramelos. ¿Cuántos bolsas hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas caramelos tiene Valeria al principio?",
              "opciones": [
                "8 caramelos",
                "2 caramelos",
                "22 caramelos",
                "14 caramelos"
              ],
              "correcta": 2,
              "ayuda": "Mira el inicio del enunciado: 'Valeria tiene 22 caramelos'.",
              "resultado": "Dato inicial: 22 caramelos"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Guarda todas sus caramelos",
                "Se le caen caramelos",
                "Compra más caramelos",
                "Encuentra caramelos"
              ],
              "correcta": 1,
              "ayuda": "Lee la segunda frase: 'Se le caen 8'.",
              "resultado": "Primera acción: se le caen 8 caramelos"
            },
            {
              "pregunta": "Si tenía 22 caramelos y se le caen 8, ¿cuántas le quedan? (22 - 8)",
              "opciones": [
                "2 caramelos",
                "14 caramelos",
                "8 caramelos",
                "30 caramelos"
              ],
              "correcta": 1,
              "ayuda": "Al quitar 8 de 22, restamos: 22 - 8 = 14.",
              "resultado": "22 - 8 = 14 caramelos le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Valeria tiene 14 caramelos y los reparte en bolsas de 2 caramelos.",
                "Valeria pierde 2 caramelos y le quedan 14.",
                "Valeria tiene 22 caramelos y los reparte en bolsas de 8.",
                "Valeria tiene 8 caramelos y los reparte en bolsas de 2."
              ],
              "correcta": 0,
              "ayuda": "Junta las caramelos que le han quedado (14) con la pregunta final.",
              "resultado": "Nuevo enunciado: Valeria tiene 14 caramelos y los reparte en bolsas de 2 caramelos."
            },
            {
              "pregunta": "¿Cuántos bolsas de 2 puede hacer con 14 caramelos? (14 ÷ 2)",
              "opciones": [
                "2 bolsas",
                "16 bolsas",
                "12 bolsas",
                "7 bolsas"
              ],
              "correcta": 3,
              "ayuda": "Divide 14 entre 2 (14 ÷ 2 = 7).",
              "resultado": "14 ÷ 2 = 7 bolsas hace Valeria"
            }
          ]
        },
        {
          "id": 63,
          "operaciones": 2,
          "enunciado": "David compra 5 paquetes de yogures. En cada una hay 3 yogures. Después se toma 13 yogures. ¿Cuántas yogures le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra David al principio?",
              "opciones": [
                "3 paquetes de yogures con 5 yogures",
                "1 caja con 15 yogures",
                "13 paquetes de yogures con 3 yogures",
                "5 paquetes de yogures con 3 yogures cada una"
              ],
              "correcta": 3,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 5 paquetes de yogures de 3 yogures"
            },
            {
              "pregunta": "¿Cuántas yogures tiene en total al principio? (5 × 3)",
              "opciones": [
                "8 yogures",
                "6 yogures",
                "10 yogures",
                "15 yogures"
              ],
              "correcta": 3,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 5 × 3 = 15.",
              "resultado": "5 × 3 = 15 yogures tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después David?",
              "opciones": [
                "Se toma 13 yogures",
                "Regala 3 yogures",
                "Se toma 5 yogures",
                "Compra 13 cajas más"
              ],
              "correcta": 0,
              "ayuda": "Fíjate en la tercera frase: 'Después se toma 13 yogures'.",
              "resultado": "Siguiente acción: se toma 13 yogures"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "David tiene 5 yogures y se toma 13.",
                "David tiene 15 yogures y se toma 13.",
                "David tiene 8 yogures y se toma 13.",
                "David tiene 15 yogures y compra 13 más."
              ],
              "correcta": 1,
              "ayuda": "Usa el total que calculaste (15) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: David tiene 15 yogures y se toma 13."
            },
            {
              "pregunta": "Si tiene 15 yogures y se toma 13, ¿cuántas le quedan? (15 - 13)",
              "opciones": [
                "13 yogures",
                "14 yogures",
                "28 yogures",
                "2 yogures"
              ],
              "correcta": 3,
              "ayuda": "Resta 13 al total inicial (15): 15 - 13 = 2.",
              "resultado": "15 - 13 = 2 yogures le quedan"
            }
          ]
        },
        {
          "id": 64,
          "operaciones": 3,
          "enunciado": "En un tren viajan 13 pasajeros. En una estación bajan 3 pasajeros. En la siguiente estación suben 5 pasajeros. ¿Cuántos pasajeros hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos pasajeros hay al principio?",
              "opciones": [
                "3 pasajeros",
                "10 pasajeros",
                "5 pasajeros",
                "13 pasajeros"
              ],
              "correcta": 3,
              "ayuda": "Mira el primer dato del problema: 'En un tren viajan 13 pasajeros'.",
              "resultado": "Dato inicial: 13 pasajeros"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "Bajan 3 pasajeros",
                "Bajan 5 pasajeros",
                "No cambia nada",
                "Suben 3 pasajeros"
              ],
              "correcta": 0,
              "ayuda": "Lee la segunda frase: 'En una estación bajan 3 pasajeros'.",
              "resultado": "Primera acción: en una estación bajan 3 pasajeros"
            },
            {
              "pregunta": "Si había 13 pasajeros y se quitan 3, ¿cuántos quedan? (13 - 3)",
              "opciones": [
                "10 pasajeros",
                "16 pasajeros",
                "5 pasajeros",
                "15 pasajeros"
              ],
              "correcta": 0,
              "ayuda": "Resta los 3 a los 13 que había al principio: 13 - 3 = 10.",
              "resultado": "13 - 3 = 10 pasajeros quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En un tren viajan 3 pasajeros y en la siguiente estación suben 5.",
                "En un tren viajan 13 pasajeros y en la siguiente estación suben 5.",
                "En un tren viajan 10 pasajeros y en una estación bajan 5.",
                "En un tren viajan 10 pasajeros y en la siguiente estación suben 5."
              ],
              "correcta": 3,
              "ayuda": "Sustituye toda la primera parte por 'En un tren viajan 10 pasajeros' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En un tren viajan 10 pasajeros y en la siguiente estación suben 5."
            },
            {
              "pregunta": "Si hay 10 pasajeros y se añaden 5, ¿cuántos hay al final? (10 + 5)",
              "opciones": [
                "18 pasajeros",
                "15 pasajeros",
                "5 pasajeros",
                "10 pasajeros"
              ],
              "correcta": 1,
              "ayuda": "Suma los 5 que llegan a los 10 que había: 10 + 5 = 15.",
              "resultado": "10 + 5 = 15 pasajeros hay al final"
            }
          ]
        },
        {
          "id": 65,
          "operaciones": 3,
          "enunciado": "Lucas tiene 24 €. Compra un balón de 9 € y un llavero de 3 €. Con el dinero que le sobra, compra libretas de 4 € cada una. ¿Cuántos libretas compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Lucas al principio?",
              "opciones": [
                "12 €",
                "24 €",
                "23 €",
                "9 €"
              ],
              "correcta": 1,
              "ayuda": "Lee la primera frase: 'Lucas tiene 24 €'.",
              "resultado": "Dato inicial: 24 €"
            },
            {
              "pregunta": "Primero compra un balón (9 €) y un llavero (3 €). ¿Cuánto gasta en total entre las dos cosas? (9 + 3)",
              "opciones": [
                "12 €",
                "7 €",
                "6 €",
                "24 €"
              ],
              "correcta": 0,
              "ayuda": "Suma los dos precios: 9 + 3 = 12 €.",
              "resultado": "Gasto inicial: 9 € + 3 € = 12 €"
            },
            {
              "pregunta": "Si tenía 24 € y ha gastado 12 €, ¿cuánto dinero le sobra? (24 - 12)",
              "opciones": [
                "36 €",
                "13 €",
                "4 €",
                "12 €"
              ],
              "correcta": 3,
              "ayuda": "Resta lo que se ha gastado (12 €) al dinero que tenía al principio (24 €).",
              "resultado": "24 € - 12 € = 12 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Lucas tiene 24 € y compra libretas de 4 €.",
                "Lucas tiene 12 € y compra libretas de 4 €.",
                "Lucas tiene 12 € y compra libretas de 4 € cada una.",
                "Lucas tiene 12 € y compra 4 libretas."
              ],
              "correcta": 2,
              "ayuda": "Usa el dinero que le ha sobrado (12 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Lucas tiene 12 € y compra libretas de 4 € cada una."
            },
            {
              "pregunta": "Con 12 €, ¿cuántos libretas de 4 € puede comprar? (12 ÷ 4)",
              "opciones": [
                "8 libretas",
                "16 libretas",
                "4 libretas",
                "3 libretas"
              ],
              "correcta": 3,
              "ayuda": "Divide 12 entre 4 (12 ÷ 4 = 3).",
              "resultado": "12 ÷ 4 = 3 libretas compra Lucas"
            }
          ]
        },
        {
          "id": 66,
          "operaciones": 2,
          "enunciado": "David tiene 40 €. Le da 8 € a Adrián. Con lo que le queda, compra bolígrafos que valen 4 € cada uno. ¿Cuántos bolígrafos compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene David al principio?",
              "opciones": [
                "4 €",
                "8 €",
                "40 €",
                "32 €"
              ],
              "correcta": 2,
              "ayuda": "Lee la primera frase del problema: 'David tiene 40 €'.",
              "resultado": "Dato inicial: David tiene 40 €"
            },
            {
              "pregunta": "¿Qué hace David después?",
              "opciones": [
                "Encuentra dinero en el suelo",
                "Guarda el dinero en la hucha",
                "Le da dinero a Adrián",
                "Compra un juguete"
              ],
              "correcta": 2,
              "ayuda": "Fíjate en la segunda frase: 'Le da 8 € a Adrián.'.",
              "resultado": "Primera acción: le da dinero a adrián"
            },
            {
              "pregunta": "¿Cuánto dinero le da a Adrián?",
              "opciones": [
                "8 €",
                "32 €",
                "4 €",
                "40 €"
              ],
              "correcta": 0,
              "ayuda": "El enunciado indica la cantidad de 8 €.",
              "resultado": "Cantidad: 8 €"
            },
            {
              "pregunta": "Si tenía 40 € y gasta o da 8 €, ¿cuánto dinero le queda? (40 - 8)",
              "opciones": [
                "4 €",
                "48 €",
                "8 €",
                "32 €"
              ],
              "correcta": 3,
              "ayuda": "Resta los 8 € al dinero inicial (40 €): 40 - 8 = 32.",
              "resultado": "40 € - 8 € = 32 € le quedan a David"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "David tiene 4 € y compra 32 bolígrafos.",
                "David tiene 32 € y los gasta en comprar bolígrafos a 4 € cada uno.",
                "David tiene 40 € y compra bolígrafos de 4 €.",
                "David tiene 8 € y compra 4 bolígrafos."
              ],
              "correcta": 1,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (32 €).",
              "resultado": "Nuevo enunciado: David tiene 32 € y los gasta en comprar bolígrafos a 4 € cada uno."
            },
            {
              "pregunta": "Si tiene 32 € y cada bolígrafo vale 4 €, ¿cuántos bolígrafos compra? (32 ÷ 4)",
              "opciones": [
                "8 bolígrafos",
                "4 bolígrafos",
                "28 bolígrafos",
                "36 bolígrafos"
              ],
              "correcta": 0,
              "ayuda": "Reparte los 32 € en grupos de 4 € (32 ÷ 4 = 8).",
              "resultado": "32 ÷ 4 = 8 bolígrafos compra en total"
            }
          ]
        },
        {
          "id": 67,
          "operaciones": 2,
          "enunciado": "Laura tiene 14 canicas. Se le caen 4. Con las que le quedan, hace grupos de 2 canicas. ¿Cuántos grupos hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas canicas tiene Laura al principio?",
              "opciones": [
                "10 canicas",
                "2 canicas",
                "14 canicas",
                "4 canicas"
              ],
              "correcta": 2,
              "ayuda": "Mira el inicio del enunciado: 'Laura tiene 14 canicas'.",
              "resultado": "Dato inicial: 14 canicas"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Se le caen canicas",
                "Encuentra canicas",
                "Compra más canicas",
                "Guarda todas sus canicas"
              ],
              "correcta": 0,
              "ayuda": "Lee la segunda frase: 'Se le caen 4'.",
              "resultado": "Primera acción: se le caen 4 canicas"
            },
            {
              "pregunta": "Si tenía 14 canicas y se le caen 4, ¿cuántas le quedan? (14 - 4)",
              "opciones": [
                "2 canicas",
                "10 canicas",
                "4 canicas",
                "18 canicas"
              ],
              "correcta": 1,
              "ayuda": "Al quitar 4 de 14, restamos: 14 - 4 = 10.",
              "resultado": "14 - 4 = 10 canicas le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Laura tiene 10 canicas y hace grupos de 2 canicas.",
                "Laura tiene 4 canicas y hace grupos de 2.",
                "Laura tiene 14 canicas y hace grupos de 4.",
                "Laura pierde 2 canicas y le quedan 10."
              ],
              "correcta": 0,
              "ayuda": "Junta las canicas que le han quedado (10) con la pregunta final.",
              "resultado": "Nuevo enunciado: Laura tiene 10 canicas y hace grupos de 2 canicas."
            },
            {
              "pregunta": "¿Cuántos grupos de 2 puede hacer con 10 canicas? (10 ÷ 2)",
              "opciones": [
                "8 grupos",
                "5 grupos",
                "2 grupos",
                "12 grupos"
              ],
              "correcta": 1,
              "ayuda": "Divide 10 entre 2 (10 ÷ 2 = 5).",
              "resultado": "10 ÷ 2 = 5 grupos hace Laura"
            }
          ]
        },
        {
          "id": 68,
          "operaciones": 2,
          "enunciado": "Javier compra 2 cajas de lápices. En cada una hay 6 lápices. Después regala 5 lápices. ¿Cuántas lápices le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Javier al principio?",
              "opciones": [
                "6 cajas de lápices con 2 lápices",
                "2 cajas de lápices con 6 lápices cada una",
                "1 caja con 12 lápices",
                "5 cajas de lápices con 6 lápices"
              ],
              "correcta": 1,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 2 cajas de lápices de 6 lápices"
            },
            {
              "pregunta": "¿Cuántas lápices tiene en total al principio? (2 × 6)",
              "opciones": [
                "12 lápices",
                "8 lápices",
                "9 lápices",
                "4 lápices"
              ],
              "correcta": 0,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 2 × 6 = 12.",
              "resultado": "2 × 6 = 12 lápices tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Javier?",
              "opciones": [
                "Regala 5 lápices",
                "Regala 2 lápices",
                "Regala 6 lápices",
                "Compra 5 cajas más"
              ],
              "correcta": 0,
              "ayuda": "Fíjate en la tercera frase: 'Después regala 5 lápices'.",
              "resultado": "Siguiente acción: regala 5 lápices"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Javier tiene 12 lápices y compra 5 más.",
                "Javier tiene 8 lápices y regala 5.",
                "Javier tiene 2 lápices y regala 5.",
                "Javier tiene 12 lápices y regala 5."
              ],
              "correcta": 3,
              "ayuda": "Usa el total que calculaste (12) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Javier tiene 12 lápices y regala 5."
            },
            {
              "pregunta": "Si tiene 12 lápices y regala 5, ¿cuántas le quedan? (12 - 5)",
              "opciones": [
                "5 lápices",
                "17 lápices",
                "11 lápices",
                "7 lápices"
              ],
              "correcta": 3,
              "ayuda": "Resta 5 al total inicial (12): 12 - 5 = 7.",
              "resultado": "12 - 5 = 7 lápices le quedan"
            }
          ]
        },
        {
          "id": 69,
          "operaciones": 3,
          "enunciado": "En una tienda hay 16 clientes. Se marchan 11 clientes. Llegan 3 clientes. ¿Cuántos clientes hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos clientes hay al principio?",
              "opciones": [
                "5 clientes",
                "11 clientes",
                "3 clientes",
                "16 clientes"
              ],
              "correcta": 3,
              "ayuda": "Mira el primer dato del problema: 'En una tienda hay 16 clientes'.",
              "resultado": "Dato inicial: 16 clientes"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "Marchan 3 clientes",
                "No cambia nada",
                "Marchan 11 clientes",
                "Llegan 11 clientes"
              ],
              "correcta": 2,
              "ayuda": "Lee la segunda frase: 'Se marchan 11 clientes'.",
              "resultado": "Primera acción: se marchan 11 clientes"
            },
            {
              "pregunta": "Si había 16 clientes y se quitan 11, ¿cuántos quedan? (16 - 11)",
              "opciones": [
                "5 clientes",
                "27 clientes",
                "3 clientes",
                "8 clientes"
              ],
              "correcta": 0,
              "ayuda": "Resta los 11 a los 16 que había al principio: 16 - 11 = 5.",
              "resultado": "16 - 11 = 5 clientes quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En una tienda hay 5 clientes y llegan 3.",
                "En una tienda hay 16 clientes y llegan 3.",
                "En una tienda hay 5 clientes y se marchan 3.",
                "En una tienda hay 11 clientes y llegan 3."
              ],
              "correcta": 0,
              "ayuda": "Sustituye toda la primera parte por 'En una tienda hay 5 clientes' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En una tienda hay 5 clientes y llegan 3."
            },
            {
              "pregunta": "Si hay 5 clientes y se añaden 3, ¿cuántos hay al final? (5 + 3)",
              "opciones": [
                "5 clientes",
                "2 clientes",
                "8 clientes",
                "19 clientes"
              ],
              "correcta": 2,
              "ayuda": "Suma los 3 que llegan a los 5 que había: 5 + 3 = 8.",
              "resultado": "5 + 3 = 8 clientes hay al final"
            }
          ]
        },
        {
          "id": 70,
          "operaciones": 3,
          "enunciado": "Aitana tiene 32 €. Compra un juego de 11 € y un estuche de 5 €. Con el dinero que le sobra, compra rotuladores de 4 € cada uno. ¿Cuántos rotuladores compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Aitana al principio?",
              "opciones": [
                "32 €",
                "16 €",
                "11 €",
                "35 €"
              ],
              "correcta": 0,
              "ayuda": "Lee la primera frase: 'Aitana tiene 32 €'.",
              "resultado": "Dato inicial: 32 €"
            },
            {
              "pregunta": "Primero compra un juego (11 €) y un estuche (5 €). ¿Cuánto gasta en total entre las dos cosas? (11 + 5)",
              "opciones": [
                "32 €",
                "21 €",
                "16 €",
                "6 €"
              ],
              "correcta": 2,
              "ayuda": "Suma los dos precios: 11 + 5 = 16 €.",
              "resultado": "Gasto inicial: 11 € + 5 € = 16 €"
            },
            {
              "pregunta": "Si tenía 32 € y ha gastado 16 €, ¿cuánto dinero le sobra? (32 - 16)",
              "opciones": [
                "16 €",
                "4 €",
                "48 €",
                "12 €"
              ],
              "correcta": 0,
              "ayuda": "Resta lo que se ha gastado (16 €) al dinero que tenía al principio (32 €).",
              "resultado": "32 € - 16 € = 16 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Aitana tiene 16 € y compra 4 rotuladores.",
                "Aitana tiene 32 € y compra rotuladores de 4 €.",
                "Aitana tiene 16 € y compra rotuladores de 4 €.",
                "Aitana tiene 16 € y compra rotuladores de 4 € cada uno."
              ],
              "correcta": 3,
              "ayuda": "Usa el dinero que le ha sobrado (16 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Aitana tiene 16 € y compra rotuladores de 4 € cada uno."
            },
            {
              "pregunta": "Con 16 €, ¿cuántos rotuladores de 4 € puede comprar? (16 ÷ 4)",
              "opciones": [
                "12 rotuladores",
                "20 rotuladores",
                "4 rotuladores",
                "14 rotuladores"
              ],
              "correcta": 2,
              "ayuda": "Divide 16 entre 4 (16 ÷ 4 = 4).",
              "resultado": "16 ÷ 4 = 4 rotuladores compra Aitana"
            }
          ]
        },
        {
          "id": 71,
          "operaciones": 2,
          "enunciado": "Julia tiene 25 €. Le da 10 € a Hugo. Con lo que le queda, compra lápices que valen 5 € cada uno. ¿Cuántos lápices compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Julia al principio?",
              "opciones": [
                "5 €",
                "25 €",
                "15 €",
                "10 €"
              ],
              "correcta": 1,
              "ayuda": "Lee la primera frase del problema: 'Julia tiene 25 €'.",
              "resultado": "Dato inicial: Julia tiene 25 €"
            },
            {
              "pregunta": "¿Qué hace Julia después?",
              "opciones": [
                "Encuentra dinero en el suelo",
                "Guarda el dinero en la hucha",
                "Compra un juguete",
                "Le da dinero a Hugo"
              ],
              "correcta": 3,
              "ayuda": "Fíjate en la segunda frase: 'Le da 10 € a Hugo.'.",
              "resultado": "Primera acción: le da dinero a hugo"
            },
            {
              "pregunta": "¿Cuánto dinero le da a Hugo?",
              "opciones": [
                "15 €",
                "10 €",
                "5 €",
                "25 €"
              ],
              "correcta": 1,
              "ayuda": "El enunciado indica la cantidad de 10 €.",
              "resultado": "Cantidad: 10 €"
            },
            {
              "pregunta": "Si tenía 25 € y gasta o da 10 €, ¿cuánto dinero le queda? (25 - 10)",
              "opciones": [
                "15 €",
                "5 €",
                "10 €",
                "35 €"
              ],
              "correcta": 0,
              "ayuda": "Resta los 10 € al dinero inicial (25 €): 25 - 10 = 15.",
              "resultado": "25 € - 10 € = 15 € le quedan a Julia"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Julia tiene 5 € y compra 15 lápices.",
                "Julia tiene 15 € y los gasta en comprar lápices a 5 € cada uno.",
                "Julia tiene 10 € y compra 5 lápices.",
                "Julia tiene 25 € y compra lápices de 5 €."
              ],
              "correcta": 1,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (15 €).",
              "resultado": "Nuevo enunciado: Julia tiene 15 € y los gasta en comprar lápices a 5 € cada uno."
            },
            {
              "pregunta": "Si tiene 15 € y cada lápiz vale 5 €, ¿cuántos lápices compra? (15 ÷ 5)",
              "opciones": [
                "3 lápices",
                "20 lápices",
                "5 lápices",
                "10 lápices"
              ],
              "correcta": 0,
              "ayuda": "Reparte los 15 € en grupos de 5 € (15 ÷ 5 = 3).",
              "resultado": "15 ÷ 5 = 3 lápices compra en total"
            }
          ]
        },
        {
          "id": 72,
          "operaciones": 2,
          "enunciado": "Jimena tiene 29 rotuladores. Pierde 4. Con las que le quedan, los mete en botes de 5 rotuladores. ¿Cuántos botes hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas rotuladores tiene Jimena al principio?",
              "opciones": [
                "25 rotuladores",
                "4 rotuladores",
                "29 rotuladores",
                "5 rotuladores"
              ],
              "correcta": 2,
              "ayuda": "Mira el inicio del enunciado: 'Jimena tiene 29 rotuladores'.",
              "resultado": "Dato inicial: 29 rotuladores"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Pierde rotuladores",
                "Encuentra rotuladores",
                "Guarda todas sus rotuladores",
                "Compra más rotuladores"
              ],
              "correcta": 0,
              "ayuda": "Lee la segunda frase: 'Pierde 4'.",
              "resultado": "Primera acción: pierde 4 rotuladores"
            },
            {
              "pregunta": "Si tenía 29 rotuladores y pierde 4, ¿cuántas le quedan? (29 - 4)",
              "opciones": [
                "5 rotuladores",
                "33 rotuladores",
                "25 rotuladores",
                "4 rotuladores"
              ],
              "correcta": 2,
              "ayuda": "Al quitar 4 de 29, restamos: 29 - 4 = 25.",
              "resultado": "29 - 4 = 25 rotuladores le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Jimena tiene 25 rotuladores y los mete en botes de 5 rotuladores.",
                "Jimena pierde 5 rotuladores y le quedan 25.",
                "Jimena tiene 29 rotuladores y los mete en botes de 4.",
                "Jimena tiene 4 rotuladores y los mete en botes de 5."
              ],
              "correcta": 0,
              "ayuda": "Junta las rotuladores que le han quedado (25) con la pregunta final.",
              "resultado": "Nuevo enunciado: Jimena tiene 25 rotuladores y los mete en botes de 5 rotuladores."
            },
            {
              "pregunta": "¿Cuántos botes de 5 puede hacer con 25 rotuladores? (25 ÷ 5)",
              "opciones": [
                "30 botes",
                "20 botes",
                "8 botes",
                "5 botes"
              ],
              "correcta": 3,
              "ayuda": "Divide 25 entre 5 (25 ÷ 5 = 5).",
              "resultado": "25 ÷ 5 = 5 botes hace Jimena"
            }
          ]
        },
        {
          "id": 73,
          "operaciones": 2,
          "enunciado": "Álvaro compra 6 cajas de galletas. En cada una hay 3 galletas. Después se come 10 galletas. ¿Cuántas galletas le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Álvaro al principio?",
              "opciones": [
                "10 cajas de galletas con 3 galletas",
                "6 cajas de galletas con 3 galletas cada una",
                "3 cajas de galletas con 6 galletas",
                "1 caja con 18 galletas"
              ],
              "correcta": 1,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 6 cajas de galletas de 3 galletas"
            },
            {
              "pregunta": "¿Cuántas galletas tiene en total al principio? (6 × 3)",
              "opciones": [
                "12 galletas",
                "9 galletas",
                "6 galletas",
                "18 galletas"
              ],
              "correcta": 3,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 6 × 3 = 18.",
              "resultado": "6 × 3 = 18 galletas tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Álvaro?",
              "opciones": [
                "Compra 10 cajas más",
                "Regala 3 galletas",
                "Se come 10 galletas",
                "Se come 6 galletas"
              ],
              "correcta": 2,
              "ayuda": "Fíjate en la tercera frase: 'Después se come 10 galletas'.",
              "resultado": "Siguiente acción: se come 10 galletas"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Álvaro tiene 6 galletas y se come 10.",
                "Álvaro tiene 9 galletas y se come 10.",
                "Álvaro tiene 18 galletas y compra 10 más.",
                "Álvaro tiene 18 galletas y se come 10."
              ],
              "correcta": 3,
              "ayuda": "Usa el total que calculaste (18) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Álvaro tiene 18 galletas y se come 10."
            },
            {
              "pregunta": "Si tiene 18 galletas y se come 10, ¿cuántas le quedan? (18 - 10)",
              "opciones": [
                "17 galletas",
                "28 galletas",
                "8 galletas",
                "10 galletas"
              ],
              "correcta": 2,
              "ayuda": "Resta 10 al total inicial (18): 18 - 10 = 8.",
              "resultado": "18 - 10 = 8 galletas le quedan"
            }
          ]
        },
        {
          "id": 74,
          "operaciones": 3,
          "enunciado": "En un autobús van 13 personas. En la primera parada bajan 6 personas. En la segunda parada suben 2 personas. ¿Cuántos personas hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos personas hay al principio?",
              "opciones": [
                "6 personas",
                "7 personas",
                "2 personas",
                "13 personas"
              ],
              "correcta": 3,
              "ayuda": "Mira el primer dato del problema: 'En un autobús van 13 personas'.",
              "resultado": "Dato inicial: 13 personas"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "No cambia nada",
                "Bajan 2 personas",
                "Bajan 6 personas",
                "Suben 6 personas"
              ],
              "correcta": 2,
              "ayuda": "Lee la segunda frase: 'En la primera parada bajan 6 personas'.",
              "resultado": "Primera acción: en la primera parada bajan 6 personas"
            },
            {
              "pregunta": "Si había 13 personas y se quitan 6, ¿cuántos quedan? (13 - 6)",
              "opciones": [
                "9 personas",
                "2 personas",
                "19 personas",
                "7 personas"
              ],
              "correcta": 3,
              "ayuda": "Resta los 6 a los 13 que había al principio: 13 - 6 = 7.",
              "resultado": "13 - 6 = 7 personas quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En un autobús van 6 personas y en la segunda parada suben 2.",
                "En un autobús van 13 personas y en la segunda parada suben 2.",
                "En un autobús van 7 personas y en la primera parada bajan 2.",
                "En un autobús van 7 personas y en la segunda parada suben 2."
              ],
              "correcta": 3,
              "ayuda": "Sustituye toda la primera parte por 'En un autobús van 7 personas' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En un autobús van 7 personas y en la segunda parada suben 2."
            },
            {
              "pregunta": "Si hay 7 personas y se añaden 2, ¿cuántos hay al final? (7 + 2)",
              "opciones": [
                "15 personas",
                "7 personas",
                "5 personas",
                "9 personas"
              ],
              "correcta": 3,
              "ayuda": "Suma los 2 que llegan a los 7 que había: 7 + 2 = 9.",
              "resultado": "7 + 2 = 9 personas hay al final"
            }
          ]
        },
        {
          "id": 75,
          "operaciones": 3,
          "enunciado": "Álvaro tiene 25 €. Compra un balón de 9 € y una bufanda de 7 €. Con el dinero que le sobra, compra cuentos de 3 € cada uno. ¿Cuántos cuentos compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Álvaro al principio?",
              "opciones": [
                "16 €",
                "9 €",
                "25 €",
                "23 €"
              ],
              "correcta": 2,
              "ayuda": "Lee la primera frase: 'Álvaro tiene 25 €'.",
              "resultado": "Dato inicial: 25 €"
            },
            {
              "pregunta": "Primero compra un balón (9 €) y una bufanda (7 €). ¿Cuánto gasta en total entre las dos cosas? (9 + 7)",
              "opciones": [
                "2 €",
                "16 €",
                "25 €",
                "9 €"
              ],
              "correcta": 1,
              "ayuda": "Suma los dos precios: 9 + 7 = 16 €.",
              "resultado": "Gasto inicial: 9 € + 7 € = 16 €"
            },
            {
              "pregunta": "Si tenía 25 € y ha gastado 16 €, ¿cuánto dinero le sobra? (25 - 16)",
              "opciones": [
                "3 €",
                "9 €",
                "16 €",
                "41 €"
              ],
              "correcta": 1,
              "ayuda": "Resta lo que se ha gastado (16 €) al dinero que tenía al principio (25 €).",
              "resultado": "25 € - 16 € = 9 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Álvaro tiene 25 € y compra cuentos de 3 €.",
                "Álvaro tiene 9 € y compra 3 cuentos.",
                "Álvaro tiene 9 € y compra cuentos de 3 € cada uno.",
                "Álvaro tiene 16 € y compra cuentos de 3 €."
              ],
              "correcta": 2,
              "ayuda": "Usa el dinero que le ha sobrado (9 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Álvaro tiene 9 € y compra cuentos de 3 € cada uno."
            },
            {
              "pregunta": "Con 9 €, ¿cuántos cuentos de 3 € puede comprar? (9 ÷ 3)",
              "opciones": [
                "3 cuentos",
                "6 cuentos",
                "9 cuentos",
                "12 cuentos"
              ],
              "correcta": 0,
              "ayuda": "Divide 9 entre 3 (9 ÷ 3 = 3).",
              "resultado": "9 ÷ 3 = 3 cuentos compra Álvaro"
            }
          ]
        },
        {
          "id": 76,
          "operaciones": 2,
          "enunciado": "Nora tiene 16 €. Compra una gorra que cuesta 12 €. Con lo que le queda, compra helados que valen 2 € cada uno. ¿Cuántos helados compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Nora al principio?",
              "opciones": [
                "2 €",
                "4 €",
                "12 €",
                "16 €"
              ],
              "correcta": 3,
              "ayuda": "Lee la primera frase del problema: 'Nora tiene 16 €'.",
              "resultado": "Dato inicial: Nora tiene 16 €"
            },
            {
              "pregunta": "¿Qué hace Nora después?",
              "opciones": [
                "Le regala dinero a Iván",
                "Pierde su cartera",
                "Encuentra dinero en el suelo",
                "Compra una gorra"
              ],
              "correcta": 3,
              "ayuda": "Fíjate en la segunda frase: 'Compra una gorra que cuesta 12 €.'.",
              "resultado": "Primera acción: compra una gorra"
            },
            {
              "pregunta": "¿Cuánto cuesta una gorra?",
              "opciones": [
                "4 €",
                "2 €",
                "12 €",
                "16 €"
              ],
              "correcta": 2,
              "ayuda": "El enunciado indica la cantidad de 12 €.",
              "resultado": "Cantidad: 12 €"
            },
            {
              "pregunta": "Si tenía 16 € y gasta o da 12 €, ¿cuánto dinero le queda? (16 - 12)",
              "opciones": [
                "12 €",
                "4 €",
                "2 €",
                "28 €"
              ],
              "correcta": 1,
              "ayuda": "Resta los 12 € al dinero inicial (16 €): 16 - 12 = 4.",
              "resultado": "16 € - 12 € = 4 € le quedan a Nora"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Nora tiene 4 € y los gasta en comprar helados a 2 € cada uno.",
                "Nora tiene 12 € y compra 2 helados.",
                "Nora tiene 2 € y compra 4 helados.",
                "Nora tiene 16 € y compra helados de 2 €."
              ],
              "correcta": 0,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (4 €).",
              "resultado": "Nuevo enunciado: Nora tiene 4 € y los gasta en comprar helados a 2 € cada uno."
            },
            {
              "pregunta": "Si tiene 4 € y cada helado vale 2 €, ¿cuántos helados compra? (4 ÷ 2)",
              "opciones": [
                "5 helados",
                "1 helados",
                "6 helados",
                "2 helados"
              ],
              "correcta": 3,
              "ayuda": "Reparte los 4 € en grupos de 2 € (4 ÷ 2 = 2).",
              "resultado": "4 ÷ 2 = 2 helados compra en total"
            }
          ]
        },
        {
          "id": 77,
          "operaciones": 2,
          "enunciado": "Carmen tiene 13 caramelos. Regala 7. Con las que le quedan, los reparte en bolsas de 3 caramelos. ¿Cuántos bolsas hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas caramelos tiene Carmen al principio?",
              "opciones": [
                "13 caramelos",
                "3 caramelos",
                "6 caramelos",
                "7 caramelos"
              ],
              "correcta": 0,
              "ayuda": "Mira el inicio del enunciado: 'Carmen tiene 13 caramelos'.",
              "resultado": "Dato inicial: 13 caramelos"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Compra más caramelos",
                "Regala caramelos",
                "Guarda todas sus caramelos",
                "Encuentra caramelos"
              ],
              "correcta": 1,
              "ayuda": "Lee la segunda frase: 'Regala 7'.",
              "resultado": "Primera acción: regala 7 caramelos"
            },
            {
              "pregunta": "Si tenía 13 caramelos y regala 7, ¿cuántas le quedan? (13 - 7)",
              "opciones": [
                "6 caramelos",
                "7 caramelos",
                "3 caramelos",
                "20 caramelos"
              ],
              "correcta": 0,
              "ayuda": "Al quitar 7 de 13, restamos: 13 - 7 = 6.",
              "resultado": "13 - 7 = 6 caramelos le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Carmen pierde 3 caramelos y le quedan 6.",
                "Carmen tiene 7 caramelos y los reparte en bolsas de 3.",
                "Carmen tiene 6 caramelos y los reparte en bolsas de 3 caramelos.",
                "Carmen tiene 13 caramelos y los reparte en bolsas de 7."
              ],
              "correcta": 2,
              "ayuda": "Junta las caramelos que le han quedado (6) con la pregunta final.",
              "resultado": "Nuevo enunciado: Carmen tiene 6 caramelos y los reparte en bolsas de 3 caramelos."
            },
            {
              "pregunta": "¿Cuántos bolsas de 3 puede hacer con 6 caramelos? (6 ÷ 3)",
              "opciones": [
                "9 bolsas",
                "3 bolsas",
                "4 bolsas",
                "2 bolsas"
              ],
              "correcta": 3,
              "ayuda": "Divide 6 entre 3 (6 ÷ 3 = 2).",
              "resultado": "6 ÷ 3 = 2 bolsas hace Carmen"
            }
          ]
        },
        {
          "id": 78,
          "operaciones": 2,
          "enunciado": "Carmen compra 5 paquetes de cromos. En cada una hay 5 cromos. Después cambia 12 cromos. ¿Cuántas cromos le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Carmen al principio?",
              "opciones": [
                "12 paquetes de cromos con 5 cromos",
                "1 caja con 25 cromos",
                "5 paquetes de cromos con 5 cromos",
                "5 paquetes de cromos con 5 cromos cada una"
              ],
              "correcta": 3,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 5 paquetes de cromos de 5 cromos"
            },
            {
              "pregunta": "¿Cuántas cromos tiene en total al principio? (5 × 5)",
              "opciones": [
                "25 cromos",
                "23 cromos",
                "10 cromos",
                "24 cromos"
              ],
              "correcta": 0,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 5 × 5 = 25.",
              "resultado": "5 × 5 = 25 cromos tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Carmen?",
              "opciones": [
                "Regala 5 cromos",
                "Cambia 12 cromos",
                "Compra 12 cajas más",
                "Cambia 5 cromos"
              ],
              "correcta": 1,
              "ayuda": "Fíjate en la tercera frase: 'Después cambia 12 cromos'.",
              "resultado": "Siguiente acción: cambia 12 cromos"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Carmen tiene 10 cromos y cambia 12.",
                "Carmen tiene 25 cromos y compra 12 más.",
                "Carmen tiene 25 cromos y cambia 12.",
                "Carmen tiene 5 cromos y cambia 12."
              ],
              "correcta": 2,
              "ayuda": "Usa el total que calculaste (25) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Carmen tiene 25 cromos y cambia 12."
            },
            {
              "pregunta": "Si tiene 25 cromos y cambia 12, ¿cuántas le quedan? (25 - 12)",
              "opciones": [
                "37 cromos",
                "12 cromos",
                "24 cromos",
                "13 cromos"
              ],
              "correcta": 3,
              "ayuda": "Resta 12 al total inicial (25): 25 - 12 = 13.",
              "resultado": "25 - 12 = 13 cromos le quedan"
            }
          ]
        },
        {
          "id": 79,
          "operaciones": 3,
          "enunciado": "En un parque juegan 22 perros. Se van 5 perros. Llegan 6 perros. ¿Cuántos perros hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos perros hay al principio?",
              "opciones": [
                "22 perros",
                "5 perros",
                "6 perros",
                "17 perros"
              ],
              "correcta": 0,
              "ayuda": "Mira el primer dato del problema: 'En un parque juegan 22 perros'.",
              "resultado": "Dato inicial: 22 perros"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "Llegan 5 perros",
                "Van 5 perros",
                "Van 6 perros",
                "No cambia nada"
              ],
              "correcta": 1,
              "ayuda": "Lee la segunda frase: 'Se van 5 perros'.",
              "resultado": "Primera acción: se van 5 perros"
            },
            {
              "pregunta": "Si había 22 perros y se quitan 5, ¿cuántos quedan? (22 - 5)",
              "opciones": [
                "27 perros",
                "6 perros",
                "23 perros",
                "17 perros"
              ],
              "correcta": 3,
              "ayuda": "Resta los 5 a los 22 que había al principio: 22 - 5 = 17.",
              "resultado": "22 - 5 = 17 perros quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En un parque juegan 17 perros y se van 6.",
                "En un parque juegan 22 perros y llegan 6.",
                "En un parque juegan 5 perros y llegan 6.",
                "En un parque juegan 17 perros y llegan 6."
              ],
              "correcta": 3,
              "ayuda": "Sustituye toda la primera parte por 'En un parque juegan 17 perros' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En un parque juegan 17 perros y llegan 6."
            },
            {
              "pregunta": "Si hay 17 perros y se añaden 6, ¿cuántos hay al final? (17 + 6)",
              "opciones": [
                "17 perros",
                "28 perros",
                "11 perros",
                "23 perros"
              ],
              "correcta": 3,
              "ayuda": "Suma los 6 que llegan a los 17 que había: 17 + 6 = 23.",
              "resultado": "17 + 6 = 23 perros hay al final"
            }
          ]
        },
        {
          "id": 80,
          "operaciones": 3,
          "enunciado": "Carla tiene 26 €. Compra un juego de 11 € y un llavero de 3 €. Con el dinero que le sobra, compra sobres de 3 € cada uno. ¿Cuántos sobres compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Carla al principio?",
              "opciones": [
                "14 €",
                "12 €",
                "11 €",
                "26 €"
              ],
              "correcta": 3,
              "ayuda": "Lee la primera frase: 'Carla tiene 26 €'.",
              "resultado": "Dato inicial: 26 €"
            },
            {
              "pregunta": "Primero compra un juego (11 €) y un llavero (3 €). ¿Cuánto gasta en total entre las dos cosas? (11 + 3)",
              "opciones": [
                "12 €",
                "26 €",
                "8 €",
                "14 €"
              ],
              "correcta": 3,
              "ayuda": "Suma los dos precios: 11 + 3 = 14 €.",
              "resultado": "Gasto inicial: 11 € + 3 € = 14 €"
            },
            {
              "pregunta": "Si tenía 26 € y ha gastado 14 €, ¿cuánto dinero le sobra? (26 - 14)",
              "opciones": [
                "14 €",
                "40 €",
                "3 €",
                "12 €"
              ],
              "correcta": 3,
              "ayuda": "Resta lo que se ha gastado (14 €) al dinero que tenía al principio (26 €).",
              "resultado": "26 € - 14 € = 12 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Carla tiene 12 € y compra 3 sobres.",
                "Carla tiene 12 € y compra sobres de 3 € cada uno.",
                "Carla tiene 14 € y compra sobres de 3 €.",
                "Carla tiene 26 € y compra sobres de 3 €."
              ],
              "correcta": 1,
              "ayuda": "Usa el dinero que le ha sobrado (12 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Carla tiene 12 € y compra sobres de 3 € cada uno."
            },
            {
              "pregunta": "Con 12 €, ¿cuántos sobres de 3 € puede comprar? (12 ÷ 3)",
              "opciones": [
                "4 sobres",
                "9 sobres",
                "3 sobres",
                "15 sobres"
              ],
              "correcta": 0,
              "ayuda": "Divide 12 entre 3 (12 ÷ 3 = 4).",
              "resultado": "12 ÷ 3 = 4 sobres compra Carla"
            }
          ]
        },
        {
          "id": 81,
          "operaciones": 2,
          "enunciado": "Marta tiene 18 €. Le da 12 € a Alba. Con lo que le queda, compra helados que valen 3 € cada uno. ¿Cuántos helados compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Marta al principio?",
              "opciones": [
                "3 €",
                "18 €",
                "12 €",
                "6 €"
              ],
              "correcta": 1,
              "ayuda": "Lee la primera frase del problema: 'Marta tiene 18 €'.",
              "resultado": "Dato inicial: Marta tiene 18 €"
            },
            {
              "pregunta": "¿Qué hace Marta después?",
              "opciones": [
                "Le da dinero a Alba",
                "Encuentra dinero en el suelo",
                "Compra un juguete",
                "Guarda el dinero en la hucha"
              ],
              "correcta": 0,
              "ayuda": "Fíjate en la segunda frase: 'Le da 12 € a Alba.'.",
              "resultado": "Primera acción: le da dinero a alba"
            },
            {
              "pregunta": "¿Cuánto dinero le da a Alba?",
              "opciones": [
                "6 €",
                "18 €",
                "3 €",
                "12 €"
              ],
              "correcta": 3,
              "ayuda": "El enunciado indica la cantidad de 12 €.",
              "resultado": "Cantidad: 12 €"
            },
            {
              "pregunta": "Si tenía 18 € y gasta o da 12 €, ¿cuánto dinero le queda? (18 - 12)",
              "opciones": [
                "6 €",
                "3 €",
                "12 €",
                "30 €"
              ],
              "correcta": 0,
              "ayuda": "Resta los 12 € al dinero inicial (18 €): 18 - 12 = 6.",
              "resultado": "18 € - 12 € = 6 € le quedan a Marta"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Marta tiene 6 € y los gasta en comprar helados a 3 € cada uno.",
                "Marta tiene 12 € y compra 3 helados.",
                "Marta tiene 3 € y compra 6 helados.",
                "Marta tiene 18 € y compra helados de 3 €."
              ],
              "correcta": 0,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (6 €).",
              "resultado": "Nuevo enunciado: Marta tiene 6 € y los gasta en comprar helados a 3 € cada uno."
            },
            {
              "pregunta": "Si tiene 6 € y cada helado vale 3 €, ¿cuántos helados compra? (6 ÷ 3)",
              "opciones": [
                "4 helados",
                "2 helados",
                "9 helados",
                "3 helados"
              ],
              "correcta": 1,
              "ayuda": "Reparte los 6 € en grupos de 3 € (6 ÷ 3 = 2).",
              "resultado": "6 ÷ 3 = 2 helados compra en total"
            }
          ]
        },
        {
          "id": 82,
          "operaciones": 2,
          "enunciado": "Valeria tiene 16 flores. Pierde 4. Con las que le quedan, hace ramos de 2 flores. ¿Cuántos ramos hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas flores tiene Valeria al principio?",
              "opciones": [
                "16 flores",
                "2 flores",
                "12 flores",
                "4 flores"
              ],
              "correcta": 0,
              "ayuda": "Mira el inicio del enunciado: 'Valeria tiene 16 flores'.",
              "resultado": "Dato inicial: 16 flores"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Encuentra flores",
                "Pierde flores",
                "Guarda todas sus flores",
                "Compra más flores"
              ],
              "correcta": 1,
              "ayuda": "Lee la segunda frase: 'Pierde 4'.",
              "resultado": "Primera acción: pierde 4 flores"
            },
            {
              "pregunta": "Si tenía 16 flores y pierde 4, ¿cuántas le quedan? (16 - 4)",
              "opciones": [
                "20 flores",
                "4 flores",
                "2 flores",
                "12 flores"
              ],
              "correcta": 3,
              "ayuda": "Al quitar 4 de 16, restamos: 16 - 4 = 12.",
              "resultado": "16 - 4 = 12 flores le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Valeria tiene 4 flores y hace ramos de 2.",
                "Valeria pierde 2 flores y le quedan 12.",
                "Valeria tiene 12 flores y hace ramos de 2 flores.",
                "Valeria tiene 16 flores y hace ramos de 4."
              ],
              "correcta": 2,
              "ayuda": "Junta las flores que le han quedado (12) con la pregunta final.",
              "resultado": "Nuevo enunciado: Valeria tiene 12 flores y hace ramos de 2 flores."
            },
            {
              "pregunta": "¿Cuántos ramos de 2 puede hacer con 12 flores? (12 ÷ 2)",
              "opciones": [
                "14 ramos",
                "6 ramos",
                "10 ramos",
                "2 ramos"
              ],
              "correcta": 1,
              "ayuda": "Divide 12 entre 2 (12 ÷ 2 = 6).",
              "resultado": "12 ÷ 2 = 6 ramos hace Valeria"
            }
          ]
        },
        {
          "id": 83,
          "operaciones": 2,
          "enunciado": "Vera compra 2 bandejas de pasteles. En cada una hay 5 pasteles. Después vende 6 pasteles. ¿Cuántas pasteles le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Vera al principio?",
              "opciones": [
                "6 bandejas de pasteles con 5 pasteles",
                "2 bandejas de pasteles con 5 pasteles cada una",
                "5 bandejas de pasteles con 2 pasteles",
                "1 caja con 10 pasteles"
              ],
              "correcta": 1,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 2 bandejas de pasteles de 5 pasteles"
            },
            {
              "pregunta": "¿Cuántas pasteles tiene en total al principio? (2 × 5)",
              "opciones": [
                "4 pasteles",
                "10 pasteles",
                "7 pasteles",
                "20 pasteles"
              ],
              "correcta": 1,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 2 × 5 = 10.",
              "resultado": "2 × 5 = 10 pasteles tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Vera?",
              "opciones": [
                "Vende 2 pasteles",
                "Regala 5 pasteles",
                "Compra 6 cajas más",
                "Vende 6 pasteles"
              ],
              "correcta": 3,
              "ayuda": "Fíjate en la tercera frase: 'Después vende 6 pasteles'.",
              "resultado": "Siguiente acción: vende 6 pasteles"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Vera tiene 7 pasteles y vende 6.",
                "Vera tiene 2 pasteles y vende 6.",
                "Vera tiene 10 pasteles y vende 6.",
                "Vera tiene 10 pasteles y compra 6 más."
              ],
              "correcta": 2,
              "ayuda": "Usa el total que calculaste (10) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Vera tiene 10 pasteles y vende 6."
            },
            {
              "pregunta": "Si tiene 10 pasteles y vende 6, ¿cuántas le quedan? (10 - 6)",
              "opciones": [
                "9 pasteles",
                "16 pasteles",
                "4 pasteles",
                "6 pasteles"
              ],
              "correcta": 2,
              "ayuda": "Resta 6 al total inicial (10): 10 - 6 = 4.",
              "resultado": "10 - 6 = 4 pasteles le quedan"
            }
          ]
        },
        {
          "id": 84,
          "operaciones": 3,
          "enunciado": "En un tren viajan 23 pasajeros. En una estación bajan 11 pasajeros. En la siguiente estación suben 6 pasajeros. ¿Cuántos pasajeros hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos pasajeros hay al principio?",
              "opciones": [
                "11 pasajeros",
                "6 pasajeros",
                "12 pasajeros",
                "23 pasajeros"
              ],
              "correcta": 3,
              "ayuda": "Mira el primer dato del problema: 'En un tren viajan 23 pasajeros'.",
              "resultado": "Dato inicial: 23 pasajeros"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "Bajan 11 pasajeros",
                "Suben 11 pasajeros",
                "No cambia nada",
                "Bajan 6 pasajeros"
              ],
              "correcta": 0,
              "ayuda": "Lee la segunda frase: 'En una estación bajan 11 pasajeros'.",
              "resultado": "Primera acción: en una estación bajan 11 pasajeros"
            },
            {
              "pregunta": "Si había 23 pasajeros y se quitan 11, ¿cuántos quedan? (23 - 11)",
              "opciones": [
                "6 pasajeros",
                "18 pasajeros",
                "12 pasajeros",
                "34 pasajeros"
              ],
              "correcta": 2,
              "ayuda": "Resta los 11 a los 23 que había al principio: 23 - 11 = 12.",
              "resultado": "23 - 11 = 12 pasajeros quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En un tren viajan 12 pasajeros y en una estación bajan 6.",
                "En un tren viajan 12 pasajeros y en la siguiente estación suben 6.",
                "En un tren viajan 11 pasajeros y en la siguiente estación suben 6.",
                "En un tren viajan 23 pasajeros y en la siguiente estación suben 6."
              ],
              "correcta": 1,
              "ayuda": "Sustituye toda la primera parte por 'En un tren viajan 12 pasajeros' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En un tren viajan 12 pasajeros y en la siguiente estación suben 6."
            },
            {
              "pregunta": "Si hay 12 pasajeros y se añaden 6, ¿cuántos hay al final? (12 + 6)",
              "opciones": [
                "18 pasajeros",
                "29 pasajeros",
                "6 pasajeros",
                "12 pasajeros"
              ],
              "correcta": 0,
              "ayuda": "Suma los 6 que llegan a los 12 que había: 12 + 6 = 18.",
              "resultado": "12 + 6 = 18 pasajeros hay al final"
            }
          ]
        },
        {
          "id": 85,
          "operaciones": 3,
          "enunciado": "Miguel tiene 30 €. Compra una gorra de 6 € y unos calcetines de 4 €. Con el dinero que le sobra, compra rotuladores de 4 € cada uno. ¿Cuántos rotuladores compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Miguel al principio?",
              "opciones": [
                "10 €",
                "6 €",
                "20 €",
                "30 €"
              ],
              "correcta": 3,
              "ayuda": "Lee la primera frase: 'Miguel tiene 30 €'.",
              "resultado": "Dato inicial: 30 €"
            },
            {
              "pregunta": "Primero compra una gorra (6 €) y unos calcetines (4 €). ¿Cuánto gasta en total entre las dos cosas? (6 + 4)",
              "opciones": [
                "20 €",
                "2 €",
                "10 €",
                "30 €"
              ],
              "correcta": 2,
              "ayuda": "Suma los dos precios: 6 + 4 = 10 €.",
              "resultado": "Gasto inicial: 6 € + 4 € = 10 €"
            },
            {
              "pregunta": "Si tenía 30 € y ha gastado 10 €, ¿cuánto dinero le sobra? (30 - 10)",
              "opciones": [
                "10 €",
                "40 €",
                "4 €",
                "20 €"
              ],
              "correcta": 3,
              "ayuda": "Resta lo que se ha gastado (10 €) al dinero que tenía al principio (30 €).",
              "resultado": "30 € - 10 € = 20 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Miguel tiene 30 € y compra rotuladores de 4 €.",
                "Miguel tiene 20 € y compra rotuladores de 4 € cada uno.",
                "Miguel tiene 10 € y compra rotuladores de 4 €.",
                "Miguel tiene 20 € y compra 4 rotuladores."
              ],
              "correcta": 1,
              "ayuda": "Usa el dinero que le ha sobrado (20 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Miguel tiene 20 € y compra rotuladores de 4 € cada uno."
            },
            {
              "pregunta": "Con 20 €, ¿cuántos rotuladores de 4 € puede comprar? (20 ÷ 4)",
              "opciones": [
                "16 rotuladores",
                "4 rotuladores",
                "5 rotuladores",
                "24 rotuladores"
              ],
              "correcta": 2,
              "ayuda": "Divide 20 entre 4 (20 ÷ 4 = 5).",
              "resultado": "20 ÷ 4 = 5 rotuladores compra Miguel"
            }
          ]
        },
        {
          "id": 86,
          "operaciones": 2,
          "enunciado": "Óscar tiene 43 €. Le da 8 € a Diego. Con lo que le queda, compra helados que valen 5 € cada uno. ¿Cuántos helados compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Óscar al principio?",
              "opciones": [
                "43 €",
                "5 €",
                "8 €",
                "35 €"
              ],
              "correcta": 0,
              "ayuda": "Lee la primera frase del problema: 'Óscar tiene 43 €'.",
              "resultado": "Dato inicial: Óscar tiene 43 €"
            },
            {
              "pregunta": "¿Qué hace Óscar después?",
              "opciones": [
                "Compra un juguete",
                "Le da dinero a Diego",
                "Guarda el dinero en la hucha",
                "Encuentra dinero en el suelo"
              ],
              "correcta": 1,
              "ayuda": "Fíjate en la segunda frase: 'Le da 8 € a Diego.'.",
              "resultado": "Primera acción: le da dinero a diego"
            },
            {
              "pregunta": "¿Cuánto dinero le da a Diego?",
              "opciones": [
                "43 €",
                "35 €",
                "8 €",
                "5 €"
              ],
              "correcta": 2,
              "ayuda": "El enunciado indica la cantidad de 8 €.",
              "resultado": "Cantidad: 8 €"
            },
            {
              "pregunta": "Si tenía 43 € y gasta o da 8 €, ¿cuánto dinero le queda? (43 - 8)",
              "opciones": [
                "5 €",
                "51 €",
                "8 €",
                "35 €"
              ],
              "correcta": 3,
              "ayuda": "Resta los 8 € al dinero inicial (43 €): 43 - 8 = 35.",
              "resultado": "43 € - 8 € = 35 € le quedan a Óscar"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Óscar tiene 5 € y compra 35 helados.",
                "Óscar tiene 43 € y compra helados de 5 €.",
                "Óscar tiene 8 € y compra 5 helados.",
                "Óscar tiene 35 € y los gasta en comprar helados a 5 € cada uno."
              ],
              "correcta": 3,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (35 €).",
              "resultado": "Nuevo enunciado: Óscar tiene 35 € y los gasta en comprar helados a 5 € cada uno."
            },
            {
              "pregunta": "Si tiene 35 € y cada helado vale 5 €, ¿cuántos helados compra? (35 ÷ 5)",
              "opciones": [
                "7 helados",
                "40 helados",
                "5 helados",
                "30 helados"
              ],
              "correcta": 0,
              "ayuda": "Reparte los 35 € en grupos de 5 € (35 ÷ 5 = 7).",
              "resultado": "35 ÷ 5 = 7 helados compra en total"
            }
          ]
        },
        {
          "id": 87,
          "operaciones": 2,
          "enunciado": "Candela tiene 14 galletas. Regala 8. Con las que le quedan, las guarda en platos de 3 galletas. ¿Cuántos platos hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas galletas tiene Candela al principio?",
              "opciones": [
                "3 galletas",
                "14 galletas",
                "8 galletas",
                "6 galletas"
              ],
              "correcta": 1,
              "ayuda": "Mira el inicio del enunciado: 'Candela tiene 14 galletas'.",
              "resultado": "Dato inicial: 14 galletas"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Compra más galletas",
                "Regala galletas",
                "Encuentra galletas",
                "Guarda todas sus galletas"
              ],
              "correcta": 1,
              "ayuda": "Lee la segunda frase: 'Regala 8'.",
              "resultado": "Primera acción: regala 8 galletas"
            },
            {
              "pregunta": "Si tenía 14 galletas y regala 8, ¿cuántas le quedan? (14 - 8)",
              "opciones": [
                "8 galletas",
                "6 galletas",
                "3 galletas",
                "22 galletas"
              ],
              "correcta": 1,
              "ayuda": "Al quitar 8 de 14, restamos: 14 - 8 = 6.",
              "resultado": "14 - 8 = 6 galletas le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Candela tiene 6 galletas y las guarda en platos de 3 galletas.",
                "Candela tiene 14 galletas y las guarda en platos de 8.",
                "Candela pierde 3 galletas y le quedan 6.",
                "Candela tiene 8 galletas y las guarda en platos de 3."
              ],
              "correcta": 0,
              "ayuda": "Junta las galletas que le han quedado (6) con la pregunta final.",
              "resultado": "Nuevo enunciado: Candela tiene 6 galletas y las guarda en platos de 3 galletas."
            },
            {
              "pregunta": "¿Cuántos platos de 3 puede hacer con 6 galletas? (6 ÷ 3)",
              "opciones": [
                "2 platos",
                "9 platos",
                "3 platos",
                "10 platos"
              ],
              "correcta": 0,
              "ayuda": "Divide 6 entre 3 (6 ÷ 3 = 2).",
              "resultado": "6 ÷ 3 = 2 platos hace Candela"
            }
          ]
        },
        {
          "id": 88,
          "operaciones": 2,
          "enunciado": "Claudia compra 3 paquetes de yogures. En cada una hay 3 yogures. Después se toma 5 yogures. ¿Cuántas yogures le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Claudia al principio?",
              "opciones": [
                "5 paquetes de yogures con 3 yogures",
                "3 paquetes de yogures con 3 yogures",
                "1 caja con 9 yogures",
                "3 paquetes de yogures con 3 yogures cada una"
              ],
              "correcta": 3,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 3 paquetes de yogures de 3 yogures"
            },
            {
              "pregunta": "¿Cuántas yogures tiene en total al principio? (3 × 3)",
              "opciones": [
                "9 yogures",
                "4 yogures",
                "6 yogures",
                "5 yogures"
              ],
              "correcta": 0,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 3 × 3 = 9.",
              "resultado": "3 × 3 = 9 yogures tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Claudia?",
              "opciones": [
                "Regala 3 yogures",
                "Compra 5 cajas más",
                "Se toma 3 yogures",
                "Se toma 5 yogures"
              ],
              "correcta": 3,
              "ayuda": "Fíjate en la tercera frase: 'Después se toma 5 yogures'.",
              "resultado": "Siguiente acción: se toma 5 yogures"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Claudia tiene 6 yogures y se toma 5.",
                "Claudia tiene 9 yogures y se toma 5.",
                "Claudia tiene 9 yogures y compra 5 más.",
                "Claudia tiene 3 yogures y se toma 5."
              ],
              "correcta": 1,
              "ayuda": "Usa el total que calculaste (9) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Claudia tiene 9 yogures y se toma 5."
            },
            {
              "pregunta": "Si tiene 9 yogures y se toma 5, ¿cuántas le quedan? (9 - 5)",
              "opciones": [
                "8 yogures",
                "5 yogures",
                "14 yogures",
                "4 yogures"
              ],
              "correcta": 3,
              "ayuda": "Resta 5 al total inicial (9): 9 - 5 = 4.",
              "resultado": "9 - 5 = 4 yogures le quedan"
            }
          ]
        },
        {
          "id": 89,
          "operaciones": 3,
          "enunciado": "En un parque juegan 15 perros. Se van 7 perros. Llegan 7 perros. ¿Cuántos perros hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos perros hay al principio?",
              "opciones": [
                "8 perros",
                "7 perros",
                "15 perros",
                "23 perros"
              ],
              "correcta": 2,
              "ayuda": "Mira el primer dato del problema: 'En un parque juegan 15 perros'.",
              "resultado": "Dato inicial: 15 perros"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "Van 7 perros",
                "No cambia nada",
                "Llegan 7 perros"
              ],
              "correcta": 0,
              "ayuda": "Lee la segunda frase: 'Se van 7 perros'.",
              "resultado": "Primera acción: se van 7 perros"
            },
            {
              "pregunta": "Si había 15 perros y se quitan 7, ¿cuántos quedan? (15 - 7)",
              "opciones": [
                "8 perros",
                "22 perros",
                "15 perros",
                "7 perros"
              ],
              "correcta": 0,
              "ayuda": "Resta los 7 a los 15 que había al principio: 15 - 7 = 8.",
              "resultado": "15 - 7 = 8 perros quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En un parque juegan 8 perros y se van 7.",
                "En un parque juegan 8 perros y llegan 7.",
                "En un parque juegan 15 perros y llegan 7.",
                "En un parque juegan 7 perros y llegan 7."
              ],
              "correcta": 1,
              "ayuda": "Sustituye toda la primera parte por 'En un parque juegan 8 perros' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En un parque juegan 8 perros y llegan 7."
            },
            {
              "pregunta": "Si hay 8 perros y se añaden 7, ¿cuántos hay al final? (8 + 7)",
              "opciones": [
                "8 perros",
                "1 perros",
                "15 perros",
                "22 perros"
              ],
              "correcta": 2,
              "ayuda": "Suma los 7 que llegan a los 8 que había: 8 + 7 = 15.",
              "resultado": "8 + 7 = 15 perros hay al final"
            }
          ]
        },
        {
          "id": 90,
          "operaciones": 3,
          "enunciado": "Sara tiene 21 €. Compra un balón de 9 € y una taza de 4 €. Con el dinero que le sobra, compra libretas de 2 € cada una. ¿Cuántos libretas compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Sara al principio?",
              "opciones": [
                "8 €",
                "21 €",
                "9 €",
                "13 €"
              ],
              "correcta": 1,
              "ayuda": "Lee la primera frase: 'Sara tiene 21 €'.",
              "resultado": "Dato inicial: 21 €"
            },
            {
              "pregunta": "Primero compra un balón (9 €) y una taza (4 €). ¿Cuánto gasta en total entre las dos cosas? (9 + 4)",
              "opciones": [
                "21 €",
                "13 €",
                "8 €",
                "5 €"
              ],
              "correcta": 1,
              "ayuda": "Suma los dos precios: 9 + 4 = 13 €.",
              "resultado": "Gasto inicial: 9 € + 4 € = 13 €"
            },
            {
              "pregunta": "Si tenía 21 € y ha gastado 13 €, ¿cuánto dinero le sobra? (21 - 13)",
              "opciones": [
                "34 €",
                "2 €",
                "13 €",
                "8 €"
              ],
              "correcta": 3,
              "ayuda": "Resta lo que se ha gastado (13 €) al dinero que tenía al principio (21 €).",
              "resultado": "21 € - 13 € = 8 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Sara tiene 13 € y compra libretas de 2 €.",
                "Sara tiene 8 € y compra libretas de 2 € cada una.",
                "Sara tiene 8 € y compra 2 libretas.",
                "Sara tiene 21 € y compra libretas de 2 €."
              ],
              "correcta": 1,
              "ayuda": "Usa el dinero que le ha sobrado (8 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Sara tiene 8 € y compra libretas de 2 € cada una."
            },
            {
              "pregunta": "Con 8 €, ¿cuántos libretas de 2 € puede comprar? (8 ÷ 2)",
              "opciones": [
                "2 libretas",
                "10 libretas",
                "6 libretas",
                "4 libretas"
              ],
              "correcta": 3,
              "ayuda": "Divide 8 entre 2 (8 ÷ 2 = 4).",
              "resultado": "8 ÷ 2 = 4 libretas compra Sara"
            }
          ]
        },
        {
          "id": 91,
          "operaciones": 2,
          "enunciado": "Juan tiene 25 €. Compra una pelota que cuesta 10 €. Con lo que le queda, compra helados que valen 3 € cada uno. ¿Cuántos helados compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Juan al principio?",
              "opciones": [
                "15 €",
                "3 €",
                "25 €",
                "10 €"
              ],
              "correcta": 2,
              "ayuda": "Lee la primera frase del problema: 'Juan tiene 25 €'.",
              "resultado": "Dato inicial: Juan tiene 25 €"
            },
            {
              "pregunta": "¿Qué hace Juan después?",
              "opciones": [
                "Encuentra dinero en el suelo",
                "Le regala dinero a Sergio",
                "Compra una pelota",
                "Pierde su cartera"
              ],
              "correcta": 2,
              "ayuda": "Fíjate en la segunda frase: 'Compra una pelota que cuesta 10 €.'.",
              "resultado": "Primera acción: compra una pelota"
            },
            {
              "pregunta": "¿Cuánto cuesta una pelota?",
              "opciones": [
                "3 €",
                "10 €",
                "25 €",
                "15 €"
              ],
              "correcta": 1,
              "ayuda": "El enunciado indica la cantidad de 10 €.",
              "resultado": "Cantidad: 10 €"
            },
            {
              "pregunta": "Si tenía 25 € y gasta o da 10 €, ¿cuánto dinero le queda? (25 - 10)",
              "opciones": [
                "3 €",
                "10 €",
                "35 €",
                "15 €"
              ],
              "correcta": 3,
              "ayuda": "Resta los 10 € al dinero inicial (25 €): 25 - 10 = 15.",
              "resultado": "25 € - 10 € = 15 € le quedan a Juan"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Juan tiene 15 € y los gasta en comprar helados a 3 € cada uno.",
                "Juan tiene 10 € y compra 3 helados.",
                "Juan tiene 3 € y compra 15 helados.",
                "Juan tiene 25 € y compra helados de 3 €."
              ],
              "correcta": 0,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (15 €).",
              "resultado": "Nuevo enunciado: Juan tiene 15 € y los gasta en comprar helados a 3 € cada uno."
            },
            {
              "pregunta": "Si tiene 15 € y cada helado vale 3 €, ¿cuántos helados compra? (15 ÷ 3)",
              "opciones": [
                "3 helados",
                "18 helados",
                "12 helados",
                "5 helados"
              ],
              "correcta": 3,
              "ayuda": "Reparte los 15 € en grupos de 3 € (15 ÷ 3 = 5).",
              "resultado": "15 ÷ 3 = 5 helados compra en total"
            }
          ]
        },
        {
          "id": 92,
          "operaciones": 2,
          "enunciado": "Alba tiene 13 rotuladores. Se le caen 3. Con las que le quedan, los mete en botes de 5 rotuladores. ¿Cuántos botes hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas rotuladores tiene Alba al principio?",
              "opciones": [
                "5 rotuladores",
                "13 rotuladores",
                "3 rotuladores",
                "10 rotuladores"
              ],
              "correcta": 1,
              "ayuda": "Mira el inicio del enunciado: 'Alba tiene 13 rotuladores'.",
              "resultado": "Dato inicial: 13 rotuladores"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Compra más rotuladores",
                "Guarda todas sus rotuladores",
                "Encuentra rotuladores",
                "Se le caen rotuladores"
              ],
              "correcta": 3,
              "ayuda": "Lee la segunda frase: 'Se le caen 3'.",
              "resultado": "Primera acción: se le caen 3 rotuladores"
            },
            {
              "pregunta": "Si tenía 13 rotuladores y se le caen 3, ¿cuántas le quedan? (13 - 3)",
              "opciones": [
                "3 rotuladores",
                "5 rotuladores",
                "16 rotuladores",
                "10 rotuladores"
              ],
              "correcta": 3,
              "ayuda": "Al quitar 3 de 13, restamos: 13 - 3 = 10.",
              "resultado": "13 - 3 = 10 rotuladores le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Alba tiene 13 rotuladores y los mete en botes de 3.",
                "Alba tiene 10 rotuladores y los mete en botes de 5 rotuladores.",
                "Alba tiene 3 rotuladores y los mete en botes de 5.",
                "Alba pierde 5 rotuladores y le quedan 10."
              ],
              "correcta": 1,
              "ayuda": "Junta las rotuladores que le han quedado (10) con la pregunta final.",
              "resultado": "Nuevo enunciado: Alba tiene 10 rotuladores y los mete en botes de 5 rotuladores."
            },
            {
              "pregunta": "¿Cuántos botes de 5 puede hacer con 10 rotuladores? (10 ÷ 5)",
              "opciones": [
                "5 botes",
                "15 botes",
                "2 botes",
                "12 botes"
              ],
              "correcta": 2,
              "ayuda": "Divide 10 entre 5 (10 ÷ 5 = 2).",
              "resultado": "10 ÷ 5 = 2 botes hace Alba"
            }
          ]
        },
        {
          "id": 93,
          "operaciones": 2,
          "enunciado": "Sofía compra 3 bolsas de magdalenas. En cada una hay 6 magdalenas. Después reparte 14 magdalenas. ¿Cuántas magdalenas le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Sofía al principio?",
              "opciones": [
                "14 bolsas de magdalenas con 6 magdalenas",
                "6 bolsas de magdalenas con 3 magdalenas",
                "1 caja con 18 magdalenas",
                "3 bolsas de magdalenas con 6 magdalenas cada una"
              ],
              "correcta": 3,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 3 bolsas de magdalenas de 6 magdalenas"
            },
            {
              "pregunta": "¿Cuántas magdalenas tiene en total al principio? (3 × 6)",
              "opciones": [
                "12 magdalenas",
                "18 magdalenas",
                "6 magdalenas",
                "9 magdalenas"
              ],
              "correcta": 1,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 3 × 6 = 18.",
              "resultado": "3 × 6 = 18 magdalenas tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Sofía?",
              "opciones": [
                "Reparte 14 magdalenas",
                "Compra 14 cajas más",
                "Regala 6 magdalenas",
                "Reparte 3 magdalenas"
              ],
              "correcta": 0,
              "ayuda": "Fíjate en la tercera frase: 'Después reparte 14 magdalenas'.",
              "resultado": "Siguiente acción: reparte 14 magdalenas"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Sofía tiene 9 magdalenas y reparte 14.",
                "Sofía tiene 18 magdalenas y compra 14 más.",
                "Sofía tiene 18 magdalenas y reparte 14.",
                "Sofía tiene 3 magdalenas y reparte 14."
              ],
              "correcta": 2,
              "ayuda": "Usa el total que calculaste (18) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Sofía tiene 18 magdalenas y reparte 14."
            },
            {
              "pregunta": "Si tiene 18 magdalenas y reparte 14, ¿cuántas le quedan? (18 - 14)",
              "opciones": [
                "32 magdalenas",
                "4 magdalenas",
                "14 magdalenas",
                "17 magdalenas"
              ],
              "correcta": 1,
              "ayuda": "Resta 14 al total inicial (18): 18 - 14 = 4.",
              "resultado": "18 - 14 = 4 magdalenas le quedan"
            }
          ]
        },
        {
          "id": 94,
          "operaciones": 3,
          "enunciado": "En una cesta hay 22 manzanas. Se sacan 8 manzanas. Se meten 2 manzanas. ¿Cuántos manzanas hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos manzanas hay al principio?",
              "opciones": [
                "14 manzanas",
                "2 manzanas",
                "8 manzanas",
                "22 manzanas"
              ],
              "correcta": 3,
              "ayuda": "Mira el primer dato del problema: 'En una cesta hay 22 manzanas'.",
              "resultado": "Dato inicial: 22 manzanas"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "Sacan 8 manzanas",
                "No cambia nada",
                "Meten 8 manzanas",
                "Sacan 2 manzanas"
              ],
              "correcta": 0,
              "ayuda": "Lee la segunda frase: 'Se sacan 8 manzanas'.",
              "resultado": "Primera acción: se sacan 8 manzanas"
            },
            {
              "pregunta": "Si había 22 manzanas y se quitan 8, ¿cuántos quedan? (22 - 8)",
              "opciones": [
                "30 manzanas",
                "16 manzanas",
                "2 manzanas",
                "14 manzanas"
              ],
              "correcta": 3,
              "ayuda": "Resta los 8 a los 22 que había al principio: 22 - 8 = 14.",
              "resultado": "22 - 8 = 14 manzanas quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En una cesta hay 14 manzanas y se meten 2.",
                "En una cesta hay 22 manzanas y se meten 2.",
                "En una cesta hay 14 manzanas y se sacan 2.",
                "En una cesta hay 8 manzanas y se meten 2."
              ],
              "correcta": 0,
              "ayuda": "Sustituye toda la primera parte por 'En una cesta hay 14 manzanas' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En una cesta hay 14 manzanas y se meten 2."
            },
            {
              "pregunta": "Si hay 14 manzanas y se añaden 2, ¿cuántos hay al final? (14 + 2)",
              "opciones": [
                "14 manzanas",
                "16 manzanas",
                "24 manzanas",
                "12 manzanas"
              ],
              "correcta": 1,
              "ayuda": "Suma los 2 que llegan a los 14 que había: 14 + 2 = 16.",
              "resultado": "14 + 2 = 16 manzanas hay al final"
            }
          ]
        },
        {
          "id": 95,
          "operaciones": 3,
          "enunciado": "Mario tiene 23 €. Compra un juego de 11 € y unos calcetines de 4 €. Con el dinero que le sobra, compra cuentos de 4 € cada uno. ¿Cuántos cuentos compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Mario al principio?",
              "opciones": [
                "23 €",
                "8 €",
                "15 €",
                "11 €"
              ],
              "correcta": 0,
              "ayuda": "Lee la primera frase: 'Mario tiene 23 €'.",
              "resultado": "Dato inicial: 23 €"
            },
            {
              "pregunta": "Primero compra un juego (11 €) y unos calcetines (4 €). ¿Cuánto gasta en total entre las dos cosas? (11 + 4)",
              "opciones": [
                "8 €",
                "7 €",
                "15 €",
                "23 €"
              ],
              "correcta": 2,
              "ayuda": "Suma los dos precios: 11 + 4 = 15 €.",
              "resultado": "Gasto inicial: 11 € + 4 € = 15 €"
            },
            {
              "pregunta": "Si tenía 23 € y ha gastado 15 €, ¿cuánto dinero le sobra? (23 - 15)",
              "opciones": [
                "15 €",
                "4 €",
                "8 €",
                "38 €"
              ],
              "correcta": 2,
              "ayuda": "Resta lo que se ha gastado (15 €) al dinero que tenía al principio (23 €).",
              "resultado": "23 € - 15 € = 8 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Mario tiene 8 € y compra cuentos de 4 € cada uno.",
                "Mario tiene 15 € y compra cuentos de 4 €.",
                "Mario tiene 8 € y compra 4 cuentos.",
                "Mario tiene 23 € y compra cuentos de 4 €."
              ],
              "correcta": 0,
              "ayuda": "Usa el dinero que le ha sobrado (8 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Mario tiene 8 € y compra cuentos de 4 € cada uno."
            },
            {
              "pregunta": "Con 8 €, ¿cuántos cuentos de 4 € puede comprar? (8 ÷ 4)",
              "opciones": [
                "7 cuentos",
                "4 cuentos",
                "2 cuentos",
                "12 cuentos"
              ],
              "correcta": 2,
              "ayuda": "Divide 8 entre 4 (8 ÷ 4 = 2).",
              "resultado": "8 ÷ 4 = 2 cuentos compra Mario"
            }
          ]
        },
        {
          "id": 96,
          "operaciones": 2,
          "enunciado": "Irene tiene 10 €. Compra un estuche que cuesta 4 €. Con lo que le queda, compra bolígrafos que valen 3 € cada uno. ¿Cuántos bolígrafos compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Irene al principio?",
              "opciones": [
                "10 €",
                "6 €",
                "4 €",
                "3 €"
              ],
              "correcta": 0,
              "ayuda": "Lee la primera frase del problema: 'Irene tiene 10 €'.",
              "resultado": "Dato inicial: Irene tiene 10 €"
            },
            {
              "pregunta": "¿Qué hace Irene después?",
              "opciones": [
                "Le regala dinero a Sara",
                "Encuentra dinero en el suelo",
                "Compra un estuche",
                "Pierde su cartera"
              ],
              "correcta": 2,
              "ayuda": "Fíjate en la segunda frase: 'Compra un estuche que cuesta 4 €.'.",
              "resultado": "Primera acción: compra un estuche"
            },
            {
              "pregunta": "¿Cuánto cuesta un estuche?",
              "opciones": [
                "3 €",
                "10 €",
                "6 €",
                "4 €"
              ],
              "correcta": 3,
              "ayuda": "El enunciado indica la cantidad de 4 €.",
              "resultado": "Cantidad: 4 €"
            },
            {
              "pregunta": "Si tenía 10 € y gasta o da 4 €, ¿cuánto dinero le queda? (10 - 4)",
              "opciones": [
                "3 €",
                "14 €",
                "4 €",
                "6 €"
              ],
              "correcta": 3,
              "ayuda": "Resta los 4 € al dinero inicial (10 €): 10 - 4 = 6.",
              "resultado": "10 € - 4 € = 6 € le quedan a Irene"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Irene tiene 4 € y compra 3 bolígrafos.",
                "Irene tiene 3 € y compra 6 bolígrafos.",
                "Irene tiene 6 € y los gasta en comprar bolígrafos a 3 € cada uno.",
                "Irene tiene 10 € y compra bolígrafos de 3 €."
              ],
              "correcta": 2,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (6 €).",
              "resultado": "Nuevo enunciado: Irene tiene 6 € y los gasta en comprar bolígrafos a 3 € cada uno."
            },
            {
              "pregunta": "Si tiene 6 € y cada bolígrafo vale 3 €, ¿cuántos bolígrafos compra? (6 ÷ 3)",
              "opciones": [
                "3 bolígrafos",
                "9 bolígrafos",
                "1 bolígrafos",
                "2 bolígrafos"
              ],
              "correcta": 3,
              "ayuda": "Reparte los 6 € en grupos de 3 € (6 ÷ 3 = 2).",
              "resultado": "6 ÷ 3 = 2 bolígrafos compra en total"
            }
          ]
        },
        {
          "id": 97,
          "operaciones": 2,
          "enunciado": "Sergio tiene 16 fichas. Se le caen 8. Con las que le quedan, forma equipos de 4 fichas. ¿Cuántos equipos hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas fichas tiene Sergio al principio?",
              "opciones": [
                "16 fichas",
                "4 fichas",
                "17 fichas",
                "8 fichas"
              ],
              "correcta": 0,
              "ayuda": "Mira el inicio del enunciado: 'Sergio tiene 16 fichas'.",
              "resultado": "Dato inicial: 16 fichas"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Encuentra fichas",
                "Se le caen fichas",
                "Compra más fichas",
                "Guarda todas sus fichas"
              ],
              "correcta": 1,
              "ayuda": "Lee la segunda frase: 'Se le caen 8'.",
              "resultado": "Primera acción: se le caen 8 fichas"
            },
            {
              "pregunta": "Si tenía 16 fichas y se le caen 8, ¿cuántas le quedan? (16 - 8)",
              "opciones": [
                "8 fichas",
                "7 fichas",
                "24 fichas",
                "4 fichas"
              ],
              "correcta": 0,
              "ayuda": "Al quitar 8 de 16, restamos: 16 - 8 = 8.",
              "resultado": "16 - 8 = 8 fichas le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Sergio pierde 4 fichas y le quedan 8.",
                "Sergio tiene 8 fichas y forma equipos de 4 fichas.",
                "Sergio tiene 8 fichas y forma equipos de 4.",
                "Sergio tiene 16 fichas y forma equipos de 8."
              ],
              "correcta": 1,
              "ayuda": "Junta las fichas que le han quedado (8) con la pregunta final.",
              "resultado": "Nuevo enunciado: Sergio tiene 8 fichas y forma equipos de 4 fichas."
            },
            {
              "pregunta": "¿Cuántos equipos de 4 puede hacer con 8 fichas? (8 ÷ 4)",
              "opciones": [
                "2 equipos",
                "12 equipos",
                "4 equipos",
                "10 equipos"
              ],
              "correcta": 0,
              "ayuda": "Divide 8 entre 4 (8 ÷ 4 = 2).",
              "resultado": "8 ÷ 4 = 2 equipos hace Sergio"
            }
          ]
        },
        {
          "id": 98,
          "operaciones": 2,
          "enunciado": "Jimena compra 2 cajas de bombones. En cada una hay 4 bombones. Después se come 5 bombones. ¿Cuántas bombones le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Jimena al principio?",
              "opciones": [
                "5 cajas de bombones con 4 bombones",
                "4 cajas de bombones con 2 bombones",
                "2 cajas de bombones con 4 bombones cada una",
                "1 caja con 8 bombones"
              ],
              "correcta": 2,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 2 cajas de bombones de 4 bombones"
            },
            {
              "pregunta": "¿Cuántas bombones tiene en total al principio? (2 × 4)",
              "opciones": [
                "4 bombones",
                "6 bombones",
                "9 bombones",
                "8 bombones"
              ],
              "correcta": 3,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 2 × 4 = 8.",
              "resultado": "2 × 4 = 8 bombones tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Jimena?",
              "opciones": [
                "Compra 5 cajas más",
                "Se come 2 bombones",
                "Se come 5 bombones",
                "Regala 4 bombones"
              ],
              "correcta": 2,
              "ayuda": "Fíjate en la tercera frase: 'Después se come 5 bombones'.",
              "resultado": "Siguiente acción: se come 5 bombones"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Jimena tiene 2 bombones y se come 5.",
                "Jimena tiene 6 bombones y se come 5.",
                "Jimena tiene 8 bombones y se come 5.",
                "Jimena tiene 8 bombones y compra 5 más."
              ],
              "correcta": 2,
              "ayuda": "Usa el total que calculaste (8) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Jimena tiene 8 bombones y se come 5."
            },
            {
              "pregunta": "Si tiene 8 bombones y se come 5, ¿cuántas le quedan? (8 - 5)",
              "opciones": [
                "3 bombones",
                "13 bombones",
                "5 bombones",
                "7 bombones"
              ],
              "correcta": 0,
              "ayuda": "Resta 5 al total inicial (8): 8 - 5 = 3.",
              "resultado": "8 - 5 = 3 bombones le quedan"
            }
          ]
        },
        {
          "id": 99,
          "operaciones": 3,
          "enunciado": "En un parque juegan 13 perros. Se van 8 perros. Llegan 9 perros. ¿Cuántos perros hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos perros hay al principio?",
              "opciones": [
                "8 perros",
                "13 perros",
                "9 perros",
                "5 perros"
              ],
              "correcta": 1,
              "ayuda": "Mira el primer dato del problema: 'En un parque juegan 13 perros'.",
              "resultado": "Dato inicial: 13 perros"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "Van 9 perros",
                "No cambia nada",
                "Van 8 perros",
                "Llegan 8 perros"
              ],
              "correcta": 2,
              "ayuda": "Lee la segunda frase: 'Se van 8 perros'.",
              "resultado": "Primera acción: se van 8 perros"
            },
            {
              "pregunta": "Si había 13 perros y se quitan 8, ¿cuántos quedan? (13 - 8)",
              "opciones": [
                "5 perros",
                "21 perros",
                "14 perros",
                "9 perros"
              ],
              "correcta": 0,
              "ayuda": "Resta los 8 a los 13 que había al principio: 13 - 8 = 5.",
              "resultado": "13 - 8 = 5 perros quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En un parque juegan 13 perros y llegan 9.",
                "En un parque juegan 5 perros y llegan 9.",
                "En un parque juegan 5 perros y se van 9.",
                "En un parque juegan 8 perros y llegan 9."
              ],
              "correcta": 1,
              "ayuda": "Sustituye toda la primera parte por 'En un parque juegan 5 perros' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En un parque juegan 5 perros y llegan 9."
            },
            {
              "pregunta": "Si hay 5 perros y se añaden 9, ¿cuántos hay al final? (5 + 9)",
              "opciones": [
                "5 perros",
                "9 perros",
                "14 perros",
                "22 perros"
              ],
              "correcta": 2,
              "ayuda": "Suma los 9 que llegan a los 5 que había: 5 + 9 = 14.",
              "resultado": "5 + 9 = 14 perros hay al final"
            }
          ]
        },
        {
          "id": 100,
          "operaciones": 3,
          "enunciado": "Mateo tiene 24 €. Compra un juego de 11 € y un estuche de 5 €. Con el dinero que le sobra, compra rotuladores de 2 € cada uno. ¿Cuántos rotuladores compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Mateo al principio?",
              "opciones": [
                "24 €",
                "16 €",
                "8 €",
                "11 €"
              ],
              "correcta": 0,
              "ayuda": "Lee la primera frase: 'Mateo tiene 24 €'.",
              "resultado": "Dato inicial: 24 €"
            },
            {
              "pregunta": "Primero compra un juego (11 €) y un estuche (5 €). ¿Cuánto gasta en total entre las dos cosas? (11 + 5)",
              "opciones": [
                "8 €",
                "6 €",
                "16 €",
                "24 €"
              ],
              "correcta": 2,
              "ayuda": "Suma los dos precios: 11 + 5 = 16 €.",
              "resultado": "Gasto inicial: 11 € + 5 € = 16 €"
            },
            {
              "pregunta": "Si tenía 24 € y ha gastado 16 €, ¿cuánto dinero le sobra? (24 - 16)",
              "opciones": [
                "16 €",
                "40 €",
                "8 €",
                "2 €"
              ],
              "correcta": 2,
              "ayuda": "Resta lo que se ha gastado (16 €) al dinero que tenía al principio (24 €).",
              "resultado": "24 € - 16 € = 8 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Mateo tiene 8 € y compra 2 rotuladores.",
                "Mateo tiene 24 € y compra rotuladores de 2 €.",
                "Mateo tiene 8 € y compra rotuladores de 2 € cada uno.",
                "Mateo tiene 16 € y compra rotuladores de 2 €."
              ],
              "correcta": 2,
              "ayuda": "Usa el dinero que le ha sobrado (8 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Mateo tiene 8 € y compra rotuladores de 2 € cada uno."
            },
            {
              "pregunta": "Con 8 €, ¿cuántos rotuladores de 2 € puede comprar? (8 ÷ 2)",
              "opciones": [
                "2 rotuladores",
                "6 rotuladores",
                "4 rotuladores",
                "10 rotuladores"
              ],
              "correcta": 2,
              "ayuda": "Divide 8 entre 2 (8 ÷ 2 = 4).",
              "resultado": "8 ÷ 2 = 4 rotuladores compra Mateo"
            }
          ]
        },
        {
          "id": 101,
          "operaciones": 2,
          "enunciado": "Pablo tiene 41 €. Compra una gorra que cuesta 6 €. Con lo que le queda, compra chapas que valen 5 € cada una. ¿Cuántos chapas compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Pablo al principio?",
              "opciones": [
                "6 €",
                "35 €",
                "41 €",
                "5 €"
              ],
              "correcta": 2,
              "ayuda": "Lee la primera frase del problema: 'Pablo tiene 41 €'.",
              "resultado": "Dato inicial: Pablo tiene 41 €"
            },
            {
              "pregunta": "¿Qué hace Pablo después?",
              "opciones": [
                "Compra una gorra",
                "Pierde su cartera",
                "Le regala dinero a Carmen",
                "Encuentra dinero en el suelo"
              ],
              "correcta": 0,
              "ayuda": "Fíjate en la segunda frase: 'Compra una gorra que cuesta 6 €.'.",
              "resultado": "Primera acción: compra una gorra"
            },
            {
              "pregunta": "¿Cuánto cuesta una gorra?",
              "opciones": [
                "6 €",
                "41 €",
                "35 €",
                "5 €"
              ],
              "correcta": 0,
              "ayuda": "El enunciado indica la cantidad de 6 €.",
              "resultado": "Cantidad: 6 €"
            },
            {
              "pregunta": "Si tenía 41 € y gasta o da 6 €, ¿cuánto dinero le queda? (41 - 6)",
              "opciones": [
                "5 €",
                "35 €",
                "6 €",
                "47 €"
              ],
              "correcta": 1,
              "ayuda": "Resta los 6 € al dinero inicial (41 €): 41 - 6 = 35.",
              "resultado": "41 € - 6 € = 35 € le quedan a Pablo"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Pablo tiene 35 € y los gasta en comprar chapas a 5 € cada una.",
                "Pablo tiene 6 € y compra 5 chapas.",
                "Pablo tiene 41 € y compra chapas de 5 €.",
                "Pablo tiene 5 € y compra 35 chapas."
              ],
              "correcta": 0,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (35 €).",
              "resultado": "Nuevo enunciado: Pablo tiene 35 € y los gasta en comprar chapas a 5 € cada una."
            },
            {
              "pregunta": "Si tiene 35 € y cada chapa vale 5 €, ¿cuántos chapas compra? (35 ÷ 5)",
              "opciones": [
                "7 chapas",
                "40 chapas",
                "30 chapas",
                "5 chapas"
              ],
              "correcta": 0,
              "ayuda": "Reparte los 35 € en grupos de 5 € (35 ÷ 5 = 7).",
              "resultado": "35 ÷ 5 = 7 chapas compra en total"
            }
          ]
        },
        {
          "id": 102,
          "operaciones": 2,
          "enunciado": "Aitana tiene 20 cartas. Se le caen 8. Con las que le quedan, hace montones de 2 cartas. ¿Cuántos montones hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas cartas tiene Aitana al principio?",
              "opciones": [
                "20 cartas",
                "8 cartas",
                "2 cartas",
                "12 cartas"
              ],
              "correcta": 0,
              "ayuda": "Mira el inicio del enunciado: 'Aitana tiene 20 cartas'.",
              "resultado": "Dato inicial: 20 cartas"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Se le caen cartas",
                "Encuentra cartas",
                "Compra más cartas",
                "Guarda todas sus cartas"
              ],
              "correcta": 0,
              "ayuda": "Lee la segunda frase: 'Se le caen 8'.",
              "resultado": "Primera acción: se le caen 8 cartas"
            },
            {
              "pregunta": "Si tenía 20 cartas y se le caen 8, ¿cuántas le quedan? (20 - 8)",
              "opciones": [
                "28 cartas",
                "2 cartas",
                "12 cartas",
                "8 cartas"
              ],
              "correcta": 2,
              "ayuda": "Al quitar 8 de 20, restamos: 20 - 8 = 12.",
              "resultado": "20 - 8 = 12 cartas le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Aitana tiene 20 cartas y hace montones de 8.",
                "Aitana pierde 2 cartas y le quedan 12.",
                "Aitana tiene 12 cartas y hace montones de 2 cartas.",
                "Aitana tiene 8 cartas y hace montones de 2."
              ],
              "correcta": 2,
              "ayuda": "Junta las cartas que le han quedado (12) con la pregunta final.",
              "resultado": "Nuevo enunciado: Aitana tiene 12 cartas y hace montones de 2 cartas."
            },
            {
              "pregunta": "¿Cuántos montones de 2 puede hacer con 12 cartas? (12 ÷ 2)",
              "opciones": [
                "2 montones",
                "10 montones",
                "6 montones",
                "14 montones"
              ],
              "correcta": 2,
              "ayuda": "Divide 12 entre 2 (12 ÷ 2 = 6).",
              "resultado": "12 ÷ 2 = 6 montones hace Aitana"
            }
          ]
        },
        {
          "id": 103,
          "operaciones": 2,
          "enunciado": "Daniel compra 4 cajas de galletas. En cada una hay 2 galletas. Después se come 3 galletas. ¿Cuántas galletas le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Daniel al principio?",
              "opciones": [
                "1 caja con 8 galletas",
                "2 cajas de galletas con 4 galletas",
                "3 cajas de galletas con 2 galletas",
                "4 cajas de galletas con 2 galletas cada una"
              ],
              "correcta": 3,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 4 cajas de galletas de 2 galletas"
            },
            {
              "pregunta": "¿Cuántas galletas tiene en total al principio? (4 × 2)",
              "opciones": [
                "14 galletas",
                "4 galletas",
                "8 galletas",
                "6 galletas"
              ],
              "correcta": 2,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 4 × 2 = 8.",
              "resultado": "4 × 2 = 8 galletas tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Daniel?",
              "opciones": [
                "Se come 3 galletas",
                "Se come 4 galletas",
                "Compra 3 cajas más",
                "Regala 2 galletas"
              ],
              "correcta": 0,
              "ayuda": "Fíjate en la tercera frase: 'Después se come 3 galletas'.",
              "resultado": "Siguiente acción: se come 3 galletas"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Daniel tiene 8 galletas y compra 3 más.",
                "Daniel tiene 4 galletas y se come 3.",
                "Daniel tiene 6 galletas y se come 3.",
                "Daniel tiene 8 galletas y se come 3."
              ],
              "correcta": 3,
              "ayuda": "Usa el total que calculaste (8) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Daniel tiene 8 galletas y se come 3."
            },
            {
              "pregunta": "Si tiene 8 galletas y se come 3, ¿cuántas le quedan? (8 - 3)",
              "opciones": [
                "11 galletas",
                "5 galletas",
                "3 galletas",
                "7 galletas"
              ],
              "correcta": 1,
              "ayuda": "Resta 3 al total inicial (8): 8 - 3 = 5.",
              "resultado": "8 - 3 = 5 galletas le quedan"
            }
          ]
        },
        {
          "id": 104,
          "operaciones": 3,
          "enunciado": "En una tienda hay 19 clientes. Se marchan 9 clientes. Llegan 11 clientes. ¿Cuántos clientes hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos clientes hay al principio?",
              "opciones": [
                "19 clientes",
                "10 clientes",
                "11 clientes",
                "9 clientes"
              ],
              "correcta": 0,
              "ayuda": "Mira el primer dato del problema: 'En una tienda hay 19 clientes'.",
              "resultado": "Dato inicial: 19 clientes"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "No cambia nada",
                "Marchan 11 clientes",
                "Marchan 9 clientes",
                "Llegan 9 clientes"
              ],
              "correcta": 2,
              "ayuda": "Lee la segunda frase: 'Se marchan 9 clientes'.",
              "resultado": "Primera acción: se marchan 9 clientes"
            },
            {
              "pregunta": "Si había 19 clientes y se quitan 9, ¿cuántos quedan? (19 - 9)",
              "opciones": [
                "11 clientes",
                "10 clientes",
                "21 clientes",
                "28 clientes"
              ],
              "correcta": 1,
              "ayuda": "Resta los 9 a los 19 que había al principio: 19 - 9 = 10.",
              "resultado": "19 - 9 = 10 clientes quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En una tienda hay 9 clientes y llegan 11.",
                "En una tienda hay 10 clientes y llegan 11.",
                "En una tienda hay 19 clientes y llegan 11.",
                "En una tienda hay 10 clientes y se marchan 11."
              ],
              "correcta": 1,
              "ayuda": "Sustituye toda la primera parte por 'En una tienda hay 10 clientes' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En una tienda hay 10 clientes y llegan 11."
            },
            {
              "pregunta": "Si hay 10 clientes y se añaden 11, ¿cuántos hay al final? (10 + 11)",
              "opciones": [
                "21 clientes",
                "10 clientes",
                "19 clientes",
                "30 clientes"
              ],
              "correcta": 0,
              "ayuda": "Suma los 11 que llegan a los 10 que había: 10 + 11 = 21.",
              "resultado": "10 + 11 = 21 clientes hay al final"
            }
          ]
        },
        {
          "id": 105,
          "operaciones": 3,
          "enunciado": "David tiene 23 €. Compra un juego de 11 € y un cinturón de 6 €. Con el dinero que le sobra, compra sobres de 2 € cada uno. ¿Cuántos sobres compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene David al principio?",
              "opciones": [
                "17 €",
                "6 €",
                "23 €",
                "11 €"
              ],
              "correcta": 2,
              "ayuda": "Lee la primera frase: 'David tiene 23 €'.",
              "resultado": "Dato inicial: 23 €"
            },
            {
              "pregunta": "Primero compra un juego (11 €) y un cinturón (6 €). ¿Cuánto gasta en total entre las dos cosas? (11 + 6)",
              "opciones": [
                "5 €",
                "6 €",
                "23 €",
                "17 €"
              ],
              "correcta": 3,
              "ayuda": "Suma los dos precios: 11 + 6 = 17 €.",
              "resultado": "Gasto inicial: 11 € + 6 € = 17 €"
            },
            {
              "pregunta": "Si tenía 23 € y ha gastado 17 €, ¿cuánto dinero le sobra? (23 - 17)",
              "opciones": [
                "17 €",
                "40 €",
                "2 €",
                "6 €"
              ],
              "correcta": 3,
              "ayuda": "Resta lo que se ha gastado (17 €) al dinero que tenía al principio (23 €).",
              "resultado": "23 € - 17 € = 6 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "David tiene 17 € y compra sobres de 2 €.",
                "David tiene 6 € y compra 2 sobres.",
                "David tiene 6 € y compra sobres de 2 € cada uno.",
                "David tiene 23 € y compra sobres de 2 €."
              ],
              "correcta": 2,
              "ayuda": "Usa el dinero que le ha sobrado (6 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: David tiene 6 € y compra sobres de 2 € cada uno."
            },
            {
              "pregunta": "Con 6 €, ¿cuántos sobres de 2 € puede comprar? (6 ÷ 2)",
              "opciones": [
                "2 sobres",
                "4 sobres",
                "8 sobres",
                "3 sobres"
              ],
              "correcta": 3,
              "ayuda": "Divide 6 entre 2 (6 ÷ 2 = 3).",
              "resultado": "6 ÷ 2 = 3 sobres compra David"
            }
          ]
        },
        {
          "id": 106,
          "operaciones": 2,
          "enunciado": "Óscar tiene 26 €. Le da 10 € a Irene. Con lo que le queda, compra sobres de pegatinas que valen 2 € cada uno. ¿Cuántos sobres de pegatinas compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Óscar al principio?",
              "opciones": [
                "10 €",
                "26 €",
                "2 €",
                "16 €"
              ],
              "correcta": 1,
              "ayuda": "Lee la primera frase del problema: 'Óscar tiene 26 €'.",
              "resultado": "Dato inicial: Óscar tiene 26 €"
            },
            {
              "pregunta": "¿Qué hace Óscar después?",
              "opciones": [
                "Guarda el dinero en la hucha",
                "Encuentra dinero en el suelo",
                "Compra un juguete",
                "Le da dinero a Irene"
              ],
              "correcta": 3,
              "ayuda": "Fíjate en la segunda frase: 'Le da 10 € a Irene.'.",
              "resultado": "Primera acción: le da dinero a irene"
            },
            {
              "pregunta": "¿Cuánto dinero le da a Irene?",
              "opciones": [
                "26 €",
                "2 €",
                "16 €",
                "10 €"
              ],
              "correcta": 3,
              "ayuda": "El enunciado indica la cantidad de 10 €.",
              "resultado": "Cantidad: 10 €"
            },
            {
              "pregunta": "Si tenía 26 € y gasta o da 10 €, ¿cuánto dinero le queda? (26 - 10)",
              "opciones": [
                "36 €",
                "16 €",
                "2 €",
                "10 €"
              ],
              "correcta": 1,
              "ayuda": "Resta los 10 € al dinero inicial (26 €): 26 - 10 = 16.",
              "resultado": "26 € - 10 € = 16 € le quedan a Óscar"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Óscar tiene 10 € y compra 2 sobres de pegatinas.",
                "Óscar tiene 2 € y compra 16 sobres de pegatinas.",
                "Óscar tiene 16 € y los gasta en comprar sobres de pegatinas a 2 € cada uno.",
                "Óscar tiene 26 € y compra sobres de pegatinas de 2 €."
              ],
              "correcta": 2,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (16 €).",
              "resultado": "Nuevo enunciado: Óscar tiene 16 € y los gasta en comprar sobres de pegatinas a 2 € cada uno."
            },
            {
              "pregunta": "Si tiene 16 € y cada sobre vale 2 €, ¿cuántos sobres de pegatinas compra? (16 ÷ 2)",
              "opciones": [
                "14 sobres de pegatinas",
                "2 sobres de pegatinas",
                "18 sobres de pegatinas",
                "8 sobres de pegatinas"
              ],
              "correcta": 3,
              "ayuda": "Reparte los 16 € en grupos de 2 € (16 ÷ 2 = 8).",
              "resultado": "16 ÷ 2 = 8 sobres de pegatinas compra en total"
            }
          ]
        },
        {
          "id": 107,
          "operaciones": 2,
          "enunciado": "Pablo tiene 37 flores. Regala 7. Con las que le quedan, hace ramos de 5 flores. ¿Cuántos ramos hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas flores tiene Pablo al principio?",
              "opciones": [
                "30 flores",
                "7 flores",
                "5 flores",
                "37 flores"
              ],
              "correcta": 3,
              "ayuda": "Mira el inicio del enunciado: 'Pablo tiene 37 flores'.",
              "resultado": "Dato inicial: 37 flores"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Compra más flores",
                "Encuentra flores",
                "Regala flores",
                "Guarda todas sus flores"
              ],
              "correcta": 2,
              "ayuda": "Lee la segunda frase: 'Regala 7'.",
              "resultado": "Primera acción: regala 7 flores"
            },
            {
              "pregunta": "Si tenía 37 flores y regala 7, ¿cuántas le quedan? (37 - 7)",
              "opciones": [
                "44 flores",
                "7 flores",
                "5 flores",
                "30 flores"
              ],
              "correcta": 3,
              "ayuda": "Al quitar 7 de 37, restamos: 37 - 7 = 30.",
              "resultado": "37 - 7 = 30 flores le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Pablo tiene 7 flores y hace ramos de 5.",
                "Pablo pierde 5 flores y le quedan 30.",
                "Pablo tiene 37 flores y hace ramos de 7.",
                "Pablo tiene 30 flores y hace ramos de 5 flores."
              ],
              "correcta": 3,
              "ayuda": "Junta las flores que le han quedado (30) con la pregunta final.",
              "resultado": "Nuevo enunciado: Pablo tiene 30 flores y hace ramos de 5 flores."
            },
            {
              "pregunta": "¿Cuántos ramos de 5 puede hacer con 30 flores? (30 ÷ 5)",
              "opciones": [
                "25 ramos",
                "35 ramos",
                "6 ramos",
                "5 ramos"
              ],
              "correcta": 2,
              "ayuda": "Divide 30 entre 5 (30 ÷ 5 = 6).",
              "resultado": "30 ÷ 5 = 6 ramos hace Pablo"
            }
          ]
        },
        {
          "id": 108,
          "operaciones": 2,
          "enunciado": "Javier compra 5 bandejas de pasteles. En cada una hay 3 pasteles. Después vende 11 pasteles. ¿Cuántas pasteles le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Javier al principio?",
              "opciones": [
                "1 caja con 15 pasteles",
                "5 bandejas de pasteles con 3 pasteles cada una",
                "11 bandejas de pasteles con 3 pasteles",
                "3 bandejas de pasteles con 5 pasteles"
              ],
              "correcta": 1,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 5 bandejas de pasteles de 3 pasteles"
            },
            {
              "pregunta": "¿Cuántas pasteles tiene en total al principio? (5 × 3)",
              "opciones": [
                "15 pasteles",
                "10 pasteles",
                "6 pasteles",
                "8 pasteles"
              ],
              "correcta": 0,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 5 × 3 = 15.",
              "resultado": "5 × 3 = 15 pasteles tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Javier?",
              "opciones": [
                "Regala 3 pasteles",
                "Compra 11 cajas más",
                "Vende 11 pasteles",
                "Vende 5 pasteles"
              ],
              "correcta": 2,
              "ayuda": "Fíjate en la tercera frase: 'Después vende 11 pasteles'.",
              "resultado": "Siguiente acción: vende 11 pasteles"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Javier tiene 8 pasteles y vende 11.",
                "Javier tiene 15 pasteles y vende 11.",
                "Javier tiene 5 pasteles y vende 11.",
                "Javier tiene 15 pasteles y compra 11 más."
              ],
              "correcta": 1,
              "ayuda": "Usa el total que calculaste (15) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Javier tiene 15 pasteles y vende 11."
            },
            {
              "pregunta": "Si tiene 15 pasteles y vende 11, ¿cuántas le quedan? (15 - 11)",
              "opciones": [
                "11 pasteles",
                "14 pasteles",
                "26 pasteles",
                "4 pasteles"
              ],
              "correcta": 3,
              "ayuda": "Resta 11 al total inicial (15): 15 - 11 = 4.",
              "resultado": "15 - 11 = 4 pasteles le quedan"
            }
          ]
        },
        {
          "id": 109,
          "operaciones": 3,
          "enunciado": "En un parque juegan 10 perros. Se van 4 perros. Llegan 12 perros. ¿Cuántos perros hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos perros hay al principio?",
              "opciones": [
                "12 perros",
                "10 perros",
                "6 perros",
                "4 perros"
              ],
              "correcta": 1,
              "ayuda": "Mira el primer dato del problema: 'En un parque juegan 10 perros'.",
              "resultado": "Dato inicial: 10 perros"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "Llegan 4 perros",
                "No cambia nada",
                "Van 12 perros",
                "Van 4 perros"
              ],
              "correcta": 3,
              "ayuda": "Lee la segunda frase: 'Se van 4 perros'.",
              "resultado": "Primera acción: se van 4 perros"
            },
            {
              "pregunta": "Si había 10 perros y se quitan 4, ¿cuántos quedan? (10 - 4)",
              "opciones": [
                "14 perros",
                "6 perros",
                "18 perros",
                "12 perros"
              ],
              "correcta": 1,
              "ayuda": "Resta los 4 a los 10 que había al principio: 10 - 4 = 6.",
              "resultado": "10 - 4 = 6 perros quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En un parque juegan 6 perros y llegan 12.",
                "En un parque juegan 6 perros y se van 12.",
                "En un parque juegan 4 perros y llegan 12.",
                "En un parque juegan 10 perros y llegan 12."
              ],
              "correcta": 0,
              "ayuda": "Sustituye toda la primera parte por 'En un parque juegan 6 perros' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En un parque juegan 6 perros y llegan 12."
            },
            {
              "pregunta": "Si hay 6 perros y se añaden 12, ¿cuántos hay al final? (6 + 12)",
              "opciones": [
                "18 perros",
                "6 perros",
                "21 perros",
                "22 perros"
              ],
              "correcta": 0,
              "ayuda": "Suma los 12 que llegan a los 6 que había: 6 + 12 = 18.",
              "resultado": "6 + 12 = 18 perros hay al final"
            }
          ]
        },
        {
          "id": 110,
          "operaciones": 3,
          "enunciado": "Daniel tiene 19 €. Compra una mochila de 12 € y un llavero de 3 €. Con el dinero que le sobra, compra rotuladores de 2 € cada uno. ¿Cuántos rotuladores compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Daniel al principio?",
              "opciones": [
                "15 €",
                "19 €",
                "12 €",
                "4 €"
              ],
              "correcta": 1,
              "ayuda": "Lee la primera frase: 'Daniel tiene 19 €'.",
              "resultado": "Dato inicial: 19 €"
            },
            {
              "pregunta": "Primero compra una mochila (12 €) y un llavero (3 €). ¿Cuánto gasta en total entre las dos cosas? (12 + 3)",
              "opciones": [
                "15 €",
                "19 €",
                "9 €",
                "4 €"
              ],
              "correcta": 0,
              "ayuda": "Suma los dos precios: 12 + 3 = 15 €.",
              "resultado": "Gasto inicial: 12 € + 3 € = 15 €"
            },
            {
              "pregunta": "Si tenía 19 € y ha gastado 15 €, ¿cuánto dinero le sobra? (19 - 15)",
              "opciones": [
                "15 €",
                "34 €",
                "4 €",
                "2 €"
              ],
              "correcta": 2,
              "ayuda": "Resta lo que se ha gastado (15 €) al dinero que tenía al principio (19 €).",
              "resultado": "19 € - 15 € = 4 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Daniel tiene 15 € y compra rotuladores de 2 €.",
                "Daniel tiene 19 € y compra rotuladores de 2 €.",
                "Daniel tiene 4 € y compra 2 rotuladores.",
                "Daniel tiene 4 € y compra rotuladores de 2 € cada uno."
              ],
              "correcta": 3,
              "ayuda": "Usa el dinero que le ha sobrado (4 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Daniel tiene 4 € y compra rotuladores de 2 € cada uno."
            },
            {
              "pregunta": "Con 4 €, ¿cuántos rotuladores de 2 € puede comprar? (4 ÷ 2)",
              "opciones": [
                "6 rotuladores",
                "4 rotuladores",
                "2 rotuladores",
                "7 rotuladores"
              ],
              "correcta": 2,
              "ayuda": "Divide 4 entre 2 (4 ÷ 2 = 2).",
              "resultado": "4 ÷ 2 = 2 rotuladores compra Daniel"
            }
          ]
        },
        {
          "id": 111,
          "operaciones": 2,
          "enunciado": "Nora tiene 16 €. Compra una mochila que cuesta 4 €. Con lo que le queda, compra bolígrafos que valen 4 € cada uno. ¿Cuántos bolígrafos compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Nora al principio?",
              "opciones": [
                "14 €",
                "4 €",
                "12 €",
                "16 €"
              ],
              "correcta": 3,
              "ayuda": "Lee la primera frase del problema: 'Nora tiene 16 €'.",
              "resultado": "Dato inicial: Nora tiene 16 €"
            },
            {
              "pregunta": "¿Qué hace Nora después?",
              "opciones": [
                "Pierde su cartera",
                "Compra una mochila",
                "Encuentra dinero en el suelo",
                "Le regala dinero a Noa"
              ],
              "correcta": 1,
              "ayuda": "Fíjate en la segunda frase: 'Compra una mochila que cuesta 4 €.'.",
              "resultado": "Primera acción: compra una mochila"
            },
            {
              "pregunta": "¿Cuánto cuesta una mochila?",
              "opciones": [
                "12 €",
                "8 €",
                "16 €",
                "4 €"
              ],
              "correcta": 3,
              "ayuda": "El enunciado indica la cantidad de 4 €.",
              "resultado": "Cantidad: 4 €"
            },
            {
              "pregunta": "Si tenía 16 € y gasta o da 4 €, ¿cuánto dinero le queda? (16 - 4)",
              "opciones": [
                "4 €",
                "20 €",
                "13 €",
                "12 €"
              ],
              "correcta": 3,
              "ayuda": "Resta los 4 € al dinero inicial (16 €): 16 - 4 = 12.",
              "resultado": "16 € - 4 € = 12 € le quedan a Nora"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Nora tiene 4 € y compra 4 bolígrafos.",
                "Nora tiene 4 € y compra 12 bolígrafos.",
                "Nora tiene 12 € y los gasta en comprar bolígrafos a 4 € cada uno.",
                "Nora tiene 16 € y compra bolígrafos de 4 €."
              ],
              "correcta": 2,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (12 €).",
              "resultado": "Nuevo enunciado: Nora tiene 12 € y los gasta en comprar bolígrafos a 4 € cada uno."
            },
            {
              "pregunta": "Si tiene 12 € y cada bolígrafo vale 4 €, ¿cuántos bolígrafos compra? (12 ÷ 4)",
              "opciones": [
                "3 bolígrafos",
                "8 bolígrafos",
                "16 bolígrafos",
                "4 bolígrafos"
              ],
              "correcta": 0,
              "ayuda": "Reparte los 12 € en grupos de 4 € (12 ÷ 4 = 3).",
              "resultado": "12 ÷ 4 = 3 bolígrafos compra en total"
            }
          ]
        },
        {
          "id": 112,
          "operaciones": 2,
          "enunciado": "Emma tiene 26 cartas. Pierde 8. Con las que le quedan, hace montones de 3 cartas. ¿Cuántos montones hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas cartas tiene Emma al principio?",
              "opciones": [
                "26 cartas",
                "18 cartas",
                "3 cartas",
                "8 cartas"
              ],
              "correcta": 0,
              "ayuda": "Mira el inicio del enunciado: 'Emma tiene 26 cartas'.",
              "resultado": "Dato inicial: 26 cartas"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Guarda todas sus cartas",
                "Encuentra cartas",
                "Compra más cartas",
                "Pierde cartas"
              ],
              "correcta": 3,
              "ayuda": "Lee la segunda frase: 'Pierde 8'.",
              "resultado": "Primera acción: pierde 8 cartas"
            },
            {
              "pregunta": "Si tenía 26 cartas y pierde 8, ¿cuántas le quedan? (26 - 8)",
              "opciones": [
                "34 cartas",
                "8 cartas",
                "18 cartas",
                "3 cartas"
              ],
              "correcta": 2,
              "ayuda": "Al quitar 8 de 26, restamos: 26 - 8 = 18.",
              "resultado": "26 - 8 = 18 cartas le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Emma tiene 26 cartas y hace montones de 8.",
                "Emma pierde 3 cartas y le quedan 18.",
                "Emma tiene 18 cartas y hace montones de 3 cartas.",
                "Emma tiene 8 cartas y hace montones de 3."
              ],
              "correcta": 2,
              "ayuda": "Junta las cartas que le han quedado (18) con la pregunta final.",
              "resultado": "Nuevo enunciado: Emma tiene 18 cartas y hace montones de 3 cartas."
            },
            {
              "pregunta": "¿Cuántos montones de 3 puede hacer con 18 cartas? (18 ÷ 3)",
              "opciones": [
                "21 montones",
                "3 montones",
                "15 montones",
                "6 montones"
              ],
              "correcta": 3,
              "ayuda": "Divide 18 entre 3 (18 ÷ 3 = 6).",
              "resultado": "18 ÷ 3 = 6 montones hace Emma"
            }
          ]
        },
        {
          "id": 113,
          "operaciones": 2,
          "enunciado": "Lucas compra 6 cajas de bombones. En cada una hay 3 bombones. Después se come 8 bombones. ¿Cuántas bombones le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Lucas al principio?",
              "opciones": [
                "1 caja con 18 bombones",
                "8 cajas de bombones con 3 bombones",
                "6 cajas de bombones con 3 bombones cada una",
                "3 cajas de bombones con 6 bombones"
              ],
              "correcta": 2,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 6 cajas de bombones de 3 bombones"
            },
            {
              "pregunta": "¿Cuántas bombones tiene en total al principio? (6 × 3)",
              "opciones": [
                "18 bombones",
                "12 bombones",
                "6 bombones",
                "9 bombones"
              ],
              "correcta": 0,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 6 × 3 = 18.",
              "resultado": "6 × 3 = 18 bombones tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Lucas?",
              "opciones": [
                "Regala 3 bombones",
                "Se come 8 bombones",
                "Compra 8 cajas más",
                "Se come 6 bombones"
              ],
              "correcta": 1,
              "ayuda": "Fíjate en la tercera frase: 'Después se come 8 bombones'.",
              "resultado": "Siguiente acción: se come 8 bombones"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Lucas tiene 6 bombones y se come 8.",
                "Lucas tiene 18 bombones y se come 8.",
                "Lucas tiene 9 bombones y se come 8.",
                "Lucas tiene 18 bombones y compra 8 más."
              ],
              "correcta": 1,
              "ayuda": "Usa el total que calculaste (18) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Lucas tiene 18 bombones y se come 8."
            },
            {
              "pregunta": "Si tiene 18 bombones y se come 8, ¿cuántas le quedan? (18 - 8)",
              "opciones": [
                "26 bombones",
                "10 bombones",
                "8 bombones",
                "17 bombones"
              ],
              "correcta": 1,
              "ayuda": "Resta 8 al total inicial (18): 18 - 8 = 10.",
              "resultado": "18 - 8 = 10 bombones le quedan"
            }
          ]
        },
        {
          "id": 114,
          "operaciones": 3,
          "enunciado": "En una tienda hay 18 clientes. Se marchan 4 clientes. Llegan 2 clientes. ¿Cuántos clientes hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos clientes hay al principio?",
              "opciones": [
                "4 clientes",
                "2 clientes",
                "18 clientes",
                "14 clientes"
              ],
              "correcta": 2,
              "ayuda": "Mira el primer dato del problema: 'En una tienda hay 18 clientes'.",
              "resultado": "Dato inicial: 18 clientes"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "Llegan 4 clientes",
                "Marchan 4 clientes",
                "Marchan 2 clientes",
                "No cambia nada"
              ],
              "correcta": 1,
              "ayuda": "Lee la segunda frase: 'Se marchan 4 clientes'.",
              "resultado": "Primera acción: se marchan 4 clientes"
            },
            {
              "pregunta": "Si había 18 clientes y se quitan 4, ¿cuántos quedan? (18 - 4)",
              "opciones": [
                "14 clientes",
                "2 clientes",
                "16 clientes",
                "22 clientes"
              ],
              "correcta": 0,
              "ayuda": "Resta los 4 a los 18 que había al principio: 18 - 4 = 14.",
              "resultado": "18 - 4 = 14 clientes quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En una tienda hay 14 clientes y llegan 2.",
                "En una tienda hay 18 clientes y llegan 2.",
                "En una tienda hay 4 clientes y llegan 2.",
                "En una tienda hay 14 clientes y se marchan 2."
              ],
              "correcta": 0,
              "ayuda": "Sustituye toda la primera parte por 'En una tienda hay 14 clientes' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En una tienda hay 14 clientes y llegan 2."
            },
            {
              "pregunta": "Si hay 14 clientes y se añaden 2, ¿cuántos hay al final? (14 + 2)",
              "opciones": [
                "20 clientes",
                "14 clientes",
                "16 clientes",
                "12 clientes"
              ],
              "correcta": 2,
              "ayuda": "Suma los 2 que llegan a los 14 que había: 14 + 2 = 16.",
              "resultado": "14 + 2 = 16 clientes hay al final"
            }
          ]
        },
        {
          "id": 115,
          "operaciones": 3,
          "enunciado": "Adrián tiene 33 €. Compra un juego de 11 € y un cinturón de 6 €. Con el dinero que le sobra, compra libretas de 4 € cada una. ¿Cuántos libretas compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Adrián al principio?",
              "opciones": [
                "17 €",
                "11 €",
                "33 €",
                "16 €"
              ],
              "correcta": 2,
              "ayuda": "Lee la primera frase: 'Adrián tiene 33 €'.",
              "resultado": "Dato inicial: 33 €"
            },
            {
              "pregunta": "Primero compra un juego (11 €) y un cinturón (6 €). ¿Cuánto gasta en total entre las dos cosas? (11 + 6)",
              "opciones": [
                "33 €",
                "16 €",
                "17 €",
                "5 €"
              ],
              "correcta": 2,
              "ayuda": "Suma los dos precios: 11 + 6 = 17 €.",
              "resultado": "Gasto inicial: 11 € + 6 € = 17 €"
            },
            {
              "pregunta": "Si tenía 33 € y ha gastado 17 €, ¿cuánto dinero le sobra? (33 - 17)",
              "opciones": [
                "4 €",
                "16 €",
                "17 €",
                "50 €"
              ],
              "correcta": 1,
              "ayuda": "Resta lo que se ha gastado (17 €) al dinero que tenía al principio (33 €).",
              "resultado": "33 € - 17 € = 16 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Adrián tiene 33 € y compra libretas de 4 €.",
                "Adrián tiene 17 € y compra libretas de 4 €.",
                "Adrián tiene 16 € y compra 4 libretas.",
                "Adrián tiene 16 € y compra libretas de 4 € cada una."
              ],
              "correcta": 3,
              "ayuda": "Usa el dinero que le ha sobrado (16 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Adrián tiene 16 € y compra libretas de 4 € cada una."
            },
            {
              "pregunta": "Con 16 €, ¿cuántos libretas de 4 € puede comprar? (16 ÷ 4)",
              "opciones": [
                "4 libretas",
                "10 libretas",
                "12 libretas",
                "20 libretas"
              ],
              "correcta": 0,
              "ayuda": "Divide 16 entre 4 (16 ÷ 4 = 4).",
              "resultado": "16 ÷ 4 = 4 libretas compra Adrián"
            }
          ]
        },
        {
          "id": 116,
          "operaciones": 2,
          "enunciado": "David tiene 20 €. Le da 12 € a Gonzalo. Con lo que le queda, compra gomas de borrar que valen 4 € cada una. ¿Cuántos gomas de borrar compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene David al principio?",
              "opciones": [
                "20 €",
                "4 €",
                "12 €",
                "8 €"
              ],
              "correcta": 0,
              "ayuda": "Lee la primera frase del problema: 'David tiene 20 €'.",
              "resultado": "Dato inicial: David tiene 20 €"
            },
            {
              "pregunta": "¿Qué hace David después?",
              "opciones": [
                "Encuentra dinero en el suelo",
                "Compra un juguete",
                "Le da dinero a Gonzalo",
                "Guarda el dinero en la hucha"
              ],
              "correcta": 2,
              "ayuda": "Fíjate en la segunda frase: 'Le da 12 € a Gonzalo.'.",
              "resultado": "Primera acción: le da dinero a gonzalo"
            },
            {
              "pregunta": "¿Cuánto dinero le da a Gonzalo?",
              "opciones": [
                "12 €",
                "20 €",
                "8 €",
                "4 €"
              ],
              "correcta": 0,
              "ayuda": "El enunciado indica la cantidad de 12 €.",
              "resultado": "Cantidad: 12 €"
            },
            {
              "pregunta": "Si tenía 20 € y gasta o da 12 €, ¿cuánto dinero le queda? (20 - 12)",
              "opciones": [
                "12 €",
                "4 €",
                "8 €",
                "32 €"
              ],
              "correcta": 2,
              "ayuda": "Resta los 12 € al dinero inicial (20 €): 20 - 12 = 8.",
              "resultado": "20 € - 12 € = 8 € le quedan a David"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "David tiene 8 € y los gasta en comprar gomas de borrar a 4 € cada una.",
                "David tiene 4 € y compra 8 gomas de borrar.",
                "David tiene 12 € y compra 4 gomas de borrar.",
                "David tiene 20 € y compra gomas de borrar de 4 €."
              ],
              "correcta": 0,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (8 €).",
              "resultado": "Nuevo enunciado: David tiene 8 € y los gasta en comprar gomas de borrar a 4 € cada una."
            },
            {
              "pregunta": "Si tiene 8 € y cada goma vale 4 €, ¿cuántos gomas de borrar compra? (8 ÷ 4)",
              "opciones": [
                "12 gomas de borrar",
                "2 gomas de borrar",
                "5 gomas de borrar",
                "4 gomas de borrar"
              ],
              "correcta": 1,
              "ayuda": "Reparte los 8 € en grupos de 4 € (8 ÷ 4 = 2).",
              "resultado": "8 ÷ 4 = 2 gomas de borrar compra en total"
            }
          ]
        },
        {
          "id": 117,
          "operaciones": 2,
          "enunciado": "Carlos tiene 14 rotuladores. Pierde 2. Con las que le quedan, los mete en botes de 3 rotuladores. ¿Cuántos botes hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas rotuladores tiene Carlos al principio?",
              "opciones": [
                "14 rotuladores",
                "2 rotuladores",
                "12 rotuladores",
                "3 rotuladores"
              ],
              "correcta": 0,
              "ayuda": "Mira el inicio del enunciado: 'Carlos tiene 14 rotuladores'.",
              "resultado": "Dato inicial: 14 rotuladores"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Pierde rotuladores",
                "Guarda todas sus rotuladores",
                "Compra más rotuladores",
                "Encuentra rotuladores"
              ],
              "correcta": 0,
              "ayuda": "Lee la segunda frase: 'Pierde 2'.",
              "resultado": "Primera acción: pierde 2 rotuladores"
            },
            {
              "pregunta": "Si tenía 14 rotuladores y pierde 2, ¿cuántas le quedan? (14 - 2)",
              "opciones": [
                "16 rotuladores",
                "12 rotuladores",
                "2 rotuladores",
                "3 rotuladores"
              ],
              "correcta": 1,
              "ayuda": "Al quitar 2 de 14, restamos: 14 - 2 = 12.",
              "resultado": "14 - 2 = 12 rotuladores le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Carlos pierde 3 rotuladores y le quedan 12.",
                "Carlos tiene 14 rotuladores y los mete en botes de 2.",
                "Carlos tiene 12 rotuladores y los mete en botes de 3 rotuladores.",
                "Carlos tiene 2 rotuladores y los mete en botes de 3."
              ],
              "correcta": 2,
              "ayuda": "Junta las rotuladores que le han quedado (12) con la pregunta final.",
              "resultado": "Nuevo enunciado: Carlos tiene 12 rotuladores y los mete en botes de 3 rotuladores."
            },
            {
              "pregunta": "¿Cuántos botes de 3 puede hacer con 12 rotuladores? (12 ÷ 3)",
              "opciones": [
                "15 botes",
                "4 botes",
                "3 botes",
                "9 botes"
              ],
              "correcta": 1,
              "ayuda": "Divide 12 entre 3 (12 ÷ 3 = 4).",
              "resultado": "12 ÷ 3 = 4 botes hace Carlos"
            }
          ]
        },
        {
          "id": 118,
          "operaciones": 2,
          "enunciado": "Sofía compra 3 cajas de lápices. En cada una hay 3 lápices. Después regala 6 lápices. ¿Cuántas lápices le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Sofía al principio?",
              "opciones": [
                "6 cajas de lápices con 3 lápices",
                "3 cajas de lápices con 3 lápices",
                "3 cajas de lápices con 3 lápices cada una",
                "1 caja con 9 lápices"
              ],
              "correcta": 2,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 3 cajas de lápices de 3 lápices"
            },
            {
              "pregunta": "¿Cuántas lápices tiene en total al principio? (3 × 3)",
              "opciones": [
                "15 lápices",
                "6 lápices",
                "9 lápices",
                "14 lápices"
              ],
              "correcta": 2,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 3 × 3 = 9.",
              "resultado": "3 × 3 = 9 lápices tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Sofía?",
              "opciones": [
                "Regala 6 lápices",
                "Regala 3 lápices",
                "Compra 6 cajas más",
                "Regala 3 lápices"
              ],
              "correcta": 0,
              "ayuda": "Fíjate en la tercera frase: 'Después regala 6 lápices'.",
              "resultado": "Siguiente acción: regala 6 lápices"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Sofía tiene 9 lápices y compra 6 más.",
                "Sofía tiene 9 lápices y regala 6.",
                "Sofía tiene 3 lápices y regala 6.",
                "Sofía tiene 6 lápices y regala 6."
              ],
              "correcta": 1,
              "ayuda": "Usa el total que calculaste (9) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Sofía tiene 9 lápices y regala 6."
            },
            {
              "pregunta": "Si tiene 9 lápices y regala 6, ¿cuántas le quedan? (9 - 6)",
              "opciones": [
                "8 lápices",
                "3 lápices",
                "6 lápices",
                "15 lápices"
              ],
              "correcta": 1,
              "ayuda": "Resta 6 al total inicial (9): 9 - 6 = 3.",
              "resultado": "9 - 6 = 3 lápices le quedan"
            }
          ]
        },
        {
          "id": 119,
          "operaciones": 3,
          "enunciado": "En una cesta hay 23 manzanas. Se sacan 10 manzanas. Se meten 5 manzanas. ¿Cuántos manzanas hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos manzanas hay al principio?",
              "opciones": [
                "23 manzanas",
                "10 manzanas",
                "13 manzanas",
                "5 manzanas"
              ],
              "correcta": 0,
              "ayuda": "Mira el primer dato del problema: 'En una cesta hay 23 manzanas'.",
              "resultado": "Dato inicial: 23 manzanas"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "Meten 10 manzanas",
                "Sacan 10 manzanas",
                "Sacan 5 manzanas",
                "No cambia nada"
              ],
              "correcta": 1,
              "ayuda": "Lee la segunda frase: 'Se sacan 10 manzanas'.",
              "resultado": "Primera acción: se sacan 10 manzanas"
            },
            {
              "pregunta": "Si había 23 manzanas y se quitan 10, ¿cuántos quedan? (23 - 10)",
              "opciones": [
                "33 manzanas",
                "5 manzanas",
                "18 manzanas",
                "13 manzanas"
              ],
              "correcta": 3,
              "ayuda": "Resta los 10 a los 23 que había al principio: 23 - 10 = 13.",
              "resultado": "23 - 10 = 13 manzanas quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En una cesta hay 10 manzanas y se meten 5.",
                "En una cesta hay 13 manzanas y se sacan 5.",
                "En una cesta hay 23 manzanas y se meten 5.",
                "En una cesta hay 13 manzanas y se meten 5."
              ],
              "correcta": 3,
              "ayuda": "Sustituye toda la primera parte por 'En una cesta hay 13 manzanas' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En una cesta hay 13 manzanas y se meten 5."
            },
            {
              "pregunta": "Si hay 13 manzanas y se añaden 5, ¿cuántos hay al final? (13 + 5)",
              "opciones": [
                "18 manzanas",
                "13 manzanas",
                "8 manzanas",
                "28 manzanas"
              ],
              "correcta": 0,
              "ayuda": "Suma los 5 que llegan a los 13 que había: 13 + 5 = 18.",
              "resultado": "13 + 5 = 18 manzanas hay al final"
            }
          ]
        },
        {
          "id": 120,
          "operaciones": 3,
          "enunciado": "Claudia tiene 33 €. Compra un juego de 11 € y una bufanda de 7 €. Con el dinero que le sobra, compra libretas de 3 € cada una. ¿Cuántos libretas compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Claudia al principio?",
              "opciones": [
                "18 €",
                "33 €",
                "15 €",
                "11 €"
              ],
              "correcta": 1,
              "ayuda": "Lee la primera frase: 'Claudia tiene 33 €'.",
              "resultado": "Dato inicial: 33 €"
            },
            {
              "pregunta": "Primero compra un juego (11 €) y una bufanda (7 €). ¿Cuánto gasta en total entre las dos cosas? (11 + 7)",
              "opciones": [
                "4 €",
                "15 €",
                "33 €",
                "18 €"
              ],
              "correcta": 3,
              "ayuda": "Suma los dos precios: 11 + 7 = 18 €.",
              "resultado": "Gasto inicial: 11 € + 7 € = 18 €"
            },
            {
              "pregunta": "Si tenía 33 € y ha gastado 18 €, ¿cuánto dinero le sobra? (33 - 18)",
              "opciones": [
                "18 €",
                "51 €",
                "15 €",
                "3 €"
              ],
              "correcta": 2,
              "ayuda": "Resta lo que se ha gastado (18 €) al dinero que tenía al principio (33 €).",
              "resultado": "33 € - 18 € = 15 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Claudia tiene 33 € y compra libretas de 3 €.",
                "Claudia tiene 15 € y compra libretas de 3 € cada una.",
                "Claudia tiene 18 € y compra libretas de 3 €.",
                "Claudia tiene 15 € y compra 3 libretas."
              ],
              "correcta": 1,
              "ayuda": "Usa el dinero que le ha sobrado (15 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Claudia tiene 15 € y compra libretas de 3 € cada una."
            },
            {
              "pregunta": "Con 15 €, ¿cuántos libretas de 3 € puede comprar? (15 ÷ 3)",
              "opciones": [
                "3 libretas",
                "12 libretas",
                "18 libretas",
                "5 libretas"
              ],
              "correcta": 3,
              "ayuda": "Divide 15 entre 3 (15 ÷ 3 = 5).",
              "resultado": "15 ÷ 3 = 5 libretas compra Claudia"
            }
          ]
        },
        {
          "id": 121,
          "operaciones": 2,
          "enunciado": "Julia tiene 16 €. Le da 4 € a Marta. Con lo que le queda, compra lápices que valen 3 € cada uno. ¿Cuántos lápices compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Julia al principio?",
              "opciones": [
                "4 €",
                "16 €",
                "3 €",
                "12 €"
              ],
              "correcta": 1,
              "ayuda": "Lee la primera frase del problema: 'Julia tiene 16 €'.",
              "resultado": "Dato inicial: Julia tiene 16 €"
            },
            {
              "pregunta": "¿Qué hace Julia después?",
              "opciones": [
                "Encuentra dinero en el suelo",
                "Guarda el dinero en la hucha",
                "Le da dinero a Marta",
                "Compra un juguete"
              ],
              "correcta": 2,
              "ayuda": "Fíjate en la segunda frase: 'Le da 4 € a Marta.'.",
              "resultado": "Primera acción: le da dinero a marta"
            },
            {
              "pregunta": "¿Cuánto dinero le da a Marta?",
              "opciones": [
                "4 €",
                "16 €",
                "3 €",
                "12 €"
              ],
              "correcta": 0,
              "ayuda": "El enunciado indica la cantidad de 4 €.",
              "resultado": "Cantidad: 4 €"
            },
            {
              "pregunta": "Si tenía 16 € y gasta o da 4 €, ¿cuánto dinero le queda? (16 - 4)",
              "opciones": [
                "20 €",
                "4 €",
                "3 €",
                "12 €"
              ],
              "correcta": 3,
              "ayuda": "Resta los 4 € al dinero inicial (16 €): 16 - 4 = 12.",
              "resultado": "16 € - 4 € = 12 € le quedan a Julia"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Julia tiene 16 € y compra lápices de 3 €.",
                "Julia tiene 3 € y compra 12 lápices.",
                "Julia tiene 12 € y los gasta en comprar lápices a 3 € cada uno.",
                "Julia tiene 4 € y compra 3 lápices."
              ],
              "correcta": 2,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (12 €).",
              "resultado": "Nuevo enunciado: Julia tiene 12 € y los gasta en comprar lápices a 3 € cada uno."
            },
            {
              "pregunta": "Si tiene 12 € y cada lápiz vale 3 €, ¿cuántos lápices compra? (12 ÷ 3)",
              "opciones": [
                "9 lápices",
                "4 lápices",
                "3 lápices",
                "15 lápices"
              ],
              "correcta": 1,
              "ayuda": "Reparte los 12 € en grupos de 3 € (12 ÷ 3 = 4).",
              "resultado": "12 ÷ 3 = 4 lápices compra en total"
            }
          ]
        },
        {
          "id": 122,
          "operaciones": 2,
          "enunciado": "Sergio tiene 21 flores. Regala 7. Con las que le quedan, hace ramos de 2 flores. ¿Cuántos ramos hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas flores tiene Sergio al principio?",
              "opciones": [
                "7 flores",
                "14 flores",
                "2 flores",
                "21 flores"
              ],
              "correcta": 3,
              "ayuda": "Mira el inicio del enunciado: 'Sergio tiene 21 flores'.",
              "resultado": "Dato inicial: 21 flores"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Regala flores",
                "Compra más flores",
                "Guarda todas sus flores",
                "Encuentra flores"
              ],
              "correcta": 0,
              "ayuda": "Lee la segunda frase: 'Regala 7'.",
              "resultado": "Primera acción: regala 7 flores"
            },
            {
              "pregunta": "Si tenía 21 flores y regala 7, ¿cuántas le quedan? (21 - 7)",
              "opciones": [
                "14 flores",
                "7 flores",
                "2 flores",
                "28 flores"
              ],
              "correcta": 0,
              "ayuda": "Al quitar 7 de 21, restamos: 21 - 7 = 14.",
              "resultado": "21 - 7 = 14 flores le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Sergio tiene 14 flores y hace ramos de 2 flores.",
                "Sergio pierde 2 flores y le quedan 14.",
                "Sergio tiene 7 flores y hace ramos de 2.",
                "Sergio tiene 21 flores y hace ramos de 7."
              ],
              "correcta": 0,
              "ayuda": "Junta las flores que le han quedado (14) con la pregunta final.",
              "resultado": "Nuevo enunciado: Sergio tiene 14 flores y hace ramos de 2 flores."
            },
            {
              "pregunta": "¿Cuántos ramos de 2 puede hacer con 14 flores? (14 ÷ 2)",
              "opciones": [
                "7 ramos",
                "16 ramos",
                "2 ramos",
                "12 ramos"
              ],
              "correcta": 0,
              "ayuda": "Divide 14 entre 2 (14 ÷ 2 = 7).",
              "resultado": "14 ÷ 2 = 7 ramos hace Sergio"
            }
          ]
        },
        {
          "id": 123,
          "operaciones": 2,
          "enunciado": "Elena compra 4 cajas de lápices. En cada una hay 6 lápices. Después regala 21 lápices. ¿Cuántas lápices le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Elena al principio?",
              "opciones": [
                "1 caja con 24 lápices",
                "6 cajas de lápices con 4 lápices",
                "21 cajas de lápices con 6 lápices",
                "4 cajas de lápices con 6 lápices cada una"
              ],
              "correcta": 3,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 4 cajas de lápices de 6 lápices"
            },
            {
              "pregunta": "¿Cuántas lápices tiene en total al principio? (4 × 6)",
              "opciones": [
                "24 lápices",
                "8 lápices",
                "12 lápices",
                "10 lápices"
              ],
              "correcta": 0,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 4 × 6 = 24.",
              "resultado": "4 × 6 = 24 lápices tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Elena?",
              "opciones": [
                "Regala 21 lápices",
                "Regala 6 lápices",
                "Compra 21 cajas más",
                "Regala 4 lápices"
              ],
              "correcta": 0,
              "ayuda": "Fíjate en la tercera frase: 'Después regala 21 lápices'.",
              "resultado": "Siguiente acción: regala 21 lápices"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Elena tiene 24 lápices y regala 21.",
                "Elena tiene 4 lápices y regala 21.",
                "Elena tiene 24 lápices y compra 21 más.",
                "Elena tiene 10 lápices y regala 21."
              ],
              "correcta": 0,
              "ayuda": "Usa el total que calculaste (24) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Elena tiene 24 lápices y regala 21."
            },
            {
              "pregunta": "Si tiene 24 lápices y regala 21, ¿cuántas le quedan? (24 - 21)",
              "opciones": [
                "45 lápices",
                "21 lápices",
                "23 lápices",
                "3 lápices"
              ],
              "correcta": 3,
              "ayuda": "Resta 21 al total inicial (24): 24 - 21 = 3.",
              "resultado": "24 - 21 = 3 lápices le quedan"
            }
          ]
        },
        {
          "id": 124,
          "operaciones": 3,
          "enunciado": "En una cesta hay 18 manzanas. Se sacan 9 manzanas. Se meten 4 manzanas. ¿Cuántos manzanas hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos manzanas hay al principio?",
              "opciones": [
                "4 manzanas",
                "17 manzanas",
                "9 manzanas",
                "18 manzanas"
              ],
              "correcta": 3,
              "ayuda": "Mira el primer dato del problema: 'En una cesta hay 18 manzanas'.",
              "resultado": "Dato inicial: 18 manzanas"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "No cambia nada",
                "Sacan 4 manzanas",
                "Sacan 9 manzanas",
                "Meten 9 manzanas"
              ],
              "correcta": 2,
              "ayuda": "Lee la segunda frase: 'Se sacan 9 manzanas'.",
              "resultado": "Primera acción: se sacan 9 manzanas"
            },
            {
              "pregunta": "Si había 18 manzanas y se quitan 9, ¿cuántos quedan? (18 - 9)",
              "opciones": [
                "13 manzanas",
                "4 manzanas",
                "9 manzanas",
                "27 manzanas"
              ],
              "correcta": 2,
              "ayuda": "Resta los 9 a los 18 que había al principio: 18 - 9 = 9.",
              "resultado": "18 - 9 = 9 manzanas quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En una cesta hay 9 manzanas y se meten 4.",
                "En una cesta hay 18 manzanas y se meten 4.",
                "En una cesta hay 9 manzanas y se sacan 4."
              ],
              "correcta": 0,
              "ayuda": "Sustituye toda la primera parte por 'En una cesta hay 9 manzanas' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En una cesta hay 9 manzanas y se meten 4."
            },
            {
              "pregunta": "Si hay 9 manzanas y se añaden 4, ¿cuántos hay al final? (9 + 4)",
              "opciones": [
                "13 manzanas",
                "22 manzanas",
                "5 manzanas",
                "9 manzanas"
              ],
              "correcta": 0,
              "ayuda": "Suma los 4 que llegan a los 9 que había: 9 + 4 = 13.",
              "resultado": "9 + 4 = 13 manzanas hay al final"
            }
          ]
        },
        {
          "id": 125,
          "operaciones": 3,
          "enunciado": "Carlos tiene 20 €. Compra un juego de 11 € y un estuche de 5 €. Con el dinero que le sobra, compra cuentos de 2 € cada uno. ¿Cuántos cuentos compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Carlos al principio?",
              "opciones": [
                "11 €",
                "4 €",
                "20 €",
                "16 €"
              ],
              "correcta": 2,
              "ayuda": "Lee la primera frase: 'Carlos tiene 20 €'.",
              "resultado": "Dato inicial: 20 €"
            },
            {
              "pregunta": "Primero compra un juego (11 €) y un estuche (5 €). ¿Cuánto gasta en total entre las dos cosas? (11 + 5)",
              "opciones": [
                "16 €",
                "20 €",
                "4 €",
                "6 €"
              ],
              "correcta": 0,
              "ayuda": "Suma los dos precios: 11 + 5 = 16 €.",
              "resultado": "Gasto inicial: 11 € + 5 € = 16 €"
            },
            {
              "pregunta": "Si tenía 20 € y ha gastado 16 €, ¿cuánto dinero le sobra? (20 - 16)",
              "opciones": [
                "4 €",
                "16 €",
                "36 €",
                "2 €"
              ],
              "correcta": 0,
              "ayuda": "Resta lo que se ha gastado (16 €) al dinero que tenía al principio (20 €).",
              "resultado": "20 € - 16 € = 4 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Carlos tiene 20 € y compra cuentos de 2 €.",
                "Carlos tiene 16 € y compra cuentos de 2 €.",
                "Carlos tiene 4 € y compra 2 cuentos.",
                "Carlos tiene 4 € y compra cuentos de 2 € cada uno."
              ],
              "correcta": 3,
              "ayuda": "Usa el dinero que le ha sobrado (4 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Carlos tiene 4 € y compra cuentos de 2 € cada uno."
            },
            {
              "pregunta": "Con 4 €, ¿cuántos cuentos de 2 € puede comprar? (4 ÷ 2)",
              "opciones": [
                "7 cuentos",
                "4 cuentos",
                "6 cuentos",
                "2 cuentos"
              ],
              "correcta": 3,
              "ayuda": "Divide 4 entre 2 (4 ÷ 2 = 2).",
              "resultado": "4 ÷ 2 = 2 cuentos compra Carlos"
            }
          ]
        },
        {
          "id": 126,
          "operaciones": 2,
          "enunciado": "Carla tiene 17 €. Le da 5 € a Valeria. Con lo que le queda, compra sobres de pegatinas que valen 3 € cada uno. ¿Cuántos sobres de pegatinas compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Carla al principio?",
              "opciones": [
                "17 €",
                "12 €",
                "5 €",
                "3 €"
              ],
              "correcta": 0,
              "ayuda": "Lee la primera frase del problema: 'Carla tiene 17 €'.",
              "resultado": "Dato inicial: Carla tiene 17 €"
            },
            {
              "pregunta": "¿Qué hace Carla después?",
              "opciones": [
                "Compra un juguete",
                "Encuentra dinero en el suelo",
                "Le da dinero a Valeria",
                "Guarda el dinero en la hucha"
              ],
              "correcta": 2,
              "ayuda": "Fíjate en la segunda frase: 'Le da 5 € a Valeria.'.",
              "resultado": "Primera acción: le da dinero a valeria"
            },
            {
              "pregunta": "¿Cuánto dinero le da a Valeria?",
              "opciones": [
                "17 €",
                "5 €",
                "12 €",
                "3 €"
              ],
              "correcta": 1,
              "ayuda": "El enunciado indica la cantidad de 5 €.",
              "resultado": "Cantidad: 5 €"
            },
            {
              "pregunta": "Si tenía 17 € y gasta o da 5 €, ¿cuánto dinero le queda? (17 - 5)",
              "opciones": [
                "3 €",
                "12 €",
                "5 €",
                "22 €"
              ],
              "correcta": 1,
              "ayuda": "Resta los 5 € al dinero inicial (17 €): 17 - 5 = 12.",
              "resultado": "17 € - 5 € = 12 € le quedan a Carla"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Carla tiene 3 € y compra 12 sobres de pegatinas.",
                "Carla tiene 12 € y los gasta en comprar sobres de pegatinas a 3 € cada uno.",
                "Carla tiene 5 € y compra 3 sobres de pegatinas.",
                "Carla tiene 17 € y compra sobres de pegatinas de 3 €."
              ],
              "correcta": 1,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (12 €).",
              "resultado": "Nuevo enunciado: Carla tiene 12 € y los gasta en comprar sobres de pegatinas a 3 € cada uno."
            },
            {
              "pregunta": "Si tiene 12 € y cada sobre vale 3 €, ¿cuántos sobres de pegatinas compra? (12 ÷ 3)",
              "opciones": [
                "9 sobres de pegatinas",
                "3 sobres de pegatinas",
                "15 sobres de pegatinas",
                "4 sobres de pegatinas"
              ],
              "correcta": 3,
              "ayuda": "Reparte los 12 € en grupos de 3 € (12 ÷ 3 = 4).",
              "resultado": "12 ÷ 3 = 4 sobres de pegatinas compra en total"
            }
          ]
        },
        {
          "id": 127,
          "operaciones": 2,
          "enunciado": "Pablo tiene 28 rotuladores. Pierde 8. Con las que le quedan, los mete en botes de 4 rotuladores. ¿Cuántos botes hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas rotuladores tiene Pablo al principio?",
              "opciones": [
                "8 rotuladores",
                "4 rotuladores",
                "20 rotuladores",
                "28 rotuladores"
              ],
              "correcta": 3,
              "ayuda": "Mira el inicio del enunciado: 'Pablo tiene 28 rotuladores'.",
              "resultado": "Dato inicial: 28 rotuladores"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Guarda todas sus rotuladores",
                "Encuentra rotuladores",
                "Compra más rotuladores",
                "Pierde rotuladores"
              ],
              "correcta": 3,
              "ayuda": "Lee la segunda frase: 'Pierde 8'.",
              "resultado": "Primera acción: pierde 8 rotuladores"
            },
            {
              "pregunta": "Si tenía 28 rotuladores y pierde 8, ¿cuántas le quedan? (28 - 8)",
              "opciones": [
                "36 rotuladores",
                "20 rotuladores",
                "8 rotuladores",
                "4 rotuladores"
              ],
              "correcta": 1,
              "ayuda": "Al quitar 8 de 28, restamos: 28 - 8 = 20.",
              "resultado": "28 - 8 = 20 rotuladores le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Pablo pierde 4 rotuladores y le quedan 20.",
                "Pablo tiene 8 rotuladores y los mete en botes de 4.",
                "Pablo tiene 20 rotuladores y los mete en botes de 4 rotuladores.",
                "Pablo tiene 28 rotuladores y los mete en botes de 8."
              ],
              "correcta": 2,
              "ayuda": "Junta las rotuladores que le han quedado (20) con la pregunta final.",
              "resultado": "Nuevo enunciado: Pablo tiene 20 rotuladores y los mete en botes de 4 rotuladores."
            },
            {
              "pregunta": "¿Cuántos botes de 4 puede hacer con 20 rotuladores? (20 ÷ 4)",
              "opciones": [
                "4 botes",
                "5 botes",
                "16 botes",
                "24 botes"
              ],
              "correcta": 1,
              "ayuda": "Divide 20 entre 4 (20 ÷ 4 = 5).",
              "resultado": "20 ÷ 4 = 5 botes hace Pablo"
            }
          ]
        },
        {
          "id": 128,
          "operaciones": 2,
          "enunciado": "Elena compra 3 bolsas de magdalenas. En cada una hay 6 magdalenas. Después reparte 15 magdalenas. ¿Cuántas magdalenas le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Elena al principio?",
              "opciones": [
                "6 bolsas de magdalenas con 3 magdalenas",
                "15 bolsas de magdalenas con 6 magdalenas",
                "3 bolsas de magdalenas con 6 magdalenas cada una",
                "1 caja con 18 magdalenas"
              ],
              "correcta": 2,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 3 bolsas de magdalenas de 6 magdalenas"
            },
            {
              "pregunta": "¿Cuántas magdalenas tiene en total al principio? (3 × 6)",
              "opciones": [
                "9 magdalenas",
                "6 magdalenas",
                "12 magdalenas",
                "18 magdalenas"
              ],
              "correcta": 3,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 3 × 6 = 18.",
              "resultado": "3 × 6 = 18 magdalenas tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Elena?",
              "opciones": [
                "Reparte 3 magdalenas",
                "Regala 6 magdalenas",
                "Compra 15 cajas más",
                "Reparte 15 magdalenas"
              ],
              "correcta": 3,
              "ayuda": "Fíjate en la tercera frase: 'Después reparte 15 magdalenas'.",
              "resultado": "Siguiente acción: reparte 15 magdalenas"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Elena tiene 9 magdalenas y reparte 15.",
                "Elena tiene 18 magdalenas y compra 15 más.",
                "Elena tiene 18 magdalenas y reparte 15.",
                "Elena tiene 3 magdalenas y reparte 15."
              ],
              "correcta": 2,
              "ayuda": "Usa el total que calculaste (18) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Elena tiene 18 magdalenas y reparte 15."
            },
            {
              "pregunta": "Si tiene 18 magdalenas y reparte 15, ¿cuántas le quedan? (18 - 15)",
              "opciones": [
                "3 magdalenas",
                "33 magdalenas",
                "17 magdalenas",
                "15 magdalenas"
              ],
              "correcta": 0,
              "ayuda": "Resta 15 al total inicial (18): 18 - 15 = 3.",
              "resultado": "18 - 15 = 3 magdalenas le quedan"
            }
          ]
        },
        {
          "id": 129,
          "operaciones": 3,
          "enunciado": "En una tienda hay 16 clientes. Se marchan 7 clientes. Llegan 12 clientes. ¿Cuántos clientes hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos clientes hay al principio?",
              "opciones": [
                "12 clientes",
                "16 clientes",
                "9 clientes",
                "7 clientes"
              ],
              "correcta": 1,
              "ayuda": "Mira el primer dato del problema: 'En una tienda hay 16 clientes'.",
              "resultado": "Dato inicial: 16 clientes"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "Marchan 7 clientes",
                "No cambia nada",
                "Llegan 7 clientes",
                "Marchan 12 clientes"
              ],
              "correcta": 0,
              "ayuda": "Lee la segunda frase: 'Se marchan 7 clientes'.",
              "resultado": "Primera acción: se marchan 7 clientes"
            },
            {
              "pregunta": "Si había 16 clientes y se quitan 7, ¿cuántos quedan? (16 - 7)",
              "opciones": [
                "9 clientes",
                "12 clientes",
                "21 clientes",
                "23 clientes"
              ],
              "correcta": 0,
              "ayuda": "Resta los 7 a los 16 que había al principio: 16 - 7 = 9.",
              "resultado": "16 - 7 = 9 clientes quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En una tienda hay 9 clientes y llegan 12.",
                "En una tienda hay 16 clientes y llegan 12.",
                "En una tienda hay 9 clientes y se marchan 12.",
                "En una tienda hay 7 clientes y llegan 12."
              ],
              "correcta": 0,
              "ayuda": "Sustituye toda la primera parte por 'En una tienda hay 9 clientes' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En una tienda hay 9 clientes y llegan 12."
            },
            {
              "pregunta": "Si hay 9 clientes y se añaden 12, ¿cuántos hay al final? (9 + 12)",
              "opciones": [
                "21 clientes",
                "28 clientes",
                "26 clientes",
                "9 clientes"
              ],
              "correcta": 0,
              "ayuda": "Suma los 12 que llegan a los 9 que había: 9 + 12 = 21.",
              "resultado": "9 + 12 = 21 clientes hay al final"
            }
          ]
        },
        {
          "id": 130,
          "operaciones": 3,
          "enunciado": "Sara tiene 22 €. Compra una gorra de 6 € y unos calcetines de 4 €. Con el dinero que le sobra, compra rotuladores de 3 € cada uno. ¿Cuántos rotuladores compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Sara al principio?",
              "opciones": [
                "6 €",
                "12 €",
                "10 €",
                "22 €"
              ],
              "correcta": 3,
              "ayuda": "Lee la primera frase: 'Sara tiene 22 €'.",
              "resultado": "Dato inicial: 22 €"
            },
            {
              "pregunta": "Primero compra una gorra (6 €) y unos calcetines (4 €). ¿Cuánto gasta en total entre las dos cosas? (6 + 4)",
              "opciones": [
                "2 €",
                "12 €",
                "22 €",
                "10 €"
              ],
              "correcta": 3,
              "ayuda": "Suma los dos precios: 6 + 4 = 10 €.",
              "resultado": "Gasto inicial: 6 € + 4 € = 10 €"
            },
            {
              "pregunta": "Si tenía 22 € y ha gastado 10 €, ¿cuánto dinero le sobra? (22 - 10)",
              "opciones": [
                "10 €",
                "3 €",
                "32 €",
                "12 €"
              ],
              "correcta": 3,
              "ayuda": "Resta lo que se ha gastado (10 €) al dinero que tenía al principio (22 €).",
              "resultado": "22 € - 10 € = 12 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Sara tiene 22 € y compra rotuladores de 3 €.",
                "Sara tiene 10 € y compra rotuladores de 3 €.",
                "Sara tiene 12 € y compra rotuladores de 3 € cada uno.",
                "Sara tiene 12 € y compra 3 rotuladores."
              ],
              "correcta": 2,
              "ayuda": "Usa el dinero que le ha sobrado (12 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Sara tiene 12 € y compra rotuladores de 3 € cada uno."
            },
            {
              "pregunta": "Con 12 €, ¿cuántos rotuladores de 3 € puede comprar? (12 ÷ 3)",
              "opciones": [
                "4 rotuladores",
                "3 rotuladores",
                "15 rotuladores",
                "9 rotuladores"
              ],
              "correcta": 0,
              "ayuda": "Divide 12 entre 3 (12 ÷ 3 = 4).",
              "resultado": "12 ÷ 3 = 4 rotuladores compra Sara"
            }
          ]
        },
        {
          "id": 131,
          "operaciones": 2,
          "enunciado": "Sofía tiene 45 €. Le da 5 € a Adrián. Con lo que le queda, compra chapas que valen 5 € cada una. ¿Cuántos chapas compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Sofía al principio?",
              "opciones": [
                "40 €",
                "42 €",
                "45 €",
                "5 €"
              ],
              "correcta": 2,
              "ayuda": "Lee la primera frase del problema: 'Sofía tiene 45 €'.",
              "resultado": "Dato inicial: Sofía tiene 45 €"
            },
            {
              "pregunta": "¿Qué hace Sofía después?",
              "opciones": [
                "Le da dinero a Adrián",
                "Guarda el dinero en la hucha",
                "Encuentra dinero en el suelo",
                "Compra un juguete"
              ],
              "correcta": 0,
              "ayuda": "Fíjate en la segunda frase: 'Le da 5 € a Adrián.'.",
              "resultado": "Primera acción: le da dinero a adrián"
            },
            {
              "pregunta": "¿Cuánto dinero le da a Adrián?",
              "opciones": [
                "5 €",
                "11 €",
                "45 €",
                "40 €"
              ],
              "correcta": 0,
              "ayuda": "El enunciado indica la cantidad de 5 €.",
              "resultado": "Cantidad: 5 €"
            },
            {
              "pregunta": "Si tenía 45 € y gasta o da 5 €, ¿cuánto dinero le queda? (45 - 5)",
              "opciones": [
                "41 €",
                "40 €",
                "5 €",
                "50 €"
              ],
              "correcta": 1,
              "ayuda": "Resta los 5 € al dinero inicial (45 €): 45 - 5 = 40.",
              "resultado": "45 € - 5 € = 40 € le quedan a Sofía"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Sofía tiene 40 € y los gasta en comprar chapas a 5 € cada una.",
                "Sofía tiene 5 € y compra 5 chapas.",
                "Sofía tiene 45 € y compra chapas de 5 €.",
                "Sofía tiene 5 € y compra 40 chapas."
              ],
              "correcta": 0,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (40 €).",
              "resultado": "Nuevo enunciado: Sofía tiene 40 € y los gasta en comprar chapas a 5 € cada una."
            },
            {
              "pregunta": "Si tiene 40 € y cada chapa vale 5 €, ¿cuántos chapas compra? (40 ÷ 5)",
              "opciones": [
                "5 chapas",
                "8 chapas",
                "35 chapas",
                "45 chapas"
              ],
              "correcta": 1,
              "ayuda": "Reparte los 40 € en grupos de 5 € (40 ÷ 5 = 8).",
              "resultado": "40 ÷ 5 = 8 chapas compra en total"
            }
          ]
        },
        {
          "id": 132,
          "operaciones": 2,
          "enunciado": "Sara tiene 29 caramelos. Se le caen 9. Con las que le quedan, los reparte en bolsas de 4 caramelos. ¿Cuántos bolsas hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas caramelos tiene Sara al principio?",
              "opciones": [
                "20 caramelos",
                "4 caramelos",
                "9 caramelos",
                "29 caramelos"
              ],
              "correcta": 3,
              "ayuda": "Mira el inicio del enunciado: 'Sara tiene 29 caramelos'.",
              "resultado": "Dato inicial: 29 caramelos"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Compra más caramelos",
                "Encuentra caramelos",
                "Guarda todas sus caramelos",
                "Se le caen caramelos"
              ],
              "correcta": 3,
              "ayuda": "Lee la segunda frase: 'Se le caen 9'.",
              "resultado": "Primera acción: se le caen 9 caramelos"
            },
            {
              "pregunta": "Si tenía 29 caramelos y se le caen 9, ¿cuántas le quedan? (29 - 9)",
              "opciones": [
                "20 caramelos",
                "38 caramelos",
                "9 caramelos",
                "4 caramelos"
              ],
              "correcta": 0,
              "ayuda": "Al quitar 9 de 29, restamos: 29 - 9 = 20.",
              "resultado": "29 - 9 = 20 caramelos le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Sara tiene 9 caramelos y los reparte en bolsas de 4.",
                "Sara tiene 20 caramelos y los reparte en bolsas de 4 caramelos.",
                "Sara tiene 29 caramelos y los reparte en bolsas de 9.",
                "Sara pierde 4 caramelos y le quedan 20."
              ],
              "correcta": 1,
              "ayuda": "Junta las caramelos que le han quedado (20) con la pregunta final.",
              "resultado": "Nuevo enunciado: Sara tiene 20 caramelos y los reparte en bolsas de 4 caramelos."
            },
            {
              "pregunta": "¿Cuántos bolsas de 4 puede hacer con 20 caramelos? (20 ÷ 4)",
              "opciones": [
                "4 bolsas",
                "5 bolsas",
                "16 bolsas",
                "24 bolsas"
              ],
              "correcta": 1,
              "ayuda": "Divide 20 entre 4 (20 ÷ 4 = 5).",
              "resultado": "20 ÷ 4 = 5 bolsas hace Sara"
            }
          ]
        },
        {
          "id": 133,
          "operaciones": 2,
          "enunciado": "Álvaro compra 5 cajas de lápices. En cada una hay 4 lápices. Después regala 3 lápices. ¿Cuántas lápices le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Álvaro al principio?",
              "opciones": [
                "5 cajas de lápices con 4 lápices cada una",
                "4 cajas de lápices con 5 lápices",
                "3 cajas de lápices con 4 lápices",
                "1 caja con 20 lápices"
              ],
              "correcta": 0,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 5 cajas de lápices de 4 lápices"
            },
            {
              "pregunta": "¿Cuántas lápices tiene en total al principio? (5 × 4)",
              "opciones": [
                "20 lápices",
                "10 lápices",
                "9 lápices",
                "8 lápices"
              ],
              "correcta": 0,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 5 × 4 = 20.",
              "resultado": "5 × 4 = 20 lápices tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Álvaro?",
              "opciones": [
                "Compra 3 cajas más",
                "Regala 5 lápices",
                "Regala 4 lápices",
                "Regala 3 lápices"
              ],
              "correcta": 3,
              "ayuda": "Fíjate en la tercera frase: 'Después regala 3 lápices'.",
              "resultado": "Siguiente acción: regala 3 lápices"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Álvaro tiene 20 lápices y regala 3.",
                "Álvaro tiene 20 lápices y compra 3 más.",
                "Álvaro tiene 5 lápices y regala 3.",
                "Álvaro tiene 9 lápices y regala 3."
              ],
              "correcta": 0,
              "ayuda": "Usa el total que calculaste (20) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Álvaro tiene 20 lápices y regala 3."
            },
            {
              "pregunta": "Si tiene 20 lápices y regala 3, ¿cuántas le quedan? (20 - 3)",
              "opciones": [
                "19 lápices",
                "23 lápices",
                "17 lápices",
                "3 lápices"
              ],
              "correcta": 2,
              "ayuda": "Resta 3 al total inicial (20): 20 - 3 = 17.",
              "resultado": "20 - 3 = 17 lápices le quedan"
            }
          ]
        },
        {
          "id": 134,
          "operaciones": 3,
          "enunciado": "En una biblioteca hay 16 niños. Primero salen 5 niños. Después entran 9 niños. ¿Cuántos niños hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos niños hay al principio?",
              "opciones": [
                "5 niños",
                "11 niños",
                "16 niños",
                "9 niños"
              ],
              "correcta": 2,
              "ayuda": "Mira el primer dato del problema: 'En una biblioteca hay 16 niños'.",
              "resultado": "Dato inicial: 16 niños"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "Salen 9 niños",
                "Entran 5 niños",
                "No cambia nada",
                "Salen 5 niños"
              ],
              "correcta": 3,
              "ayuda": "Lee la segunda frase: 'Primero salen 5 niños'.",
              "resultado": "Primera acción: primero salen 5 niños"
            },
            {
              "pregunta": "Si había 16 niños y se quitan 5, ¿cuántos quedan? (16 - 5)",
              "opciones": [
                "11 niños",
                "20 niños",
                "9 niños",
                "21 niños"
              ],
              "correcta": 0,
              "ayuda": "Resta los 5 a los 16 que había al principio: 16 - 5 = 11.",
              "resultado": "16 - 5 = 11 niños quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En una biblioteca hay 11 niños y primero salen 9.",
                "En una biblioteca hay 5 niños y después entran 9.",
                "En una biblioteca hay 16 niños y después entran 9.",
                "En una biblioteca hay 11 niños y después entran 9."
              ],
              "correcta": 3,
              "ayuda": "Sustituye toda la primera parte por 'En una biblioteca hay 11 niños' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En una biblioteca hay 11 niños y después entran 9."
            },
            {
              "pregunta": "Si hay 11 niños y se añaden 9, ¿cuántos hay al final? (11 + 9)",
              "opciones": [
                "11 niños",
                "2 niños",
                "20 niños",
                "25 niños"
              ],
              "correcta": 2,
              "ayuda": "Suma los 9 que llegan a los 11 que había: 11 + 9 = 20.",
              "resultado": "11 + 9 = 20 niños hay al final"
            }
          ]
        },
        {
          "id": 135,
          "operaciones": 3,
          "enunciado": "Gonzalo tiene 31 €. Compra un libro de 8 € y una bufanda de 7 €. Con el dinero que le sobra, compra rotuladores de 4 € cada uno. ¿Cuántos rotuladores compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Gonzalo al principio?",
              "opciones": [
                "31 €",
                "8 €",
                "16 €",
                "15 €"
              ],
              "correcta": 0,
              "ayuda": "Lee la primera frase: 'Gonzalo tiene 31 €'.",
              "resultado": "Dato inicial: 31 €"
            },
            {
              "pregunta": "Primero compra un libro (8 €) y una bufanda (7 €). ¿Cuánto gasta en total entre las dos cosas? (8 + 7)",
              "opciones": [
                "15 €",
                "31 €",
                "1 €",
                "16 €"
              ],
              "correcta": 0,
              "ayuda": "Suma los dos precios: 8 + 7 = 15 €.",
              "resultado": "Gasto inicial: 8 € + 7 € = 15 €"
            },
            {
              "pregunta": "Si tenía 31 € y ha gastado 15 €, ¿cuánto dinero le sobra? (31 - 15)",
              "opciones": [
                "4 €",
                "15 €",
                "16 €",
                "46 €"
              ],
              "correcta": 2,
              "ayuda": "Resta lo que se ha gastado (15 €) al dinero que tenía al principio (31 €).",
              "resultado": "31 € - 15 € = 16 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Gonzalo tiene 16 € y compra 4 rotuladores.",
                "Gonzalo tiene 16 € y compra rotuladores de 4 € cada uno.",
                "Gonzalo tiene 15 € y compra rotuladores de 4 €.",
                "Gonzalo tiene 31 € y compra rotuladores de 4 €."
              ],
              "correcta": 1,
              "ayuda": "Usa el dinero que le ha sobrado (16 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Gonzalo tiene 16 € y compra rotuladores de 4 € cada uno."
            },
            {
              "pregunta": "Con 16 €, ¿cuántos rotuladores de 4 € puede comprar? (16 ÷ 4)",
              "opciones": [
                "12 rotuladores",
                "8 rotuladores",
                "4 rotuladores",
                "20 rotuladores"
              ],
              "correcta": 2,
              "ayuda": "Divide 16 entre 4 (16 ÷ 4 = 4).",
              "resultado": "16 ÷ 4 = 4 rotuladores compra Gonzalo"
            }
          ]
        },
        {
          "id": 136,
          "operaciones": 2,
          "enunciado": "Rubén tiene 12 €. Le da 8 € a Iván. Con lo que le queda, compra chicles que valen 2 € cada uno. ¿Cuántos chicles compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Rubén al principio?",
              "opciones": [
                "8 €",
                "12 €",
                "2 €",
                "4 €"
              ],
              "correcta": 1,
              "ayuda": "Lee la primera frase del problema: 'Rubén tiene 12 €'.",
              "resultado": "Dato inicial: Rubén tiene 12 €"
            },
            {
              "pregunta": "¿Qué hace Rubén después?",
              "opciones": [
                "Compra un juguete",
                "Le da dinero a Iván",
                "Encuentra dinero en el suelo",
                "Guarda el dinero en la hucha"
              ],
              "correcta": 1,
              "ayuda": "Fíjate en la segunda frase: 'Le da 8 € a Iván.'.",
              "resultado": "Primera acción: le da dinero a iván"
            },
            {
              "pregunta": "¿Cuánto dinero le da a Iván?",
              "opciones": [
                "8 €",
                "4 €",
                "12 €",
                "2 €"
              ],
              "correcta": 0,
              "ayuda": "El enunciado indica la cantidad de 8 €.",
              "resultado": "Cantidad: 8 €"
            },
            {
              "pregunta": "Si tenía 12 € y gasta o da 8 €, ¿cuánto dinero le queda? (12 - 8)",
              "opciones": [
                "4 €",
                "2 €",
                "20 €",
                "8 €"
              ],
              "correcta": 0,
              "ayuda": "Resta los 8 € al dinero inicial (12 €): 12 - 8 = 4.",
              "resultado": "12 € - 8 € = 4 € le quedan a Rubén"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Rubén tiene 4 € y los gasta en comprar chicles a 2 € cada uno.",
                "Rubén tiene 8 € y compra 2 chicles.",
                "Rubén tiene 2 € y compra 4 chicles.",
                "Rubén tiene 12 € y compra chicles de 2 €."
              ],
              "correcta": 0,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (4 €).",
              "resultado": "Nuevo enunciado: Rubén tiene 4 € y los gasta en comprar chicles a 2 € cada uno."
            },
            {
              "pregunta": "Si tiene 4 € y cada chicle vale 2 €, ¿cuántos chicles compra? (4 ÷ 2)",
              "opciones": [
                "6 chicles",
                "8 chicles",
                "12 chicles",
                "2 chicles"
              ],
              "correcta": 3,
              "ayuda": "Reparte los 4 € en grupos de 2 € (4 ÷ 2 = 2).",
              "resultado": "4 ÷ 2 = 2 chicles compra en total"
            }
          ]
        },
        {
          "id": 137,
          "operaciones": 2,
          "enunciado": "Sofía tiene 11 caramelos. Pierde 5. Con las que le quedan, los reparte en bolsas de 3 caramelos. ¿Cuántos bolsas hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas caramelos tiene Sofía al principio?",
              "opciones": [
                "11 caramelos",
                "3 caramelos",
                "6 caramelos",
                "5 caramelos"
              ],
              "correcta": 0,
              "ayuda": "Mira el inicio del enunciado: 'Sofía tiene 11 caramelos'.",
              "resultado": "Dato inicial: 11 caramelos"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Encuentra caramelos",
                "Guarda todas sus caramelos",
                "Pierde caramelos",
                "Compra más caramelos"
              ],
              "correcta": 2,
              "ayuda": "Lee la segunda frase: 'Pierde 5'.",
              "resultado": "Primera acción: pierde 5 caramelos"
            },
            {
              "pregunta": "Si tenía 11 caramelos y pierde 5, ¿cuántas le quedan? (11 - 5)",
              "opciones": [
                "5 caramelos",
                "3 caramelos",
                "16 caramelos",
                "6 caramelos"
              ],
              "correcta": 3,
              "ayuda": "Al quitar 5 de 11, restamos: 11 - 5 = 6.",
              "resultado": "11 - 5 = 6 caramelos le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Sofía pierde 3 caramelos y le quedan 6.",
                "Sofía tiene 6 caramelos y los reparte en bolsas de 3 caramelos.",
                "Sofía tiene 5 caramelos y los reparte en bolsas de 3.",
                "Sofía tiene 11 caramelos y los reparte en bolsas de 5."
              ],
              "correcta": 1,
              "ayuda": "Junta las caramelos que le han quedado (6) con la pregunta final.",
              "resultado": "Nuevo enunciado: Sofía tiene 6 caramelos y los reparte en bolsas de 3 caramelos."
            },
            {
              "pregunta": "¿Cuántos bolsas de 3 puede hacer con 6 caramelos? (6 ÷ 3)",
              "opciones": [
                "9 bolsas",
                "6 bolsas",
                "2 bolsas",
                "3 bolsas"
              ],
              "correcta": 2,
              "ayuda": "Divide 6 entre 3 (6 ÷ 3 = 2).",
              "resultado": "6 ÷ 3 = 2 bolsas hace Sofía"
            }
          ]
        },
        {
          "id": 138,
          "operaciones": 2,
          "enunciado": "Carlos compra 4 paquetes de cromos. En cada una hay 6 cromos. Después cambia 2 cromos. ¿Cuántas cromos le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Carlos al principio?",
              "opciones": [
                "1 caja con 24 cromos",
                "6 paquetes de cromos con 4 cromos",
                "4 paquetes de cromos con 6 cromos cada una",
                "2 paquetes de cromos con 6 cromos"
              ],
              "correcta": 2,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 4 paquetes de cromos de 6 cromos"
            },
            {
              "pregunta": "¿Cuántas cromos tiene en total al principio? (4 × 6)",
              "opciones": [
                "12 cromos",
                "10 cromos",
                "8 cromos",
                "24 cromos"
              ],
              "correcta": 3,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 4 × 6 = 24.",
              "resultado": "4 × 6 = 24 cromos tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Carlos?",
              "opciones": [
                "Compra 2 cajas más",
                "Cambia 4 cromos",
                "Cambia 2 cromos",
                "Regala 6 cromos"
              ],
              "correcta": 2,
              "ayuda": "Fíjate en la tercera frase: 'Después cambia 2 cromos'.",
              "resultado": "Siguiente acción: cambia 2 cromos"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Carlos tiene 10 cromos y cambia 2.",
                "Carlos tiene 24 cromos y compra 2 más.",
                "Carlos tiene 24 cromos y cambia 2.",
                "Carlos tiene 4 cromos y cambia 2."
              ],
              "correcta": 2,
              "ayuda": "Usa el total que calculaste (24) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Carlos tiene 24 cromos y cambia 2."
            },
            {
              "pregunta": "Si tiene 24 cromos y cambia 2, ¿cuántas le quedan? (24 - 2)",
              "opciones": [
                "26 cromos",
                "22 cromos",
                "23 cromos",
                "2 cromos"
              ],
              "correcta": 1,
              "ayuda": "Resta 2 al total inicial (24): 24 - 2 = 22.",
              "resultado": "24 - 2 = 22 cromos le quedan"
            }
          ]
        },
        {
          "id": 139,
          "operaciones": 3,
          "enunciado": "En una biblioteca hay 16 niños. Primero salen 10 niños. Después entran 9 niños. ¿Cuántos niños hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos niños hay al principio?",
              "opciones": [
                "16 niños",
                "9 niños",
                "6 niños",
                "10 niños"
              ],
              "correcta": 0,
              "ayuda": "Mira el primer dato del problema: 'En una biblioteca hay 16 niños'.",
              "resultado": "Dato inicial: 16 niños"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "Entran 10 niños",
                "Salen 10 niños",
                "Salen 9 niños",
                "No cambia nada"
              ],
              "correcta": 1,
              "ayuda": "Lee la segunda frase: 'Primero salen 10 niños'.",
              "resultado": "Primera acción: primero salen 10 niños"
            },
            {
              "pregunta": "Si había 16 niños y se quitan 10, ¿cuántos quedan? (16 - 10)",
              "opciones": [
                "9 niños",
                "6 niños",
                "26 niños",
                "15 niños"
              ],
              "correcta": 1,
              "ayuda": "Resta los 10 a los 16 que había al principio: 16 - 10 = 6.",
              "resultado": "16 - 10 = 6 niños quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En una biblioteca hay 6 niños y después entran 9.",
                "En una biblioteca hay 10 niños y después entran 9.",
                "En una biblioteca hay 6 niños y primero salen 9.",
                "En una biblioteca hay 16 niños y después entran 9."
              ],
              "correcta": 0,
              "ayuda": "Sustituye toda la primera parte por 'En una biblioteca hay 6 niños' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En una biblioteca hay 6 niños y después entran 9."
            },
            {
              "pregunta": "Si hay 6 niños y se añaden 9, ¿cuántos hay al final? (6 + 9)",
              "opciones": [
                "6 niños",
                "12 niños",
                "25 niños",
                "15 niños"
              ],
              "correcta": 3,
              "ayuda": "Suma los 9 que llegan a los 6 que había: 6 + 9 = 15.",
              "resultado": "6 + 9 = 15 niños hay al final"
            }
          ]
        },
        {
          "id": 140,
          "operaciones": 3,
          "enunciado": "Noa tiene 24 €. Compra una mochila de 12 € y una taza de 4 €. Con el dinero que le sobra, compra libretas de 4 € cada una. ¿Cuántos libretas compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Noa al principio?",
              "opciones": [
                "16 €",
                "24 €",
                "12 €",
                "8 €"
              ],
              "correcta": 1,
              "ayuda": "Lee la primera frase: 'Noa tiene 24 €'.",
              "resultado": "Dato inicial: 24 €"
            },
            {
              "pregunta": "Primero compra una mochila (12 €) y una taza (4 €). ¿Cuánto gasta en total entre las dos cosas? (12 + 4)",
              "opciones": [
                "13 €",
                "8 €",
                "24 €",
                "16 €"
              ],
              "correcta": 3,
              "ayuda": "Suma los dos precios: 12 + 4 = 16 €.",
              "resultado": "Gasto inicial: 12 € + 4 € = 16 €"
            },
            {
              "pregunta": "Si tenía 24 € y ha gastado 16 €, ¿cuánto dinero le sobra? (24 - 16)",
              "opciones": [
                "8 €",
                "16 €",
                "4 €",
                "40 €"
              ],
              "correcta": 0,
              "ayuda": "Resta lo que se ha gastado (16 €) al dinero que tenía al principio (24 €).",
              "resultado": "24 € - 16 € = 8 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Noa tiene 8 € y compra 4 libretas.",
                "Noa tiene 16 € y compra libretas de 4 €.",
                "Noa tiene 8 € y compra libretas de 4 € cada una.",
                "Noa tiene 24 € y compra libretas de 4 €."
              ],
              "correcta": 2,
              "ayuda": "Usa el dinero que le ha sobrado (8 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Noa tiene 8 € y compra libretas de 4 € cada una."
            },
            {
              "pregunta": "Con 8 €, ¿cuántos libretas de 4 € puede comprar? (8 ÷ 4)",
              "opciones": [
                "12 libretas",
                "4 libretas",
                "2 libretas",
                "6 libretas"
              ],
              "correcta": 2,
              "ayuda": "Divide 8 entre 4 (8 ÷ 4 = 2).",
              "resultado": "8 ÷ 4 = 2 libretas compra Noa"
            }
          ]
        },
        {
          "id": 141,
          "operaciones": 2,
          "enunciado": "Daniel tiene 9 €. Le da 5 € a Emma. Con lo que le queda, compra gomas de borrar que valen 2 € cada una. ¿Cuántos gomas de borrar compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Daniel al principio?",
              "opciones": [
                "5 €",
                "4 €",
                "9 €",
                "2 €"
              ],
              "correcta": 2,
              "ayuda": "Lee la primera frase del problema: 'Daniel tiene 9 €'.",
              "resultado": "Dato inicial: Daniel tiene 9 €"
            },
            {
              "pregunta": "¿Qué hace Daniel después?",
              "opciones": [
                "Compra un juguete",
                "Encuentra dinero en el suelo",
                "Guarda el dinero en la hucha",
                "Le da dinero a Emma"
              ],
              "correcta": 3,
              "ayuda": "Fíjate en la segunda frase: 'Le da 5 € a Emma.'.",
              "resultado": "Primera acción: le da dinero a emma"
            },
            {
              "pregunta": "¿Cuánto dinero le da a Emma?",
              "opciones": [
                "2 €",
                "9 €",
                "5 €",
                "4 €"
              ],
              "correcta": 2,
              "ayuda": "El enunciado indica la cantidad de 5 €.",
              "resultado": "Cantidad: 5 €"
            },
            {
              "pregunta": "Si tenía 9 € y gasta o da 5 €, ¿cuánto dinero le queda? (9 - 5)",
              "opciones": [
                "14 €",
                "2 €",
                "4 €",
                "5 €"
              ],
              "correcta": 2,
              "ayuda": "Resta los 5 € al dinero inicial (9 €): 9 - 5 = 4.",
              "resultado": "9 € - 5 € = 4 € le quedan a Daniel"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Daniel tiene 5 € y compra 2 gomas de borrar.",
                "Daniel tiene 9 € y compra gomas de borrar de 2 €.",
                "Daniel tiene 2 € y compra 4 gomas de borrar.",
                "Daniel tiene 4 € y los gasta en comprar gomas de borrar a 2 € cada una."
              ],
              "correcta": 3,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (4 €).",
              "resultado": "Nuevo enunciado: Daniel tiene 4 € y los gasta en comprar gomas de borrar a 2 € cada una."
            },
            {
              "pregunta": "Si tiene 4 € y cada goma vale 2 €, ¿cuántos gomas de borrar compra? (4 ÷ 2)",
              "opciones": [
                "2 gomas de borrar",
                "4 gomas de borrar",
                "6 gomas de borrar",
                "7 gomas de borrar"
              ],
              "correcta": 0,
              "ayuda": "Reparte los 4 € en grupos de 2 € (4 ÷ 2 = 2).",
              "resultado": "4 ÷ 2 = 2 gomas de borrar compra en total"
            }
          ]
        },
        {
          "id": 142,
          "operaciones": 2,
          "enunciado": "Nora tiene 24 rotuladores. Se le caen 4. Con las que le quedan, los mete en botes de 4 rotuladores. ¿Cuántos botes hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas rotuladores tiene Nora al principio?",
              "opciones": [
                "20 rotuladores",
                "4 rotuladores",
                "24 rotuladores",
                "29 rotuladores"
              ],
              "correcta": 2,
              "ayuda": "Mira el inicio del enunciado: 'Nora tiene 24 rotuladores'.",
              "resultado": "Dato inicial: 24 rotuladores"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Guarda todas sus rotuladores",
                "Se le caen rotuladores",
                "Encuentra rotuladores",
                "Compra más rotuladores"
              ],
              "correcta": 1,
              "ayuda": "Lee la segunda frase: 'Se le caen 4'.",
              "resultado": "Primera acción: se le caen 4 rotuladores"
            },
            {
              "pregunta": "Si tenía 24 rotuladores y se le caen 4, ¿cuántas le quedan? (24 - 4)",
              "opciones": [
                "18 rotuladores",
                "20 rotuladores",
                "28 rotuladores",
                "4 rotuladores"
              ],
              "correcta": 1,
              "ayuda": "Al quitar 4 de 24, restamos: 24 - 4 = 20.",
              "resultado": "24 - 4 = 20 rotuladores le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Nora tiene 24 rotuladores y los mete en botes de 4.",
                "Nora tiene 4 rotuladores y los mete en botes de 4.",
                "Nora pierde 4 rotuladores y le quedan 20.",
                "Nora tiene 20 rotuladores y los mete en botes de 4 rotuladores."
              ],
              "correcta": 3,
              "ayuda": "Junta las rotuladores que le han quedado (20) con la pregunta final.",
              "resultado": "Nuevo enunciado: Nora tiene 20 rotuladores y los mete en botes de 4 rotuladores."
            },
            {
              "pregunta": "¿Cuántos botes de 4 puede hacer con 20 rotuladores? (20 ÷ 4)",
              "opciones": [
                "4 botes",
                "16 botes",
                "24 botes",
                "5 botes"
              ],
              "correcta": 3,
              "ayuda": "Divide 20 entre 4 (20 ÷ 4 = 5).",
              "resultado": "20 ÷ 4 = 5 botes hace Nora"
            }
          ]
        },
        {
          "id": 143,
          "operaciones": 2,
          "enunciado": "Lucía compra 6 cajas de bombones. En cada una hay 6 bombones. Después se come 8 bombones. ¿Cuántas bombones le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Lucía al principio?",
              "opciones": [
                "6 cajas de bombones con 6 bombones",
                "1 caja con 36 bombones",
                "8 cajas de bombones con 6 bombones",
                "6 cajas de bombones con 6 bombones cada una"
              ],
              "correcta": 3,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 6 cajas de bombones de 6 bombones"
            },
            {
              "pregunta": "¿Cuántas bombones tiene en total al principio? (6 × 6)",
              "opciones": [
                "12 bombones",
                "44 bombones",
                "31 bombones",
                "36 bombones"
              ],
              "correcta": 3,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 6 × 6 = 36.",
              "resultado": "6 × 6 = 36 bombones tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Lucía?",
              "opciones": [
                "Compra 8 cajas más",
                "Se come 6 bombones",
                "Se come 8 bombones",
                "Regala 6 bombones"
              ],
              "correcta": 2,
              "ayuda": "Fíjate en la tercera frase: 'Después se come 8 bombones'.",
              "resultado": "Siguiente acción: se come 8 bombones"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Lucía tiene 36 bombones y se come 8.",
                "Lucía tiene 36 bombones y compra 8 más.",
                "Lucía tiene 6 bombones y se come 8.",
                "Lucía tiene 12 bombones y se come 8."
              ],
              "correcta": 0,
              "ayuda": "Usa el total que calculaste (36) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Lucía tiene 36 bombones y se come 8."
            },
            {
              "pregunta": "Si tiene 36 bombones y se come 8, ¿cuántas le quedan? (36 - 8)",
              "opciones": [
                "8 bombones",
                "28 bombones",
                "44 bombones",
                "35 bombones"
              ],
              "correcta": 1,
              "ayuda": "Resta 8 al total inicial (36): 36 - 8 = 28.",
              "resultado": "36 - 8 = 28 bombones le quedan"
            }
          ]
        },
        {
          "id": 144,
          "operaciones": 3,
          "enunciado": "En un tren viajan 23 pasajeros. En una estación bajan 10 pasajeros. En la siguiente estación suben 4 pasajeros. ¿Cuántos pasajeros hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos pasajeros hay al principio?",
              "opciones": [
                "23 pasajeros",
                "10 pasajeros",
                "4 pasajeros",
                "13 pasajeros"
              ],
              "correcta": 0,
              "ayuda": "Mira el primer dato del problema: 'En un tren viajan 23 pasajeros'.",
              "resultado": "Dato inicial: 23 pasajeros"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "Bajan 4 pasajeros",
                "Suben 10 pasajeros",
                "Bajan 10 pasajeros",
                "No cambia nada"
              ],
              "correcta": 2,
              "ayuda": "Lee la segunda frase: 'En una estación bajan 10 pasajeros'.",
              "resultado": "Primera acción: en una estación bajan 10 pasajeros"
            },
            {
              "pregunta": "Si había 23 pasajeros y se quitan 10, ¿cuántos quedan? (23 - 10)",
              "opciones": [
                "17 pasajeros",
                "4 pasajeros",
                "13 pasajeros",
                "33 pasajeros"
              ],
              "correcta": 2,
              "ayuda": "Resta los 10 a los 23 que había al principio: 23 - 10 = 13.",
              "resultado": "23 - 10 = 13 pasajeros quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En un tren viajan 13 pasajeros y en la siguiente estación suben 4.",
                "En un tren viajan 10 pasajeros y en la siguiente estación suben 4.",
                "En un tren viajan 13 pasajeros y en una estación bajan 4.",
                "En un tren viajan 23 pasajeros y en la siguiente estación suben 4."
              ],
              "correcta": 0,
              "ayuda": "Sustituye toda la primera parte por 'En un tren viajan 13 pasajeros' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En un tren viajan 13 pasajeros y en la siguiente estación suben 4."
            },
            {
              "pregunta": "Si hay 13 pasajeros y se añaden 4, ¿cuántos hay al final? (13 + 4)",
              "opciones": [
                "17 pasajeros",
                "13 pasajeros",
                "27 pasajeros",
                "9 pasajeros"
              ],
              "correcta": 0,
              "ayuda": "Suma los 4 que llegan a los 13 que había: 13 + 4 = 17.",
              "resultado": "13 + 4 = 17 pasajeros hay al final"
            }
          ]
        },
        {
          "id": 145,
          "operaciones": 3,
          "enunciado": "Claudia tiene 30 €. Compra un juego de 11 € y un llavero de 3 €. Con el dinero que le sobra, compra rotuladores de 4 € cada uno. ¿Cuántos rotuladores compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Claudia al principio?",
              "opciones": [
                "16 €",
                "14 €",
                "30 €",
                "11 €"
              ],
              "correcta": 2,
              "ayuda": "Lee la primera frase: 'Claudia tiene 30 €'.",
              "resultado": "Dato inicial: 30 €"
            },
            {
              "pregunta": "Primero compra un juego (11 €) y un llavero (3 €). ¿Cuánto gasta en total entre las dos cosas? (11 + 3)",
              "opciones": [
                "30 €",
                "16 €",
                "14 €",
                "8 €"
              ],
              "correcta": 2,
              "ayuda": "Suma los dos precios: 11 + 3 = 14 €.",
              "resultado": "Gasto inicial: 11 € + 3 € = 14 €"
            },
            {
              "pregunta": "Si tenía 30 € y ha gastado 14 €, ¿cuánto dinero le sobra? (30 - 14)",
              "opciones": [
                "44 €",
                "4 €",
                "16 €",
                "14 €"
              ],
              "correcta": 2,
              "ayuda": "Resta lo que se ha gastado (14 €) al dinero que tenía al principio (30 €).",
              "resultado": "30 € - 14 € = 16 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Claudia tiene 16 € y compra rotuladores de 4 € cada uno.",
                "Claudia tiene 14 € y compra rotuladores de 4 €.",
                "Claudia tiene 16 € y compra 4 rotuladores.",
                "Claudia tiene 30 € y compra rotuladores de 4 €."
              ],
              "correcta": 0,
              "ayuda": "Usa el dinero que le ha sobrado (16 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Claudia tiene 16 € y compra rotuladores de 4 € cada uno."
            },
            {
              "pregunta": "Con 16 €, ¿cuántos rotuladores de 4 € puede comprar? (16 ÷ 4)",
              "opciones": [
                "20 rotuladores",
                "3 rotuladores",
                "12 rotuladores",
                "4 rotuladores"
              ],
              "correcta": 3,
              "ayuda": "Divide 16 entre 4 (16 ÷ 4 = 4).",
              "resultado": "16 ÷ 4 = 4 rotuladores compra Claudia"
            }
          ]
        },
        {
          "id": 146,
          "operaciones": 2,
          "enunciado": "Rubén tiene 46 €. Compra una mochila que cuesta 6 €. Con lo que le queda, compra postales que valen 5 € cada una. ¿Cuántos postales compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Rubén al principio?",
              "opciones": [
                "5 €",
                "46 €",
                "40 €",
                "6 €"
              ],
              "correcta": 1,
              "ayuda": "Lee la primera frase del problema: 'Rubén tiene 46 €'.",
              "resultado": "Dato inicial: Rubén tiene 46 €"
            },
            {
              "pregunta": "¿Qué hace Rubén después?",
              "opciones": [
                "Encuentra dinero en el suelo",
                "Pierde su cartera",
                "Le regala dinero a Sergio",
                "Compra una mochila"
              ],
              "correcta": 3,
              "ayuda": "Fíjate en la segunda frase: 'Compra una mochila que cuesta 6 €.'.",
              "resultado": "Primera acción: compra una mochila"
            },
            {
              "pregunta": "¿Cuánto cuesta una mochila?",
              "opciones": [
                "40 €",
                "46 €",
                "6 €",
                "5 €"
              ],
              "correcta": 2,
              "ayuda": "El enunciado indica la cantidad de 6 €.",
              "resultado": "Cantidad: 6 €"
            },
            {
              "pregunta": "Si tenía 46 € y gasta o da 6 €, ¿cuánto dinero le queda? (46 - 6)",
              "opciones": [
                "5 €",
                "40 €",
                "52 €",
                "6 €"
              ],
              "correcta": 1,
              "ayuda": "Resta los 6 € al dinero inicial (46 €): 46 - 6 = 40.",
              "resultado": "46 € - 6 € = 40 € le quedan a Rubén"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Rubén tiene 6 € y compra 5 postales.",
                "Rubén tiene 46 € y compra postales de 5 €.",
                "Rubén tiene 5 € y compra 40 postales.",
                "Rubén tiene 40 € y los gasta en comprar postales a 5 € cada una."
              ],
              "correcta": 3,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (40 €).",
              "resultado": "Nuevo enunciado: Rubén tiene 40 € y los gasta en comprar postales a 5 € cada una."
            },
            {
              "pregunta": "Si tiene 40 € y cada postal vale 5 €, ¿cuántos postales compra? (40 ÷ 5)",
              "opciones": [
                "45 postales",
                "35 postales",
                "5 postales",
                "8 postales"
              ],
              "correcta": 3,
              "ayuda": "Reparte los 40 € en grupos de 5 € (40 ÷ 5 = 8).",
              "resultado": "40 ÷ 5 = 8 postales compra en total"
            }
          ]
        },
        {
          "id": 147,
          "operaciones": 2,
          "enunciado": "Daniel tiene 16 rotuladores. Regala 8. Con las que le quedan, los mete en botes de 4 rotuladores. ¿Cuántos botes hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas rotuladores tiene Daniel al principio?",
              "opciones": [
                "8 rotuladores",
                "16 rotuladores",
                "4 rotuladores",
                "26 rotuladores"
              ],
              "correcta": 1,
              "ayuda": "Mira el inicio del enunciado: 'Daniel tiene 16 rotuladores'.",
              "resultado": "Dato inicial: 16 rotuladores"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Compra más rotuladores",
                "Encuentra rotuladores",
                "Guarda todas sus rotuladores",
                "Regala rotuladores"
              ],
              "correcta": 3,
              "ayuda": "Lee la segunda frase: 'Regala 8'.",
              "resultado": "Primera acción: regala 8 rotuladores"
            },
            {
              "pregunta": "Si tenía 16 rotuladores y regala 8, ¿cuántas le quedan? (16 - 8)",
              "opciones": [
                "24 rotuladores",
                "5 rotuladores",
                "4 rotuladores",
                "8 rotuladores"
              ],
              "correcta": 3,
              "ayuda": "Al quitar 8 de 16, restamos: 16 - 8 = 8.",
              "resultado": "16 - 8 = 8 rotuladores le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Daniel tiene 8 rotuladores y los mete en botes de 4.",
                "Daniel tiene 16 rotuladores y los mete en botes de 8.",
                "Daniel pierde 4 rotuladores y le quedan 8.",
                "Daniel tiene 8 rotuladores y los mete en botes de 4 rotuladores."
              ],
              "correcta": 3,
              "ayuda": "Junta las rotuladores que le han quedado (8) con la pregunta final.",
              "resultado": "Nuevo enunciado: Daniel tiene 8 rotuladores y los mete en botes de 4 rotuladores."
            },
            {
              "pregunta": "¿Cuántos botes de 4 puede hacer con 8 rotuladores? (8 ÷ 4)",
              "opciones": [
                "12 botes",
                "4 botes",
                "1 botes",
                "2 botes"
              ],
              "correcta": 3,
              "ayuda": "Divide 8 entre 4 (8 ÷ 4 = 2).",
              "resultado": "8 ÷ 4 = 2 botes hace Daniel"
            }
          ]
        },
        {
          "id": 148,
          "operaciones": 2,
          "enunciado": "Hugo compra 6 cajas de galletas. En cada una hay 3 galletas. Después se come 6 galletas. ¿Cuántas galletas le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Hugo al principio?",
              "opciones": [
                "6 cajas de galletas con 3 galletas",
                "1 caja con 18 galletas",
                "6 cajas de galletas con 3 galletas cada una",
                "3 cajas de galletas con 6 galletas"
              ],
              "correcta": 2,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 6 cajas de galletas de 3 galletas"
            },
            {
              "pregunta": "¿Cuántas galletas tiene en total al principio? (6 × 3)",
              "opciones": [
                "6 galletas",
                "18 galletas",
                "9 galletas",
                "12 galletas"
              ],
              "correcta": 1,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 6 × 3 = 18.",
              "resultado": "6 × 3 = 18 galletas tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Hugo?",
              "opciones": [
                "Regala 3 galletas",
                "Se come 6 galletas",
                "Compra 6 cajas más"
              ],
              "correcta": 1,
              "ayuda": "Fíjate en la tercera frase: 'Después se come 6 galletas'.",
              "resultado": "Siguiente acción: se come 6 galletas"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Hugo tiene 18 galletas y se come 6.",
                "Hugo tiene 18 galletas y compra 6 más.",
                "Hugo tiene 9 galletas y se come 6.",
                "Hugo tiene 6 galletas y se come 6."
              ],
              "correcta": 0,
              "ayuda": "Usa el total que calculaste (18) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Hugo tiene 18 galletas y se come 6."
            },
            {
              "pregunta": "Si tiene 18 galletas y se come 6, ¿cuántas le quedan? (18 - 6)",
              "opciones": [
                "17 galletas",
                "24 galletas",
                "12 galletas",
                "6 galletas"
              ],
              "correcta": 2,
              "ayuda": "Resta 6 al total inicial (18): 18 - 6 = 12.",
              "resultado": "18 - 6 = 12 galletas le quedan"
            }
          ]
        },
        {
          "id": 149,
          "operaciones": 3,
          "enunciado": "En un parque juegan 23 perros. Se van 5 perros. Llegan 9 perros. ¿Cuántos perros hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos perros hay al principio?",
              "opciones": [
                "18 perros",
                "23 perros",
                "9 perros",
                "5 perros"
              ],
              "correcta": 1,
              "ayuda": "Mira el primer dato del problema: 'En un parque juegan 23 perros'.",
              "resultado": "Dato inicial: 23 perros"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "Llegan 5 perros",
                "Van 9 perros",
                "Van 5 perros",
                "No cambia nada"
              ],
              "correcta": 2,
              "ayuda": "Lee la segunda frase: 'Se van 5 perros'.",
              "resultado": "Primera acción: se van 5 perros"
            },
            {
              "pregunta": "Si había 23 perros y se quitan 5, ¿cuántos quedan? (23 - 5)",
              "opciones": [
                "18 perros",
                "9 perros",
                "28 perros",
                "27 perros"
              ],
              "correcta": 0,
              "ayuda": "Resta los 5 a los 23 que había al principio: 23 - 5 = 18.",
              "resultado": "23 - 5 = 18 perros quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En un parque juegan 5 perros y llegan 9.",
                "En un parque juegan 18 perros y se van 9.",
                "En un parque juegan 18 perros y llegan 9.",
                "En un parque juegan 23 perros y llegan 9."
              ],
              "correcta": 2,
              "ayuda": "Sustituye toda la primera parte por 'En un parque juegan 18 perros' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En un parque juegan 18 perros y llegan 9."
            },
            {
              "pregunta": "Si hay 18 perros y se añaden 9, ¿cuántos hay al final? (18 + 9)",
              "opciones": [
                "27 perros",
                "18 perros",
                "9 perros",
                "32 perros"
              ],
              "correcta": 0,
              "ayuda": "Suma los 9 que llegan a los 18 que había: 18 + 9 = 27.",
              "resultado": "18 + 9 = 27 perros hay al final"
            }
          ]
        },
        {
          "id": 150,
          "operaciones": 3,
          "enunciado": "Javier tiene 31 €. Compra un juego de 11 € y unos calcetines de 4 €. Con el dinero que le sobra, compra rotuladores de 4 € cada uno. ¿Cuántos rotuladores compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Javier al principio?",
              "opciones": [
                "31 €",
                "11 €",
                "16 €",
                "15 €"
              ],
              "correcta": 0,
              "ayuda": "Lee la primera frase: 'Javier tiene 31 €'.",
              "resultado": "Dato inicial: 31 €"
            },
            {
              "pregunta": "Primero compra un juego (11 €) y unos calcetines (4 €). ¿Cuánto gasta en total entre las dos cosas? (11 + 4)",
              "opciones": [
                "7 €",
                "16 €",
                "15 €",
                "31 €"
              ],
              "correcta": 2,
              "ayuda": "Suma los dos precios: 11 + 4 = 15 €.",
              "resultado": "Gasto inicial: 11 € + 4 € = 15 €"
            },
            {
              "pregunta": "Si tenía 31 € y ha gastado 15 €, ¿cuánto dinero le sobra? (31 - 15)",
              "opciones": [
                "46 €",
                "16 €",
                "15 €",
                "4 €"
              ],
              "correcta": 1,
              "ayuda": "Resta lo que se ha gastado (15 €) al dinero que tenía al principio (31 €).",
              "resultado": "31 € - 15 € = 16 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Javier tiene 15 € y compra rotuladores de 4 €.",
                "Javier tiene 31 € y compra rotuladores de 4 €.",
                "Javier tiene 16 € y compra 4 rotuladores.",
                "Javier tiene 16 € y compra rotuladores de 4 € cada uno."
              ],
              "correcta": 3,
              "ayuda": "Usa el dinero que le ha sobrado (16 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Javier tiene 16 € y compra rotuladores de 4 € cada uno."
            },
            {
              "pregunta": "Con 16 €, ¿cuántos rotuladores de 4 € puede comprar? (16 ÷ 4)",
              "opciones": [
                "3 rotuladores",
                "20 rotuladores",
                "4 rotuladores",
                "12 rotuladores"
              ],
              "correcta": 2,
              "ayuda": "Divide 16 entre 4 (16 ÷ 4 = 4).",
              "resultado": "16 ÷ 4 = 4 rotuladores compra Javier"
            }
          ]
        },
        {
          "id": 151,
          "operaciones": 2,
          "enunciado": "Mario tiene 47 €. Le da 12 € a Leo. Con lo que le queda, compra bolígrafos que valen 5 € cada uno. ¿Cuántos bolígrafos compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Mario al principio?",
              "opciones": [
                "12 €",
                "5 €",
                "47 €",
                "35 €"
              ],
              "correcta": 2,
              "ayuda": "Lee la primera frase del problema: 'Mario tiene 47 €'.",
              "resultado": "Dato inicial: Mario tiene 47 €"
            },
            {
              "pregunta": "¿Qué hace Mario después?",
              "opciones": [
                "Compra un juguete",
                "Encuentra dinero en el suelo",
                "Guarda el dinero en la hucha",
                "Le da dinero a Leo"
              ],
              "correcta": 3,
              "ayuda": "Fíjate en la segunda frase: 'Le da 12 € a Leo.'.",
              "resultado": "Primera acción: le da dinero a leo"
            },
            {
              "pregunta": "¿Cuánto dinero le da a Leo?",
              "opciones": [
                "5 €",
                "12 €",
                "35 €",
                "47 €"
              ],
              "correcta": 1,
              "ayuda": "El enunciado indica la cantidad de 12 €.",
              "resultado": "Cantidad: 12 €"
            },
            {
              "pregunta": "Si tenía 47 € y gasta o da 12 €, ¿cuánto dinero le queda? (47 - 12)",
              "opciones": [
                "12 €",
                "59 €",
                "5 €",
                "35 €"
              ],
              "correcta": 3,
              "ayuda": "Resta los 12 € al dinero inicial (47 €): 47 - 12 = 35.",
              "resultado": "47 € - 12 € = 35 € le quedan a Mario"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Mario tiene 12 € y compra 5 bolígrafos.",
                "Mario tiene 35 € y los gasta en comprar bolígrafos a 5 € cada uno.",
                "Mario tiene 47 € y compra bolígrafos de 5 €.",
                "Mario tiene 5 € y compra 35 bolígrafos."
              ],
              "correcta": 1,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (35 €).",
              "resultado": "Nuevo enunciado: Mario tiene 35 € y los gasta en comprar bolígrafos a 5 € cada uno."
            },
            {
              "pregunta": "Si tiene 35 € y cada bolígrafo vale 5 €, ¿cuántos bolígrafos compra? (35 ÷ 5)",
              "opciones": [
                "7 bolígrafos",
                "5 bolígrafos",
                "40 bolígrafos",
                "30 bolígrafos"
              ],
              "correcta": 0,
              "ayuda": "Reparte los 35 € en grupos de 5 € (35 ÷ 5 = 7).",
              "resultado": "35 ÷ 5 = 7 bolígrafos compra en total"
            }
          ]
        },
        {
          "id": 152,
          "operaciones": 2,
          "enunciado": "Aitana tiene 13 flores. Regala 9. Con las que le quedan, hace ramos de 2 flores. ¿Cuántos ramos hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas flores tiene Aitana al principio?",
              "opciones": [
                "13 flores",
                "9 flores",
                "2 flores",
                "4 flores"
              ],
              "correcta": 0,
              "ayuda": "Mira el inicio del enunciado: 'Aitana tiene 13 flores'.",
              "resultado": "Dato inicial: 13 flores"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Guarda todas sus flores",
                "Compra más flores",
                "Encuentra flores",
                "Regala flores"
              ],
              "correcta": 3,
              "ayuda": "Lee la segunda frase: 'Regala 9'.",
              "resultado": "Primera acción: regala 9 flores"
            },
            {
              "pregunta": "Si tenía 13 flores y regala 9, ¿cuántas le quedan? (13 - 9)",
              "opciones": [
                "22 flores",
                "9 flores",
                "4 flores",
                "2 flores"
              ],
              "correcta": 2,
              "ayuda": "Al quitar 9 de 13, restamos: 13 - 9 = 4.",
              "resultado": "13 - 9 = 4 flores le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Aitana tiene 13 flores y hace ramos de 9.",
                "Aitana pierde 2 flores y le quedan 4.",
                "Aitana tiene 9 flores y hace ramos de 2.",
                "Aitana tiene 4 flores y hace ramos de 2 flores."
              ],
              "correcta": 3,
              "ayuda": "Junta las flores que le han quedado (4) con la pregunta final.",
              "resultado": "Nuevo enunciado: Aitana tiene 4 flores y hace ramos de 2 flores."
            },
            {
              "pregunta": "¿Cuántos ramos de 2 puede hacer con 4 flores? (4 ÷ 2)",
              "opciones": [
                "2 ramos",
                "12 ramos",
                "3 ramos",
                "6 ramos"
              ],
              "correcta": 0,
              "ayuda": "Divide 4 entre 2 (4 ÷ 2 = 2).",
              "resultado": "4 ÷ 2 = 2 ramos hace Aitana"
            }
          ]
        },
        {
          "id": 153,
          "operaciones": 2,
          "enunciado": "David compra 2 paquetes de cromos. En cada una hay 5 cromos. Después cambia 6 cromos. ¿Cuántas cromos le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra David al principio?",
              "opciones": [
                "5 paquetes de cromos con 2 cromos",
                "2 paquetes de cromos con 5 cromos cada una",
                "1 caja con 10 cromos",
                "6 paquetes de cromos con 5 cromos"
              ],
              "correcta": 1,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 2 paquetes de cromos de 5 cromos"
            },
            {
              "pregunta": "¿Cuántas cromos tiene en total al principio? (2 × 5)",
              "opciones": [
                "16 cromos",
                "10 cromos",
                "4 cromos",
                "7 cromos"
              ],
              "correcta": 1,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 2 × 5 = 10.",
              "resultado": "2 × 5 = 10 cromos tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después David?",
              "opciones": [
                "Cambia 2 cromos",
                "Regala 5 cromos",
                "Cambia 6 cromos",
                "Compra 6 cajas más"
              ],
              "correcta": 2,
              "ayuda": "Fíjate en la tercera frase: 'Después cambia 6 cromos'.",
              "resultado": "Siguiente acción: cambia 6 cromos"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "David tiene 7 cromos y cambia 6.",
                "David tiene 10 cromos y compra 6 más.",
                "David tiene 2 cromos y cambia 6.",
                "David tiene 10 cromos y cambia 6."
              ],
              "correcta": 3,
              "ayuda": "Usa el total que calculaste (10) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: David tiene 10 cromos y cambia 6."
            },
            {
              "pregunta": "Si tiene 10 cromos y cambia 6, ¿cuántas le quedan? (10 - 6)",
              "opciones": [
                "6 cromos",
                "4 cromos",
                "9 cromos",
                "16 cromos"
              ],
              "correcta": 1,
              "ayuda": "Resta 6 al total inicial (10): 10 - 6 = 4.",
              "resultado": "10 - 6 = 4 cromos le quedan"
            }
          ]
        },
        {
          "id": 154,
          "operaciones": 3,
          "enunciado": "En un autobús van 14 personas. En la primera parada bajan 3 personas. En la segunda parada suben 5 personas. ¿Cuántos personas hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos personas hay al principio?",
              "opciones": [
                "11 personas",
                "14 personas",
                "3 personas",
                "5 personas"
              ],
              "correcta": 1,
              "ayuda": "Mira el primer dato del problema: 'En un autobús van 14 personas'.",
              "resultado": "Dato inicial: 14 personas"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "Bajan 3 personas",
                "Suben 3 personas",
                "No cambia nada",
                "Bajan 5 personas"
              ],
              "correcta": 0,
              "ayuda": "Lee la segunda frase: 'En la primera parada bajan 3 personas'.",
              "resultado": "Primera acción: en la primera parada bajan 3 personas"
            },
            {
              "pregunta": "Si había 14 personas y se quitan 3, ¿cuántos quedan? (14 - 3)",
              "opciones": [
                "16 personas",
                "17 personas",
                "5 personas",
                "11 personas"
              ],
              "correcta": 3,
              "ayuda": "Resta los 3 a los 14 que había al principio: 14 - 3 = 11.",
              "resultado": "14 - 3 = 11 personas quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En un autobús van 11 personas y en la segunda parada suben 5.",
                "En un autobús van 11 personas y en la primera parada bajan 5.",
                "En un autobús van 3 personas y en la segunda parada suben 5.",
                "En un autobús van 14 personas y en la segunda parada suben 5."
              ],
              "correcta": 0,
              "ayuda": "Sustituye toda la primera parte por 'En un autobús van 11 personas' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En un autobús van 11 personas y en la segunda parada suben 5."
            },
            {
              "pregunta": "Si hay 11 personas y se añaden 5, ¿cuántos hay al final? (11 + 5)",
              "opciones": [
                "16 personas",
                "19 personas",
                "6 personas",
                "11 personas"
              ],
              "correcta": 0,
              "ayuda": "Suma los 5 que llegan a los 11 que había: 11 + 5 = 16.",
              "resultado": "11 + 5 = 16 personas hay al final"
            }
          ]
        },
        {
          "id": 155,
          "operaciones": 3,
          "enunciado": "Daniel tiene 34 €. Compra una mochila de 12 € y un cinturón de 6 €. Con el dinero que le sobra, compra rotuladores de 4 € cada uno. ¿Cuántos rotuladores compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Daniel al principio?",
              "opciones": [
                "12 €",
                "16 €",
                "34 €",
                "18 €"
              ],
              "correcta": 2,
              "ayuda": "Lee la primera frase: 'Daniel tiene 34 €'.",
              "resultado": "Dato inicial: 34 €"
            },
            {
              "pregunta": "Primero compra una mochila (12 €) y un cinturón (6 €). ¿Cuánto gasta en total entre las dos cosas? (12 + 6)",
              "opciones": [
                "34 €",
                "6 €",
                "16 €",
                "18 €"
              ],
              "correcta": 3,
              "ayuda": "Suma los dos precios: 12 + 6 = 18 €.",
              "resultado": "Gasto inicial: 12 € + 6 € = 18 €"
            },
            {
              "pregunta": "Si tenía 34 € y ha gastado 18 €, ¿cuánto dinero le sobra? (34 - 18)",
              "opciones": [
                "16 €",
                "4 €",
                "18 €",
                "52 €"
              ],
              "correcta": 0,
              "ayuda": "Resta lo que se ha gastado (18 €) al dinero que tenía al principio (34 €).",
              "resultado": "34 € - 18 € = 16 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Daniel tiene 16 € y compra 4 rotuladores.",
                "Daniel tiene 18 € y compra rotuladores de 4 €.",
                "Daniel tiene 16 € y compra rotuladores de 4 € cada uno.",
                "Daniel tiene 34 € y compra rotuladores de 4 €."
              ],
              "correcta": 2,
              "ayuda": "Usa el dinero que le ha sobrado (16 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Daniel tiene 16 € y compra rotuladores de 4 € cada uno."
            },
            {
              "pregunta": "Con 16 €, ¿cuántos rotuladores de 4 € puede comprar? (16 ÷ 4)",
              "opciones": [
                "12 rotuladores",
                "4 rotuladores",
                "6 rotuladores",
                "20 rotuladores"
              ],
              "correcta": 1,
              "ayuda": "Divide 16 entre 4 (16 ÷ 4 = 4).",
              "resultado": "16 ÷ 4 = 4 rotuladores compra Daniel"
            }
          ]
        },
        {
          "id": 156,
          "operaciones": 2,
          "enunciado": "Paula tiene 30 €. Compra una gorra que cuesta 10 €. Con lo que le queda, compra gomas de borrar que valen 4 € cada una. ¿Cuántos gomas de borrar compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Paula al principio?",
              "opciones": [
                "10 €",
                "4 €",
                "30 €",
                "20 €"
              ],
              "correcta": 2,
              "ayuda": "Lee la primera frase del problema: 'Paula tiene 30 €'.",
              "resultado": "Dato inicial: Paula tiene 30 €"
            },
            {
              "pregunta": "¿Qué hace Paula después?",
              "opciones": [
                "Le regala dinero a Laura",
                "Encuentra dinero en el suelo",
                "Compra una gorra",
                "Pierde su cartera"
              ],
              "correcta": 2,
              "ayuda": "Fíjate en la segunda frase: 'Compra una gorra que cuesta 10 €.'.",
              "resultado": "Primera acción: compra una gorra"
            },
            {
              "pregunta": "¿Cuánto cuesta una gorra?",
              "opciones": [
                "30 €",
                "20 €",
                "4 €",
                "10 €"
              ],
              "correcta": 3,
              "ayuda": "El enunciado indica la cantidad de 10 €.",
              "resultado": "Cantidad: 10 €"
            },
            {
              "pregunta": "Si tenía 30 € y gasta o da 10 €, ¿cuánto dinero le queda? (30 - 10)",
              "opciones": [
                "20 €",
                "10 €",
                "4 €",
                "40 €"
              ],
              "correcta": 0,
              "ayuda": "Resta los 10 € al dinero inicial (30 €): 30 - 10 = 20.",
              "resultado": "30 € - 10 € = 20 € le quedan a Paula"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Paula tiene 30 € y compra gomas de borrar de 4 €.",
                "Paula tiene 10 € y compra 4 gomas de borrar.",
                "Paula tiene 20 € y los gasta en comprar gomas de borrar a 4 € cada una.",
                "Paula tiene 4 € y compra 20 gomas de borrar."
              ],
              "correcta": 2,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (20 €).",
              "resultado": "Nuevo enunciado: Paula tiene 20 € y los gasta en comprar gomas de borrar a 4 € cada una."
            },
            {
              "pregunta": "Si tiene 20 € y cada goma vale 4 €, ¿cuántos gomas de borrar compra? (20 ÷ 4)",
              "opciones": [
                "4 gomas de borrar",
                "5 gomas de borrar",
                "24 gomas de borrar",
                "16 gomas de borrar"
              ],
              "correcta": 1,
              "ayuda": "Reparte los 20 € en grupos de 4 € (20 ÷ 4 = 5).",
              "resultado": "20 ÷ 4 = 5 gomas de borrar compra en total"
            }
          ]
        },
        {
          "id": 157,
          "operaciones": 2,
          "enunciado": "Mario tiene 17 canicas. Se le caen 5. Con las que le quedan, hace grupos de 3 canicas. ¿Cuántos grupos hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas canicas tiene Mario al principio?",
              "opciones": [
                "17 canicas",
                "3 canicas",
                "12 canicas",
                "5 canicas"
              ],
              "correcta": 0,
              "ayuda": "Mira el inicio del enunciado: 'Mario tiene 17 canicas'.",
              "resultado": "Dato inicial: 17 canicas"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Compra más canicas",
                "Se le caen canicas",
                "Encuentra canicas",
                "Guarda todas sus canicas"
              ],
              "correcta": 1,
              "ayuda": "Lee la segunda frase: 'Se le caen 5'.",
              "resultado": "Primera acción: se le caen 5 canicas"
            },
            {
              "pregunta": "Si tenía 17 canicas y se le caen 5, ¿cuántas le quedan? (17 - 5)",
              "opciones": [
                "22 canicas",
                "12 canicas",
                "5 canicas",
                "3 canicas"
              ],
              "correcta": 1,
              "ayuda": "Al quitar 5 de 17, restamos: 17 - 5 = 12.",
              "resultado": "17 - 5 = 12 canicas le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Mario tiene 5 canicas y hace grupos de 3.",
                "Mario tiene 17 canicas y hace grupos de 5.",
                "Mario tiene 12 canicas y hace grupos de 3 canicas.",
                "Mario pierde 3 canicas y le quedan 12."
              ],
              "correcta": 2,
              "ayuda": "Junta las canicas que le han quedado (12) con la pregunta final.",
              "resultado": "Nuevo enunciado: Mario tiene 12 canicas y hace grupos de 3 canicas."
            },
            {
              "pregunta": "¿Cuántos grupos de 3 puede hacer con 12 canicas? (12 ÷ 3)",
              "opciones": [
                "9 grupos",
                "4 grupos",
                "15 grupos",
                "3 grupos"
              ],
              "correcta": 1,
              "ayuda": "Divide 12 entre 3 (12 ÷ 3 = 4).",
              "resultado": "12 ÷ 3 = 4 grupos hace Mario"
            }
          ]
        },
        {
          "id": 158,
          "operaciones": 2,
          "enunciado": "Manuel compra 4 cajas de bombones. En cada una hay 4 bombones. Después se come 5 bombones. ¿Cuántas bombones le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Manuel al principio?",
              "opciones": [
                "4 cajas de bombones con 4 bombones cada una",
                "5 cajas de bombones con 4 bombones",
                "4 cajas de bombones con 4 bombones",
                "1 caja con 16 bombones"
              ],
              "correcta": 0,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 4 cajas de bombones de 4 bombones"
            },
            {
              "pregunta": "¿Cuántas bombones tiene en total al principio? (4 × 4)",
              "opciones": [
                "22 bombones",
                "13 bombones",
                "8 bombones",
                "16 bombones"
              ],
              "correcta": 3,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 4 × 4 = 16.",
              "resultado": "4 × 4 = 16 bombones tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Manuel?",
              "opciones": [
                "Se come 4 bombones",
                "Compra 5 cajas más",
                "Regala 4 bombones",
                "Se come 5 bombones"
              ],
              "correcta": 3,
              "ayuda": "Fíjate en la tercera frase: 'Después se come 5 bombones'.",
              "resultado": "Siguiente acción: se come 5 bombones"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Manuel tiene 16 bombones y compra 5 más.",
                "Manuel tiene 16 bombones y se come 5.",
                "Manuel tiene 4 bombones y se come 5.",
                "Manuel tiene 8 bombones y se come 5."
              ],
              "correcta": 1,
              "ayuda": "Usa el total que calculaste (16) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Manuel tiene 16 bombones y se come 5."
            },
            {
              "pregunta": "Si tiene 16 bombones y se come 5, ¿cuántas le quedan? (16 - 5)",
              "opciones": [
                "21 bombones",
                "15 bombones",
                "11 bombones",
                "5 bombones"
              ],
              "correcta": 2,
              "ayuda": "Resta 5 al total inicial (16): 16 - 5 = 11.",
              "resultado": "16 - 5 = 11 bombones le quedan"
            }
          ]
        },
        {
          "id": 159,
          "operaciones": 3,
          "enunciado": "En un autobús van 22 personas. En la primera parada bajan 12 personas. En la segunda parada suben 5 personas. ¿Cuántos personas hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos personas hay al principio?",
              "opciones": [
                "5 personas",
                "10 personas",
                "22 personas",
                "12 personas"
              ],
              "correcta": 2,
              "ayuda": "Mira el primer dato del problema: 'En un autobús van 22 personas'.",
              "resultado": "Dato inicial: 22 personas"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "Bajan 5 personas",
                "Suben 12 personas",
                "No cambia nada",
                "Bajan 12 personas"
              ],
              "correcta": 3,
              "ayuda": "Lee la segunda frase: 'En la primera parada bajan 12 personas'.",
              "resultado": "Primera acción: en la primera parada bajan 12 personas"
            },
            {
              "pregunta": "Si había 22 personas y se quitan 12, ¿cuántos quedan? (22 - 12)",
              "opciones": [
                "10 personas",
                "34 personas",
                "5 personas",
                "15 personas"
              ],
              "correcta": 0,
              "ayuda": "Resta los 12 a los 22 que había al principio: 22 - 12 = 10.",
              "resultado": "22 - 12 = 10 personas quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En un autobús van 10 personas y en la segunda parada suben 5.",
                "En un autobús van 12 personas y en la segunda parada suben 5.",
                "En un autobús van 10 personas y en la primera parada bajan 5.",
                "En un autobús van 22 personas y en la segunda parada suben 5."
              ],
              "correcta": 0,
              "ayuda": "Sustituye toda la primera parte por 'En un autobús van 10 personas' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En un autobús van 10 personas y en la segunda parada suben 5."
            },
            {
              "pregunta": "Si hay 10 personas y se añaden 5, ¿cuántos hay al final? (10 + 5)",
              "opciones": [
                "10 personas",
                "5 personas",
                "15 personas",
                "27 personas"
              ],
              "correcta": 2,
              "ayuda": "Suma los 5 que llegan a los 10 que había: 10 + 5 = 15.",
              "resultado": "10 + 5 = 15 personas hay al final"
            }
          ]
        },
        {
          "id": 160,
          "operaciones": 3,
          "enunciado": "Triana tiene 28 €. Compra una camiseta de 10 € y un llavero de 3 €. Con el dinero que le sobra, compra libretas de 3 € cada una. ¿Cuántos libretas compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Triana al principio?",
              "opciones": [
                "10 €",
                "15 €",
                "28 €",
                "13 €"
              ],
              "correcta": 2,
              "ayuda": "Lee la primera frase: 'Triana tiene 28 €'.",
              "resultado": "Dato inicial: 28 €"
            },
            {
              "pregunta": "Primero compra una camiseta (10 €) y un llavero (3 €). ¿Cuánto gasta en total entre las dos cosas? (10 + 3)",
              "opciones": [
                "13 €",
                "7 €",
                "15 €",
                "28 €"
              ],
              "correcta": 0,
              "ayuda": "Suma los dos precios: 10 + 3 = 13 €.",
              "resultado": "Gasto inicial: 10 € + 3 € = 13 €"
            },
            {
              "pregunta": "Si tenía 28 € y ha gastado 13 €, ¿cuánto dinero le sobra? (28 - 13)",
              "opciones": [
                "15 €",
                "3 €",
                "13 €",
                "41 €"
              ],
              "correcta": 0,
              "ayuda": "Resta lo que se ha gastado (13 €) al dinero que tenía al principio (28 €).",
              "resultado": "28 € - 13 € = 15 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Triana tiene 15 € y compra libretas de 3 € cada una.",
                "Triana tiene 13 € y compra libretas de 3 €.",
                "Triana tiene 28 € y compra libretas de 3 €.",
                "Triana tiene 15 € y compra 3 libretas."
              ],
              "correcta": 0,
              "ayuda": "Usa el dinero que le ha sobrado (15 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Triana tiene 15 € y compra libretas de 3 € cada una."
            },
            {
              "pregunta": "Con 15 €, ¿cuántos libretas de 3 € puede comprar? (15 ÷ 3)",
              "opciones": [
                "3 libretas",
                "5 libretas",
                "18 libretas",
                "12 libretas"
              ],
              "correcta": 1,
              "ayuda": "Divide 15 entre 3 (15 ÷ 3 = 5).",
              "resultado": "15 ÷ 3 = 5 libretas compra Triana"
            }
          ]
        },
        {
          "id": 161,
          "operaciones": 2,
          "enunciado": "Lucas tiene 23 €. Compra una gorra que cuesta 8 €. Con lo que le queda, compra libretas que valen 5 € cada una. ¿Cuántos libretas compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Lucas al principio?",
              "opciones": [
                "5 €",
                "15 €",
                "8 €",
                "23 €"
              ],
              "correcta": 3,
              "ayuda": "Lee la primera frase del problema: 'Lucas tiene 23 €'.",
              "resultado": "Dato inicial: Lucas tiene 23 €"
            },
            {
              "pregunta": "¿Qué hace Lucas después?",
              "opciones": [
                "Encuentra dinero en el suelo",
                "Pierde su cartera",
                "Compra una gorra",
                "Le regala dinero a Sergio"
              ],
              "correcta": 2,
              "ayuda": "Fíjate en la segunda frase: 'Compra una gorra que cuesta 8 €.'.",
              "resultado": "Primera acción: compra una gorra"
            },
            {
              "pregunta": "¿Cuánto cuesta una gorra?",
              "opciones": [
                "23 €",
                "8 €",
                "15 €",
                "5 €"
              ],
              "correcta": 1,
              "ayuda": "El enunciado indica la cantidad de 8 €.",
              "resultado": "Cantidad: 8 €"
            },
            {
              "pregunta": "Si tenía 23 € y gasta o da 8 €, ¿cuánto dinero le queda? (23 - 8)",
              "opciones": [
                "15 €",
                "5 €",
                "31 €",
                "8 €"
              ],
              "correcta": 0,
              "ayuda": "Resta los 8 € al dinero inicial (23 €): 23 - 8 = 15.",
              "resultado": "23 € - 8 € = 15 € le quedan a Lucas"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Lucas tiene 5 € y compra 15 libretas.",
                "Lucas tiene 8 € y compra 5 libretas.",
                "Lucas tiene 15 € y los gasta en comprar libretas a 5 € cada una.",
                "Lucas tiene 23 € y compra libretas de 5 €."
              ],
              "correcta": 2,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (15 €).",
              "resultado": "Nuevo enunciado: Lucas tiene 15 € y los gasta en comprar libretas a 5 € cada una."
            },
            {
              "pregunta": "Si tiene 15 € y cada libreta vale 5 €, ¿cuántos libretas compra? (15 ÷ 5)",
              "opciones": [
                "3 libretas",
                "5 libretas",
                "20 libretas",
                "10 libretas"
              ],
              "correcta": 0,
              "ayuda": "Reparte los 15 € en grupos de 5 € (15 ÷ 5 = 3).",
              "resultado": "15 ÷ 5 = 3 libretas compra en total"
            }
          ]
        },
        {
          "id": 162,
          "operaciones": 2,
          "enunciado": "Carla tiene 15 caramelos. Pierde 7. Con las que le quedan, los reparte en bolsas de 2 caramelos. ¿Cuántos bolsas hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas caramelos tiene Carla al principio?",
              "opciones": [
                "8 caramelos",
                "2 caramelos",
                "15 caramelos",
                "7 caramelos"
              ],
              "correcta": 2,
              "ayuda": "Mira el inicio del enunciado: 'Carla tiene 15 caramelos'.",
              "resultado": "Dato inicial: 15 caramelos"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Pierde caramelos",
                "Encuentra caramelos",
                "Guarda todas sus caramelos",
                "Compra más caramelos"
              ],
              "correcta": 0,
              "ayuda": "Lee la segunda frase: 'Pierde 7'.",
              "resultado": "Primera acción: pierde 7 caramelos"
            },
            {
              "pregunta": "Si tenía 15 caramelos y pierde 7, ¿cuántas le quedan? (15 - 7)",
              "opciones": [
                "7 caramelos",
                "22 caramelos",
                "2 caramelos",
                "8 caramelos"
              ],
              "correcta": 3,
              "ayuda": "Al quitar 7 de 15, restamos: 15 - 7 = 8.",
              "resultado": "15 - 7 = 8 caramelos le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Carla tiene 8 caramelos y los reparte en bolsas de 2 caramelos.",
                "Carla tiene 15 caramelos y los reparte en bolsas de 7.",
                "Carla tiene 7 caramelos y los reparte en bolsas de 2.",
                "Carla pierde 2 caramelos y le quedan 8."
              ],
              "correcta": 0,
              "ayuda": "Junta las caramelos que le han quedado (8) con la pregunta final.",
              "resultado": "Nuevo enunciado: Carla tiene 8 caramelos y los reparte en bolsas de 2 caramelos."
            },
            {
              "pregunta": "¿Cuántos bolsas de 2 puede hacer con 8 caramelos? (8 ÷ 2)",
              "opciones": [
                "2 bolsas",
                "10 bolsas",
                "6 bolsas",
                "4 bolsas"
              ],
              "correcta": 3,
              "ayuda": "Divide 8 entre 2 (8 ÷ 2 = 4).",
              "resultado": "8 ÷ 2 = 4 bolsas hace Carla"
            }
          ]
        },
        {
          "id": 163,
          "operaciones": 2,
          "enunciado": "Gonzalo compra 3 cajas de lápices. En cada una hay 6 lápices. Después regala 3 lápices. ¿Cuántas lápices le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Gonzalo al principio?",
              "opciones": [
                "3 cajas de lápices con 6 lápices",
                "6 cajas de lápices con 3 lápices",
                "1 caja con 18 lápices",
                "3 cajas de lápices con 6 lápices cada una"
              ],
              "correcta": 3,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 3 cajas de lápices de 6 lápices"
            },
            {
              "pregunta": "¿Cuántas lápices tiene en total al principio? (3 × 6)",
              "opciones": [
                "9 lápices",
                "12 lápices",
                "6 lápices",
                "18 lápices"
              ],
              "correcta": 3,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 3 × 6 = 18.",
              "resultado": "3 × 6 = 18 lápices tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Gonzalo?",
              "opciones": [
                "Compra 3 cajas más",
                "Regala 3 lápices",
                "Regala 6 lápices"
              ],
              "correcta": 1,
              "ayuda": "Fíjate en la tercera frase: 'Después regala 3 lápices'.",
              "resultado": "Siguiente acción: regala 3 lápices"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Gonzalo tiene 18 lápices y regala 3.",
                "Gonzalo tiene 9 lápices y regala 3.",
                "Gonzalo tiene 18 lápices y compra 3 más.",
                "Gonzalo tiene 3 lápices y regala 3."
              ],
              "correcta": 0,
              "ayuda": "Usa el total que calculaste (18) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Gonzalo tiene 18 lápices y regala 3."
            },
            {
              "pregunta": "Si tiene 18 lápices y regala 3, ¿cuántas le quedan? (18 - 3)",
              "opciones": [
                "21 lápices",
                "3 lápices",
                "15 lápices",
                "17 lápices"
              ],
              "correcta": 2,
              "ayuda": "Resta 3 al total inicial (18): 18 - 3 = 15.",
              "resultado": "18 - 3 = 15 lápices le quedan"
            }
          ]
        },
        {
          "id": 164,
          "operaciones": 3,
          "enunciado": "En un tren viajan 24 pasajeros. En una estación bajan 3 pasajeros. En la siguiente estación suben 3 pasajeros. ¿Cuántos pasajeros hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos pasajeros hay al principio?",
              "opciones": [
                "21 pasajeros",
                "34 pasajeros",
                "24 pasajeros",
                "3 pasajeros"
              ],
              "correcta": 2,
              "ayuda": "Mira el primer dato del problema: 'En un tren viajan 24 pasajeros'.",
              "resultado": "Dato inicial: 24 pasajeros"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "No cambia nada",
                "Bajan 3 pasajeros",
                "Suben 3 pasajeros"
              ],
              "correcta": 1,
              "ayuda": "Lee la segunda frase: 'En una estación bajan 3 pasajeros'.",
              "resultado": "Primera acción: en una estación bajan 3 pasajeros"
            },
            {
              "pregunta": "Si había 24 pasajeros y se quitan 3, ¿cuántos quedan? (24 - 3)",
              "opciones": [
                "27 pasajeros",
                "3 pasajeros",
                "21 pasajeros",
                "24 pasajeros"
              ],
              "correcta": 2,
              "ayuda": "Resta los 3 a los 24 que había al principio: 24 - 3 = 21.",
              "resultado": "24 - 3 = 21 pasajeros quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En un tren viajan 21 pasajeros y en la siguiente estación suben 3.",
                "En un tren viajan 3 pasajeros y en la siguiente estación suben 3.",
                "En un tren viajan 24 pasajeros y en la siguiente estación suben 3.",
                "En un tren viajan 21 pasajeros y en una estación bajan 3."
              ],
              "correcta": 0,
              "ayuda": "Sustituye toda la primera parte por 'En un tren viajan 21 pasajeros' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En un tren viajan 21 pasajeros y en la siguiente estación suben 3."
            },
            {
              "pregunta": "Si hay 21 pasajeros y se añaden 3, ¿cuántos hay al final? (21 + 3)",
              "opciones": [
                "24 pasajeros",
                "27 pasajeros",
                "21 pasajeros",
                "18 pasajeros"
              ],
              "correcta": 0,
              "ayuda": "Suma los 3 que llegan a los 21 que había: 21 + 3 = 24.",
              "resultado": "21 + 3 = 24 pasajeros hay al final"
            }
          ]
        },
        {
          "id": 165,
          "operaciones": 3,
          "enunciado": "Sergio tiene 31 €. Compra un juego de 11 € y un estuche de 5 €. Con el dinero que le sobra, compra cuentos de 3 € cada uno. ¿Cuántos cuentos compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Sergio al principio?",
              "opciones": [
                "31 €",
                "15 €",
                "16 €",
                "11 €"
              ],
              "correcta": 0,
              "ayuda": "Lee la primera frase: 'Sergio tiene 31 €'.",
              "resultado": "Dato inicial: 31 €"
            },
            {
              "pregunta": "Primero compra un juego (11 €) y un estuche (5 €). ¿Cuánto gasta en total entre las dos cosas? (11 + 5)",
              "opciones": [
                "31 €",
                "6 €",
                "15 €",
                "16 €"
              ],
              "correcta": 3,
              "ayuda": "Suma los dos precios: 11 + 5 = 16 €.",
              "resultado": "Gasto inicial: 11 € + 5 € = 16 €"
            },
            {
              "pregunta": "Si tenía 31 € y ha gastado 16 €, ¿cuánto dinero le sobra? (31 - 16)",
              "opciones": [
                "3 €",
                "47 €",
                "15 €",
                "16 €"
              ],
              "correcta": 2,
              "ayuda": "Resta lo que se ha gastado (16 €) al dinero que tenía al principio (31 €).",
              "resultado": "31 € - 16 € = 15 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Sergio tiene 31 € y compra cuentos de 3 €.",
                "Sergio tiene 15 € y compra cuentos de 3 € cada uno.",
                "Sergio tiene 16 € y compra cuentos de 3 €.",
                "Sergio tiene 15 € y compra 3 cuentos."
              ],
              "correcta": 1,
              "ayuda": "Usa el dinero que le ha sobrado (15 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Sergio tiene 15 € y compra cuentos de 3 € cada uno."
            },
            {
              "pregunta": "Con 15 €, ¿cuántos cuentos de 3 € puede comprar? (15 ÷ 3)",
              "opciones": [
                "3 cuentos",
                "5 cuentos",
                "12 cuentos",
                "18 cuentos"
              ],
              "correcta": 1,
              "ayuda": "Divide 15 entre 3 (15 ÷ 3 = 5).",
              "resultado": "15 ÷ 3 = 5 cuentos compra Sergio"
            }
          ]
        },
        {
          "id": 166,
          "operaciones": 2,
          "enunciado": "Óscar tiene 45 €. Le da 10 € a Lucas. Con lo que le queda, compra gomas de borrar que valen 5 € cada una. ¿Cuántos gomas de borrar compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Óscar al principio?",
              "opciones": [
                "35 €",
                "45 €",
                "5 €",
                "10 €"
              ],
              "correcta": 1,
              "ayuda": "Lee la primera frase del problema: 'Óscar tiene 45 €'.",
              "resultado": "Dato inicial: Óscar tiene 45 €"
            },
            {
              "pregunta": "¿Qué hace Óscar después?",
              "opciones": [
                "Guarda el dinero en la hucha",
                "Encuentra dinero en el suelo",
                "Compra un juguete",
                "Le da dinero a Lucas"
              ],
              "correcta": 3,
              "ayuda": "Fíjate en la segunda frase: 'Le da 10 € a Lucas.'.",
              "resultado": "Primera acción: le da dinero a lucas"
            },
            {
              "pregunta": "¿Cuánto dinero le da a Lucas?",
              "opciones": [
                "45 €",
                "35 €",
                "5 €",
                "10 €"
              ],
              "correcta": 3,
              "ayuda": "El enunciado indica la cantidad de 10 €.",
              "resultado": "Cantidad: 10 €"
            },
            {
              "pregunta": "Si tenía 45 € y gasta o da 10 €, ¿cuánto dinero le queda? (45 - 10)",
              "opciones": [
                "10 €",
                "35 €",
                "5 €",
                "55 €"
              ],
              "correcta": 1,
              "ayuda": "Resta los 10 € al dinero inicial (45 €): 45 - 10 = 35.",
              "resultado": "45 € - 10 € = 35 € le quedan a Óscar"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Óscar tiene 5 € y compra 35 gomas de borrar.",
                "Óscar tiene 10 € y compra 5 gomas de borrar.",
                "Óscar tiene 35 € y los gasta en comprar gomas de borrar a 5 € cada una.",
                "Óscar tiene 45 € y compra gomas de borrar de 5 €."
              ],
              "correcta": 2,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (35 €).",
              "resultado": "Nuevo enunciado: Óscar tiene 35 € y los gasta en comprar gomas de borrar a 5 € cada una."
            },
            {
              "pregunta": "Si tiene 35 € y cada goma vale 5 €, ¿cuántos gomas de borrar compra? (35 ÷ 5)",
              "opciones": [
                "5 gomas de borrar",
                "40 gomas de borrar",
                "30 gomas de borrar",
                "7 gomas de borrar"
              ],
              "correcta": 3,
              "ayuda": "Reparte los 35 € en grupos de 5 € (35 ÷ 5 = 7).",
              "resultado": "35 ÷ 5 = 7 gomas de borrar compra en total"
            }
          ]
        },
        {
          "id": 167,
          "operaciones": 2,
          "enunciado": "Álvaro tiene 13 canicas. Regala 5. Con las que le quedan, hace grupos de 4 canicas. ¿Cuántos grupos hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas canicas tiene Álvaro al principio?",
              "opciones": [
                "8 canicas",
                "5 canicas",
                "13 canicas",
                "4 canicas"
              ],
              "correcta": 2,
              "ayuda": "Mira el inicio del enunciado: 'Álvaro tiene 13 canicas'.",
              "resultado": "Dato inicial: 13 canicas"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Regala canicas",
                "Encuentra canicas",
                "Compra más canicas",
                "Guarda todas sus canicas"
              ],
              "correcta": 0,
              "ayuda": "Lee la segunda frase: 'Regala 5'.",
              "resultado": "Primera acción: regala 5 canicas"
            },
            {
              "pregunta": "Si tenía 13 canicas y regala 5, ¿cuántas le quedan? (13 - 5)",
              "opciones": [
                "8 canicas",
                "4 canicas",
                "5 canicas",
                "18 canicas"
              ],
              "correcta": 0,
              "ayuda": "Al quitar 5 de 13, restamos: 13 - 5 = 8.",
              "resultado": "13 - 5 = 8 canicas le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Álvaro tiene 5 canicas y hace grupos de 4.",
                "Álvaro pierde 4 canicas y le quedan 8.",
                "Álvaro tiene 13 canicas y hace grupos de 5.",
                "Álvaro tiene 8 canicas y hace grupos de 4 canicas."
              ],
              "correcta": 3,
              "ayuda": "Junta las canicas que le han quedado (8) con la pregunta final.",
              "resultado": "Nuevo enunciado: Álvaro tiene 8 canicas y hace grupos de 4 canicas."
            },
            {
              "pregunta": "¿Cuántos grupos de 4 puede hacer con 8 canicas? (8 ÷ 4)",
              "opciones": [
                "12 grupos",
                "4 grupos",
                "8 grupos",
                "2 grupos"
              ],
              "correcta": 3,
              "ayuda": "Divide 8 entre 4 (8 ÷ 4 = 2).",
              "resultado": "8 ÷ 4 = 2 grupos hace Álvaro"
            }
          ]
        },
        {
          "id": 168,
          "operaciones": 2,
          "enunciado": "Juan compra 4 paquetes de cromos. En cada una hay 2 cromos. Después cambia 4 cromos. ¿Cuántas cromos le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Juan al principio?",
              "opciones": [
                "1 caja con 8 cromos",
                "2 paquetes de cromos con 4 cromos",
                "4 paquetes de cromos con 2 cromos",
                "4 paquetes de cromos con 2 cromos cada una"
              ],
              "correcta": 3,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 4 paquetes de cromos de 2 cromos"
            },
            {
              "pregunta": "¿Cuántas cromos tiene en total al principio? (4 × 2)",
              "opciones": [
                "4 cromos",
                "8 cromos",
                "12 cromos",
                "6 cromos"
              ],
              "correcta": 1,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 4 × 2 = 8.",
              "resultado": "4 × 2 = 8 cromos tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Juan?",
              "opciones": [
                "Regala 2 cromos",
                "Cambia 4 cromos",
                "Compra 4 cajas más"
              ],
              "correcta": 1,
              "ayuda": "Fíjate en la tercera frase: 'Después cambia 4 cromos'.",
              "resultado": "Siguiente acción: cambia 4 cromos"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Juan tiene 4 cromos y cambia 4.",
                "Juan tiene 8 cromos y cambia 4.",
                "Juan tiene 8 cromos y compra 4 más.",
                "Juan tiene 6 cromos y cambia 4."
              ],
              "correcta": 1,
              "ayuda": "Usa el total que calculaste (8) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Juan tiene 8 cromos y cambia 4."
            },
            {
              "pregunta": "Si tiene 8 cromos y cambia 4, ¿cuántas le quedan? (8 - 4)",
              "opciones": [
                "7 cromos",
                "4 cromos",
                "6 cromos",
                "12 cromos"
              ],
              "correcta": 1,
              "ayuda": "Resta 4 al total inicial (8): 8 - 4 = 4.",
              "resultado": "8 - 4 = 4 cromos le quedan"
            }
          ]
        },
        {
          "id": 169,
          "operaciones": 3,
          "enunciado": "En una cesta hay 12 manzanas. Se sacan 3 manzanas. Se meten 8 manzanas. ¿Cuántos manzanas hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos manzanas hay al principio?",
              "opciones": [
                "9 manzanas",
                "8 manzanas",
                "3 manzanas",
                "12 manzanas"
              ],
              "correcta": 3,
              "ayuda": "Mira el primer dato del problema: 'En una cesta hay 12 manzanas'.",
              "resultado": "Dato inicial: 12 manzanas"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "No cambia nada",
                "Meten 3 manzanas",
                "Sacan 8 manzanas",
                "Sacan 3 manzanas"
              ],
              "correcta": 3,
              "ayuda": "Lee la segunda frase: 'Se sacan 3 manzanas'.",
              "resultado": "Primera acción: se sacan 3 manzanas"
            },
            {
              "pregunta": "Si había 12 manzanas y se quitan 3, ¿cuántos quedan? (12 - 3)",
              "opciones": [
                "15 manzanas",
                "8 manzanas",
                "9 manzanas",
                "17 manzanas"
              ],
              "correcta": 2,
              "ayuda": "Resta los 3 a los 12 que había al principio: 12 - 3 = 9.",
              "resultado": "12 - 3 = 9 manzanas quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En una cesta hay 12 manzanas y se meten 8.",
                "En una cesta hay 9 manzanas y se sacan 8.",
                "En una cesta hay 3 manzanas y se meten 8.",
                "En una cesta hay 9 manzanas y se meten 8."
              ],
              "correcta": 3,
              "ayuda": "Sustituye toda la primera parte por 'En una cesta hay 9 manzanas' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En una cesta hay 9 manzanas y se meten 8."
            },
            {
              "pregunta": "Si hay 9 manzanas y se añaden 8, ¿cuántos hay al final? (9 + 8)",
              "opciones": [
                "9 manzanas",
                "17 manzanas",
                "1 manzanas",
                "20 manzanas"
              ],
              "correcta": 1,
              "ayuda": "Suma los 8 que llegan a los 9 que había: 9 + 8 = 17.",
              "resultado": "9 + 8 = 17 manzanas hay al final"
            }
          ]
        },
        {
          "id": 170,
          "operaciones": 3,
          "enunciado": "Irene tiene 27 €. Compra una mochila de 12 € y un llavero de 3 €. Con el dinero que le sobra, compra rotuladores de 4 € cada uno. ¿Cuántos rotuladores compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Irene al principio?",
              "opciones": [
                "27 €",
                "12 €",
                "33 €",
                "15 €"
              ],
              "correcta": 0,
              "ayuda": "Lee la primera frase: 'Irene tiene 27 €'.",
              "resultado": "Dato inicial: 27 €"
            },
            {
              "pregunta": "Primero compra una mochila (12 €) y un llavero (3 €). ¿Cuánto gasta en total entre las dos cosas? (12 + 3)",
              "opciones": [
                "27 €",
                "9 €",
                "12 €",
                "15 €"
              ],
              "correcta": 3,
              "ayuda": "Suma los dos precios: 12 + 3 = 15 €.",
              "resultado": "Gasto inicial: 12 € + 3 € = 15 €"
            },
            {
              "pregunta": "Si tenía 27 € y ha gastado 15 €, ¿cuánto dinero le sobra? (27 - 15)",
              "opciones": [
                "42 €",
                "15 €",
                "4 €",
                "12 €"
              ],
              "correcta": 3,
              "ayuda": "Resta lo que se ha gastado (15 €) al dinero que tenía al principio (27 €).",
              "resultado": "27 € - 15 € = 12 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Irene tiene 12 € y compra 4 rotuladores.",
                "Irene tiene 27 € y compra rotuladores de 4 €.",
                "Irene tiene 15 € y compra rotuladores de 4 €.",
                "Irene tiene 12 € y compra rotuladores de 4 € cada uno."
              ],
              "correcta": 3,
              "ayuda": "Usa el dinero que le ha sobrado (12 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Irene tiene 12 € y compra rotuladores de 4 € cada uno."
            },
            {
              "pregunta": "Con 12 €, ¿cuántos rotuladores de 4 € puede comprar? (12 ÷ 4)",
              "opciones": [
                "8 rotuladores",
                "3 rotuladores",
                "16 rotuladores",
                "4 rotuladores"
              ],
              "correcta": 1,
              "ayuda": "Divide 12 entre 4 (12 ÷ 4 = 3).",
              "resultado": "12 ÷ 4 = 3 rotuladores compra Irene"
            }
          ]
        },
        {
          "id": 171,
          "operaciones": 2,
          "enunciado": "Irene tiene 28 €. Compra una pelota que cuesta 12 €. Con lo que le queda, compra chapas que valen 2 € cada una. ¿Cuántos chapas compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Irene al principio?",
              "opciones": [
                "28 €",
                "12 €",
                "2 €",
                "16 €"
              ],
              "correcta": 0,
              "ayuda": "Lee la primera frase del problema: 'Irene tiene 28 €'.",
              "resultado": "Dato inicial: Irene tiene 28 €"
            },
            {
              "pregunta": "¿Qué hace Irene después?",
              "opciones": [
                "Compra una pelota",
                "Le regala dinero a Candela",
                "Pierde su cartera",
                "Encuentra dinero en el suelo"
              ],
              "correcta": 0,
              "ayuda": "Fíjate en la segunda frase: 'Compra una pelota que cuesta 12 €.'.",
              "resultado": "Primera acción: compra una pelota"
            },
            {
              "pregunta": "¿Cuánto cuesta una pelota?",
              "opciones": [
                "16 €",
                "12 €",
                "28 €",
                "2 €"
              ],
              "correcta": 1,
              "ayuda": "El enunciado indica la cantidad de 12 €.",
              "resultado": "Cantidad: 12 €"
            },
            {
              "pregunta": "Si tenía 28 € y gasta o da 12 €, ¿cuánto dinero le queda? (28 - 12)",
              "opciones": [
                "40 €",
                "2 €",
                "12 €",
                "16 €"
              ],
              "correcta": 3,
              "ayuda": "Resta los 12 € al dinero inicial (28 €): 28 - 12 = 16.",
              "resultado": "28 € - 12 € = 16 € le quedan a Irene"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Irene tiene 16 € y los gasta en comprar chapas a 2 € cada una.",
                "Irene tiene 28 € y compra chapas de 2 €.",
                "Irene tiene 2 € y compra 16 chapas.",
                "Irene tiene 12 € y compra 2 chapas."
              ],
              "correcta": 0,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (16 €).",
              "resultado": "Nuevo enunciado: Irene tiene 16 € y los gasta en comprar chapas a 2 € cada una."
            },
            {
              "pregunta": "Si tiene 16 € y cada chapa vale 2 €, ¿cuántos chapas compra? (16 ÷ 2)",
              "opciones": [
                "2 chapas",
                "18 chapas",
                "14 chapas",
                "8 chapas"
              ],
              "correcta": 3,
              "ayuda": "Reparte los 16 € en grupos de 2 € (16 ÷ 2 = 8).",
              "resultado": "16 ÷ 2 = 8 chapas compra en total"
            }
          ]
        },
        {
          "id": 172,
          "operaciones": 2,
          "enunciado": "Rubén tiene 33 caramelos. Regala 8. Con las que le quedan, los reparte en bolsas de 5 caramelos. ¿Cuántos bolsas hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas caramelos tiene Rubén al principio?",
              "opciones": [
                "33 caramelos",
                "5 caramelos",
                "8 caramelos",
                "25 caramelos"
              ],
              "correcta": 0,
              "ayuda": "Mira el inicio del enunciado: 'Rubén tiene 33 caramelos'.",
              "resultado": "Dato inicial: 33 caramelos"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Guarda todas sus caramelos",
                "Regala caramelos",
                "Encuentra caramelos",
                "Compra más caramelos"
              ],
              "correcta": 1,
              "ayuda": "Lee la segunda frase: 'Regala 8'.",
              "resultado": "Primera acción: regala 8 caramelos"
            },
            {
              "pregunta": "Si tenía 33 caramelos y regala 8, ¿cuántas le quedan? (33 - 8)",
              "opciones": [
                "41 caramelos",
                "5 caramelos",
                "25 caramelos",
                "8 caramelos"
              ],
              "correcta": 2,
              "ayuda": "Al quitar 8 de 33, restamos: 33 - 8 = 25.",
              "resultado": "33 - 8 = 25 caramelos le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Rubén tiene 33 caramelos y los reparte en bolsas de 8.",
                "Rubén pierde 5 caramelos y le quedan 25.",
                "Rubén tiene 8 caramelos y los reparte en bolsas de 5.",
                "Rubén tiene 25 caramelos y los reparte en bolsas de 5 caramelos."
              ],
              "correcta": 3,
              "ayuda": "Junta las caramelos que le han quedado (25) con la pregunta final.",
              "resultado": "Nuevo enunciado: Rubén tiene 25 caramelos y los reparte en bolsas de 5 caramelos."
            },
            {
              "pregunta": "¿Cuántos bolsas de 5 puede hacer con 25 caramelos? (25 ÷ 5)",
              "opciones": [
                "5 bolsas",
                "3 bolsas",
                "20 bolsas",
                "30 bolsas"
              ],
              "correcta": 0,
              "ayuda": "Divide 25 entre 5 (25 ÷ 5 = 5).",
              "resultado": "25 ÷ 5 = 5 bolsas hace Rubén"
            }
          ]
        },
        {
          "id": 173,
          "operaciones": 2,
          "enunciado": "Jimena compra 6 bolsas de magdalenas. En cada una hay 4 magdalenas. Después reparte 21 magdalenas. ¿Cuántas magdalenas le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Jimena al principio?",
              "opciones": [
                "1 caja con 24 magdalenas",
                "6 bolsas de magdalenas con 4 magdalenas cada una",
                "21 bolsas de magdalenas con 4 magdalenas",
                "4 bolsas de magdalenas con 6 magdalenas"
              ],
              "correcta": 1,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 6 bolsas de magdalenas de 4 magdalenas"
            },
            {
              "pregunta": "¿Cuántas magdalenas tiene en total al principio? (6 × 4)",
              "opciones": [
                "24 magdalenas",
                "10 magdalenas",
                "12 magdalenas",
                "8 magdalenas"
              ],
              "correcta": 0,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 6 × 4 = 24.",
              "resultado": "6 × 4 = 24 magdalenas tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Jimena?",
              "opciones": [
                "Reparte 6 magdalenas",
                "Compra 21 cajas más",
                "Regala 4 magdalenas",
                "Reparte 21 magdalenas"
              ],
              "correcta": 3,
              "ayuda": "Fíjate en la tercera frase: 'Después reparte 21 magdalenas'.",
              "resultado": "Siguiente acción: reparte 21 magdalenas"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Jimena tiene 6 magdalenas y reparte 21.",
                "Jimena tiene 24 magdalenas y reparte 21.",
                "Jimena tiene 10 magdalenas y reparte 21.",
                "Jimena tiene 24 magdalenas y compra 21 más."
              ],
              "correcta": 1,
              "ayuda": "Usa el total que calculaste (24) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Jimena tiene 24 magdalenas y reparte 21."
            },
            {
              "pregunta": "Si tiene 24 magdalenas y reparte 21, ¿cuántas le quedan? (24 - 21)",
              "opciones": [
                "21 magdalenas",
                "45 magdalenas",
                "23 magdalenas",
                "3 magdalenas"
              ],
              "correcta": 3,
              "ayuda": "Resta 21 al total inicial (24): 24 - 21 = 3.",
              "resultado": "24 - 21 = 3 magdalenas le quedan"
            }
          ]
        },
        {
          "id": 174,
          "operaciones": 3,
          "enunciado": "En una tienda hay 14 clientes. Se marchan 8 clientes. Llegan 8 clientes. ¿Cuántos clientes hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos clientes hay al principio?",
              "opciones": [
                "14 clientes",
                "6 clientes",
                "8 clientes",
                "11 clientes"
              ],
              "correcta": 0,
              "ayuda": "Mira el primer dato del problema: 'En una tienda hay 14 clientes'.",
              "resultado": "Dato inicial: 14 clientes"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "No cambia nada",
                "Marchan 8 clientes",
                "Llegan 8 clientes"
              ],
              "correcta": 1,
              "ayuda": "Lee la segunda frase: 'Se marchan 8 clientes'.",
              "resultado": "Primera acción: se marchan 8 clientes"
            },
            {
              "pregunta": "Si había 14 clientes y se quitan 8, ¿cuántos quedan? (14 - 8)",
              "opciones": [
                "6 clientes",
                "8 clientes",
                "14 clientes",
                "22 clientes"
              ],
              "correcta": 0,
              "ayuda": "Resta los 8 a los 14 que había al principio: 14 - 8 = 6.",
              "resultado": "14 - 8 = 6 clientes quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En una tienda hay 6 clientes y llegan 8.",
                "En una tienda hay 14 clientes y llegan 8.",
                "En una tienda hay 8 clientes y llegan 8.",
                "En una tienda hay 6 clientes y se marchan 8."
              ],
              "correcta": 0,
              "ayuda": "Sustituye toda la primera parte por 'En una tienda hay 6 clientes' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En una tienda hay 6 clientes y llegan 8."
            },
            {
              "pregunta": "Si hay 6 clientes y se añaden 8, ¿cuántos hay al final? (6 + 8)",
              "opciones": [
                "6 clientes",
                "22 clientes",
                "18 clientes",
                "14 clientes"
              ],
              "correcta": 3,
              "ayuda": "Suma los 8 que llegan a los 6 que había: 6 + 8 = 14.",
              "resultado": "6 + 8 = 14 clientes hay al final"
            }
          ]
        },
        {
          "id": 175,
          "operaciones": 3,
          "enunciado": "Daniela tiene 29 €. Compra un libro de 8 € y un estuche de 5 €. Con el dinero que le sobra, compra sobres de 4 € cada uno. ¿Cuántos sobres compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Daniela al principio?",
              "opciones": [
                "16 €",
                "8 €",
                "13 €",
                "29 €"
              ],
              "correcta": 3,
              "ayuda": "Lee la primera frase: 'Daniela tiene 29 €'.",
              "resultado": "Dato inicial: 29 €"
            },
            {
              "pregunta": "Primero compra un libro (8 €) y un estuche (5 €). ¿Cuánto gasta en total entre las dos cosas? (8 + 5)",
              "opciones": [
                "29 €",
                "13 €",
                "3 €",
                "16 €"
              ],
              "correcta": 1,
              "ayuda": "Suma los dos precios: 8 + 5 = 13 €.",
              "resultado": "Gasto inicial: 8 € + 5 € = 13 €"
            },
            {
              "pregunta": "Si tenía 29 € y ha gastado 13 €, ¿cuánto dinero le sobra? (29 - 13)",
              "opciones": [
                "4 €",
                "42 €",
                "13 €",
                "16 €"
              ],
              "correcta": 3,
              "ayuda": "Resta lo que se ha gastado (13 €) al dinero que tenía al principio (29 €).",
              "resultado": "29 € - 13 € = 16 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Daniela tiene 16 € y compra 4 sobres.",
                "Daniela tiene 16 € y compra sobres de 4 € cada uno.",
                "Daniela tiene 13 € y compra sobres de 4 €.",
                "Daniela tiene 29 € y compra sobres de 4 €."
              ],
              "correcta": 1,
              "ayuda": "Usa el dinero que le ha sobrado (16 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Daniela tiene 16 € y compra sobres de 4 € cada uno."
            },
            {
              "pregunta": "Con 16 €, ¿cuántos sobres de 4 € puede comprar? (16 ÷ 4)",
              "opciones": [
                "4 sobres",
                "12 sobres",
                "20 sobres",
                "9 sobres"
              ],
              "correcta": 0,
              "ayuda": "Divide 16 entre 4 (16 ÷ 4 = 4).",
              "resultado": "16 ÷ 4 = 4 sobres compra Daniela"
            }
          ]
        },
        {
          "id": 176,
          "operaciones": 2,
          "enunciado": "Sofía tiene 21 €. Le da 6 € a Marcos. Con lo que le queda, compra chicles que valen 5 € cada uno. ¿Cuántos chicles compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Sofía al principio?",
              "opciones": [
                "6 €",
                "15 €",
                "21 €",
                "5 €"
              ],
              "correcta": 2,
              "ayuda": "Lee la primera frase del problema: 'Sofía tiene 21 €'.",
              "resultado": "Dato inicial: Sofía tiene 21 €"
            },
            {
              "pregunta": "¿Qué hace Sofía después?",
              "opciones": [
                "Guarda el dinero en la hucha",
                "Compra un juguete",
                "Encuentra dinero en el suelo",
                "Le da dinero a Marcos"
              ],
              "correcta": 3,
              "ayuda": "Fíjate en la segunda frase: 'Le da 6 € a Marcos.'.",
              "resultado": "Primera acción: le da dinero a marcos"
            },
            {
              "pregunta": "¿Cuánto dinero le da a Marcos?",
              "opciones": [
                "6 €",
                "21 €",
                "15 €",
                "5 €"
              ],
              "correcta": 0,
              "ayuda": "El enunciado indica la cantidad de 6 €.",
              "resultado": "Cantidad: 6 €"
            },
            {
              "pregunta": "Si tenía 21 € y gasta o da 6 €, ¿cuánto dinero le queda? (21 - 6)",
              "opciones": [
                "27 €",
                "6 €",
                "5 €",
                "15 €"
              ],
              "correcta": 3,
              "ayuda": "Resta los 6 € al dinero inicial (21 €): 21 - 6 = 15.",
              "resultado": "21 € - 6 € = 15 € le quedan a Sofía"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Sofía tiene 15 € y los gasta en comprar chicles a 5 € cada uno.",
                "Sofía tiene 5 € y compra 15 chicles.",
                "Sofía tiene 21 € y compra chicles de 5 €.",
                "Sofía tiene 6 € y compra 5 chicles."
              ],
              "correcta": 0,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (15 €).",
              "resultado": "Nuevo enunciado: Sofía tiene 15 € y los gasta en comprar chicles a 5 € cada uno."
            },
            {
              "pregunta": "Si tiene 15 € y cada chicle vale 5 €, ¿cuántos chicles compra? (15 ÷ 5)",
              "opciones": [
                "20 chicles",
                "10 chicles",
                "5 chicles",
                "3 chicles"
              ],
              "correcta": 3,
              "ayuda": "Reparte los 15 € en grupos de 5 € (15 ÷ 5 = 3).",
              "resultado": "15 ÷ 5 = 3 chicles compra en total"
            }
          ]
        },
        {
          "id": 177,
          "operaciones": 2,
          "enunciado": "Hugo tiene 12 caramelos. Regala 4. Con las que le quedan, los reparte en bolsas de 4 caramelos. ¿Cuántos bolsas hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas caramelos tiene Hugo al principio?",
              "opciones": [
                "8 caramelos",
                "22 caramelos",
                "12 caramelos",
                "4 caramelos"
              ],
              "correcta": 2,
              "ayuda": "Mira el inicio del enunciado: 'Hugo tiene 12 caramelos'.",
              "resultado": "Dato inicial: 12 caramelos"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Regala caramelos",
                "Guarda todas sus caramelos",
                "Compra más caramelos",
                "Encuentra caramelos"
              ],
              "correcta": 0,
              "ayuda": "Lee la segunda frase: 'Regala 4'.",
              "resultado": "Primera acción: regala 4 caramelos"
            },
            {
              "pregunta": "Si tenía 12 caramelos y regala 4, ¿cuántas le quedan? (12 - 4)",
              "opciones": [
                "16 caramelos",
                "8 caramelos",
                "10 caramelos",
                "4 caramelos"
              ],
              "correcta": 1,
              "ayuda": "Al quitar 4 de 12, restamos: 12 - 4 = 8.",
              "resultado": "12 - 4 = 8 caramelos le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Hugo tiene 8 caramelos y los reparte en bolsas de 4 caramelos.",
                "Hugo pierde 4 caramelos y le quedan 8.",
                "Hugo tiene 12 caramelos y los reparte en bolsas de 4.",
                "Hugo tiene 4 caramelos y los reparte en bolsas de 4."
              ],
              "correcta": 0,
              "ayuda": "Junta las caramelos que le han quedado (8) con la pregunta final.",
              "resultado": "Nuevo enunciado: Hugo tiene 8 caramelos y los reparte en bolsas de 4 caramelos."
            },
            {
              "pregunta": "¿Cuántos bolsas de 4 puede hacer con 8 caramelos? (8 ÷ 4)",
              "opciones": [
                "4 bolsas",
                "12 bolsas",
                "2 bolsas",
                "10 bolsas"
              ],
              "correcta": 2,
              "ayuda": "Divide 8 entre 4 (8 ÷ 4 = 2).",
              "resultado": "8 ÷ 4 = 2 bolsas hace Hugo"
            }
          ]
        },
        {
          "id": 178,
          "operaciones": 2,
          "enunciado": "Daniela compra 5 cajas de bombones. En cada una hay 3 bombones. Después se come 9 bombones. ¿Cuántas bombones le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Daniela al principio?",
              "opciones": [
                "3 cajas de bombones con 5 bombones",
                "1 caja con 15 bombones",
                "9 cajas de bombones con 3 bombones",
                "5 cajas de bombones con 3 bombones cada una"
              ],
              "correcta": 3,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 5 cajas de bombones de 3 bombones"
            },
            {
              "pregunta": "¿Cuántas bombones tiene en total al principio? (5 × 3)",
              "opciones": [
                "6 bombones",
                "15 bombones",
                "10 bombones",
                "8 bombones"
              ],
              "correcta": 1,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 5 × 3 = 15.",
              "resultado": "5 × 3 = 15 bombones tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Daniela?",
              "opciones": [
                "Regala 3 bombones",
                "Compra 9 cajas más",
                "Se come 5 bombones",
                "Se come 9 bombones"
              ],
              "correcta": 3,
              "ayuda": "Fíjate en la tercera frase: 'Después se come 9 bombones'.",
              "resultado": "Siguiente acción: se come 9 bombones"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Daniela tiene 15 bombones y se come 9.",
                "Daniela tiene 8 bombones y se come 9.",
                "Daniela tiene 15 bombones y compra 9 más.",
                "Daniela tiene 5 bombones y se come 9."
              ],
              "correcta": 0,
              "ayuda": "Usa el total que calculaste (15) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Daniela tiene 15 bombones y se come 9."
            },
            {
              "pregunta": "Si tiene 15 bombones y se come 9, ¿cuántas le quedan? (15 - 9)",
              "opciones": [
                "9 bombones",
                "14 bombones",
                "6 bombones",
                "24 bombones"
              ],
              "correcta": 2,
              "ayuda": "Resta 9 al total inicial (15): 15 - 9 = 6.",
              "resultado": "15 - 9 = 6 bombones le quedan"
            }
          ]
        },
        {
          "id": 179,
          "operaciones": 3,
          "enunciado": "En una biblioteca hay 18 niños. Primero salen 8 niños. Después entran 8 niños. ¿Cuántos niños hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos niños hay al principio?",
              "opciones": [
                "20 niños",
                "18 niños",
                "8 niños",
                "10 niños"
              ],
              "correcta": 1,
              "ayuda": "Mira el primer dato del problema: 'En una biblioteca hay 18 niños'.",
              "resultado": "Dato inicial: 18 niños"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "No cambia nada",
                "Salen 8 niños",
                "Entran 8 niños"
              ],
              "correcta": 1,
              "ayuda": "Lee la segunda frase: 'Primero salen 8 niños'.",
              "resultado": "Primera acción: primero salen 8 niños"
            },
            {
              "pregunta": "Si había 18 niños y se quitan 8, ¿cuántos quedan? (18 - 8)",
              "opciones": [
                "10 niños",
                "18 niños",
                "8 niños",
                "26 niños"
              ],
              "correcta": 0,
              "ayuda": "Resta los 8 a los 18 que había al principio: 18 - 8 = 10.",
              "resultado": "18 - 8 = 10 niños quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En una biblioteca hay 10 niños y después entran 8.",
                "En una biblioteca hay 8 niños y después entran 8.",
                "En una biblioteca hay 10 niños y primero salen 8.",
                "En una biblioteca hay 18 niños y después entran 8."
              ],
              "correcta": 0,
              "ayuda": "Sustituye toda la primera parte por 'En una biblioteca hay 10 niños' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En una biblioteca hay 10 niños y después entran 8."
            },
            {
              "pregunta": "Si hay 10 niños y se añaden 8, ¿cuántos hay al final? (10 + 8)",
              "opciones": [
                "18 niños",
                "2 niños",
                "26 niños",
                "10 niños"
              ],
              "correcta": 0,
              "ayuda": "Suma los 8 que llegan a los 10 que había: 10 + 8 = 18.",
              "resultado": "10 + 8 = 18 niños hay al final"
            }
          ]
        },
        {
          "id": 180,
          "operaciones": 3,
          "enunciado": "Lucía tiene 29 €. Compra una camiseta de 10 € y una taza de 4 €. Con el dinero que le sobra, compra cuentos de 3 € cada uno. ¿Cuántos cuentos compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Lucía al principio?",
              "opciones": [
                "10 €",
                "15 €",
                "14 €",
                "29 €"
              ],
              "correcta": 3,
              "ayuda": "Lee la primera frase: 'Lucía tiene 29 €'.",
              "resultado": "Dato inicial: 29 €"
            },
            {
              "pregunta": "Primero compra una camiseta (10 €) y una taza (4 €). ¿Cuánto gasta en total entre las dos cosas? (10 + 4)",
              "opciones": [
                "14 €",
                "6 €",
                "29 €",
                "15 €"
              ],
              "correcta": 0,
              "ayuda": "Suma los dos precios: 10 + 4 = 14 €.",
              "resultado": "Gasto inicial: 10 € + 4 € = 14 €"
            },
            {
              "pregunta": "Si tenía 29 € y ha gastado 14 €, ¿cuánto dinero le sobra? (29 - 14)",
              "opciones": [
                "14 €",
                "15 €",
                "3 €",
                "43 €"
              ],
              "correcta": 1,
              "ayuda": "Resta lo que se ha gastado (14 €) al dinero que tenía al principio (29 €).",
              "resultado": "29 € - 14 € = 15 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Lucía tiene 15 € y compra 3 cuentos.",
                "Lucía tiene 14 € y compra cuentos de 3 €.",
                "Lucía tiene 15 € y compra cuentos de 3 € cada uno.",
                "Lucía tiene 29 € y compra cuentos de 3 €."
              ],
              "correcta": 2,
              "ayuda": "Usa el dinero que le ha sobrado (15 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Lucía tiene 15 € y compra cuentos de 3 € cada uno."
            },
            {
              "pregunta": "Con 15 €, ¿cuántos cuentos de 3 € puede comprar? (15 ÷ 3)",
              "opciones": [
                "12 cuentos",
                "18 cuentos",
                "3 cuentos",
                "5 cuentos"
              ],
              "correcta": 3,
              "ayuda": "Divide 15 entre 3 (15 ÷ 3 = 5).",
              "resultado": "15 ÷ 3 = 5 cuentos compra Lucía"
            }
          ]
        },
        {
          "id": 181,
          "operaciones": 2,
          "enunciado": "Sergio tiene 16 €. Le da 10 € a Hugo. Con lo que le queda, compra sobres de pegatinas que valen 3 € cada uno. ¿Cuántos sobres de pegatinas compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Sergio al principio?",
              "opciones": [
                "10 €",
                "3 €",
                "6 €",
                "16 €"
              ],
              "correcta": 3,
              "ayuda": "Lee la primera frase del problema: 'Sergio tiene 16 €'.",
              "resultado": "Dato inicial: Sergio tiene 16 €"
            },
            {
              "pregunta": "¿Qué hace Sergio después?",
              "opciones": [
                "Guarda el dinero en la hucha",
                "Le da dinero a Hugo",
                "Encuentra dinero en el suelo",
                "Compra un juguete"
              ],
              "correcta": 1,
              "ayuda": "Fíjate en la segunda frase: 'Le da 10 € a Hugo.'.",
              "resultado": "Primera acción: le da dinero a hugo"
            },
            {
              "pregunta": "¿Cuánto dinero le da a Hugo?",
              "opciones": [
                "6 €",
                "16 €",
                "10 €",
                "3 €"
              ],
              "correcta": 2,
              "ayuda": "El enunciado indica la cantidad de 10 €.",
              "resultado": "Cantidad: 10 €"
            },
            {
              "pregunta": "Si tenía 16 € y gasta o da 10 €, ¿cuánto dinero le queda? (16 - 10)",
              "opciones": [
                "10 €",
                "26 €",
                "3 €",
                "6 €"
              ],
              "correcta": 3,
              "ayuda": "Resta los 10 € al dinero inicial (16 €): 16 - 10 = 6.",
              "resultado": "16 € - 10 € = 6 € le quedan a Sergio"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Sergio tiene 10 € y compra 3 sobres de pegatinas.",
                "Sergio tiene 16 € y compra sobres de pegatinas de 3 €.",
                "Sergio tiene 6 € y los gasta en comprar sobres de pegatinas a 3 € cada uno.",
                "Sergio tiene 3 € y compra 6 sobres de pegatinas."
              ],
              "correcta": 2,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (6 €).",
              "resultado": "Nuevo enunciado: Sergio tiene 6 € y los gasta en comprar sobres de pegatinas a 3 € cada uno."
            },
            {
              "pregunta": "Si tiene 6 € y cada sobre vale 3 €, ¿cuántos sobres de pegatinas compra? (6 ÷ 3)",
              "opciones": [
                "2 sobres de pegatinas",
                "3 sobres de pegatinas",
                "1 sobres de pegatinas",
                "9 sobres de pegatinas"
              ],
              "correcta": 0,
              "ayuda": "Reparte los 6 € en grupos de 3 € (6 ÷ 3 = 2).",
              "resultado": "6 ÷ 3 = 2 sobres de pegatinas compra en total"
            }
          ]
        },
        {
          "id": 182,
          "operaciones": 2,
          "enunciado": "Martina tiene 14 caramelos. Pierde 6. Con las que le quedan, los reparte en bolsas de 4 caramelos. ¿Cuántos bolsas hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas caramelos tiene Martina al principio?",
              "opciones": [
                "6 caramelos",
                "4 caramelos",
                "14 caramelos",
                "8 caramelos"
              ],
              "correcta": 2,
              "ayuda": "Mira el inicio del enunciado: 'Martina tiene 14 caramelos'.",
              "resultado": "Dato inicial: 14 caramelos"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Compra más caramelos",
                "Guarda todas sus caramelos",
                "Encuentra caramelos",
                "Pierde caramelos"
              ],
              "correcta": 3,
              "ayuda": "Lee la segunda frase: 'Pierde 6'.",
              "resultado": "Primera acción: pierde 6 caramelos"
            },
            {
              "pregunta": "Si tenía 14 caramelos y pierde 6, ¿cuántas le quedan? (14 - 6)",
              "opciones": [
                "4 caramelos",
                "6 caramelos",
                "20 caramelos",
                "8 caramelos"
              ],
              "correcta": 3,
              "ayuda": "Al quitar 6 de 14, restamos: 14 - 6 = 8.",
              "resultado": "14 - 6 = 8 caramelos le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Martina tiene 14 caramelos y los reparte en bolsas de 6.",
                "Martina pierde 4 caramelos y le quedan 8.",
                "Martina tiene 6 caramelos y los reparte en bolsas de 4.",
                "Martina tiene 8 caramelos y los reparte en bolsas de 4 caramelos."
              ],
              "correcta": 3,
              "ayuda": "Junta las caramelos que le han quedado (8) con la pregunta final.",
              "resultado": "Nuevo enunciado: Martina tiene 8 caramelos y los reparte en bolsas de 4 caramelos."
            },
            {
              "pregunta": "¿Cuántos bolsas de 4 puede hacer con 8 caramelos? (8 ÷ 4)",
              "opciones": [
                "4 bolsas",
                "6 bolsas",
                "2 bolsas",
                "12 bolsas"
              ],
              "correcta": 2,
              "ayuda": "Divide 8 entre 4 (8 ÷ 4 = 2).",
              "resultado": "8 ÷ 4 = 2 bolsas hace Martina"
            }
          ]
        },
        {
          "id": 183,
          "operaciones": 2,
          "enunciado": "Lucía compra 4 bandejas de pasteles. En cada una hay 2 pasteles. Después vende 6 pasteles. ¿Cuántas pasteles le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Lucía al principio?",
              "opciones": [
                "2 bandejas de pasteles con 4 pasteles",
                "6 bandejas de pasteles con 2 pasteles",
                "4 bandejas de pasteles con 2 pasteles cada una",
                "1 caja con 8 pasteles"
              ],
              "correcta": 2,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 4 bandejas de pasteles de 2 pasteles"
            },
            {
              "pregunta": "¿Cuántas pasteles tiene en total al principio? (4 × 2)",
              "opciones": [
                "8 pasteles",
                "6 pasteles",
                "4 pasteles",
                "16 pasteles"
              ],
              "correcta": 0,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 4 × 2 = 8.",
              "resultado": "4 × 2 = 8 pasteles tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Lucía?",
              "opciones": [
                "Compra 6 cajas más",
                "Regala 2 pasteles",
                "Vende 4 pasteles",
                "Vende 6 pasteles"
              ],
              "correcta": 3,
              "ayuda": "Fíjate en la tercera frase: 'Después vende 6 pasteles'.",
              "resultado": "Siguiente acción: vende 6 pasteles"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Lucía tiene 4 pasteles y vende 6.",
                "Lucía tiene 8 pasteles y vende 6.",
                "Lucía tiene 6 pasteles y vende 6.",
                "Lucía tiene 8 pasteles y compra 6 más."
              ],
              "correcta": 1,
              "ayuda": "Usa el total que calculaste (8) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Lucía tiene 8 pasteles y vende 6."
            },
            {
              "pregunta": "Si tiene 8 pasteles y vende 6, ¿cuántas le quedan? (8 - 6)",
              "opciones": [
                "7 pasteles",
                "14 pasteles",
                "6 pasteles",
                "2 pasteles"
              ],
              "correcta": 3,
              "ayuda": "Resta 6 al total inicial (8): 8 - 6 = 2.",
              "resultado": "8 - 6 = 2 pasteles le quedan"
            }
          ]
        },
        {
          "id": 184,
          "operaciones": 3,
          "enunciado": "En un tren viajan 19 pasajeros. En una estación bajan 12 pasajeros. En la siguiente estación suben 6 pasajeros. ¿Cuántos pasajeros hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos pasajeros hay al principio?",
              "opciones": [
                "6 pasajeros",
                "19 pasajeros",
                "7 pasajeros",
                "12 pasajeros"
              ],
              "correcta": 1,
              "ayuda": "Mira el primer dato del problema: 'En un tren viajan 19 pasajeros'.",
              "resultado": "Dato inicial: 19 pasajeros"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "Bajan 12 pasajeros",
                "Suben 12 pasajeros",
                "Bajan 6 pasajeros",
                "No cambia nada"
              ],
              "correcta": 0,
              "ayuda": "Lee la segunda frase: 'En una estación bajan 12 pasajeros'.",
              "resultado": "Primera acción: en una estación bajan 12 pasajeros"
            },
            {
              "pregunta": "Si había 19 pasajeros y se quitan 12, ¿cuántos quedan? (19 - 12)",
              "opciones": [
                "7 pasajeros",
                "31 pasajeros",
                "6 pasajeros",
                "13 pasajeros"
              ],
              "correcta": 0,
              "ayuda": "Resta los 12 a los 19 que había al principio: 19 - 12 = 7.",
              "resultado": "19 - 12 = 7 pasajeros quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En un tren viajan 7 pasajeros y en la siguiente estación suben 6.",
                "En un tren viajan 19 pasajeros y en la siguiente estación suben 6.",
                "En un tren viajan 7 pasajeros y en una estación bajan 6.",
                "En un tren viajan 12 pasajeros y en la siguiente estación suben 6."
              ],
              "correcta": 0,
              "ayuda": "Sustituye toda la primera parte por 'En un tren viajan 7 pasajeros' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En un tren viajan 7 pasajeros y en la siguiente estación suben 6."
            },
            {
              "pregunta": "Si hay 7 pasajeros y se añaden 6, ¿cuántos hay al final? (7 + 6)",
              "opciones": [
                "1 pasajeros",
                "25 pasajeros",
                "13 pasajeros",
                "7 pasajeros"
              ],
              "correcta": 2,
              "ayuda": "Suma los 6 que llegan a los 7 que había: 7 + 6 = 13.",
              "resultado": "7 + 6 = 13 pasajeros hay al final"
            }
          ]
        },
        {
          "id": 185,
          "operaciones": 3,
          "enunciado": "Alejandro tiene 17 €. Compra una gorra de 6 € y un llavero de 3 €. Con el dinero que le sobra, compra rotuladores de 4 € cada uno. ¿Cuántos rotuladores compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Alejandro al principio?",
              "opciones": [
                "8 €",
                "6 €",
                "9 €",
                "17 €"
              ],
              "correcta": 3,
              "ayuda": "Lee la primera frase: 'Alejandro tiene 17 €'.",
              "resultado": "Dato inicial: 17 €"
            },
            {
              "pregunta": "Primero compra una gorra (6 €) y un llavero (3 €). ¿Cuánto gasta en total entre las dos cosas? (6 + 3)",
              "opciones": [
                "3 €",
                "17 €",
                "9 €",
                "8 €"
              ],
              "correcta": 2,
              "ayuda": "Suma los dos precios: 6 + 3 = 9 €.",
              "resultado": "Gasto inicial: 6 € + 3 € = 9 €"
            },
            {
              "pregunta": "Si tenía 17 € y ha gastado 9 €, ¿cuánto dinero le sobra? (17 - 9)",
              "opciones": [
                "8 €",
                "26 €",
                "9 €",
                "4 €"
              ],
              "correcta": 0,
              "ayuda": "Resta lo que se ha gastado (9 €) al dinero que tenía al principio (17 €).",
              "resultado": "17 € - 9 € = 8 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Alejandro tiene 9 € y compra rotuladores de 4 €.",
                "Alejandro tiene 17 € y compra rotuladores de 4 €.",
                "Alejandro tiene 8 € y compra 4 rotuladores.",
                "Alejandro tiene 8 € y compra rotuladores de 4 € cada uno."
              ],
              "correcta": 3,
              "ayuda": "Usa el dinero que le ha sobrado (8 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Alejandro tiene 8 € y compra rotuladores de 4 € cada uno."
            },
            {
              "pregunta": "Con 8 €, ¿cuántos rotuladores de 4 € puede comprar? (8 ÷ 4)",
              "opciones": [
                "8 rotuladores",
                "2 rotuladores",
                "4 rotuladores",
                "12 rotuladores"
              ],
              "correcta": 1,
              "ayuda": "Divide 8 entre 4 (8 ÷ 4 = 2).",
              "resultado": "8 ÷ 4 = 2 rotuladores compra Alejandro"
            }
          ]
        },
        {
          "id": 186,
          "operaciones": 2,
          "enunciado": "Sofía tiene 23 €. Le da 5 € a Jorge. Con lo que le queda, compra cromos que valen 3 € cada uno. ¿Cuántos cromos compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Sofía al principio?",
              "opciones": [
                "5 €",
                "3 €",
                "18 €",
                "23 €"
              ],
              "correcta": 3,
              "ayuda": "Lee la primera frase del problema: 'Sofía tiene 23 €'.",
              "resultado": "Dato inicial: Sofía tiene 23 €"
            },
            {
              "pregunta": "¿Qué hace Sofía después?",
              "opciones": [
                "Guarda el dinero en la hucha",
                "Le da dinero a Jorge",
                "Compra un juguete",
                "Encuentra dinero en el suelo"
              ],
              "correcta": 1,
              "ayuda": "Fíjate en la segunda frase: 'Le da 5 € a Jorge.'.",
              "resultado": "Primera acción: le da dinero a jorge"
            },
            {
              "pregunta": "¿Cuánto dinero le da a Jorge?",
              "opciones": [
                "18 €",
                "23 €",
                "3 €",
                "5 €"
              ],
              "correcta": 3,
              "ayuda": "El enunciado indica la cantidad de 5 €.",
              "resultado": "Cantidad: 5 €"
            },
            {
              "pregunta": "Si tenía 23 € y gasta o da 5 €, ¿cuánto dinero le queda? (23 - 5)",
              "opciones": [
                "28 €",
                "3 €",
                "5 €",
                "18 €"
              ],
              "correcta": 3,
              "ayuda": "Resta los 5 € al dinero inicial (23 €): 23 - 5 = 18.",
              "resultado": "23 € - 5 € = 18 € le quedan a Sofía"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Sofía tiene 3 € y compra 18 cromos.",
                "Sofía tiene 18 € y los gasta en comprar cromos a 3 € cada uno.",
                "Sofía tiene 5 € y compra 3 cromos.",
                "Sofía tiene 23 € y compra cromos de 3 €."
              ],
              "correcta": 1,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (18 €).",
              "resultado": "Nuevo enunciado: Sofía tiene 18 € y los gasta en comprar cromos a 3 € cada uno."
            },
            {
              "pregunta": "Si tiene 18 € y cada cromo vale 3 €, ¿cuántos cromos compra? (18 ÷ 3)",
              "opciones": [
                "3 cromos",
                "21 cromos",
                "15 cromos",
                "6 cromos"
              ],
              "correcta": 3,
              "ayuda": "Reparte los 18 € en grupos de 3 € (18 ÷ 3 = 6).",
              "resultado": "18 ÷ 3 = 6 cromos compra en total"
            }
          ]
        },
        {
          "id": 187,
          "operaciones": 2,
          "enunciado": "Leo tiene 14 canicas. Pierde 6. Con las que le quedan, hace grupos de 4 canicas. ¿Cuántos grupos hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas canicas tiene Leo al principio?",
              "opciones": [
                "8 canicas",
                "4 canicas",
                "14 canicas",
                "6 canicas"
              ],
              "correcta": 2,
              "ayuda": "Mira el inicio del enunciado: 'Leo tiene 14 canicas'.",
              "resultado": "Dato inicial: 14 canicas"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Encuentra canicas",
                "Guarda todas sus canicas",
                "Pierde canicas",
                "Compra más canicas"
              ],
              "correcta": 2,
              "ayuda": "Lee la segunda frase: 'Pierde 6'.",
              "resultado": "Primera acción: pierde 6 canicas"
            },
            {
              "pregunta": "Si tenía 14 canicas y pierde 6, ¿cuántas le quedan? (14 - 6)",
              "opciones": [
                "8 canicas",
                "4 canicas",
                "6 canicas",
                "20 canicas"
              ],
              "correcta": 0,
              "ayuda": "Al quitar 6 de 14, restamos: 14 - 6 = 8.",
              "resultado": "14 - 6 = 8 canicas le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Leo tiene 8 canicas y hace grupos de 4 canicas.",
                "Leo tiene 6 canicas y hace grupos de 4.",
                "Leo pierde 4 canicas y le quedan 8.",
                "Leo tiene 14 canicas y hace grupos de 6."
              ],
              "correcta": 0,
              "ayuda": "Junta las canicas que le han quedado (8) con la pregunta final.",
              "resultado": "Nuevo enunciado: Leo tiene 8 canicas y hace grupos de 4 canicas."
            },
            {
              "pregunta": "¿Cuántos grupos de 4 puede hacer con 8 canicas? (8 ÷ 4)",
              "opciones": [
                "4 grupos",
                "2 grupos",
                "7 grupos",
                "12 grupos"
              ],
              "correcta": 1,
              "ayuda": "Divide 8 entre 4 (8 ÷ 4 = 2).",
              "resultado": "8 ÷ 4 = 2 grupos hace Leo"
            }
          ]
        },
        {
          "id": 188,
          "operaciones": 2,
          "enunciado": "Lucía compra 2 cajas de bombones. En cada una hay 3 bombones. Después se come 3 bombones. ¿Cuántas bombones le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Lucía al principio?",
              "opciones": [
                "3 cajas de bombones con 3 bombones",
                "1 caja con 6 bombones",
                "3 cajas de bombones con 2 bombones",
                "2 cajas de bombones con 3 bombones cada una"
              ],
              "correcta": 3,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 2 cajas de bombones de 3 bombones"
            },
            {
              "pregunta": "¿Cuántas bombones tiene en total al principio? (2 × 3)",
              "opciones": [
                "6 bombones",
                "4 bombones",
                "5 bombones",
                "16 bombones"
              ],
              "correcta": 0,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 2 × 3 = 6.",
              "resultado": "2 × 3 = 6 bombones tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Lucía?",
              "opciones": [
                "Se come 3 bombones",
                "Se come 2 bombones",
                "Compra 3 cajas más",
                "Regala 3 bombones"
              ],
              "correcta": 0,
              "ayuda": "Fíjate en la tercera frase: 'Después se come 3 bombones'.",
              "resultado": "Siguiente acción: se come 3 bombones"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Lucía tiene 5 bombones y se come 3.",
                "Lucía tiene 6 bombones y se come 3.",
                "Lucía tiene 6 bombones y compra 3 más.",
                "Lucía tiene 2 bombones y se come 3."
              ],
              "correcta": 1,
              "ayuda": "Usa el total que calculaste (6) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Lucía tiene 6 bombones y se come 3."
            },
            {
              "pregunta": "Si tiene 6 bombones y se come 3, ¿cuántas le quedan? (6 - 3)",
              "opciones": [
                "3 bombones",
                "5 bombones",
                "11 bombones",
                "9 bombones"
              ],
              "correcta": 0,
              "ayuda": "Resta 3 al total inicial (6): 6 - 3 = 3.",
              "resultado": "6 - 3 = 3 bombones le quedan"
            }
          ]
        },
        {
          "id": 189,
          "operaciones": 3,
          "enunciado": "En una cesta hay 23 manzanas. Se sacan 19 manzanas. Se meten 9 manzanas. ¿Cuántos manzanas hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos manzanas hay al principio?",
              "opciones": [
                "4 manzanas",
                "19 manzanas",
                "23 manzanas",
                "9 manzanas"
              ],
              "correcta": 2,
              "ayuda": "Mira el primer dato del problema: 'En una cesta hay 23 manzanas'.",
              "resultado": "Dato inicial: 23 manzanas"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "Sacan 9 manzanas",
                "Meten 19 manzanas",
                "No cambia nada",
                "Sacan 19 manzanas"
              ],
              "correcta": 3,
              "ayuda": "Lee la segunda frase: 'Se sacan 19 manzanas'.",
              "resultado": "Primera acción: se sacan 19 manzanas"
            },
            {
              "pregunta": "Si había 23 manzanas y se quitan 19, ¿cuántos quedan? (23 - 19)",
              "opciones": [
                "42 manzanas",
                "13 manzanas",
                "9 manzanas",
                "4 manzanas"
              ],
              "correcta": 3,
              "ayuda": "Resta los 19 a los 23 que había al principio: 23 - 19 = 4.",
              "resultado": "23 - 19 = 4 manzanas quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En una cesta hay 4 manzanas y se meten 9.",
                "En una cesta hay 4 manzanas y se sacan 9.",
                "En una cesta hay 19 manzanas y se meten 9.",
                "En una cesta hay 23 manzanas y se meten 9."
              ],
              "correcta": 0,
              "ayuda": "Sustituye toda la primera parte por 'En una cesta hay 4 manzanas' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En una cesta hay 4 manzanas y se meten 9."
            },
            {
              "pregunta": "Si hay 4 manzanas y se añaden 9, ¿cuántos hay al final? (4 + 9)",
              "opciones": [
                "12 manzanas",
                "13 manzanas",
                "32 manzanas",
                "4 manzanas"
              ],
              "correcta": 1,
              "ayuda": "Suma los 9 que llegan a los 4 que había: 4 + 9 = 13.",
              "resultado": "4 + 9 = 13 manzanas hay al final"
            }
          ]
        },
        {
          "id": 190,
          "operaciones": 3,
          "enunciado": "Emma tiene 17 €. Compra un libro de 8 € y un llavero de 3 €. Con el dinero que le sobra, compra rotuladores de 3 € cada uno. ¿Cuántos rotuladores compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Emma al principio?",
              "opciones": [
                "8 €",
                "11 €",
                "6 €",
                "17 €"
              ],
              "correcta": 3,
              "ayuda": "Lee la primera frase: 'Emma tiene 17 €'.",
              "resultado": "Dato inicial: 17 €"
            },
            {
              "pregunta": "Primero compra un libro (8 €) y un llavero (3 €). ¿Cuánto gasta en total entre las dos cosas? (8 + 3)",
              "opciones": [
                "6 €",
                "5 €",
                "11 €",
                "17 €"
              ],
              "correcta": 2,
              "ayuda": "Suma los dos precios: 8 + 3 = 11 €.",
              "resultado": "Gasto inicial: 8 € + 3 € = 11 €"
            },
            {
              "pregunta": "Si tenía 17 € y ha gastado 11 €, ¿cuánto dinero le sobra? (17 - 11)",
              "opciones": [
                "11 €",
                "6 €",
                "3 €",
                "28 €"
              ],
              "correcta": 1,
              "ayuda": "Resta lo que se ha gastado (11 €) al dinero que tenía al principio (17 €).",
              "resultado": "17 € - 11 € = 6 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Emma tiene 17 € y compra rotuladores de 3 €.",
                "Emma tiene 6 € y compra 3 rotuladores.",
                "Emma tiene 11 € y compra rotuladores de 3 €.",
                "Emma tiene 6 € y compra rotuladores de 3 € cada uno."
              ],
              "correcta": 3,
              "ayuda": "Usa el dinero que le ha sobrado (6 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Emma tiene 6 € y compra rotuladores de 3 € cada uno."
            },
            {
              "pregunta": "Con 6 €, ¿cuántos rotuladores de 3 € puede comprar? (6 ÷ 3)",
              "opciones": [
                "9 rotuladores",
                "3 rotuladores",
                "2 rotuladores",
                "1 rotuladores"
              ],
              "correcta": 2,
              "ayuda": "Divide 6 entre 3 (6 ÷ 3 = 2).",
              "resultado": "6 ÷ 3 = 2 rotuladores compra Emma"
            }
          ]
        },
        {
          "id": 191,
          "operaciones": 2,
          "enunciado": "Hugo tiene 36 €. Le da 12 € a Iván. Con lo que le queda, compra gomas de borrar que valen 4 € cada una. ¿Cuántos gomas de borrar compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Hugo al principio?",
              "opciones": [
                "4 €",
                "24 €",
                "36 €",
                "12 €"
              ],
              "correcta": 2,
              "ayuda": "Lee la primera frase del problema: 'Hugo tiene 36 €'.",
              "resultado": "Dato inicial: Hugo tiene 36 €"
            },
            {
              "pregunta": "¿Qué hace Hugo después?",
              "opciones": [
                "Guarda el dinero en la hucha",
                "Compra un juguete",
                "Le da dinero a Iván",
                "Encuentra dinero en el suelo"
              ],
              "correcta": 2,
              "ayuda": "Fíjate en la segunda frase: 'Le da 12 € a Iván.'.",
              "resultado": "Primera acción: le da dinero a iván"
            },
            {
              "pregunta": "¿Cuánto dinero le da a Iván?",
              "opciones": [
                "36 €",
                "24 €",
                "12 €",
                "4 €"
              ],
              "correcta": 2,
              "ayuda": "El enunciado indica la cantidad de 12 €.",
              "resultado": "Cantidad: 12 €"
            },
            {
              "pregunta": "Si tenía 36 € y gasta o da 12 €, ¿cuánto dinero le queda? (36 - 12)",
              "opciones": [
                "48 €",
                "4 €",
                "24 €",
                "12 €"
              ],
              "correcta": 2,
              "ayuda": "Resta los 12 € al dinero inicial (36 €): 36 - 12 = 24.",
              "resultado": "36 € - 12 € = 24 € le quedan a Hugo"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Hugo tiene 36 € y compra gomas de borrar de 4 €.",
                "Hugo tiene 24 € y los gasta en comprar gomas de borrar a 4 € cada una.",
                "Hugo tiene 4 € y compra 24 gomas de borrar.",
                "Hugo tiene 12 € y compra 4 gomas de borrar."
              ],
              "correcta": 1,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (24 €).",
              "resultado": "Nuevo enunciado: Hugo tiene 24 € y los gasta en comprar gomas de borrar a 4 € cada una."
            },
            {
              "pregunta": "Si tiene 24 € y cada goma vale 4 €, ¿cuántos gomas de borrar compra? (24 ÷ 4)",
              "opciones": [
                "20 gomas de borrar",
                "4 gomas de borrar",
                "6 gomas de borrar",
                "28 gomas de borrar"
              ],
              "correcta": 2,
              "ayuda": "Reparte los 24 € en grupos de 4 € (24 ÷ 4 = 6).",
              "resultado": "24 ÷ 4 = 6 gomas de borrar compra en total"
            }
          ]
        },
        {
          "id": 192,
          "operaciones": 2,
          "enunciado": "Nora tiene 23 caramelos. Pierde 8. Con las que le quedan, los reparte en bolsas de 3 caramelos. ¿Cuántos bolsas hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas caramelos tiene Nora al principio?",
              "opciones": [
                "15 caramelos",
                "3 caramelos",
                "8 caramelos",
                "23 caramelos"
              ],
              "correcta": 3,
              "ayuda": "Mira el inicio del enunciado: 'Nora tiene 23 caramelos'.",
              "resultado": "Dato inicial: 23 caramelos"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Guarda todas sus caramelos",
                "Pierde caramelos",
                "Compra más caramelos",
                "Encuentra caramelos"
              ],
              "correcta": 1,
              "ayuda": "Lee la segunda frase: 'Pierde 8'.",
              "resultado": "Primera acción: pierde 8 caramelos"
            },
            {
              "pregunta": "Si tenía 23 caramelos y pierde 8, ¿cuántas le quedan? (23 - 8)",
              "opciones": [
                "8 caramelos",
                "15 caramelos",
                "3 caramelos",
                "31 caramelos"
              ],
              "correcta": 1,
              "ayuda": "Al quitar 8 de 23, restamos: 23 - 8 = 15.",
              "resultado": "23 - 8 = 15 caramelos le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Nora tiene 15 caramelos y los reparte en bolsas de 3 caramelos.",
                "Nora tiene 8 caramelos y los reparte en bolsas de 3.",
                "Nora pierde 3 caramelos y le quedan 15.",
                "Nora tiene 23 caramelos y los reparte en bolsas de 8."
              ],
              "correcta": 0,
              "ayuda": "Junta las caramelos que le han quedado (15) con la pregunta final.",
              "resultado": "Nuevo enunciado: Nora tiene 15 caramelos y los reparte en bolsas de 3 caramelos."
            },
            {
              "pregunta": "¿Cuántos bolsas de 3 puede hacer con 15 caramelos? (15 ÷ 3)",
              "opciones": [
                "12 bolsas",
                "3 bolsas",
                "5 bolsas",
                "18 bolsas"
              ],
              "correcta": 2,
              "ayuda": "Divide 15 entre 3 (15 ÷ 3 = 5).",
              "resultado": "15 ÷ 3 = 5 bolsas hace Nora"
            }
          ]
        },
        {
          "id": 193,
          "operaciones": 2,
          "enunciado": "Laura compra 6 cajas de galletas. En cada una hay 5 galletas. Después se come 28 galletas. ¿Cuántas galletas le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Laura al principio?",
              "opciones": [
                "5 cajas de galletas con 6 galletas",
                "6 cajas de galletas con 5 galletas cada una",
                "1 caja con 30 galletas",
                "28 cajas de galletas con 5 galletas"
              ],
              "correcta": 1,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 6 cajas de galletas de 5 galletas"
            },
            {
              "pregunta": "¿Cuántas galletas tiene en total al principio? (6 × 5)",
              "opciones": [
                "30 galletas",
                "11 galletas",
                "12 galletas",
                "10 galletas"
              ],
              "correcta": 0,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 6 × 5 = 30.",
              "resultado": "6 × 5 = 30 galletas tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Laura?",
              "opciones": [
                "Se come 28 galletas",
                "Compra 28 cajas más",
                "Regala 5 galletas",
                "Se come 6 galletas"
              ],
              "correcta": 0,
              "ayuda": "Fíjate en la tercera frase: 'Después se come 28 galletas'.",
              "resultado": "Siguiente acción: se come 28 galletas"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Laura tiene 6 galletas y se come 28.",
                "Laura tiene 30 galletas y compra 28 más.",
                "Laura tiene 30 galletas y se come 28.",
                "Laura tiene 11 galletas y se come 28."
              ],
              "correcta": 2,
              "ayuda": "Usa el total que calculaste (30) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Laura tiene 30 galletas y se come 28."
            },
            {
              "pregunta": "Si tiene 30 galletas y se come 28, ¿cuántas le quedan? (30 - 28)",
              "opciones": [
                "28 galletas",
                "29 galletas",
                "2 galletas",
                "58 galletas"
              ],
              "correcta": 2,
              "ayuda": "Resta 28 al total inicial (30): 30 - 28 = 2.",
              "resultado": "30 - 28 = 2 galletas le quedan"
            }
          ]
        },
        {
          "id": 194,
          "operaciones": 3,
          "enunciado": "En un parque juegan 13 perros. Se van 4 perros. Llegan 4 perros. ¿Cuántos perros hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos perros hay al principio?",
              "opciones": [
                "14 perros",
                "4 perros",
                "13 perros",
                "9 perros"
              ],
              "correcta": 2,
              "ayuda": "Mira el primer dato del problema: 'En un parque juegan 13 perros'.",
              "resultado": "Dato inicial: 13 perros"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "No cambia nada",
                "Van 4 perros",
                "Llegan 4 perros"
              ],
              "correcta": 1,
              "ayuda": "Lee la segunda frase: 'Se van 4 perros'.",
              "resultado": "Primera acción: se van 4 perros"
            },
            {
              "pregunta": "Si había 13 perros y se quitan 4, ¿cuántos quedan? (13 - 4)",
              "opciones": [
                "17 perros",
                "9 perros",
                "4 perros",
                "13 perros"
              ],
              "correcta": 1,
              "ayuda": "Resta los 4 a los 13 que había al principio: 13 - 4 = 9.",
              "resultado": "13 - 4 = 9 perros quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En un parque juegan 4 perros y llegan 4.",
                "En un parque juegan 9 perros y llegan 4.",
                "En un parque juegan 13 perros y llegan 4.",
                "En un parque juegan 9 perros y se van 4."
              ],
              "correcta": 1,
              "ayuda": "Sustituye toda la primera parte por 'En un parque juegan 9 perros' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En un parque juegan 9 perros y llegan 4."
            },
            {
              "pregunta": "Si hay 9 perros y se añaden 4, ¿cuántos hay al final? (9 + 4)",
              "opciones": [
                "5 perros",
                "13 perros",
                "9 perros",
                "17 perros"
              ],
              "correcta": 1,
              "ayuda": "Suma los 4 que llegan a los 9 que había: 9 + 4 = 13.",
              "resultado": "9 + 4 = 13 perros hay al final"
            }
          ]
        },
        {
          "id": 195,
          "operaciones": 3,
          "enunciado": "Irene tiene 25 €. Compra un libro de 8 € y un estuche de 5 €. Con el dinero que le sobra, compra libretas de 4 € cada una. ¿Cuántos libretas compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Irene al principio?",
              "opciones": [
                "12 €",
                "13 €",
                "8 €",
                "25 €"
              ],
              "correcta": 3,
              "ayuda": "Lee la primera frase: 'Irene tiene 25 €'.",
              "resultado": "Dato inicial: 25 €"
            },
            {
              "pregunta": "Primero compra un libro (8 €) y un estuche (5 €). ¿Cuánto gasta en total entre las dos cosas? (8 + 5)",
              "opciones": [
                "12 €",
                "3 €",
                "13 €",
                "25 €"
              ],
              "correcta": 2,
              "ayuda": "Suma los dos precios: 8 + 5 = 13 €.",
              "resultado": "Gasto inicial: 8 € + 5 € = 13 €"
            },
            {
              "pregunta": "Si tenía 25 € y ha gastado 13 €, ¿cuánto dinero le sobra? (25 - 13)",
              "opciones": [
                "38 €",
                "4 €",
                "13 €",
                "12 €"
              ],
              "correcta": 3,
              "ayuda": "Resta lo que se ha gastado (13 €) al dinero que tenía al principio (25 €).",
              "resultado": "25 € - 13 € = 12 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Irene tiene 12 € y compra libretas de 4 € cada una.",
                "Irene tiene 25 € y compra libretas de 4 €.",
                "Irene tiene 12 € y compra 4 libretas.",
                "Irene tiene 13 € y compra libretas de 4 €."
              ],
              "correcta": 0,
              "ayuda": "Usa el dinero que le ha sobrado (12 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Irene tiene 12 € y compra libretas de 4 € cada una."
            },
            {
              "pregunta": "Con 12 €, ¿cuántos libretas de 4 € puede comprar? (12 ÷ 4)",
              "opciones": [
                "4 libretas",
                "8 libretas",
                "16 libretas",
                "3 libretas"
              ],
              "correcta": 3,
              "ayuda": "Divide 12 entre 4 (12 ÷ 4 = 3).",
              "resultado": "12 ÷ 4 = 3 libretas compra Irene"
            }
          ]
        },
        {
          "id": 196,
          "operaciones": 2,
          "enunciado": "Mateo tiene 27 €. Compra un libro que cuesta 15 €. Con lo que le queda, compra helados que valen 4 € cada uno. ¿Cuántos helados compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Mateo al principio?",
              "opciones": [
                "12 €",
                "27 €",
                "4 €",
                "15 €"
              ],
              "correcta": 1,
              "ayuda": "Lee la primera frase del problema: 'Mateo tiene 27 €'.",
              "resultado": "Dato inicial: Mateo tiene 27 €"
            },
            {
              "pregunta": "¿Qué hace Mateo después?",
              "opciones": [
                "Pierde su cartera",
                "Encuentra dinero en el suelo",
                "Le regala dinero a Daniela",
                "Compra un libro"
              ],
              "correcta": 3,
              "ayuda": "Fíjate en la segunda frase: 'Compra un libro que cuesta 15 €.'.",
              "resultado": "Primera acción: compra un libro"
            },
            {
              "pregunta": "¿Cuánto cuesta un libro?",
              "opciones": [
                "4 €",
                "15 €",
                "27 €",
                "12 €"
              ],
              "correcta": 1,
              "ayuda": "El enunciado indica la cantidad de 15 €.",
              "resultado": "Cantidad: 15 €"
            },
            {
              "pregunta": "Si tenía 27 € y gasta o da 15 €, ¿cuánto dinero le queda? (27 - 15)",
              "opciones": [
                "12 €",
                "42 €",
                "4 €",
                "15 €"
              ],
              "correcta": 0,
              "ayuda": "Resta los 15 € al dinero inicial (27 €): 27 - 15 = 12.",
              "resultado": "27 € - 15 € = 12 € le quedan a Mateo"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Mateo tiene 15 € y compra 4 helados.",
                "Mateo tiene 12 € y los gasta en comprar helados a 4 € cada uno.",
                "Mateo tiene 4 € y compra 12 helados.",
                "Mateo tiene 27 € y compra helados de 4 €."
              ],
              "correcta": 1,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (12 €).",
              "resultado": "Nuevo enunciado: Mateo tiene 12 € y los gasta en comprar helados a 4 € cada uno."
            },
            {
              "pregunta": "Si tiene 12 € y cada helado vale 4 €, ¿cuántos helados compra? (12 ÷ 4)",
              "opciones": [
                "16 helados",
                "3 helados",
                "4 helados",
                "8 helados"
              ],
              "correcta": 1,
              "ayuda": "Reparte los 12 € en grupos de 4 € (12 ÷ 4 = 3).",
              "resultado": "12 ÷ 4 = 3 helados compra en total"
            }
          ]
        },
        {
          "id": 197,
          "operaciones": 2,
          "enunciado": "Sergio tiene 22 rotuladores. Regala 2. Con las que le quedan, los mete en botes de 4 rotuladores. ¿Cuántos botes hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas rotuladores tiene Sergio al principio?",
              "opciones": [
                "20 rotuladores",
                "2 rotuladores",
                "4 rotuladores",
                "22 rotuladores"
              ],
              "correcta": 3,
              "ayuda": "Mira el inicio del enunciado: 'Sergio tiene 22 rotuladores'.",
              "resultado": "Dato inicial: 22 rotuladores"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Compra más rotuladores",
                "Encuentra rotuladores",
                "Regala rotuladores",
                "Guarda todas sus rotuladores"
              ],
              "correcta": 2,
              "ayuda": "Lee la segunda frase: 'Regala 2'.",
              "resultado": "Primera acción: regala 2 rotuladores"
            },
            {
              "pregunta": "Si tenía 22 rotuladores y regala 2, ¿cuántas le quedan? (22 - 2)",
              "opciones": [
                "4 rotuladores",
                "20 rotuladores",
                "24 rotuladores",
                "2 rotuladores"
              ],
              "correcta": 1,
              "ayuda": "Al quitar 2 de 22, restamos: 22 - 2 = 20.",
              "resultado": "22 - 2 = 20 rotuladores le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Sergio tiene 22 rotuladores y los mete en botes de 2.",
                "Sergio tiene 20 rotuladores y los mete en botes de 4 rotuladores.",
                "Sergio tiene 2 rotuladores y los mete en botes de 4.",
                "Sergio pierde 4 rotuladores y le quedan 20."
              ],
              "correcta": 1,
              "ayuda": "Junta las rotuladores que le han quedado (20) con la pregunta final.",
              "resultado": "Nuevo enunciado: Sergio tiene 20 rotuladores y los mete en botes de 4 rotuladores."
            },
            {
              "pregunta": "¿Cuántos botes de 4 puede hacer con 20 rotuladores? (20 ÷ 4)",
              "opciones": [
                "24 botes",
                "5 botes",
                "4 botes",
                "16 botes"
              ],
              "correcta": 1,
              "ayuda": "Divide 20 entre 4 (20 ÷ 4 = 5).",
              "resultado": "20 ÷ 4 = 5 botes hace Sergio"
            }
          ]
        },
        {
          "id": 198,
          "operaciones": 2,
          "enunciado": "Triana compra 5 cajas de lápices. En cada una hay 4 lápices. Después regala 12 lápices. ¿Cuántas lápices le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Triana al principio?",
              "opciones": [
                "4 cajas de lápices con 5 lápices",
                "12 cajas de lápices con 4 lápices",
                "5 cajas de lápices con 4 lápices cada una",
                "1 caja con 20 lápices"
              ],
              "correcta": 2,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 5 cajas de lápices de 4 lápices"
            },
            {
              "pregunta": "¿Cuántas lápices tiene en total al principio? (5 × 4)",
              "opciones": [
                "9 lápices",
                "8 lápices",
                "20 lápices",
                "10 lápices"
              ],
              "correcta": 2,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 5 × 4 = 20.",
              "resultado": "5 × 4 = 20 lápices tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Triana?",
              "opciones": [
                "Regala 12 lápices",
                "Regala 4 lápices",
                "Regala 5 lápices",
                "Compra 12 cajas más"
              ],
              "correcta": 0,
              "ayuda": "Fíjate en la tercera frase: 'Después regala 12 lápices'.",
              "resultado": "Siguiente acción: regala 12 lápices"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Triana tiene 20 lápices y compra 12 más.",
                "Triana tiene 20 lápices y regala 12.",
                "Triana tiene 5 lápices y regala 12.",
                "Triana tiene 9 lápices y regala 12."
              ],
              "correcta": 1,
              "ayuda": "Usa el total que calculaste (20) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Triana tiene 20 lápices y regala 12."
            },
            {
              "pregunta": "Si tiene 20 lápices y regala 12, ¿cuántas le quedan? (20 - 12)",
              "opciones": [
                "12 lápices",
                "32 lápices",
                "19 lápices",
                "8 lápices"
              ],
              "correcta": 3,
              "ayuda": "Resta 12 al total inicial (20): 20 - 12 = 8.",
              "resultado": "20 - 12 = 8 lápices le quedan"
            }
          ]
        },
        {
          "id": 199,
          "operaciones": 3,
          "enunciado": "En una tienda hay 24 clientes. Se marchan 19 clientes. Llegan 5 clientes. ¿Cuántos clientes hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos clientes hay al principio?",
              "opciones": [
                "19 clientes",
                "24 clientes",
                "5 clientes",
                "28 clientes"
              ],
              "correcta": 1,
              "ayuda": "Mira el primer dato del problema: 'En una tienda hay 24 clientes'.",
              "resultado": "Dato inicial: 24 clientes"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "Marchan 5 clientes",
                "No cambia nada",
                "Marchan 19 clientes",
                "Llegan 19 clientes"
              ],
              "correcta": 2,
              "ayuda": "Lee la segunda frase: 'Se marchan 19 clientes'.",
              "resultado": "Primera acción: se marchan 19 clientes"
            },
            {
              "pregunta": "Si había 24 clientes y se quitan 19, ¿cuántos quedan? (24 - 19)",
              "opciones": [
                "43 clientes",
                "10 clientes",
                "3 clientes",
                "5 clientes"
              ],
              "correcta": 3,
              "ayuda": "Resta los 19 a los 24 que había al principio: 24 - 19 = 5.",
              "resultado": "24 - 19 = 5 clientes quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En una tienda hay 5 clientes y llegan 5.",
                "En una tienda hay 24 clientes y llegan 5.",
                "En una tienda hay 5 clientes y se marchan 5.",
                "En una tienda hay 19 clientes y llegan 5."
              ],
              "correcta": 0,
              "ayuda": "Sustituye toda la primera parte por 'En una tienda hay 5 clientes' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En una tienda hay 5 clientes y llegan 5."
            },
            {
              "pregunta": "Si hay 5 clientes y se añaden 5, ¿cuántos hay al final? (5 + 5)",
              "opciones": [
                "29 clientes",
                "5 clientes",
                "7 clientes",
                "10 clientes"
              ],
              "correcta": 3,
              "ayuda": "Suma los 5 que llegan a los 5 que había: 5 + 5 = 10.",
              "resultado": "5 + 5 = 10 clientes hay al final"
            }
          ]
        },
        {
          "id": 200,
          "operaciones": 3,
          "enunciado": "Alejandro tiene 16 €. Compra una gorra de 6 € y un cinturón de 6 €. Con el dinero que le sobra, compra sobres de 2 € cada uno. ¿Cuántos sobres compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Alejandro al principio?",
              "opciones": [
                "12 €",
                "6 €",
                "16 €",
                "4 €"
              ],
              "correcta": 2,
              "ayuda": "Lee la primera frase: 'Alejandro tiene 16 €'.",
              "resultado": "Dato inicial: 16 €"
            },
            {
              "pregunta": "Primero compra una gorra (6 €) y un cinturón (6 €). ¿Cuánto gasta en total entre las dos cosas? (6 + 6)",
              "opciones": [
                "7 €",
                "16 €",
                "12 €",
                "4 €"
              ],
              "correcta": 2,
              "ayuda": "Suma los dos precios: 6 + 6 = 12 €.",
              "resultado": "Gasto inicial: 6 € + 6 € = 12 €"
            },
            {
              "pregunta": "Si tenía 16 € y ha gastado 12 €, ¿cuánto dinero le sobra? (16 - 12)",
              "opciones": [
                "4 €",
                "12 €",
                "2 €",
                "28 €"
              ],
              "correcta": 0,
              "ayuda": "Resta lo que se ha gastado (12 €) al dinero que tenía al principio (16 €).",
              "resultado": "16 € - 12 € = 4 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Alejandro tiene 16 € y compra sobres de 2 €.",
                "Alejandro tiene 12 € y compra sobres de 2 €.",
                "Alejandro tiene 4 € y compra sobres de 2 € cada uno.",
                "Alejandro tiene 4 € y compra 2 sobres."
              ],
              "correcta": 2,
              "ayuda": "Usa el dinero que le ha sobrado (4 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Alejandro tiene 4 € y compra sobres de 2 € cada uno."
            },
            {
              "pregunta": "Con 4 €, ¿cuántos sobres de 2 € puede comprar? (4 ÷ 2)",
              "opciones": [
                "6 sobres",
                "2 sobres",
                "1 sobres",
                "12 sobres"
              ],
              "correcta": 1,
              "ayuda": "Divide 4 entre 2 (4 ÷ 2 = 2).",
              "resultado": "4 ÷ 2 = 2 sobres compra Alejandro"
            }
          ]
        },
        {
          "id": 201,
          "operaciones": 2,
          "enunciado": "Manuel tiene 19 €. Le da 15 € a Diego. Con lo que le queda, compra chicles que valen 2 € cada uno. ¿Cuántos chicles compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Manuel al principio?",
              "opciones": [
                "15 €",
                "19 €",
                "4 €",
                "2 €"
              ],
              "correcta": 1,
              "ayuda": "Lee la primera frase del problema: 'Manuel tiene 19 €'.",
              "resultado": "Dato inicial: Manuel tiene 19 €"
            },
            {
              "pregunta": "¿Qué hace Manuel después?",
              "opciones": [
                "Le da dinero a Diego",
                "Encuentra dinero en el suelo",
                "Guarda el dinero en la hucha",
                "Compra un juguete"
              ],
              "correcta": 0,
              "ayuda": "Fíjate en la segunda frase: 'Le da 15 € a Diego.'.",
              "resultado": "Primera acción: le da dinero a diego"
            },
            {
              "pregunta": "¿Cuánto dinero le da a Diego?",
              "opciones": [
                "19 €",
                "4 €",
                "2 €",
                "15 €"
              ],
              "correcta": 3,
              "ayuda": "El enunciado indica la cantidad de 15 €.",
              "resultado": "Cantidad: 15 €"
            },
            {
              "pregunta": "Si tenía 19 € y gasta o da 15 €, ¿cuánto dinero le queda? (19 - 15)",
              "opciones": [
                "4 €",
                "34 €",
                "2 €",
                "15 €"
              ],
              "correcta": 0,
              "ayuda": "Resta los 15 € al dinero inicial (19 €): 19 - 15 = 4.",
              "resultado": "19 € - 15 € = 4 € le quedan a Manuel"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Manuel tiene 4 € y los gasta en comprar chicles a 2 € cada uno.",
                "Manuel tiene 19 € y compra chicles de 2 €.",
                "Manuel tiene 2 € y compra 4 chicles.",
                "Manuel tiene 15 € y compra 2 chicles."
              ],
              "correcta": 0,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (4 €).",
              "resultado": "Nuevo enunciado: Manuel tiene 4 € y los gasta en comprar chicles a 2 € cada uno."
            },
            {
              "pregunta": "Si tiene 4 € y cada chicle vale 2 €, ¿cuántos chicles compra? (4 ÷ 2)",
              "opciones": [
                "5 chicles",
                "6 chicles",
                "12 chicles",
                "2 chicles"
              ],
              "correcta": 3,
              "ayuda": "Reparte los 4 € en grupos de 2 € (4 ÷ 2 = 2).",
              "resultado": "4 ÷ 2 = 2 chicles compra en total"
            }
          ]
        },
        {
          "id": 202,
          "operaciones": 2,
          "enunciado": "Marcos tiene 37 rotuladores. Regala 7. Con las que le quedan, los mete en botes de 5 rotuladores. ¿Cuántos botes hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas rotuladores tiene Marcos al principio?",
              "opciones": [
                "30 rotuladores",
                "7 rotuladores",
                "5 rotuladores",
                "37 rotuladores"
              ],
              "correcta": 3,
              "ayuda": "Mira el inicio del enunciado: 'Marcos tiene 37 rotuladores'.",
              "resultado": "Dato inicial: 37 rotuladores"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Encuentra rotuladores",
                "Guarda todas sus rotuladores",
                "Compra más rotuladores",
                "Regala rotuladores"
              ],
              "correcta": 3,
              "ayuda": "Lee la segunda frase: 'Regala 7'.",
              "resultado": "Primera acción: regala 7 rotuladores"
            },
            {
              "pregunta": "Si tenía 37 rotuladores y regala 7, ¿cuántas le quedan? (37 - 7)",
              "opciones": [
                "5 rotuladores",
                "30 rotuladores",
                "7 rotuladores",
                "44 rotuladores"
              ],
              "correcta": 1,
              "ayuda": "Al quitar 7 de 37, restamos: 37 - 7 = 30.",
              "resultado": "37 - 7 = 30 rotuladores le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Marcos tiene 7 rotuladores y los mete en botes de 5.",
                "Marcos tiene 30 rotuladores y los mete en botes de 5 rotuladores.",
                "Marcos tiene 37 rotuladores y los mete en botes de 7.",
                "Marcos pierde 5 rotuladores y le quedan 30."
              ],
              "correcta": 1,
              "ayuda": "Junta las rotuladores que le han quedado (30) con la pregunta final.",
              "resultado": "Nuevo enunciado: Marcos tiene 30 rotuladores y los mete en botes de 5 rotuladores."
            },
            {
              "pregunta": "¿Cuántos botes de 5 puede hacer con 30 rotuladores? (30 ÷ 5)",
              "opciones": [
                "6 botes",
                "35 botes",
                "25 botes",
                "5 botes"
              ],
              "correcta": 0,
              "ayuda": "Divide 30 entre 5 (30 ÷ 5 = 6).",
              "resultado": "30 ÷ 5 = 6 botes hace Marcos"
            }
          ]
        },
        {
          "id": 203,
          "operaciones": 2,
          "enunciado": "Marcos compra 2 cajas de lápices. En cada una hay 4 lápices. Después regala 4 lápices. ¿Cuántas lápices le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Marcos al principio?",
              "opciones": [
                "1 caja con 8 lápices",
                "4 cajas de lápices con 2 lápices",
                "2 cajas de lápices con 4 lápices cada una",
                "4 cajas de lápices con 4 lápices"
              ],
              "correcta": 2,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 2 cajas de lápices de 4 lápices"
            },
            {
              "pregunta": "¿Cuántas lápices tiene en total al principio? (2 × 4)",
              "opciones": [
                "4 lápices",
                "8 lápices",
                "6 lápices",
                "3 lápices"
              ],
              "correcta": 1,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 2 × 4 = 8.",
              "resultado": "2 × 4 = 8 lápices tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Marcos?",
              "opciones": [
                "Compra 4 cajas más",
                "Regala 4 lápices",
                "Regala 2 lápices"
              ],
              "correcta": 1,
              "ayuda": "Fíjate en la tercera frase: 'Después regala 4 lápices'.",
              "resultado": "Siguiente acción: regala 4 lápices"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Marcos tiene 8 lápices y compra 4 más.",
                "Marcos tiene 8 lápices y regala 4.",
                "Marcos tiene 6 lápices y regala 4.",
                "Marcos tiene 2 lápices y regala 4."
              ],
              "correcta": 1,
              "ayuda": "Usa el total que calculaste (8) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Marcos tiene 8 lápices y regala 4."
            },
            {
              "pregunta": "Si tiene 8 lápices y regala 4, ¿cuántas le quedan? (8 - 4)",
              "opciones": [
                "10 lápices",
                "7 lápices",
                "12 lápices",
                "4 lápices"
              ],
              "correcta": 3,
              "ayuda": "Resta 4 al total inicial (8): 8 - 4 = 4.",
              "resultado": "8 - 4 = 4 lápices le quedan"
            }
          ]
        },
        {
          "id": 204,
          "operaciones": 3,
          "enunciado": "En una tienda hay 12 clientes. Se marchan 9 clientes. Llegan 4 clientes. ¿Cuántos clientes hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos clientes hay al principio?",
              "opciones": [
                "12 clientes",
                "3 clientes",
                "4 clientes",
                "9 clientes"
              ],
              "correcta": 0,
              "ayuda": "Mira el primer dato del problema: 'En una tienda hay 12 clientes'.",
              "resultado": "Dato inicial: 12 clientes"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "Marchan 9 clientes",
                "Llegan 9 clientes",
                "Marchan 4 clientes",
                "No cambia nada"
              ],
              "correcta": 0,
              "ayuda": "Lee la segunda frase: 'Se marchan 9 clientes'.",
              "resultado": "Primera acción: se marchan 9 clientes"
            },
            {
              "pregunta": "Si había 12 clientes y se quitan 9, ¿cuántos quedan? (12 - 9)",
              "opciones": [
                "7 clientes",
                "21 clientes",
                "4 clientes",
                "3 clientes"
              ],
              "correcta": 3,
              "ayuda": "Resta los 9 a los 12 que había al principio: 12 - 9 = 3.",
              "resultado": "12 - 9 = 3 clientes quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En una tienda hay 9 clientes y llegan 4.",
                "En una tienda hay 3 clientes y llegan 4.",
                "En una tienda hay 3 clientes y se marchan 4.",
                "En una tienda hay 12 clientes y llegan 4."
              ],
              "correcta": 1,
              "ayuda": "Sustituye toda la primera parte por 'En una tienda hay 3 clientes' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En una tienda hay 3 clientes y llegan 4."
            },
            {
              "pregunta": "Si hay 3 clientes y se añaden 4, ¿cuántos hay al final? (3 + 4)",
              "opciones": [
                "6 clientes",
                "16 clientes",
                "3 clientes",
                "7 clientes"
              ],
              "correcta": 3,
              "ayuda": "Suma los 4 que llegan a los 3 que había: 3 + 4 = 7.",
              "resultado": "3 + 4 = 7 clientes hay al final"
            }
          ]
        },
        {
          "id": 205,
          "operaciones": 3,
          "enunciado": "Daniel tiene 16 €. Compra una gorra de 6 € y unos calcetines de 4 €. Con el dinero que le sobra, compra libretas de 2 € cada una. ¿Cuántos libretas compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Daniel al principio?",
              "opciones": [
                "16 €",
                "10 €",
                "6 €",
                "15 €"
              ],
              "correcta": 0,
              "ayuda": "Lee la primera frase: 'Daniel tiene 16 €'.",
              "resultado": "Dato inicial: 16 €"
            },
            {
              "pregunta": "Primero compra una gorra (6 €) y unos calcetines (4 €). ¿Cuánto gasta en total entre las dos cosas? (6 + 4)",
              "opciones": [
                "2 €",
                "16 €",
                "10 €",
                "6 €"
              ],
              "correcta": 2,
              "ayuda": "Suma los dos precios: 6 + 4 = 10 €.",
              "resultado": "Gasto inicial: 6 € + 4 € = 10 €"
            },
            {
              "pregunta": "Si tenía 16 € y ha gastado 10 €, ¿cuánto dinero le sobra? (16 - 10)",
              "opciones": [
                "26 €",
                "10 €",
                "6 €",
                "2 €"
              ],
              "correcta": 2,
              "ayuda": "Resta lo que se ha gastado (10 €) al dinero que tenía al principio (16 €).",
              "resultado": "16 € - 10 € = 6 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Daniel tiene 10 € y compra libretas de 2 €.",
                "Daniel tiene 6 € y compra 2 libretas.",
                "Daniel tiene 6 € y compra libretas de 2 € cada una.",
                "Daniel tiene 16 € y compra libretas de 2 €."
              ],
              "correcta": 2,
              "ayuda": "Usa el dinero que le ha sobrado (6 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Daniel tiene 6 € y compra libretas de 2 € cada una."
            },
            {
              "pregunta": "Con 6 €, ¿cuántos libretas de 2 € puede comprar? (6 ÷ 2)",
              "opciones": [
                "3 libretas",
                "2 libretas",
                "4 libretas",
                "8 libretas"
              ],
              "correcta": 0,
              "ayuda": "Divide 6 entre 2 (6 ÷ 2 = 3).",
              "resultado": "6 ÷ 2 = 3 libretas compra Daniel"
            }
          ]
        },
        {
          "id": 206,
          "operaciones": 2,
          "enunciado": "Álvaro tiene 39 €. Le da 15 € a Juan. Con lo que le queda, compra sobres de pegatinas que valen 4 € cada uno. ¿Cuántos sobres de pegatinas compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Álvaro al principio?",
              "opciones": [
                "15 €",
                "4 €",
                "39 €",
                "24 €"
              ],
              "correcta": 2,
              "ayuda": "Lee la primera frase del problema: 'Álvaro tiene 39 €'.",
              "resultado": "Dato inicial: Álvaro tiene 39 €"
            },
            {
              "pregunta": "¿Qué hace Álvaro después?",
              "opciones": [
                "Le da dinero a Juan",
                "Encuentra dinero en el suelo",
                "Guarda el dinero en la hucha",
                "Compra un juguete"
              ],
              "correcta": 0,
              "ayuda": "Fíjate en la segunda frase: 'Le da 15 € a Juan.'.",
              "resultado": "Primera acción: le da dinero a juan"
            },
            {
              "pregunta": "¿Cuánto dinero le da a Juan?",
              "opciones": [
                "4 €",
                "24 €",
                "39 €",
                "15 €"
              ],
              "correcta": 3,
              "ayuda": "El enunciado indica la cantidad de 15 €.",
              "resultado": "Cantidad: 15 €"
            },
            {
              "pregunta": "Si tenía 39 € y gasta o da 15 €, ¿cuánto dinero le queda? (39 - 15)",
              "opciones": [
                "4 €",
                "54 €",
                "15 €",
                "24 €"
              ],
              "correcta": 3,
              "ayuda": "Resta los 15 € al dinero inicial (39 €): 39 - 15 = 24.",
              "resultado": "39 € - 15 € = 24 € le quedan a Álvaro"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Álvaro tiene 15 € y compra 4 sobres de pegatinas.",
                "Álvaro tiene 24 € y los gasta en comprar sobres de pegatinas a 4 € cada uno.",
                "Álvaro tiene 39 € y compra sobres de pegatinas de 4 €.",
                "Álvaro tiene 4 € y compra 24 sobres de pegatinas."
              ],
              "correcta": 1,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (24 €).",
              "resultado": "Nuevo enunciado: Álvaro tiene 24 € y los gasta en comprar sobres de pegatinas a 4 € cada uno."
            },
            {
              "pregunta": "Si tiene 24 € y cada sobre vale 4 €, ¿cuántos sobres de pegatinas compra? (24 ÷ 4)",
              "opciones": [
                "20 sobres de pegatinas",
                "4 sobres de pegatinas",
                "28 sobres de pegatinas",
                "6 sobres de pegatinas"
              ],
              "correcta": 3,
              "ayuda": "Reparte los 24 € en grupos de 4 € (24 ÷ 4 = 6).",
              "resultado": "24 ÷ 4 = 6 sobres de pegatinas compra en total"
            }
          ]
        },
        {
          "id": 207,
          "operaciones": 2,
          "enunciado": "Claudia tiene 15 caramelos. Regala 6. Con las que le quedan, los reparte en bolsas de 3 caramelos. ¿Cuántos bolsas hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas caramelos tiene Claudia al principio?",
              "opciones": [
                "6 caramelos",
                "3 caramelos",
                "9 caramelos",
                "15 caramelos"
              ],
              "correcta": 3,
              "ayuda": "Mira el inicio del enunciado: 'Claudia tiene 15 caramelos'.",
              "resultado": "Dato inicial: 15 caramelos"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Encuentra caramelos",
                "Guarda todas sus caramelos",
                "Regala caramelos",
                "Compra más caramelos"
              ],
              "correcta": 2,
              "ayuda": "Lee la segunda frase: 'Regala 6'.",
              "resultado": "Primera acción: regala 6 caramelos"
            },
            {
              "pregunta": "Si tenía 15 caramelos y regala 6, ¿cuántas le quedan? (15 - 6)",
              "opciones": [
                "3 caramelos",
                "6 caramelos",
                "21 caramelos",
                "9 caramelos"
              ],
              "correcta": 3,
              "ayuda": "Al quitar 6 de 15, restamos: 15 - 6 = 9.",
              "resultado": "15 - 6 = 9 caramelos le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Claudia tiene 15 caramelos y los reparte en bolsas de 6.",
                "Claudia tiene 9 caramelos y los reparte en bolsas de 3 caramelos.",
                "Claudia tiene 6 caramelos y los reparte en bolsas de 3.",
                "Claudia pierde 3 caramelos y le quedan 9."
              ],
              "correcta": 1,
              "ayuda": "Junta las caramelos que le han quedado (9) con la pregunta final.",
              "resultado": "Nuevo enunciado: Claudia tiene 9 caramelos y los reparte en bolsas de 3 caramelos."
            },
            {
              "pregunta": "¿Cuántos bolsas de 3 puede hacer con 9 caramelos? (9 ÷ 3)",
              "opciones": [
                "6 bolsas",
                "12 bolsas",
                "7 bolsas",
                "3 bolsas"
              ],
              "correcta": 3,
              "ayuda": "Divide 9 entre 3 (9 ÷ 3 = 3).",
              "resultado": "9 ÷ 3 = 3 bolsas hace Claudia"
            }
          ]
        },
        {
          "id": 208,
          "operaciones": 2,
          "enunciado": "Vera compra 4 bandejas de pasteles. En cada una hay 2 pasteles. Después vende 3 pasteles. ¿Cuántas pasteles le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Vera al principio?",
              "opciones": [
                "4 bandejas de pasteles con 2 pasteles cada una",
                "1 caja con 8 pasteles",
                "2 bandejas de pasteles con 4 pasteles",
                "3 bandejas de pasteles con 2 pasteles"
              ],
              "correcta": 0,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 4 bandejas de pasteles de 2 pasteles"
            },
            {
              "pregunta": "¿Cuántas pasteles tiene en total al principio? (4 × 2)",
              "opciones": [
                "6 pasteles",
                "4 pasteles",
                "8 pasteles",
                "3 pasteles"
              ],
              "correcta": 2,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 4 × 2 = 8.",
              "resultado": "4 × 2 = 8 pasteles tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Vera?",
              "opciones": [
                "Compra 3 cajas más",
                "Vende 3 pasteles",
                "Vende 4 pasteles",
                "Regala 2 pasteles"
              ],
              "correcta": 1,
              "ayuda": "Fíjate en la tercera frase: 'Después vende 3 pasteles'.",
              "resultado": "Siguiente acción: vende 3 pasteles"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Vera tiene 4 pasteles y vende 3.",
                "Vera tiene 8 pasteles y compra 3 más.",
                "Vera tiene 6 pasteles y vende 3.",
                "Vera tiene 8 pasteles y vende 3."
              ],
              "correcta": 3,
              "ayuda": "Usa el total que calculaste (8) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Vera tiene 8 pasteles y vende 3."
            },
            {
              "pregunta": "Si tiene 8 pasteles y vende 3, ¿cuántas le quedan? (8 - 3)",
              "opciones": [
                "7 pasteles",
                "11 pasteles",
                "3 pasteles",
                "5 pasteles"
              ],
              "correcta": 3,
              "ayuda": "Resta 3 al total inicial (8): 8 - 3 = 5.",
              "resultado": "8 - 3 = 5 pasteles le quedan"
            }
          ]
        },
        {
          "id": 209,
          "operaciones": 3,
          "enunciado": "En una biblioteca hay 12 niños. Primero salen 6 niños. Después entran 11 niños. ¿Cuántos niños hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos niños hay al principio?",
              "opciones": [
                "12 niños",
                "6 niños",
                "14 niños",
                "11 niños"
              ],
              "correcta": 0,
              "ayuda": "Mira el primer dato del problema: 'En una biblioteca hay 12 niños'.",
              "resultado": "Dato inicial: 12 niños"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "Salen 6 niños",
                "Salen 11 niños",
                "Entran 6 niños",
                "No cambia nada"
              ],
              "correcta": 0,
              "ayuda": "Lee la segunda frase: 'Primero salen 6 niños'.",
              "resultado": "Primera acción: primero salen 6 niños"
            },
            {
              "pregunta": "Si había 12 niños y se quitan 6, ¿cuántos quedan? (12 - 6)",
              "opciones": [
                "6 niños",
                "17 niños",
                "11 niños",
                "18 niños"
              ],
              "correcta": 0,
              "ayuda": "Resta los 6 a los 12 que había al principio: 12 - 6 = 6.",
              "resultado": "12 - 6 = 6 niños quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En una biblioteca hay 12 niños y después entran 11.",
                "En una biblioteca hay 6 niños y después entran 11.",
                "En una biblioteca hay 6 niños y primero salen 11."
              ],
              "correcta": 1,
              "ayuda": "Sustituye toda la primera parte por 'En una biblioteca hay 6 niños' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En una biblioteca hay 6 niños y después entran 11."
            },
            {
              "pregunta": "Si hay 6 niños y se añaden 11, ¿cuántos hay al final? (6 + 11)",
              "opciones": [
                "17 niños",
                "6 niños",
                "18 niños",
                "23 niños"
              ],
              "correcta": 0,
              "ayuda": "Suma los 11 que llegan a los 6 que había: 6 + 11 = 17.",
              "resultado": "6 + 11 = 17 niños hay al final"
            }
          ]
        },
        {
          "id": 210,
          "operaciones": 3,
          "enunciado": "Diego tiene 22 €. Compra un libro de 8 € y unos calcetines de 4 €. Con el dinero que le sobra, compra libretas de 2 € cada una. ¿Cuántos libretas compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Diego al principio?",
              "opciones": [
                "10 €",
                "22 €",
                "12 €",
                "8 €"
              ],
              "correcta": 1,
              "ayuda": "Lee la primera frase: 'Diego tiene 22 €'.",
              "resultado": "Dato inicial: 22 €"
            },
            {
              "pregunta": "Primero compra un libro (8 €) y unos calcetines (4 €). ¿Cuánto gasta en total entre las dos cosas? (8 + 4)",
              "opciones": [
                "10 €",
                "12 €",
                "4 €",
                "22 €"
              ],
              "correcta": 1,
              "ayuda": "Suma los dos precios: 8 + 4 = 12 €.",
              "resultado": "Gasto inicial: 8 € + 4 € = 12 €"
            },
            {
              "pregunta": "Si tenía 22 € y ha gastado 12 €, ¿cuánto dinero le sobra? (22 - 12)",
              "opciones": [
                "2 €",
                "34 €",
                "12 €",
                "10 €"
              ],
              "correcta": 3,
              "ayuda": "Resta lo que se ha gastado (12 €) al dinero que tenía al principio (22 €).",
              "resultado": "22 € - 12 € = 10 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Diego tiene 10 € y compra 2 libretas.",
                "Diego tiene 12 € y compra libretas de 2 €.",
                "Diego tiene 22 € y compra libretas de 2 €.",
                "Diego tiene 10 € y compra libretas de 2 € cada una."
              ],
              "correcta": 3,
              "ayuda": "Usa el dinero que le ha sobrado (10 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Diego tiene 10 € y compra libretas de 2 € cada una."
            },
            {
              "pregunta": "Con 10 €, ¿cuántos libretas de 2 € puede comprar? (10 ÷ 2)",
              "opciones": [
                "8 libretas",
                "12 libretas",
                "2 libretas",
                "5 libretas"
              ],
              "correcta": 3,
              "ayuda": "Divide 10 entre 2 (10 ÷ 2 = 5).",
              "resultado": "10 ÷ 2 = 5 libretas compra Diego"
            }
          ]
        },
        {
          "id": 211,
          "operaciones": 2,
          "enunciado": "Leo tiene 14 €. Compra un libro que cuesta 4 €. Con lo que le queda, compra chicles que valen 5 € cada uno. ¿Cuántos chicles compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Leo al principio?",
              "opciones": [
                "14 €",
                "4 €",
                "5 €",
                "10 €"
              ],
              "correcta": 0,
              "ayuda": "Lee la primera frase del problema: 'Leo tiene 14 €'.",
              "resultado": "Dato inicial: Leo tiene 14 €"
            },
            {
              "pregunta": "¿Qué hace Leo después?",
              "opciones": [
                "Encuentra dinero en el suelo",
                "Le regala dinero a Diego",
                "Pierde su cartera",
                "Compra un libro"
              ],
              "correcta": 3,
              "ayuda": "Fíjate en la segunda frase: 'Compra un libro que cuesta 4 €.'.",
              "resultado": "Primera acción: compra un libro"
            },
            {
              "pregunta": "¿Cuánto cuesta un libro?",
              "opciones": [
                "5 €",
                "14 €",
                "10 €",
                "4 €"
              ],
              "correcta": 3,
              "ayuda": "El enunciado indica la cantidad de 4 €.",
              "resultado": "Cantidad: 4 €"
            },
            {
              "pregunta": "Si tenía 14 € y gasta o da 4 €, ¿cuánto dinero le queda? (14 - 4)",
              "opciones": [
                "18 €",
                "5 €",
                "10 €",
                "4 €"
              ],
              "correcta": 2,
              "ayuda": "Resta los 4 € al dinero inicial (14 €): 14 - 4 = 10.",
              "resultado": "14 € - 4 € = 10 € le quedan a Leo"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Leo tiene 10 € y los gasta en comprar chicles a 5 € cada uno.",
                "Leo tiene 14 € y compra chicles de 5 €.",
                "Leo tiene 4 € y compra 5 chicles.",
                "Leo tiene 5 € y compra 10 chicles."
              ],
              "correcta": 0,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (10 €).",
              "resultado": "Nuevo enunciado: Leo tiene 10 € y los gasta en comprar chicles a 5 € cada uno."
            },
            {
              "pregunta": "Si tiene 10 € y cada chicle vale 5 €, ¿cuántos chicles compra? (10 ÷ 5)",
              "opciones": [
                "1 chicles",
                "5 chicles",
                "15 chicles",
                "2 chicles"
              ],
              "correcta": 3,
              "ayuda": "Reparte los 10 € en grupos de 5 € (10 ÷ 5 = 2).",
              "resultado": "10 ÷ 5 = 2 chicles compra en total"
            }
          ]
        },
        {
          "id": 212,
          "operaciones": 2,
          "enunciado": "Leo tiene 22 galletas. Se le caen 6. Con las que le quedan, las guarda en platos de 4 galletas. ¿Cuántos platos hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas galletas tiene Leo al principio?",
              "opciones": [
                "4 galletas",
                "16 galletas",
                "6 galletas",
                "22 galletas"
              ],
              "correcta": 3,
              "ayuda": "Mira el inicio del enunciado: 'Leo tiene 22 galletas'.",
              "resultado": "Dato inicial: 22 galletas"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Encuentra galletas",
                "Guarda todas sus galletas",
                "Compra más galletas",
                "Se le caen galletas"
              ],
              "correcta": 3,
              "ayuda": "Lee la segunda frase: 'Se le caen 6'.",
              "resultado": "Primera acción: se le caen 6 galletas"
            },
            {
              "pregunta": "Si tenía 22 galletas y se le caen 6, ¿cuántas le quedan? (22 - 6)",
              "opciones": [
                "4 galletas",
                "28 galletas",
                "16 galletas",
                "6 galletas"
              ],
              "correcta": 2,
              "ayuda": "Al quitar 6 de 22, restamos: 22 - 6 = 16.",
              "resultado": "22 - 6 = 16 galletas le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Leo tiene 16 galletas y las guarda en platos de 4 galletas.",
                "Leo tiene 6 galletas y las guarda en platos de 4.",
                "Leo tiene 22 galletas y las guarda en platos de 6.",
                "Leo pierde 4 galletas y le quedan 16."
              ],
              "correcta": 0,
              "ayuda": "Junta las galletas que le han quedado (16) con la pregunta final.",
              "resultado": "Nuevo enunciado: Leo tiene 16 galletas y las guarda en platos de 4 galletas."
            },
            {
              "pregunta": "¿Cuántos platos de 4 puede hacer con 16 galletas? (16 ÷ 4)",
              "opciones": [
                "12 platos",
                "20 platos",
                "4 platos",
                "3 platos"
              ],
              "correcta": 2,
              "ayuda": "Divide 16 entre 4 (16 ÷ 4 = 4).",
              "resultado": "16 ÷ 4 = 4 platos hace Leo"
            }
          ]
        },
        {
          "id": 213,
          "operaciones": 2,
          "enunciado": "Sofía compra 4 paquetes de cromos. En cada una hay 4 cromos. Después cambia 2 cromos. ¿Cuántas cromos le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Sofía al principio?",
              "opciones": [
                "4 paquetes de cromos con 4 cromos",
                "4 paquetes de cromos con 4 cromos cada una",
                "1 caja con 16 cromos",
                "2 paquetes de cromos con 4 cromos"
              ],
              "correcta": 1,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 4 paquetes de cromos de 4 cromos"
            },
            {
              "pregunta": "¿Cuántas cromos tiene en total al principio? (4 × 4)",
              "opciones": [
                "13 cromos",
                "8 cromos",
                "24 cromos",
                "16 cromos"
              ],
              "correcta": 3,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 4 × 4 = 16.",
              "resultado": "4 × 4 = 16 cromos tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Sofía?",
              "opciones": [
                "Cambia 4 cromos",
                "Compra 2 cajas más",
                "Regala 4 cromos",
                "Cambia 2 cromos"
              ],
              "correcta": 3,
              "ayuda": "Fíjate en la tercera frase: 'Después cambia 2 cromos'.",
              "resultado": "Siguiente acción: cambia 2 cromos"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Sofía tiene 8 cromos y cambia 2.",
                "Sofía tiene 4 cromos y cambia 2.",
                "Sofía tiene 16 cromos y cambia 2.",
                "Sofía tiene 16 cromos y compra 2 más."
              ],
              "correcta": 2,
              "ayuda": "Usa el total que calculaste (16) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Sofía tiene 16 cromos y cambia 2."
            },
            {
              "pregunta": "Si tiene 16 cromos y cambia 2, ¿cuántas le quedan? (16 - 2)",
              "opciones": [
                "18 cromos",
                "15 cromos",
                "2 cromos",
                "14 cromos"
              ],
              "correcta": 3,
              "ayuda": "Resta 2 al total inicial (16): 16 - 2 = 14.",
              "resultado": "16 - 2 = 14 cromos le quedan"
            }
          ]
        },
        {
          "id": 214,
          "operaciones": 3,
          "enunciado": "En un parque juegan 10 perros. Se van 3 perros. Llegan 11 perros. ¿Cuántos perros hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos perros hay al principio?",
              "opciones": [
                "10 perros",
                "3 perros",
                "7 perros",
                "11 perros"
              ],
              "correcta": 0,
              "ayuda": "Mira el primer dato del problema: 'En un parque juegan 10 perros'.",
              "resultado": "Dato inicial: 10 perros"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "Llegan 3 perros",
                "No cambia nada",
                "Van 11 perros",
                "Van 3 perros"
              ],
              "correcta": 3,
              "ayuda": "Lee la segunda frase: 'Se van 3 perros'.",
              "resultado": "Primera acción: se van 3 perros"
            },
            {
              "pregunta": "Si había 10 perros y se quitan 3, ¿cuántos quedan? (10 - 3)",
              "opciones": [
                "13 perros",
                "18 perros",
                "7 perros",
                "11 perros"
              ],
              "correcta": 2,
              "ayuda": "Resta los 3 a los 10 que había al principio: 10 - 3 = 7.",
              "resultado": "10 - 3 = 7 perros quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En un parque juegan 7 perros y se van 11.",
                "En un parque juegan 7 perros y llegan 11.",
                "En un parque juegan 10 perros y llegan 11.",
                "En un parque juegan 3 perros y llegan 11."
              ],
              "correcta": 1,
              "ayuda": "Sustituye toda la primera parte por 'En un parque juegan 7 perros' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En un parque juegan 7 perros y llegan 11."
            },
            {
              "pregunta": "Si hay 7 perros y se añaden 11, ¿cuántos hay al final? (7 + 11)",
              "opciones": [
                "18 perros",
                "21 perros",
                "7 perros",
                "28 perros"
              ],
              "correcta": 0,
              "ayuda": "Suma los 11 que llegan a los 7 que había: 7 + 11 = 18.",
              "resultado": "7 + 11 = 18 perros hay al final"
            }
          ]
        },
        {
          "id": 215,
          "operaciones": 3,
          "enunciado": "Carla tiene 20 €. Compra una gorra de 6 € y un estuche de 5 €. Con el dinero que le sobra, compra rotuladores de 3 € cada uno. ¿Cuántos rotuladores compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Carla al principio?",
              "opciones": [
                "20 €",
                "9 €",
                "11 €",
                "6 €"
              ],
              "correcta": 0,
              "ayuda": "Lee la primera frase: 'Carla tiene 20 €'.",
              "resultado": "Dato inicial: 20 €"
            },
            {
              "pregunta": "Primero compra una gorra (6 €) y un estuche (5 €). ¿Cuánto gasta en total entre las dos cosas? (6 + 5)",
              "opciones": [
                "20 €",
                "1 €",
                "11 €",
                "9 €"
              ],
              "correcta": 2,
              "ayuda": "Suma los dos precios: 6 + 5 = 11 €.",
              "resultado": "Gasto inicial: 6 € + 5 € = 11 €"
            },
            {
              "pregunta": "Si tenía 20 € y ha gastado 11 €, ¿cuánto dinero le sobra? (20 - 11)",
              "opciones": [
                "9 €",
                "31 €",
                "11 €",
                "3 €"
              ],
              "correcta": 0,
              "ayuda": "Resta lo que se ha gastado (11 €) al dinero que tenía al principio (20 €).",
              "resultado": "20 € - 11 € = 9 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Carla tiene 20 € y compra rotuladores de 3 €.",
                "Carla tiene 9 € y compra 3 rotuladores.",
                "Carla tiene 11 € y compra rotuladores de 3 €.",
                "Carla tiene 9 € y compra rotuladores de 3 € cada uno."
              ],
              "correcta": 3,
              "ayuda": "Usa el dinero que le ha sobrado (9 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Carla tiene 9 € y compra rotuladores de 3 € cada uno."
            },
            {
              "pregunta": "Con 9 €, ¿cuántos rotuladores de 3 € puede comprar? (9 ÷ 3)",
              "opciones": [
                "12 rotuladores",
                "6 rotuladores",
                "13 rotuladores",
                "3 rotuladores"
              ],
              "correcta": 3,
              "ayuda": "Divide 9 entre 3 (9 ÷ 3 = 3).",
              "resultado": "9 ÷ 3 = 3 rotuladores compra Carla"
            }
          ]
        },
        {
          "id": 216,
          "operaciones": 2,
          "enunciado": "Daniel tiene 40 €. Compra una pelota que cuesta 12 €. Con lo que le queda, compra chapas que valen 4 € cada una. ¿Cuántos chapas compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Daniel al principio?",
              "opciones": [
                "12 €",
                "40 €",
                "4 €",
                "28 €"
              ],
              "correcta": 1,
              "ayuda": "Lee la primera frase del problema: 'Daniel tiene 40 €'.",
              "resultado": "Dato inicial: Daniel tiene 40 €"
            },
            {
              "pregunta": "¿Qué hace Daniel después?",
              "opciones": [
                "Encuentra dinero en el suelo",
                "Pierde su cartera",
                "Compra una pelota",
                "Le regala dinero a Juan"
              ],
              "correcta": 2,
              "ayuda": "Fíjate en la segunda frase: 'Compra una pelota que cuesta 12 €.'.",
              "resultado": "Primera acción: compra una pelota"
            },
            {
              "pregunta": "¿Cuánto cuesta una pelota?",
              "opciones": [
                "28 €",
                "12 €",
                "4 €",
                "40 €"
              ],
              "correcta": 1,
              "ayuda": "El enunciado indica la cantidad de 12 €.",
              "resultado": "Cantidad: 12 €"
            },
            {
              "pregunta": "Si tenía 40 € y gasta o da 12 €, ¿cuánto dinero le queda? (40 - 12)",
              "opciones": [
                "12 €",
                "28 €",
                "52 €",
                "4 €"
              ],
              "correcta": 1,
              "ayuda": "Resta los 12 € al dinero inicial (40 €): 40 - 12 = 28.",
              "resultado": "40 € - 12 € = 28 € le quedan a Daniel"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Daniel tiene 4 € y compra 28 chapas.",
                "Daniel tiene 12 € y compra 4 chapas.",
                "Daniel tiene 28 € y los gasta en comprar chapas a 4 € cada una.",
                "Daniel tiene 40 € y compra chapas de 4 €."
              ],
              "correcta": 2,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (28 €).",
              "resultado": "Nuevo enunciado: Daniel tiene 28 € y los gasta en comprar chapas a 4 € cada una."
            },
            {
              "pregunta": "Si tiene 28 € y cada chapa vale 4 €, ¿cuántos chapas compra? (28 ÷ 4)",
              "opciones": [
                "32 chapas",
                "7 chapas",
                "4 chapas",
                "24 chapas"
              ],
              "correcta": 1,
              "ayuda": "Reparte los 28 € en grupos de 4 € (28 ÷ 4 = 7).",
              "resultado": "28 ÷ 4 = 7 chapas compra en total"
            }
          ]
        },
        {
          "id": 217,
          "operaciones": 2,
          "enunciado": "Hugo tiene 18 flores. Regala 8. Con las que le quedan, hace ramos de 2 flores. ¿Cuántos ramos hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas flores tiene Hugo al principio?",
              "opciones": [
                "2 flores",
                "18 flores",
                "10 flores",
                "8 flores"
              ],
              "correcta": 1,
              "ayuda": "Mira el inicio del enunciado: 'Hugo tiene 18 flores'.",
              "resultado": "Dato inicial: 18 flores"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Guarda todas sus flores",
                "Compra más flores",
                "Encuentra flores",
                "Regala flores"
              ],
              "correcta": 3,
              "ayuda": "Lee la segunda frase: 'Regala 8'.",
              "resultado": "Primera acción: regala 8 flores"
            },
            {
              "pregunta": "Si tenía 18 flores y regala 8, ¿cuántas le quedan? (18 - 8)",
              "opciones": [
                "10 flores",
                "26 flores",
                "8 flores",
                "2 flores"
              ],
              "correcta": 0,
              "ayuda": "Al quitar 8 de 18, restamos: 18 - 8 = 10.",
              "resultado": "18 - 8 = 10 flores le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Hugo tiene 8 flores y hace ramos de 2.",
                "Hugo tiene 10 flores y hace ramos de 2 flores.",
                "Hugo tiene 18 flores y hace ramos de 8.",
                "Hugo pierde 2 flores y le quedan 10."
              ],
              "correcta": 1,
              "ayuda": "Junta las flores que le han quedado (10) con la pregunta final.",
              "resultado": "Nuevo enunciado: Hugo tiene 10 flores y hace ramos de 2 flores."
            },
            {
              "pregunta": "¿Cuántos ramos de 2 puede hacer con 10 flores? (10 ÷ 2)",
              "opciones": [
                "2 ramos",
                "5 ramos",
                "8 ramos",
                "12 ramos"
              ],
              "correcta": 1,
              "ayuda": "Divide 10 entre 2 (10 ÷ 2 = 5).",
              "resultado": "10 ÷ 2 = 5 ramos hace Hugo"
            }
          ]
        },
        {
          "id": 218,
          "operaciones": 2,
          "enunciado": "Miguel compra 2 paquetes de yogures. En cada una hay 5 yogures. Después se toma 7 yogures. ¿Cuántas yogures le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Miguel al principio?",
              "opciones": [
                "2 paquetes de yogures con 5 yogures cada una",
                "5 paquetes de yogures con 2 yogures",
                "1 caja con 10 yogures",
                "7 paquetes de yogures con 5 yogures"
              ],
              "correcta": 0,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 2 paquetes de yogures de 5 yogures"
            },
            {
              "pregunta": "¿Cuántas yogures tiene en total al principio? (2 × 5)",
              "opciones": [
                "10 yogures",
                "7 yogures",
                "5 yogures",
                "4 yogures"
              ],
              "correcta": 0,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 2 × 5 = 10.",
              "resultado": "2 × 5 = 10 yogures tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Miguel?",
              "opciones": [
                "Compra 7 cajas más",
                "Se toma 2 yogures",
                "Se toma 7 yogures",
                "Regala 5 yogures"
              ],
              "correcta": 2,
              "ayuda": "Fíjate en la tercera frase: 'Después se toma 7 yogures'.",
              "resultado": "Siguiente acción: se toma 7 yogures"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Miguel tiene 2 yogures y se toma 7.",
                "Miguel tiene 10 yogures y compra 7 más.",
                "Miguel tiene 7 yogures y se toma 7.",
                "Miguel tiene 10 yogures y se toma 7."
              ],
              "correcta": 3,
              "ayuda": "Usa el total que calculaste (10) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Miguel tiene 10 yogures y se toma 7."
            },
            {
              "pregunta": "Si tiene 10 yogures y se toma 7, ¿cuántas le quedan? (10 - 7)",
              "opciones": [
                "9 yogures",
                "3 yogures",
                "17 yogures",
                "7 yogures"
              ],
              "correcta": 1,
              "ayuda": "Resta 7 al total inicial (10): 10 - 7 = 3.",
              "resultado": "10 - 7 = 3 yogures le quedan"
            }
          ]
        },
        {
          "id": 219,
          "operaciones": 3,
          "enunciado": "En un parque juegan 23 perros. Se van 10 perros. Llegan 2 perros. ¿Cuántos perros hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos perros hay al principio?",
              "opciones": [
                "13 perros",
                "10 perros",
                "23 perros",
                "2 perros"
              ],
              "correcta": 2,
              "ayuda": "Mira el primer dato del problema: 'En un parque juegan 23 perros'.",
              "resultado": "Dato inicial: 23 perros"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "No cambia nada",
                "Llegan 10 perros",
                "Van 10 perros",
                "Van 2 perros"
              ],
              "correcta": 2,
              "ayuda": "Lee la segunda frase: 'Se van 10 perros'.",
              "resultado": "Primera acción: se van 10 perros"
            },
            {
              "pregunta": "Si había 23 perros y se quitan 10, ¿cuántos quedan? (23 - 10)",
              "opciones": [
                "33 perros",
                "13 perros",
                "2 perros",
                "15 perros"
              ],
              "correcta": 1,
              "ayuda": "Resta los 10 a los 23 que había al principio: 23 - 10 = 13.",
              "resultado": "23 - 10 = 13 perros quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En un parque juegan 10 perros y llegan 2.",
                "En un parque juegan 13 perros y llegan 2.",
                "En un parque juegan 13 perros y se van 2.",
                "En un parque juegan 23 perros y llegan 2."
              ],
              "correcta": 1,
              "ayuda": "Sustituye toda la primera parte por 'En un parque juegan 13 perros' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En un parque juegan 13 perros y llegan 2."
            },
            {
              "pregunta": "Si hay 13 perros y se añaden 2, ¿cuántos hay al final? (13 + 2)",
              "opciones": [
                "11 perros",
                "13 perros",
                "25 perros",
                "15 perros"
              ],
              "correcta": 3,
              "ayuda": "Suma los 2 que llegan a los 13 que había: 13 + 2 = 15.",
              "resultado": "13 + 2 = 15 perros hay al final"
            }
          ]
        },
        {
          "id": 220,
          "operaciones": 3,
          "enunciado": "Paula tiene 21 €. Compra una gorra de 6 € y un cinturón de 6 €. Con el dinero que le sobra, compra rotuladores de 3 € cada uno. ¿Cuántos rotuladores compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Paula al principio?",
              "opciones": [
                "6 €",
                "9 €",
                "21 €",
                "12 €"
              ],
              "correcta": 2,
              "ayuda": "Lee la primera frase: 'Paula tiene 21 €'.",
              "resultado": "Dato inicial: 21 €"
            },
            {
              "pregunta": "Primero compra una gorra (6 €) y un cinturón (6 €). ¿Cuánto gasta en total entre las dos cosas? (6 + 6)",
              "opciones": [
                "21 €",
                "12 €",
                "9 €",
                "20 €"
              ],
              "correcta": 1,
              "ayuda": "Suma los dos precios: 6 + 6 = 12 €.",
              "resultado": "Gasto inicial: 6 € + 6 € = 12 €"
            },
            {
              "pregunta": "Si tenía 21 € y ha gastado 12 €, ¿cuánto dinero le sobra? (21 - 12)",
              "opciones": [
                "3 €",
                "12 €",
                "9 €",
                "33 €"
              ],
              "correcta": 2,
              "ayuda": "Resta lo que se ha gastado (12 €) al dinero que tenía al principio (21 €).",
              "resultado": "21 € - 12 € = 9 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Paula tiene 9 € y compra 3 rotuladores.",
                "Paula tiene 9 € y compra rotuladores de 3 € cada uno.",
                "Paula tiene 21 € y compra rotuladores de 3 €.",
                "Paula tiene 12 € y compra rotuladores de 3 €."
              ],
              "correcta": 1,
              "ayuda": "Usa el dinero que le ha sobrado (9 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Paula tiene 9 € y compra rotuladores de 3 € cada uno."
            },
            {
              "pregunta": "Con 9 €, ¿cuántos rotuladores de 3 € puede comprar? (9 ÷ 3)",
              "opciones": [
                "7 rotuladores",
                "3 rotuladores",
                "12 rotuladores",
                "6 rotuladores"
              ],
              "correcta": 1,
              "ayuda": "Divide 9 entre 3 (9 ÷ 3 = 3).",
              "resultado": "9 ÷ 3 = 3 rotuladores compra Paula"
            }
          ]
        },
        {
          "id": 221,
          "operaciones": 2,
          "enunciado": "Sergio tiene 38 €. Le da 10 € a Álvaro. Con lo que le queda, compra chicles que valen 4 € cada uno. ¿Cuántos chicles compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Sergio al principio?",
              "opciones": [
                "4 €",
                "28 €",
                "38 €",
                "10 €"
              ],
              "correcta": 2,
              "ayuda": "Lee la primera frase del problema: 'Sergio tiene 38 €'.",
              "resultado": "Dato inicial: Sergio tiene 38 €"
            },
            {
              "pregunta": "¿Qué hace Sergio después?",
              "opciones": [
                "Guarda el dinero en la hucha",
                "Encuentra dinero en el suelo",
                "Compra un juguete",
                "Le da dinero a Álvaro"
              ],
              "correcta": 3,
              "ayuda": "Fíjate en la segunda frase: 'Le da 10 € a Álvaro.'.",
              "resultado": "Primera acción: le da dinero a álvaro"
            },
            {
              "pregunta": "¿Cuánto dinero le da a Álvaro?",
              "opciones": [
                "4 €",
                "38 €",
                "28 €",
                "10 €"
              ],
              "correcta": 3,
              "ayuda": "El enunciado indica la cantidad de 10 €.",
              "resultado": "Cantidad: 10 €"
            },
            {
              "pregunta": "Si tenía 38 € y gasta o da 10 €, ¿cuánto dinero le queda? (38 - 10)",
              "opciones": [
                "48 €",
                "4 €",
                "10 €",
                "28 €"
              ],
              "correcta": 3,
              "ayuda": "Resta los 10 € al dinero inicial (38 €): 38 - 10 = 28.",
              "resultado": "38 € - 10 € = 28 € le quedan a Sergio"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Sergio tiene 10 € y compra 4 chicles.",
                "Sergio tiene 4 € y compra 28 chicles.",
                "Sergio tiene 38 € y compra chicles de 4 €.",
                "Sergio tiene 28 € y los gasta en comprar chicles a 4 € cada uno."
              ],
              "correcta": 3,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (28 €).",
              "resultado": "Nuevo enunciado: Sergio tiene 28 € y los gasta en comprar chicles a 4 € cada uno."
            },
            {
              "pregunta": "Si tiene 28 € y cada chicle vale 4 €, ¿cuántos chicles compra? (28 ÷ 4)",
              "opciones": [
                "24 chicles",
                "4 chicles",
                "7 chicles",
                "32 chicles"
              ],
              "correcta": 2,
              "ayuda": "Reparte los 28 € en grupos de 4 € (28 ÷ 4 = 7).",
              "resultado": "28 ÷ 4 = 7 chicles compra en total"
            }
          ]
        },
        {
          "id": 222,
          "operaciones": 2,
          "enunciado": "Jimena tiene 17 canicas. Pierde 2. Con las que le quedan, hace grupos de 5 canicas. ¿Cuántos grupos hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas canicas tiene Jimena al principio?",
              "opciones": [
                "5 canicas",
                "2 canicas",
                "17 canicas",
                "15 canicas"
              ],
              "correcta": 2,
              "ayuda": "Mira el inicio del enunciado: 'Jimena tiene 17 canicas'.",
              "resultado": "Dato inicial: 17 canicas"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Encuentra canicas",
                "Compra más canicas",
                "Pierde canicas",
                "Guarda todas sus canicas"
              ],
              "correcta": 2,
              "ayuda": "Lee la segunda frase: 'Pierde 2'.",
              "resultado": "Primera acción: pierde 2 canicas"
            },
            {
              "pregunta": "Si tenía 17 canicas y pierde 2, ¿cuántas le quedan? (17 - 2)",
              "opciones": [
                "19 canicas",
                "15 canicas",
                "5 canicas",
                "2 canicas"
              ],
              "correcta": 1,
              "ayuda": "Al quitar 2 de 17, restamos: 17 - 2 = 15.",
              "resultado": "17 - 2 = 15 canicas le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Jimena tiene 15 canicas y hace grupos de 5 canicas.",
                "Jimena tiene 2 canicas y hace grupos de 5.",
                "Jimena tiene 17 canicas y hace grupos de 2.",
                "Jimena pierde 5 canicas y le quedan 15."
              ],
              "correcta": 0,
              "ayuda": "Junta las canicas que le han quedado (15) con la pregunta final.",
              "resultado": "Nuevo enunciado: Jimena tiene 15 canicas y hace grupos de 5 canicas."
            },
            {
              "pregunta": "¿Cuántos grupos de 5 puede hacer con 15 canicas? (15 ÷ 5)",
              "opciones": [
                "10 grupos",
                "3 grupos",
                "5 grupos",
                "20 grupos"
              ],
              "correcta": 1,
              "ayuda": "Divide 15 entre 5 (15 ÷ 5 = 3).",
              "resultado": "15 ÷ 5 = 3 grupos hace Jimena"
            }
          ]
        },
        {
          "id": 223,
          "operaciones": 2,
          "enunciado": "Jimena compra 3 paquetes de yogures. En cada una hay 2 yogures. Después se toma 4 yogures. ¿Cuántas yogures le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Jimena al principio?",
              "opciones": [
                "4 paquetes de yogures con 2 yogures",
                "3 paquetes de yogures con 2 yogures cada una",
                "2 paquetes de yogures con 3 yogures",
                "1 caja con 6 yogures"
              ],
              "correcta": 1,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 3 paquetes de yogures de 2 yogures"
            },
            {
              "pregunta": "¿Cuántas yogures tiene en total al principio? (3 × 2)",
              "opciones": [
                "6 yogures",
                "4 yogures",
                "5 yogures",
                "8 yogures"
              ],
              "correcta": 0,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 3 × 2 = 6.",
              "resultado": "3 × 2 = 6 yogures tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Jimena?",
              "opciones": [
                "Se toma 4 yogures",
                "Compra 4 cajas más",
                "Regala 2 yogures",
                "Se toma 3 yogures"
              ],
              "correcta": 0,
              "ayuda": "Fíjate en la tercera frase: 'Después se toma 4 yogures'.",
              "resultado": "Siguiente acción: se toma 4 yogures"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Jimena tiene 6 yogures y se toma 4.",
                "Jimena tiene 5 yogures y se toma 4.",
                "Jimena tiene 3 yogures y se toma 4.",
                "Jimena tiene 6 yogures y compra 4 más."
              ],
              "correcta": 0,
              "ayuda": "Usa el total que calculaste (6) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Jimena tiene 6 yogures y se toma 4."
            },
            {
              "pregunta": "Si tiene 6 yogures y se toma 4, ¿cuántas le quedan? (6 - 4)",
              "opciones": [
                "4 yogures",
                "2 yogures",
                "5 yogures",
                "10 yogures"
              ],
              "correcta": 1,
              "ayuda": "Resta 4 al total inicial (6): 6 - 4 = 2.",
              "resultado": "6 - 4 = 2 yogures le quedan"
            }
          ]
        },
        {
          "id": 224,
          "operaciones": 3,
          "enunciado": "En una biblioteca hay 18 niños. Primero salen 15 niños. Después entran 11 niños. ¿Cuántos niños hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos niños hay al principio?",
              "opciones": [
                "11 niños",
                "3 niños",
                "18 niños",
                "15 niños"
              ],
              "correcta": 2,
              "ayuda": "Mira el primer dato del problema: 'En una biblioteca hay 18 niños'.",
              "resultado": "Dato inicial: 18 niños"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "Entran 15 niños",
                "Salen 11 niños",
                "No cambia nada",
                "Salen 15 niños"
              ],
              "correcta": 3,
              "ayuda": "Lee la segunda frase: 'Primero salen 15 niños'.",
              "resultado": "Primera acción: primero salen 15 niños"
            },
            {
              "pregunta": "Si había 18 niños y se quitan 15, ¿cuántos quedan? (18 - 15)",
              "opciones": [
                "3 niños",
                "14 niños",
                "11 niños",
                "33 niños"
              ],
              "correcta": 0,
              "ayuda": "Resta los 15 a los 18 que había al principio: 18 - 15 = 3.",
              "resultado": "18 - 15 = 3 niños quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En una biblioteca hay 18 niños y después entran 11.",
                "En una biblioteca hay 3 niños y después entran 11.",
                "En una biblioteca hay 15 niños y después entran 11.",
                "En una biblioteca hay 3 niños y primero salen 11."
              ],
              "correcta": 1,
              "ayuda": "Sustituye toda la primera parte por 'En una biblioteca hay 3 niños' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En una biblioteca hay 3 niños y después entran 11."
            },
            {
              "pregunta": "Si hay 3 niños y se añaden 11, ¿cuántos hay al final? (3 + 11)",
              "opciones": [
                "10 niños",
                "3 niños",
                "29 niños",
                "14 niños"
              ],
              "correcta": 3,
              "ayuda": "Suma los 11 que llegan a los 3 que había: 3 + 11 = 14.",
              "resultado": "3 + 11 = 14 niños hay al final"
            }
          ]
        },
        {
          "id": 225,
          "operaciones": 3,
          "enunciado": "Pablo tiene 33 €. Compra una camiseta de 10 € y una bufanda de 7 €. Con el dinero que le sobra, compra sobres de 4 € cada uno. ¿Cuántos sobres compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Pablo al principio?",
              "opciones": [
                "33 €",
                "16 €",
                "10 €",
                "17 €"
              ],
              "correcta": 0,
              "ayuda": "Lee la primera frase: 'Pablo tiene 33 €'.",
              "resultado": "Dato inicial: 33 €"
            },
            {
              "pregunta": "Primero compra una camiseta (10 €) y una bufanda (7 €). ¿Cuánto gasta en total entre las dos cosas? (10 + 7)",
              "opciones": [
                "17 €",
                "16 €",
                "3 €",
                "33 €"
              ],
              "correcta": 0,
              "ayuda": "Suma los dos precios: 10 + 7 = 17 €.",
              "resultado": "Gasto inicial: 10 € + 7 € = 17 €"
            },
            {
              "pregunta": "Si tenía 33 € y ha gastado 17 €, ¿cuánto dinero le sobra? (33 - 17)",
              "opciones": [
                "50 €",
                "16 €",
                "17 €",
                "4 €"
              ],
              "correcta": 1,
              "ayuda": "Resta lo que se ha gastado (17 €) al dinero que tenía al principio (33 €).",
              "resultado": "33 € - 17 € = 16 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Pablo tiene 17 € y compra sobres de 4 €.",
                "Pablo tiene 16 € y compra 4 sobres.",
                "Pablo tiene 33 € y compra sobres de 4 €.",
                "Pablo tiene 16 € y compra sobres de 4 € cada uno."
              ],
              "correcta": 3,
              "ayuda": "Usa el dinero que le ha sobrado (16 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Pablo tiene 16 € y compra sobres de 4 € cada uno."
            },
            {
              "pregunta": "Con 16 €, ¿cuántos sobres de 4 € puede comprar? (16 ÷ 4)",
              "opciones": [
                "4 sobres",
                "12 sobres",
                "20 sobres",
                "7 sobres"
              ],
              "correcta": 0,
              "ayuda": "Divide 16 entre 4 (16 ÷ 4 = 4).",
              "resultado": "16 ÷ 4 = 4 sobres compra Pablo"
            }
          ]
        },
        {
          "id": 226,
          "operaciones": 2,
          "enunciado": "Elena tiene 23 €. Compra una mochila que cuesta 15 €. Con lo que le queda, compra chapas que valen 2 € cada una. ¿Cuántos chapas compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Elena al principio?",
              "opciones": [
                "15 €",
                "2 €",
                "8 €",
                "23 €"
              ],
              "correcta": 3,
              "ayuda": "Lee la primera frase del problema: 'Elena tiene 23 €'.",
              "resultado": "Dato inicial: Elena tiene 23 €"
            },
            {
              "pregunta": "¿Qué hace Elena después?",
              "opciones": [
                "Le regala dinero a Jorge",
                "Encuentra dinero en el suelo",
                "Compra una mochila",
                "Pierde su cartera"
              ],
              "correcta": 2,
              "ayuda": "Fíjate en la segunda frase: 'Compra una mochila que cuesta 15 €.'.",
              "resultado": "Primera acción: compra una mochila"
            },
            {
              "pregunta": "¿Cuánto cuesta una mochila?",
              "opciones": [
                "15 €",
                "8 €",
                "23 €",
                "2 €"
              ],
              "correcta": 0,
              "ayuda": "El enunciado indica la cantidad de 15 €.",
              "resultado": "Cantidad: 15 €"
            },
            {
              "pregunta": "Si tenía 23 € y gasta o da 15 €, ¿cuánto dinero le queda? (23 - 15)",
              "opciones": [
                "2 €",
                "8 €",
                "15 €",
                "38 €"
              ],
              "correcta": 1,
              "ayuda": "Resta los 15 € al dinero inicial (23 €): 23 - 15 = 8.",
              "resultado": "23 € - 15 € = 8 € le quedan a Elena"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Elena tiene 2 € y compra 8 chapas.",
                "Elena tiene 8 € y los gasta en comprar chapas a 2 € cada una.",
                "Elena tiene 23 € y compra chapas de 2 €.",
                "Elena tiene 15 € y compra 2 chapas."
              ],
              "correcta": 1,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (8 €).",
              "resultado": "Nuevo enunciado: Elena tiene 8 € y los gasta en comprar chapas a 2 € cada una."
            },
            {
              "pregunta": "Si tiene 8 € y cada chapa vale 2 €, ¿cuántos chapas compra? (8 ÷ 2)",
              "opciones": [
                "2 chapas",
                "10 chapas",
                "6 chapas",
                "4 chapas"
              ],
              "correcta": 3,
              "ayuda": "Reparte los 8 € en grupos de 2 € (8 ÷ 2 = 4).",
              "resultado": "8 ÷ 2 = 4 chapas compra en total"
            }
          ]
        },
        {
          "id": 227,
          "operaciones": 2,
          "enunciado": "Elena tiene 15 cartas. Regala 6. Con las que le quedan, hace montones de 3 cartas. ¿Cuántos montones hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas cartas tiene Elena al principio?",
              "opciones": [
                "3 cartas",
                "6 cartas",
                "15 cartas",
                "9 cartas"
              ],
              "correcta": 2,
              "ayuda": "Mira el inicio del enunciado: 'Elena tiene 15 cartas'.",
              "resultado": "Dato inicial: 15 cartas"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Guarda todas sus cartas",
                "Regala cartas",
                "Encuentra cartas",
                "Compra más cartas"
              ],
              "correcta": 1,
              "ayuda": "Lee la segunda frase: 'Regala 6'.",
              "resultado": "Primera acción: regala 6 cartas"
            },
            {
              "pregunta": "Si tenía 15 cartas y regala 6, ¿cuántas le quedan? (15 - 6)",
              "opciones": [
                "21 cartas",
                "3 cartas",
                "6 cartas",
                "9 cartas"
              ],
              "correcta": 3,
              "ayuda": "Al quitar 6 de 15, restamos: 15 - 6 = 9.",
              "resultado": "15 - 6 = 9 cartas le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Elena tiene 15 cartas y hace montones de 6.",
                "Elena tiene 6 cartas y hace montones de 3.",
                "Elena tiene 9 cartas y hace montones de 3 cartas.",
                "Elena pierde 3 cartas y le quedan 9."
              ],
              "correcta": 2,
              "ayuda": "Junta las cartas que le han quedado (9) con la pregunta final.",
              "resultado": "Nuevo enunciado: Elena tiene 9 cartas y hace montones de 3 cartas."
            },
            {
              "pregunta": "¿Cuántos montones de 3 puede hacer con 9 cartas? (9 ÷ 3)",
              "opciones": [
                "12 montones",
                "3 montones",
                "5 montones",
                "6 montones"
              ],
              "correcta": 1,
              "ayuda": "Divide 9 entre 3 (9 ÷ 3 = 3).",
              "resultado": "9 ÷ 3 = 3 montones hace Elena"
            }
          ]
        },
        {
          "id": 228,
          "operaciones": 2,
          "enunciado": "Aitana compra 2 bolsas de magdalenas. En cada una hay 3 magdalenas. Después reparte 3 magdalenas. ¿Cuántas magdalenas le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Aitana al principio?",
              "opciones": [
                "2 bolsas de magdalenas con 3 magdalenas cada una",
                "3 bolsas de magdalenas con 3 magdalenas",
                "3 bolsas de magdalenas con 2 magdalenas",
                "1 caja con 6 magdalenas"
              ],
              "correcta": 0,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 2 bolsas de magdalenas de 3 magdalenas"
            },
            {
              "pregunta": "¿Cuántas magdalenas tiene en total al principio? (2 × 3)",
              "opciones": [
                "6 magdalenas",
                "4 magdalenas",
                "5 magdalenas",
                "8 magdalenas"
              ],
              "correcta": 0,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 2 × 3 = 6.",
              "resultado": "2 × 3 = 6 magdalenas tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Aitana?",
              "opciones": [
                "Regala 3 magdalenas",
                "Compra 3 cajas más",
                "Reparte 3 magdalenas",
                "Reparte 2 magdalenas"
              ],
              "correcta": 2,
              "ayuda": "Fíjate en la tercera frase: 'Después reparte 3 magdalenas'.",
              "resultado": "Siguiente acción: reparte 3 magdalenas"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Aitana tiene 6 magdalenas y reparte 3.",
                "Aitana tiene 5 magdalenas y reparte 3.",
                "Aitana tiene 2 magdalenas y reparte 3.",
                "Aitana tiene 6 magdalenas y compra 3 más."
              ],
              "correcta": 0,
              "ayuda": "Usa el total que calculaste (6) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Aitana tiene 6 magdalenas y reparte 3."
            },
            {
              "pregunta": "Si tiene 6 magdalenas y reparte 3, ¿cuántas le quedan? (6 - 3)",
              "opciones": [
                "5 magdalenas",
                "4 magdalenas",
                "9 magdalenas",
                "3 magdalenas"
              ],
              "correcta": 3,
              "ayuda": "Resta 3 al total inicial (6): 6 - 3 = 3.",
              "resultado": "6 - 3 = 3 magdalenas le quedan"
            }
          ]
        },
        {
          "id": 229,
          "operaciones": 3,
          "enunciado": "En un tren viajan 15 pasajeros. En una estación bajan 7 pasajeros. En la siguiente estación suben 11 pasajeros. ¿Cuántos pasajeros hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos pasajeros hay al principio?",
              "opciones": [
                "7 pasajeros",
                "8 pasajeros",
                "11 pasajeros",
                "15 pasajeros"
              ],
              "correcta": 3,
              "ayuda": "Mira el primer dato del problema: 'En un tren viajan 15 pasajeros'.",
              "resultado": "Dato inicial: 15 pasajeros"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "Bajan 11 pasajeros",
                "Bajan 7 pasajeros",
                "No cambia nada",
                "Suben 7 pasajeros"
              ],
              "correcta": 1,
              "ayuda": "Lee la segunda frase: 'En una estación bajan 7 pasajeros'.",
              "resultado": "Primera acción: en una estación bajan 7 pasajeros"
            },
            {
              "pregunta": "Si había 15 pasajeros y se quitan 7, ¿cuántos quedan? (15 - 7)",
              "opciones": [
                "19 pasajeros",
                "8 pasajeros",
                "11 pasajeros",
                "22 pasajeros"
              ],
              "correcta": 1,
              "ayuda": "Resta los 7 a los 15 que había al principio: 15 - 7 = 8.",
              "resultado": "15 - 7 = 8 pasajeros quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En un tren viajan 8 pasajeros y en una estación bajan 11.",
                "En un tren viajan 7 pasajeros y en la siguiente estación suben 11.",
                "En un tren viajan 15 pasajeros y en la siguiente estación suben 11.",
                "En un tren viajan 8 pasajeros y en la siguiente estación suben 11."
              ],
              "correcta": 3,
              "ayuda": "Sustituye toda la primera parte por 'En un tren viajan 8 pasajeros' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En un tren viajan 8 pasajeros y en la siguiente estación suben 11."
            },
            {
              "pregunta": "Si hay 8 pasajeros y se añaden 11, ¿cuántos hay al final? (8 + 11)",
              "opciones": [
                "8 pasajeros",
                "27 pasajeros",
                "26 pasajeros",
                "19 pasajeros"
              ],
              "correcta": 3,
              "ayuda": "Suma los 11 que llegan a los 8 que había: 8 + 11 = 19.",
              "resultado": "8 + 11 = 19 pasajeros hay al final"
            }
          ]
        },
        {
          "id": 230,
          "operaciones": 3,
          "enunciado": "Irene tiene 29 €. Compra un libro de 8 € y un cinturón de 6 €. Con el dinero que le sobra, compra cuentos de 3 € cada uno. ¿Cuántos cuentos compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Irene al principio?",
              "opciones": [
                "15 €",
                "29 €",
                "8 €",
                "14 €"
              ],
              "correcta": 1,
              "ayuda": "Lee la primera frase: 'Irene tiene 29 €'.",
              "resultado": "Dato inicial: 29 €"
            },
            {
              "pregunta": "Primero compra un libro (8 €) y un cinturón (6 €). ¿Cuánto gasta en total entre las dos cosas? (8 + 6)",
              "opciones": [
                "15 €",
                "29 €",
                "2 €",
                "14 €"
              ],
              "correcta": 3,
              "ayuda": "Suma los dos precios: 8 + 6 = 14 €.",
              "resultado": "Gasto inicial: 8 € + 6 € = 14 €"
            },
            {
              "pregunta": "Si tenía 29 € y ha gastado 14 €, ¿cuánto dinero le sobra? (29 - 14)",
              "opciones": [
                "15 €",
                "3 €",
                "14 €",
                "43 €"
              ],
              "correcta": 0,
              "ayuda": "Resta lo que se ha gastado (14 €) al dinero que tenía al principio (29 €).",
              "resultado": "29 € - 14 € = 15 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Irene tiene 29 € y compra cuentos de 3 €.",
                "Irene tiene 15 € y compra cuentos de 3 € cada uno.",
                "Irene tiene 14 € y compra cuentos de 3 €.",
                "Irene tiene 15 € y compra 3 cuentos."
              ],
              "correcta": 1,
              "ayuda": "Usa el dinero que le ha sobrado (15 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Irene tiene 15 € y compra cuentos de 3 € cada uno."
            },
            {
              "pregunta": "Con 15 €, ¿cuántos cuentos de 3 € puede comprar? (15 ÷ 3)",
              "opciones": [
                "3 cuentos",
                "5 cuentos",
                "18 cuentos",
                "12 cuentos"
              ],
              "correcta": 1,
              "ayuda": "Divide 15 entre 3 (15 ÷ 3 = 5).",
              "resultado": "15 ÷ 3 = 5 cuentos compra Irene"
            }
          ]
        },
        {
          "id": 231,
          "operaciones": 2,
          "enunciado": "Marcos tiene 26 €. Le da 6 € a Óscar. Con lo que le queda, compra cromos que valen 4 € cada uno. ¿Cuántos cromos compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Marcos al principio?",
              "opciones": [
                "26 €",
                "6 €",
                "4 €",
                "20 €"
              ],
              "correcta": 0,
              "ayuda": "Lee la primera frase del problema: 'Marcos tiene 26 €'.",
              "resultado": "Dato inicial: Marcos tiene 26 €"
            },
            {
              "pregunta": "¿Qué hace Marcos después?",
              "opciones": [
                "Compra un juguete",
                "Guarda el dinero en la hucha",
                "Le da dinero a Óscar",
                "Encuentra dinero en el suelo"
              ],
              "correcta": 2,
              "ayuda": "Fíjate en la segunda frase: 'Le da 6 € a Óscar.'.",
              "resultado": "Primera acción: le da dinero a óscar"
            },
            {
              "pregunta": "¿Cuánto dinero le da a Óscar?",
              "opciones": [
                "26 €",
                "4 €",
                "6 €",
                "20 €"
              ],
              "correcta": 2,
              "ayuda": "El enunciado indica la cantidad de 6 €.",
              "resultado": "Cantidad: 6 €"
            },
            {
              "pregunta": "Si tenía 26 € y gasta o da 6 €, ¿cuánto dinero le queda? (26 - 6)",
              "opciones": [
                "4 €",
                "20 €",
                "32 €",
                "6 €"
              ],
              "correcta": 1,
              "ayuda": "Resta los 6 € al dinero inicial (26 €): 26 - 6 = 20.",
              "resultado": "26 € - 6 € = 20 € le quedan a Marcos"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Marcos tiene 6 € y compra 4 cromos.",
                "Marcos tiene 26 € y compra cromos de 4 €.",
                "Marcos tiene 20 € y los gasta en comprar cromos a 4 € cada uno.",
                "Marcos tiene 4 € y compra 20 cromos."
              ],
              "correcta": 2,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (20 €).",
              "resultado": "Nuevo enunciado: Marcos tiene 20 € y los gasta en comprar cromos a 4 € cada uno."
            },
            {
              "pregunta": "Si tiene 20 € y cada cromo vale 4 €, ¿cuántos cromos compra? (20 ÷ 4)",
              "opciones": [
                "5 cromos",
                "24 cromos",
                "16 cromos",
                "4 cromos"
              ],
              "correcta": 0,
              "ayuda": "Reparte los 20 € en grupos de 4 € (20 ÷ 4 = 5).",
              "resultado": "20 ÷ 4 = 5 cromos compra en total"
            }
          ]
        },
        {
          "id": 232,
          "operaciones": 2,
          "enunciado": "Valeria tiene 30 flores. Regala 9. Con las que le quedan, hace ramos de 3 flores. ¿Cuántos ramos hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas flores tiene Valeria al principio?",
              "opciones": [
                "9 flores",
                "21 flores",
                "3 flores",
                "30 flores"
              ],
              "correcta": 3,
              "ayuda": "Mira el inicio del enunciado: 'Valeria tiene 30 flores'.",
              "resultado": "Dato inicial: 30 flores"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Regala flores",
                "Compra más flores",
                "Guarda todas sus flores",
                "Encuentra flores"
              ],
              "correcta": 0,
              "ayuda": "Lee la segunda frase: 'Regala 9'.",
              "resultado": "Primera acción: regala 9 flores"
            },
            {
              "pregunta": "Si tenía 30 flores y regala 9, ¿cuántas le quedan? (30 - 9)",
              "opciones": [
                "39 flores",
                "3 flores",
                "21 flores",
                "9 flores"
              ],
              "correcta": 2,
              "ayuda": "Al quitar 9 de 30, restamos: 30 - 9 = 21.",
              "resultado": "30 - 9 = 21 flores le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Valeria tiene 9 flores y hace ramos de 3.",
                "Valeria pierde 3 flores y le quedan 21.",
                "Valeria tiene 30 flores y hace ramos de 9.",
                "Valeria tiene 21 flores y hace ramos de 3 flores."
              ],
              "correcta": 3,
              "ayuda": "Junta las flores que le han quedado (21) con la pregunta final.",
              "resultado": "Nuevo enunciado: Valeria tiene 21 flores y hace ramos de 3 flores."
            },
            {
              "pregunta": "¿Cuántos ramos de 3 puede hacer con 21 flores? (21 ÷ 3)",
              "opciones": [
                "3 ramos",
                "18 ramos",
                "24 ramos",
                "7 ramos"
              ],
              "correcta": 3,
              "ayuda": "Divide 21 entre 3 (21 ÷ 3 = 7).",
              "resultado": "21 ÷ 3 = 7 ramos hace Valeria"
            }
          ]
        },
        {
          "id": 233,
          "operaciones": 2,
          "enunciado": "Nora compra 3 paquetes de cromos. En cada una hay 4 cromos. Después cambia 6 cromos. ¿Cuántas cromos le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Nora al principio?",
              "opciones": [
                "3 paquetes de cromos con 4 cromos cada una",
                "4 paquetes de cromos con 3 cromos",
                "6 paquetes de cromos con 4 cromos",
                "1 caja con 12 cromos"
              ],
              "correcta": 0,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 3 paquetes de cromos de 4 cromos"
            },
            {
              "pregunta": "¿Cuántas cromos tiene en total al principio? (3 × 4)",
              "opciones": [
                "6 cromos",
                "8 cromos",
                "7 cromos",
                "12 cromos"
              ],
              "correcta": 3,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 3 × 4 = 12.",
              "resultado": "3 × 4 = 12 cromos tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Nora?",
              "opciones": [
                "Compra 6 cajas más",
                "Cambia 6 cromos",
                "Regala 4 cromos",
                "Cambia 3 cromos"
              ],
              "correcta": 1,
              "ayuda": "Fíjate en la tercera frase: 'Después cambia 6 cromos'.",
              "resultado": "Siguiente acción: cambia 6 cromos"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Nora tiene 12 cromos y cambia 6.",
                "Nora tiene 3 cromos y cambia 6.",
                "Nora tiene 7 cromos y cambia 6.",
                "Nora tiene 12 cromos y compra 6 más."
              ],
              "correcta": 0,
              "ayuda": "Usa el total que calculaste (12) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Nora tiene 12 cromos y cambia 6."
            },
            {
              "pregunta": "Si tiene 12 cromos y cambia 6, ¿cuántas le quedan? (12 - 6)",
              "opciones": [
                "1 cromos",
                "11 cromos",
                "18 cromos",
                "6 cromos"
              ],
              "correcta": 3,
              "ayuda": "Resta 6 al total inicial (12): 12 - 6 = 6.",
              "resultado": "12 - 6 = 6 cromos le quedan"
            }
          ]
        },
        {
          "id": 234,
          "operaciones": 3,
          "enunciado": "En una cesta hay 25 manzanas. Se sacan 20 manzanas. Se meten 7 manzanas. ¿Cuántos manzanas hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos manzanas hay al principio?",
              "opciones": [
                "25 manzanas",
                "20 manzanas",
                "5 manzanas",
                "7 manzanas"
              ],
              "correcta": 0,
              "ayuda": "Mira el primer dato del problema: 'En una cesta hay 25 manzanas'.",
              "resultado": "Dato inicial: 25 manzanas"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "Sacan 7 manzanas",
                "Sacan 20 manzanas",
                "Meten 20 manzanas",
                "No cambia nada"
              ],
              "correcta": 1,
              "ayuda": "Lee la segunda frase: 'Se sacan 20 manzanas'.",
              "resultado": "Primera acción: se sacan 20 manzanas"
            },
            {
              "pregunta": "Si había 25 manzanas y se quitan 20, ¿cuántos quedan? (25 - 20)",
              "opciones": [
                "5 manzanas",
                "12 manzanas",
                "45 manzanas",
                "7 manzanas"
              ],
              "correcta": 0,
              "ayuda": "Resta los 20 a los 25 que había al principio: 25 - 20 = 5.",
              "resultado": "25 - 20 = 5 manzanas quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En una cesta hay 25 manzanas y se meten 7.",
                "En una cesta hay 20 manzanas y se meten 7.",
                "En una cesta hay 5 manzanas y se meten 7.",
                "En una cesta hay 5 manzanas y se sacan 7."
              ],
              "correcta": 2,
              "ayuda": "Sustituye toda la primera parte por 'En una cesta hay 5 manzanas' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En una cesta hay 5 manzanas y se meten 7."
            },
            {
              "pregunta": "Si hay 5 manzanas y se añaden 7, ¿cuántos hay al final? (5 + 7)",
              "opciones": [
                "5 manzanas",
                "12 manzanas",
                "32 manzanas",
                "7 manzanas"
              ],
              "correcta": 1,
              "ayuda": "Suma los 7 que llegan a los 5 que había: 5 + 7 = 12.",
              "resultado": "5 + 7 = 12 manzanas hay al final"
            }
          ]
        },
        {
          "id": 235,
          "operaciones": 3,
          "enunciado": "Laura tiene 20 €. Compra una gorra de 6 € y una taza de 4 €. Con el dinero que le sobra, compra sobres de 2 € cada uno. ¿Cuántos sobres compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Laura al principio?",
              "opciones": [
                "10 €",
                "20 €",
                "6 €",
                "22 €"
              ],
              "correcta": 1,
              "ayuda": "Lee la primera frase: 'Laura tiene 20 €'.",
              "resultado": "Dato inicial: 20 €"
            },
            {
              "pregunta": "Primero compra una gorra (6 €) y una taza (4 €). ¿Cuánto gasta en total entre las dos cosas? (6 + 4)",
              "opciones": [
                "10 €",
                "2 €",
                "20 €",
                "14 €"
              ],
              "correcta": 0,
              "ayuda": "Suma los dos precios: 6 + 4 = 10 €.",
              "resultado": "Gasto inicial: 6 € + 4 € = 10 €"
            },
            {
              "pregunta": "Si tenía 20 € y ha gastado 10 €, ¿cuánto dinero le sobra? (20 - 10)",
              "opciones": [
                "14 €",
                "10 €",
                "2 €",
                "30 €"
              ],
              "correcta": 1,
              "ayuda": "Resta lo que se ha gastado (10 €) al dinero que tenía al principio (20 €).",
              "resultado": "20 € - 10 € = 10 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Laura tiene 10 € y compra sobres de 2 €.",
                "Laura tiene 10 € y compra 2 sobres.",
                "Laura tiene 10 € y compra sobres de 2 € cada uno.",
                "Laura tiene 20 € y compra sobres de 2 €."
              ],
              "correcta": 2,
              "ayuda": "Usa el dinero que le ha sobrado (10 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Laura tiene 10 € y compra sobres de 2 € cada uno."
            },
            {
              "pregunta": "Con 10 €, ¿cuántos sobres de 2 € puede comprar? (10 ÷ 2)",
              "opciones": [
                "5 sobres",
                "2 sobres",
                "12 sobres",
                "8 sobres"
              ],
              "correcta": 0,
              "ayuda": "Divide 10 entre 2 (10 ÷ 2 = 5).",
              "resultado": "10 ÷ 2 = 5 sobres compra Laura"
            }
          ]
        },
        {
          "id": 236,
          "operaciones": 2,
          "enunciado": "Carlos tiene 37 €. Le da 5 € a Laura. Con lo que le queda, compra lápices que valen 4 € cada uno. ¿Cuántos lápices compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Carlos al principio?",
              "opciones": [
                "5 €",
                "4 €",
                "37 €",
                "32 €"
              ],
              "correcta": 2,
              "ayuda": "Lee la primera frase del problema: 'Carlos tiene 37 €'.",
              "resultado": "Dato inicial: Carlos tiene 37 €"
            },
            {
              "pregunta": "¿Qué hace Carlos después?",
              "opciones": [
                "Guarda el dinero en la hucha",
                "Compra un juguete",
                "Encuentra dinero en el suelo",
                "Le da dinero a Laura"
              ],
              "correcta": 3,
              "ayuda": "Fíjate en la segunda frase: 'Le da 5 € a Laura.'.",
              "resultado": "Primera acción: le da dinero a laura"
            },
            {
              "pregunta": "¿Cuánto dinero le da a Laura?",
              "opciones": [
                "32 €",
                "37 €",
                "5 €",
                "4 €"
              ],
              "correcta": 2,
              "ayuda": "El enunciado indica la cantidad de 5 €.",
              "resultado": "Cantidad: 5 €"
            },
            {
              "pregunta": "Si tenía 37 € y gasta o da 5 €, ¿cuánto dinero le queda? (37 - 5)",
              "opciones": [
                "42 €",
                "5 €",
                "4 €",
                "32 €"
              ],
              "correcta": 3,
              "ayuda": "Resta los 5 € al dinero inicial (37 €): 37 - 5 = 32.",
              "resultado": "37 € - 5 € = 32 € le quedan a Carlos"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Carlos tiene 4 € y compra 32 lápices.",
                "Carlos tiene 5 € y compra 4 lápices.",
                "Carlos tiene 37 € y compra lápices de 4 €.",
                "Carlos tiene 32 € y los gasta en comprar lápices a 4 € cada uno."
              ],
              "correcta": 3,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (32 €).",
              "resultado": "Nuevo enunciado: Carlos tiene 32 € y los gasta en comprar lápices a 4 € cada uno."
            },
            {
              "pregunta": "Si tiene 32 € y cada lápiz vale 4 €, ¿cuántos lápices compra? (32 ÷ 4)",
              "opciones": [
                "28 lápices",
                "4 lápices",
                "36 lápices",
                "8 lápices"
              ],
              "correcta": 3,
              "ayuda": "Reparte los 32 € en grupos de 4 € (32 ÷ 4 = 8).",
              "resultado": "32 ÷ 4 = 8 lápices compra en total"
            }
          ]
        },
        {
          "id": 237,
          "operaciones": 2,
          "enunciado": "Sara tiene 31 caramelos. Se le caen 7. Con las que le quedan, los reparte en bolsas de 4 caramelos. ¿Cuántos bolsas hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas caramelos tiene Sara al principio?",
              "opciones": [
                "24 caramelos",
                "4 caramelos",
                "31 caramelos",
                "7 caramelos"
              ],
              "correcta": 2,
              "ayuda": "Mira el inicio del enunciado: 'Sara tiene 31 caramelos'.",
              "resultado": "Dato inicial: 31 caramelos"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Encuentra caramelos",
                "Se le caen caramelos",
                "Compra más caramelos",
                "Guarda todas sus caramelos"
              ],
              "correcta": 1,
              "ayuda": "Lee la segunda frase: 'Se le caen 7'.",
              "resultado": "Primera acción: se le caen 7 caramelos"
            },
            {
              "pregunta": "Si tenía 31 caramelos y se le caen 7, ¿cuántas le quedan? (31 - 7)",
              "opciones": [
                "24 caramelos",
                "7 caramelos",
                "4 caramelos",
                "38 caramelos"
              ],
              "correcta": 0,
              "ayuda": "Al quitar 7 de 31, restamos: 31 - 7 = 24.",
              "resultado": "31 - 7 = 24 caramelos le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Sara tiene 24 caramelos y los reparte en bolsas de 4 caramelos.",
                "Sara tiene 31 caramelos y los reparte en bolsas de 7.",
                "Sara tiene 7 caramelos y los reparte en bolsas de 4.",
                "Sara pierde 4 caramelos y le quedan 24."
              ],
              "correcta": 0,
              "ayuda": "Junta las caramelos que le han quedado (24) con la pregunta final.",
              "resultado": "Nuevo enunciado: Sara tiene 24 caramelos y los reparte en bolsas de 4 caramelos."
            },
            {
              "pregunta": "¿Cuántos bolsas de 4 puede hacer con 24 caramelos? (24 ÷ 4)",
              "opciones": [
                "6 bolsas",
                "20 bolsas",
                "28 bolsas",
                "4 bolsas"
              ],
              "correcta": 0,
              "ayuda": "Divide 24 entre 4 (24 ÷ 4 = 6).",
              "resultado": "24 ÷ 4 = 6 bolsas hace Sara"
            }
          ]
        },
        {
          "id": 238,
          "operaciones": 2,
          "enunciado": "Mateo compra 3 paquetes de yogures. En cada una hay 4 yogures. Después se toma 3 yogures. ¿Cuántas yogures le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Mateo al principio?",
              "opciones": [
                "3 paquetes de yogures con 4 yogures cada una",
                "3 paquetes de yogures con 4 yogures",
                "1 caja con 12 yogures",
                "4 paquetes de yogures con 3 yogures"
              ],
              "correcta": 0,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 3 paquetes de yogures de 4 yogures"
            },
            {
              "pregunta": "¿Cuántas yogures tiene en total al principio? (3 × 4)",
              "opciones": [
                "8 yogures",
                "6 yogures",
                "12 yogures",
                "7 yogures"
              ],
              "correcta": 2,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 3 × 4 = 12.",
              "resultado": "3 × 4 = 12 yogures tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Mateo?",
              "opciones": [
                "Regala 4 yogures",
                "Se toma 3 yogures",
                "Compra 3 cajas más"
              ],
              "correcta": 1,
              "ayuda": "Fíjate en la tercera frase: 'Después se toma 3 yogures'.",
              "resultado": "Siguiente acción: se toma 3 yogures"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Mateo tiene 12 yogures y compra 3 más.",
                "Mateo tiene 3 yogures y se toma 3.",
                "Mateo tiene 7 yogures y se toma 3.",
                "Mateo tiene 12 yogures y se toma 3."
              ],
              "correcta": 3,
              "ayuda": "Usa el total que calculaste (12) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Mateo tiene 12 yogures y se toma 3."
            },
            {
              "pregunta": "Si tiene 12 yogures y se toma 3, ¿cuántas le quedan? (12 - 3)",
              "opciones": [
                "11 yogures",
                "3 yogures",
                "9 yogures",
                "15 yogures"
              ],
              "correcta": 2,
              "ayuda": "Resta 3 al total inicial (12): 12 - 3 = 9.",
              "resultado": "12 - 3 = 9 yogures le quedan"
            }
          ]
        },
        {
          "id": 239,
          "operaciones": 3,
          "enunciado": "En una cesta hay 12 manzanas. Se sacan 4 manzanas. Se meten 10 manzanas. ¿Cuántos manzanas hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos manzanas hay al principio?",
              "opciones": [
                "8 manzanas",
                "4 manzanas",
                "10 manzanas",
                "12 manzanas"
              ],
              "correcta": 3,
              "ayuda": "Mira el primer dato del problema: 'En una cesta hay 12 manzanas'.",
              "resultado": "Dato inicial: 12 manzanas"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "Sacan 10 manzanas",
                "Meten 4 manzanas",
                "Sacan 4 manzanas",
                "No cambia nada"
              ],
              "correcta": 2,
              "ayuda": "Lee la segunda frase: 'Se sacan 4 manzanas'.",
              "resultado": "Primera acción: se sacan 4 manzanas"
            },
            {
              "pregunta": "Si había 12 manzanas y se quitan 4, ¿cuántos quedan? (12 - 4)",
              "opciones": [
                "16 manzanas",
                "8 manzanas",
                "10 manzanas",
                "18 manzanas"
              ],
              "correcta": 1,
              "ayuda": "Resta los 4 a los 12 que había al principio: 12 - 4 = 8.",
              "resultado": "12 - 4 = 8 manzanas quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En una cesta hay 4 manzanas y se meten 10.",
                "En una cesta hay 8 manzanas y se sacan 10.",
                "En una cesta hay 12 manzanas y se meten 10.",
                "En una cesta hay 8 manzanas y se meten 10."
              ],
              "correcta": 3,
              "ayuda": "Sustituye toda la primera parte por 'En una cesta hay 8 manzanas' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En una cesta hay 8 manzanas y se meten 10."
            },
            {
              "pregunta": "Si hay 8 manzanas y se añaden 10, ¿cuántos hay al final? (8 + 10)",
              "opciones": [
                "14 manzanas",
                "8 manzanas",
                "18 manzanas",
                "22 manzanas"
              ],
              "correcta": 2,
              "ayuda": "Suma los 10 que llegan a los 8 que había: 8 + 10 = 18.",
              "resultado": "8 + 10 = 18 manzanas hay al final"
            }
          ]
        },
        {
          "id": 240,
          "operaciones": 3,
          "enunciado": "Aitana tiene 19 €. Compra un balón de 9 € y unos calcetines de 4 €. Con el dinero que le sobra, compra rotuladores de 3 € cada uno. ¿Cuántos rotuladores compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Aitana al principio?",
              "opciones": [
                "19 €",
                "6 €",
                "9 €",
                "13 €"
              ],
              "correcta": 0,
              "ayuda": "Lee la primera frase: 'Aitana tiene 19 €'.",
              "resultado": "Dato inicial: 19 €"
            },
            {
              "pregunta": "Primero compra un balón (9 €) y unos calcetines (4 €). ¿Cuánto gasta en total entre las dos cosas? (9 + 4)",
              "opciones": [
                "5 €",
                "19 €",
                "6 €",
                "13 €"
              ],
              "correcta": 3,
              "ayuda": "Suma los dos precios: 9 + 4 = 13 €.",
              "resultado": "Gasto inicial: 9 € + 4 € = 13 €"
            },
            {
              "pregunta": "Si tenía 19 € y ha gastado 13 €, ¿cuánto dinero le sobra? (19 - 13)",
              "opciones": [
                "3 €",
                "13 €",
                "6 €",
                "32 €"
              ],
              "correcta": 2,
              "ayuda": "Resta lo que se ha gastado (13 €) al dinero que tenía al principio (19 €).",
              "resultado": "19 € - 13 € = 6 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Aitana tiene 6 € y compra rotuladores de 3 € cada uno.",
                "Aitana tiene 13 € y compra rotuladores de 3 €.",
                "Aitana tiene 6 € y compra 3 rotuladores.",
                "Aitana tiene 19 € y compra rotuladores de 3 €."
              ],
              "correcta": 0,
              "ayuda": "Usa el dinero que le ha sobrado (6 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Aitana tiene 6 € y compra rotuladores de 3 € cada uno."
            },
            {
              "pregunta": "Con 6 €, ¿cuántos rotuladores de 3 € puede comprar? (6 ÷ 3)",
              "opciones": [
                "2 rotuladores",
                "9 rotuladores",
                "3 rotuladores",
                "7 rotuladores"
              ],
              "correcta": 0,
              "ayuda": "Divide 6 entre 3 (6 ÷ 3 = 2).",
              "resultado": "6 ÷ 3 = 2 rotuladores compra Aitana"
            }
          ]
        },
        {
          "id": 241,
          "operaciones": 2,
          "enunciado": "Candela tiene 32 €. Le da 12 € a Javier. Con lo que le queda, compra cromos que valen 5 € cada uno. ¿Cuántos cromos compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Candela al principio?",
              "opciones": [
                "32 €",
                "20 €",
                "12 €",
                "5 €"
              ],
              "correcta": 0,
              "ayuda": "Lee la primera frase del problema: 'Candela tiene 32 €'.",
              "resultado": "Dato inicial: Candela tiene 32 €"
            },
            {
              "pregunta": "¿Qué hace Candela después?",
              "opciones": [
                "Le da dinero a Javier",
                "Guarda el dinero en la hucha",
                "Compra un juguete",
                "Encuentra dinero en el suelo"
              ],
              "correcta": 0,
              "ayuda": "Fíjate en la segunda frase: 'Le da 12 € a Javier.'.",
              "resultado": "Primera acción: le da dinero a javier"
            },
            {
              "pregunta": "¿Cuánto dinero le da a Javier?",
              "opciones": [
                "5 €",
                "32 €",
                "20 €",
                "12 €"
              ],
              "correcta": 3,
              "ayuda": "El enunciado indica la cantidad de 12 €.",
              "resultado": "Cantidad: 12 €"
            },
            {
              "pregunta": "Si tenía 32 € y gasta o da 12 €, ¿cuánto dinero le queda? (32 - 12)",
              "opciones": [
                "5 €",
                "12 €",
                "20 €",
                "44 €"
              ],
              "correcta": 2,
              "ayuda": "Resta los 12 € al dinero inicial (32 €): 32 - 12 = 20.",
              "resultado": "32 € - 12 € = 20 € le quedan a Candela"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Candela tiene 5 € y compra 20 cromos.",
                "Candela tiene 12 € y compra 5 cromos.",
                "Candela tiene 32 € y compra cromos de 5 €.",
                "Candela tiene 20 € y los gasta en comprar cromos a 5 € cada uno."
              ],
              "correcta": 3,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (20 €).",
              "resultado": "Nuevo enunciado: Candela tiene 20 € y los gasta en comprar cromos a 5 € cada uno."
            },
            {
              "pregunta": "Si tiene 20 € y cada cromo vale 5 €, ¿cuántos cromos compra? (20 ÷ 5)",
              "opciones": [
                "15 cromos",
                "4 cromos",
                "25 cromos",
                "5 cromos"
              ],
              "correcta": 1,
              "ayuda": "Reparte los 20 € en grupos de 5 € (20 ÷ 5 = 4).",
              "resultado": "20 ÷ 5 = 4 cromos compra en total"
            }
          ]
        },
        {
          "id": 242,
          "operaciones": 2,
          "enunciado": "Jimena tiene 25 flores. Se le caen 9. Con las que le quedan, hace ramos de 4 flores. ¿Cuántos ramos hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas flores tiene Jimena al principio?",
              "opciones": [
                "4 flores",
                "9 flores",
                "25 flores",
                "16 flores"
              ],
              "correcta": 2,
              "ayuda": "Mira el inicio del enunciado: 'Jimena tiene 25 flores'.",
              "resultado": "Dato inicial: 25 flores"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Se le caen flores",
                "Encuentra flores",
                "Compra más flores",
                "Guarda todas sus flores"
              ],
              "correcta": 0,
              "ayuda": "Lee la segunda frase: 'Se le caen 9'.",
              "resultado": "Primera acción: se le caen 9 flores"
            },
            {
              "pregunta": "Si tenía 25 flores y se le caen 9, ¿cuántas le quedan? (25 - 9)",
              "opciones": [
                "16 flores",
                "9 flores",
                "4 flores",
                "34 flores"
              ],
              "correcta": 0,
              "ayuda": "Al quitar 9 de 25, restamos: 25 - 9 = 16.",
              "resultado": "25 - 9 = 16 flores le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Jimena tiene 25 flores y hace ramos de 9.",
                "Jimena tiene 9 flores y hace ramos de 4.",
                "Jimena pierde 4 flores y le quedan 16.",
                "Jimena tiene 16 flores y hace ramos de 4 flores."
              ],
              "correcta": 3,
              "ayuda": "Junta las flores que le han quedado (16) con la pregunta final.",
              "resultado": "Nuevo enunciado: Jimena tiene 16 flores y hace ramos de 4 flores."
            },
            {
              "pregunta": "¿Cuántos ramos de 4 puede hacer con 16 flores? (16 ÷ 4)",
              "opciones": [
                "12 ramos",
                "14 ramos",
                "20 ramos",
                "4 ramos"
              ],
              "correcta": 3,
              "ayuda": "Divide 16 entre 4 (16 ÷ 4 = 4).",
              "resultado": "16 ÷ 4 = 4 ramos hace Jimena"
            }
          ]
        },
        {
          "id": 243,
          "operaciones": 2,
          "enunciado": "Álvaro compra 5 cajas de lápices. En cada una hay 3 lápices. Después regala 12 lápices. ¿Cuántas lápices le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Álvaro al principio?",
              "opciones": [
                "3 cajas de lápices con 5 lápices",
                "1 caja con 15 lápices",
                "5 cajas de lápices con 3 lápices cada una",
                "12 cajas de lápices con 3 lápices"
              ],
              "correcta": 2,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 5 cajas de lápices de 3 lápices"
            },
            {
              "pregunta": "¿Cuántas lápices tiene en total al principio? (5 × 3)",
              "opciones": [
                "6 lápices",
                "8 lápices",
                "15 lápices",
                "10 lápices"
              ],
              "correcta": 2,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 5 × 3 = 15.",
              "resultado": "5 × 3 = 15 lápices tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Álvaro?",
              "opciones": [
                "Regala 5 lápices",
                "Regala 12 lápices",
                "Compra 12 cajas más",
                "Regala 3 lápices"
              ],
              "correcta": 1,
              "ayuda": "Fíjate en la tercera frase: 'Después regala 12 lápices'.",
              "resultado": "Siguiente acción: regala 12 lápices"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Álvaro tiene 5 lápices y regala 12.",
                "Álvaro tiene 8 lápices y regala 12.",
                "Álvaro tiene 15 lápices y regala 12.",
                "Álvaro tiene 15 lápices y compra 12 más."
              ],
              "correcta": 2,
              "ayuda": "Usa el total que calculaste (15) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Álvaro tiene 15 lápices y regala 12."
            },
            {
              "pregunta": "Si tiene 15 lápices y regala 12, ¿cuántas le quedan? (15 - 12)",
              "opciones": [
                "14 lápices",
                "27 lápices",
                "12 lápices",
                "3 lápices"
              ],
              "correcta": 3,
              "ayuda": "Resta 12 al total inicial (15): 15 - 12 = 3.",
              "resultado": "15 - 12 = 3 lápices le quedan"
            }
          ]
        },
        {
          "id": 244,
          "operaciones": 3,
          "enunciado": "En un tren viajan 21 pasajeros. En una estación bajan 5 pasajeros. En la siguiente estación suben 7 pasajeros. ¿Cuántos pasajeros hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos pasajeros hay al principio?",
              "opciones": [
                "16 pasajeros",
                "21 pasajeros",
                "5 pasajeros",
                "7 pasajeros"
              ],
              "correcta": 1,
              "ayuda": "Mira el primer dato del problema: 'En un tren viajan 21 pasajeros'.",
              "resultado": "Dato inicial: 21 pasajeros"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "Bajan 7 pasajeros",
                "No cambia nada",
                "Suben 5 pasajeros",
                "Bajan 5 pasajeros"
              ],
              "correcta": 3,
              "ayuda": "Lee la segunda frase: 'En una estación bajan 5 pasajeros'.",
              "resultado": "Primera acción: en una estación bajan 5 pasajeros"
            },
            {
              "pregunta": "Si había 21 pasajeros y se quitan 5, ¿cuántos quedan? (21 - 5)",
              "opciones": [
                "26 pasajeros",
                "7 pasajeros",
                "23 pasajeros",
                "16 pasajeros"
              ],
              "correcta": 3,
              "ayuda": "Resta los 5 a los 21 que había al principio: 21 - 5 = 16.",
              "resultado": "21 - 5 = 16 pasajeros quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En un tren viajan 5 pasajeros y en la siguiente estación suben 7.",
                "En un tren viajan 16 pasajeros y en una estación bajan 7.",
                "En un tren viajan 16 pasajeros y en la siguiente estación suben 7.",
                "En un tren viajan 21 pasajeros y en la siguiente estación suben 7."
              ],
              "correcta": 2,
              "ayuda": "Sustituye toda la primera parte por 'En un tren viajan 16 pasajeros' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En un tren viajan 16 pasajeros y en la siguiente estación suben 7."
            },
            {
              "pregunta": "Si hay 16 pasajeros y se añaden 7, ¿cuántos hay al final? (16 + 7)",
              "opciones": [
                "16 pasajeros",
                "23 pasajeros",
                "28 pasajeros",
                "9 pasajeros"
              ],
              "correcta": 1,
              "ayuda": "Suma los 7 que llegan a los 16 que había: 16 + 7 = 23.",
              "resultado": "16 + 7 = 23 pasajeros hay al final"
            }
          ]
        },
        {
          "id": 245,
          "operaciones": 3,
          "enunciado": "Juan tiene 23 €. Compra un balón de 9 € y un cinturón de 6 €. Con el dinero que le sobra, compra sobres de 2 € cada uno. ¿Cuántos sobres compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Juan al principio?",
              "opciones": [
                "15 €",
                "23 €",
                "8 €",
                "9 €"
              ],
              "correcta": 1,
              "ayuda": "Lee la primera frase: 'Juan tiene 23 €'.",
              "resultado": "Dato inicial: 23 €"
            },
            {
              "pregunta": "Primero compra un balón (9 €) y un cinturón (6 €). ¿Cuánto gasta en total entre las dos cosas? (9 + 6)",
              "opciones": [
                "8 €",
                "23 €",
                "15 €",
                "3 €"
              ],
              "correcta": 2,
              "ayuda": "Suma los dos precios: 9 + 6 = 15 €.",
              "resultado": "Gasto inicial: 9 € + 6 € = 15 €"
            },
            {
              "pregunta": "Si tenía 23 € y ha gastado 15 €, ¿cuánto dinero le sobra? (23 - 15)",
              "opciones": [
                "8 €",
                "2 €",
                "38 €",
                "15 €"
              ],
              "correcta": 0,
              "ayuda": "Resta lo que se ha gastado (15 €) al dinero que tenía al principio (23 €).",
              "resultado": "23 € - 15 € = 8 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Juan tiene 8 € y compra sobres de 2 € cada uno.",
                "Juan tiene 8 € y compra 2 sobres.",
                "Juan tiene 23 € y compra sobres de 2 €.",
                "Juan tiene 15 € y compra sobres de 2 €."
              ],
              "correcta": 0,
              "ayuda": "Usa el dinero que le ha sobrado (8 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Juan tiene 8 € y compra sobres de 2 € cada uno."
            },
            {
              "pregunta": "Con 8 €, ¿cuántos sobres de 2 € puede comprar? (8 ÷ 2)",
              "opciones": [
                "2 sobres",
                "6 sobres",
                "4 sobres",
                "10 sobres"
              ],
              "correcta": 2,
              "ayuda": "Divide 8 entre 2 (8 ÷ 2 = 4).",
              "resultado": "8 ÷ 2 = 4 sobres compra Juan"
            }
          ]
        },
        {
          "id": 246,
          "operaciones": 2,
          "enunciado": "Paula tiene 16 €. Compra un libro que cuesta 4 €. Con lo que le queda, compra cromos que valen 4 € cada uno. ¿Cuántos cromos compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Paula al principio?",
              "opciones": [
                "12 €",
                "17 €",
                "16 €",
                "4 €"
              ],
              "correcta": 2,
              "ayuda": "Lee la primera frase del problema: 'Paula tiene 16 €'.",
              "resultado": "Dato inicial: Paula tiene 16 €"
            },
            {
              "pregunta": "¿Qué hace Paula después?",
              "opciones": [
                "Encuentra dinero en el suelo",
                "Compra un libro",
                "Pierde su cartera",
                "Le regala dinero a Lucía"
              ],
              "correcta": 1,
              "ayuda": "Fíjate en la segunda frase: 'Compra un libro que cuesta 4 €.'.",
              "resultado": "Primera acción: compra un libro"
            },
            {
              "pregunta": "¿Cuánto cuesta un libro?",
              "opciones": [
                "12 €",
                "8 €",
                "4 €",
                "16 €"
              ],
              "correcta": 2,
              "ayuda": "El enunciado indica la cantidad de 4 €.",
              "resultado": "Cantidad: 4 €"
            },
            {
              "pregunta": "Si tenía 16 € y gasta o da 4 €, ¿cuánto dinero le queda? (16 - 4)",
              "opciones": [
                "12 €",
                "20 €",
                "7 €",
                "4 €"
              ],
              "correcta": 0,
              "ayuda": "Resta los 4 € al dinero inicial (16 €): 16 - 4 = 12.",
              "resultado": "16 € - 4 € = 12 € le quedan a Paula"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Paula tiene 4 € y compra 4 cromos.",
                "Paula tiene 12 € y los gasta en comprar cromos a 4 € cada uno.",
                "Paula tiene 16 € y compra cromos de 4 €.",
                "Paula tiene 4 € y compra 12 cromos."
              ],
              "correcta": 1,
              "ayuda": "Sustituye la primera parte del problema por el dinero que le queda (12 €).",
              "resultado": "Nuevo enunciado: Paula tiene 12 € y los gasta en comprar cromos a 4 € cada uno."
            },
            {
              "pregunta": "Si tiene 12 € y cada cromo vale 4 €, ¿cuántos cromos compra? (12 ÷ 4)",
              "opciones": [
                "16 cromos",
                "3 cromos",
                "8 cromos",
                "4 cromos"
              ],
              "correcta": 1,
              "ayuda": "Reparte los 12 € en grupos de 4 € (12 ÷ 4 = 3).",
              "resultado": "12 ÷ 4 = 3 cromos compra en total"
            }
          ]
        },
        {
          "id": 247,
          "operaciones": 2,
          "enunciado": "Triana tiene 25 fichas. Se le caen 5. Con las que le quedan, forma equipos de 5 fichas. ¿Cuántos equipos hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas fichas tiene Triana al principio?",
              "opciones": [
                "5 fichas",
                "20 fichas",
                "25 fichas",
                "33 fichas"
              ],
              "correcta": 2,
              "ayuda": "Mira el inicio del enunciado: 'Triana tiene 25 fichas'.",
              "resultado": "Dato inicial: 25 fichas"
            },
            {
              "pregunta": "¿Qué ocurre después?",
              "opciones": [
                "Se le caen fichas",
                "Guarda todas sus fichas",
                "Compra más fichas",
                "Encuentra fichas"
              ],
              "correcta": 0,
              "ayuda": "Lee la segunda frase: 'Se le caen 5'.",
              "resultado": "Primera acción: se le caen 5 fichas"
            },
            {
              "pregunta": "Si tenía 25 fichas y se le caen 5, ¿cuántas le quedan? (25 - 5)",
              "opciones": [
                "5 fichas",
                "28 fichas",
                "20 fichas",
                "30 fichas"
              ],
              "correcta": 2,
              "ayuda": "Al quitar 5 de 25, restamos: 25 - 5 = 20.",
              "resultado": "25 - 5 = 20 fichas le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Triana pierde 5 fichas y le quedan 20.",
                "Triana tiene 25 fichas y forma equipos de 5.",
                "Triana tiene 5 fichas y forma equipos de 5.",
                "Triana tiene 20 fichas y forma equipos de 5 fichas."
              ],
              "correcta": 3,
              "ayuda": "Junta las fichas que le han quedado (20) con la pregunta final.",
              "resultado": "Nuevo enunciado: Triana tiene 20 fichas y forma equipos de 5 fichas."
            },
            {
              "pregunta": "¿Cuántos equipos de 5 puede hacer con 20 fichas? (20 ÷ 5)",
              "opciones": [
                "25 equipos",
                "15 equipos",
                "5 equipos",
                "4 equipos"
              ],
              "correcta": 3,
              "ayuda": "Divide 20 entre 5 (20 ÷ 5 = 4).",
              "resultado": "20 ÷ 5 = 4 equipos hace Triana"
            }
          ]
        },
        {
          "id": 248,
          "operaciones": 2,
          "enunciado": "Óscar compra 3 cajas de galletas. En cada una hay 4 galletas. Después se come 10 galletas. ¿Cuántas galletas le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Óscar al principio?",
              "opciones": [
                "1 caja con 12 galletas",
                "3 cajas de galletas con 4 galletas cada una",
                "10 cajas de galletas con 4 galletas",
                "4 cajas de galletas con 3 galletas"
              ],
              "correcta": 1,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y unidades hay.",
              "resultado": "Dato inicial: 3 cajas de galletas de 4 galletas"
            },
            {
              "pregunta": "¿Cuántas galletas tiene en total al principio? (3 × 4)",
              "opciones": [
                "6 galletas",
                "8 galletas",
                "7 galletas",
                "12 galletas"
              ],
              "correcta": 3,
              "ayuda": "Multiplica las cajas por las unidades de cada caja: 3 × 4 = 12.",
              "resultado": "3 × 4 = 12 galletas tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Óscar?",
              "opciones": [
                "Regala 4 galletas",
                "Se come 10 galletas",
                "Se come 3 galletas",
                "Compra 10 cajas más"
              ],
              "correcta": 1,
              "ayuda": "Fíjate en la tercera frase: 'Después se come 10 galletas'.",
              "resultado": "Siguiente acción: se come 10 galletas"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Óscar tiene 12 galletas y se come 10.",
                "Óscar tiene 12 galletas y compra 10 más.",
                "Óscar tiene 7 galletas y se come 10.",
                "Óscar tiene 3 galletas y se come 10."
              ],
              "correcta": 0,
              "ayuda": "Usa el total que calculaste (12) y añade lo que ocurre después.",
              "resultado": "Nuevo enunciado: Óscar tiene 12 galletas y se come 10."
            },
            {
              "pregunta": "Si tiene 12 galletas y se come 10, ¿cuántas le quedan? (12 - 10)",
              "opciones": [
                "2 galletas",
                "11 galletas",
                "10 galletas",
                "22 galletas"
              ],
              "correcta": 0,
              "ayuda": "Resta 10 al total inicial (12): 12 - 10 = 2.",
              "resultado": "12 - 10 = 2 galletas le quedan"
            }
          ]
        },
        {
          "id": 249,
          "operaciones": 3,
          "enunciado": "En un autobús van 23 personas. En la primera parada bajan 7 personas. En la segunda parada suben 4 personas. ¿Cuántos personas hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántos personas hay al principio?",
              "opciones": [
                "16 personas",
                "7 personas",
                "4 personas",
                "23 personas"
              ],
              "correcta": 3,
              "ayuda": "Mira el primer dato del problema: 'En un autobús van 23 personas'.",
              "resultado": "Dato inicial: 23 personas"
            },
            {
              "pregunta": "¿Qué ocurre en primer lugar?",
              "opciones": [
                "Suben 7 personas",
                "Bajan 4 personas",
                "Bajan 7 personas",
                "No cambia nada"
              ],
              "correcta": 2,
              "ayuda": "Lee la segunda frase: 'En la primera parada bajan 7 personas'.",
              "resultado": "Primera acción: en la primera parada bajan 7 personas"
            },
            {
              "pregunta": "Si había 23 personas y se quitan 7, ¿cuántos quedan? (23 - 7)",
              "opciones": [
                "20 personas",
                "16 personas",
                "30 personas",
                "4 personas"
              ],
              "correcta": 1,
              "ayuda": "Resta los 7 a los 23 que había al principio: 23 - 7 = 16.",
              "resultado": "23 - 7 = 16 personas quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después del primer cambio?",
              "opciones": [
                "En un autobús van 7 personas y en la segunda parada suben 4.",
                "En un autobús van 23 personas y en la segunda parada suben 4.",
                "En un autobús van 16 personas y en la segunda parada suben 4.",
                "En un autobús van 16 personas y en la primera parada bajan 4."
              ],
              "correcta": 2,
              "ayuda": "Sustituye toda la primera parte por 'En un autobús van 16 personas' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En un autobús van 16 personas y en la segunda parada suben 4."
            },
            {
              "pregunta": "Si hay 16 personas y se añaden 4, ¿cuántos hay al final? (16 + 4)",
              "opciones": [
                "12 personas",
                "16 personas",
                "27 personas",
                "20 personas"
              ],
              "correcta": 3,
              "ayuda": "Suma los 4 que llegan a los 16 que había: 16 + 4 = 20.",
              "resultado": "16 + 4 = 20 personas hay al final"
            }
          ]
        },
        {
          "id": 250,
          "operaciones": 3,
          "enunciado": "Alejandro tiene 24 €. Compra una camiseta de 10 € y unos calcetines de 4 €. Con el dinero que le sobra, compra cuentos de 2 € cada uno. ¿Cuántos cuentos compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Alejandro al principio?",
              "opciones": [
                "24 €",
                "29 €",
                "14 €",
                "10 €"
              ],
              "correcta": 0,
              "ayuda": "Lee la primera frase: 'Alejandro tiene 24 €'.",
              "resultado": "Dato inicial: 24 €"
            },
            {
              "pregunta": "Primero compra una camiseta (10 €) y unos calcetines (4 €). ¿Cuánto gasta en total entre las dos cosas? (10 + 4)",
              "opciones": [
                "10 €",
                "6 €",
                "24 €",
                "14 €"
              ],
              "correcta": 3,
              "ayuda": "Suma los dos precios: 10 + 4 = 14 €.",
              "resultado": "Gasto inicial: 10 € + 4 € = 14 €"
            },
            {
              "pregunta": "Si tenía 24 € y ha gastado 14 €, ¿cuánto dinero le sobra? (24 - 14)",
              "opciones": [
                "10 €",
                "38 €",
                "2 €",
                "14 €"
              ],
              "correcta": 0,
              "ayuda": "Resta lo que se ha gastado (14 €) al dinero que tenía al principio (24 €).",
              "resultado": "24 € - 14 € = 10 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Alejandro tiene 14 € y compra cuentos de 2 €.",
                "Alejandro tiene 10 € y compra cuentos de 2 € cada uno.",
                "Alejandro tiene 24 € y compra cuentos de 2 €.",
                "Alejandro tiene 10 € y compra 2 cuentos."
              ],
              "correcta": 1,
              "ayuda": "Usa el dinero que le ha sobrado (10 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Alejandro tiene 10 € y compra cuentos de 2 € cada uno."
            },
            {
              "pregunta": "Con 10 €, ¿cuántos cuentos de 2 € puede comprar? (10 ÷ 2)",
              "opciones": [
                "5 cuentos",
                "12 cuentos",
                "8 cuentos",
                "2 cuentos"
              ],
              "correcta": 0,
              "ayuda": "Divide 10 entre 2 (10 ÷ 2 = 5).",
              "resultado": "10 ÷ 2 = 5 cuentos compra Alejandro"
            }
          ]
        }
      ]
    }
  ]
};
