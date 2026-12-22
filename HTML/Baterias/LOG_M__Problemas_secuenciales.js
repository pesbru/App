// Batería de ejercicios: Resolución secuencial de problemas (2 y 3 operaciones)
window.DATOS_BATERIAS = {
  "baterias": [
    {
      "id": "Secuencia_Problemas_Pasos",
      "titulo": "Resolución secuencial de problemas (2 y 3 pasos)",
      "ejercicios": [
        {
          "id": 1,
          "operaciones": 2,
          "enunciado": "Juan tiene 20 €. Le da 10 € a Sara. Con lo que le queda, compra cromos que valen 2 € cada uno. ¿Cuántos cromos compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Juan al principio?",
              "opciones": [
                "10 €",
                "20 €",
                "2 €",
                "30 €"
              ],
              "correcta": 1,
              "ayuda": "Lee la primera frase del problema: 'Juan tiene 20 €'.",
              "resultado": "Dato inicial: Juan tiene 20 €"
            },
            {
              "pregunta": "¿Qué hace Juan después?",
              "opciones": [
                "Encuentra dinero en el suelo",
                "Compra un libro",
                "Le da dinero a Sara",
                "Guarda el dinero en la hucha"
              ],
              "correcta": 2,
              "ayuda": "Fíjate en la segunda frase: 'Le da 10 € a Sara'.",
              "resultado": "Primera acción: da dinero a Sara"
            },
            {
              "pregunta": "¿Cuánto dinero le da a Sara?",
              "opciones": [
                "2 €",
                "20 €",
                "5 €",
                "10 €"
              ],
              "correcta": 3,
              "ayuda": "El enunciado dice que le da 10 €.",
              "resultado": "Cantidad que da: 10 €"
            },
            {
              "pregunta": "Si tenía 20 € y da 10 €, ¿cuánto dinero le queda? (20 - 10)",
              "opciones": [
                "10 €",
                "30 €",
                "12 €",
                "8 €"
              ],
              "correcta": 0,
              "ayuda": "Como da dinero, tienes que restar: 20 menos 10 es igual a 10.",
              "resultado": "20 € - 10 € = 10 € le quedan a Juan"
            },
            {
              "pregunta": "Con este nuevo dato, ¿cómo queda ahora el enunciado del problema?",
              "opciones": [
                "Juan tiene 20 € y compra cromos de 2 €.",
                "Juan tiene 10 € y los gasta en comprar cromos a 2 € cada uno.",
                "Sara tiene 10 € y compra 2 cromos.",
                "Juan tiene 2 € y compra 10 cromos."
              ],
              "correcta": 1,
              "ayuda": "Sustituye la primera parte del problema por el resultado que acabas de calcular (10 €).",
              "resultado": "Nuevo enunciado: Juan tiene 10 € y compra cromos a 2 € cada uno"
            },
            {
              "pregunta": "Si tiene 10 € y cada cromo vale 2 €, ¿cuántos cromos compra? (10 ÷ 2)",
              "opciones": [
                "8 cromos",
                "20 cromos",
                "5 cromos",
                "12 cromos"
              ],
              "correcta": 2,
              "ayuda": "Reparte los 10 € en grupos de 2 € (o busca en la tabla del 2 qué número da 10: 2 × 5 = 10).",
              "resultado": "10 ÷ 2 = 5 cromos compra en total"
            }
          ]
        },
        {
          "id": 2,
          "operaciones": 2,
          "enunciado": "Leo tiene 15 canicas. Pierde 5 jugando en el patio. Con las que le quedan, hace grupos de 2 canicas. ¿Cuántos grupos hace?",
          "pasos": [
            {
              "pregunta": "¿Cuántas canicas tiene Leo al principio?",
              "opciones": [
                "5 canicas",
                "2 canicas",
                "15 canicas",
                "10 canicas"
              ],
              "correcta": 2,
              "ayuda": "Mira el inicio del enunciado: 'Leo tiene 15 canicas'.",
              "resultado": "Dato inicial: 15 canicas"
            },
            {
              "pregunta": "¿Qué ocurre después en el patio?",
              "opciones": [
                "Gana canicas",
                "Pierde canicas",
                "Compra canicas",
                "Regala todas sus canicas"
              ],
              "correcta": 1,
              "ayuda": "Lee la segunda frase: 'Pierde 5 jugando en el patio'.",
              "resultado": "Primera acción: pierde canicas"
            },
            {
              "pregunta": "Si tenía 15 canicas y pierde 5, ¿cuántas le quedan? (15 - 5)",
              "opciones": [
                "20 canicas",
                "13 canicas",
                "5 canicas",
                "10 canicas"
              ],
              "correcta": 3,
              "ayuda": "Al perder canicas tenemos menos, así que restamos: 15 menos 5.",
              "resultado": "15 - 5 = 10 canicas le quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido ahora?",
              "opciones": [
                "Leo tiene 10 canicas y hace grupos de 2 canicas.",
                "Leo tiene 15 canicas y hace grupos de 5.",
                "Leo pierde 2 canicas y le quedan 10.",
                "Leo tiene 5 canicas y hace grupos de 2."
              ],
              "correcta": 0,
              "ayuda": "Junta las canicas que le han quedado (10) con la pregunta final (hacer grupos de 2).",
              "resultado": "Nuevo enunciado: Leo tiene 10 canicas y hace grupos de 2"
            },
            {
              "pregunta": "¿Cuántos grupos de 2 canicas puede hacer con 10 canicas? (10 ÷ 2)",
              "opciones": [
                "12 grupos",
                "5 grupos",
                "8 grupos",
                "20 grupos"
              ],
              "correcta": 1,
              "ayuda": "Divide 10 entre 2 (¿qué número multiplicado por 2 da 10?).",
              "resultado": "10 ÷ 2 = 5 grupos hace Leo"
            }
          ]
        },
        {
          "id": 3,
          "operaciones": 2,
          "enunciado": "Sofía compra 3 cajas de galletas. En cada caja hay 4 galletas. Después se come 2 galletas. ¿Cuántas galletas le quedan?",
          "pasos": [
            {
              "pregunta": "¿Qué compra Sofía al principio?",
              "opciones": [
                "3 cajas con 4 galletas cada una",
                "2 cajas con 3 galletas cada una",
                "4 cajas con 2 galletas cada una",
                "1 caja con 12 galletas"
              ],
              "correcta": 0,
              "ayuda": "Lee las dos primeras frases juntas para saber cuántas cajas y galletas tiene.",
              "resultado": "Dato inicial: 3 cajas de 4 galletas"
            },
            {
              "pregunta": "¿Cuántas galletas tiene en total antes de comerse ninguna? (3 × 4)",
              "opciones": [
                "7 galletas",
                "12 galletas",
                "10 galletas",
                "6 galletas"
              ],
              "correcta": 1,
              "ayuda": "Hay 4 galletas repetidas 3 veces: 4 + 4 + 4 (o 3 × 4).",
              "resultado": "3 × 4 = 12 galletas tiene al principio"
            },
            {
              "pregunta": "¿Qué hace después Sofía?",
              "opciones": [
                "Compra 2 cajas más",
                "Regala 4 galletas",
                "Se come 2 galletas",
                "Se come 3 galletas"
              ],
              "correcta": 2,
              "ayuda": "Fíjate en la tercera frase: 'Después se come 2 galletas'.",
              "resultado": "Siguiente acción: se come 2 galletas"
            },
            {
              "pregunta": "¿Cómo queda el enunciado ahora?",
              "opciones": [
                "Sofía tiene 12 galletas y se come 2.",
                "Sofía tiene 7 galletas y se come 2.",
                "Sofía tiene 12 galletas y compra 2 más.",
                "Sofía tiene 3 galletas y se come 2."
              ],
              "correcta": 0,
              "ayuda": "Usa el total de galletas que calculaste (12) y añade lo que hace después (se come 2).",
              "resultado": "Nuevo enunciado: Sofía tiene 12 galletas y se come 2"
            },
            {
              "pregunta": "Si tiene 12 galletas y se come 2, ¿cuántas le quedan? (12 - 2)",
              "opciones": [
                "14 galletas",
                "8 galletas",
                "9 galletas",
                "10 galletas"
              ],
              "correcta": 3,
              "ayuda": "Si se las come, hay menos galletas. Resta 12 menos 2.",
              "resultado": "12 - 2 = 10 galletas le quedan"
            }
          ]
        },
        {
          "id": 4,
          "operaciones": 3,
          "enunciado": "En un autobús van 14 personas. En la primera parada bajan 4 personas. En la segunda parada suben 6 personas. ¿Cuántas personas hay al final?",
          "pasos": [
            {
              "pregunta": "¿Cuántas personas van en el autobús al principio?",
              "opciones": [
                "4 personas",
                "14 personas",
                "6 personas",
                "10 personas"
              ],
              "correcta": 1,
              "ayuda": "Mira el primer dato del problema: 'En un autobús van 14 personas'.",
              "resultado": "Dato inicial: 14 personas"
            },
            {
              "pregunta": "¿Qué pasa en la primera parada?",
              "opciones": [
                "Bajan 4 personas",
                "Suben 4 personas",
                "Bajan 6 personas",
                "No baja nadie"
              ],
              "correcta": 0,
              "ayuda": "Lee la segunda frase: 'En la primera parada bajan 4 personas'.",
              "resultado": "Primera acción: bajan 4 personas"
            },
            {
              "pregunta": "Si había 14 personas y bajan 4, ¿cuántas quedan en el autobús? (14 - 4)",
              "opciones": [
                "18 personas",
                "12 personas",
                "10 personas",
                "8 personas"
              ],
              "correcta": 2,
              "ayuda": "Al bajar gente del autobús, restamos: 14 menos 4.",
              "resultado": "14 - 4 = 10 personas quedan"
            },
            {
              "pregunta": "¿Cómo queda el enunciado después de la primera parada?",
              "opciones": [
                "En el autobús van 10 personas y en la segunda parada suben 6.",
                "En el autobús van 14 personas y suben 6.",
                "En el autobús van 10 personas y bajan 6.",
                "En el autobús van 4 personas y suben 6."
              ],
              "correcta": 0,
              "ayuda": "Sustituye toda la primera parte por 'En el autobús van 10 personas' y sigue leyendo.",
              "resultado": "Nuevo enunciado: En el autobús van 10 personas y suben 6"
            },
            {
              "pregunta": "Si van 10 personas y suben 6, ¿cuántas personas hay al final? (10 + 6)",
              "opciones": [
                "4 personas",
                "16 personas",
                "14 personas",
                "20 personas"
              ],
              "correcta": 1,
              "ayuda": "Como suben personas, se juntan con las que ya había: suma 10 más 6.",
              "resultado": "10 + 6 = 16 personas hay al final"
            }
          ]
        },
        {
          "id": 5,
          "operaciones": 3,
          "enunciado": "Marta tiene 25 €. Compra una camiseta de 10 € y una gorra de 5 €. Con el dinero que le sobra, compra libretas de 2 € cada una. ¿Cuántas libretas compra?",
          "pasos": [
            {
              "pregunta": "¿Cuánto dinero tiene Marta al principio?",
              "opciones": [
                "10 €",
                "15 €",
                "25 €",
                "5 €"
              ],
              "correcta": 2,
              "ayuda": "Lee la primera frase: 'Marta tiene 25 €'.",
              "resultado": "Dato inicial: 25 €"
            },
            {
              "pregunta": "Primero compra una camiseta (10 €) y una gorra (5 €). ¿Cuánto gasta en total entre las dos cosas? (10 + 5)",
              "opciones": [
                "5 €",
                "15 €",
                "20 €",
                "35 €"
              ],
              "correcta": 1,
              "ayuda": "Junta el precio de la camiseta y el de la gorra: 10 + 5.",
              "resultado": "Gasto en ropa: 10 € + 5 € = 15 €"
            },
            {
              "pregunta": "Si tenía 25 € y ha gastado 15 €, ¿cuánto dinero le sobra? (25 - 15)",
              "opciones": [
                "10 €",
                "40 €",
                "15 €",
                "5 €"
              ],
              "correcta": 0,
              "ayuda": "Resta lo que se ha gastado (15 €) al dinero que tenía al principio (25 €).",
              "resultado": "25 € - 15 € = 10 € le sobran"
            },
            {
              "pregunta": "¿Cómo queda el enunciado reducido para el paso final?",
              "opciones": [
                "Marta tiene 25 € y compra libretas de 2 €.",
                "Marta tiene 15 € y compra libretas de 2 €.",
                "Marta tiene 10 € y compra libretas de 2 € cada una.",
                "Marta tiene 10 € y compra 2 libretas."
              ],
              "correcta": 2,
              "ayuda": "Usa el dinero que le ha sobrado (10 €) para leer la última pregunta.",
              "resultado": "Nuevo enunciado: Marta tiene 10 € y compra libretas de 2 € cada una"
            },
            {
              "pregunta": "Con 10 €, ¿cuántas libretas de 2 € puede comprar? (10 ÷ 2)",
              "opciones": [
                "8 libretas",
                "12 libretas",
                "20 libretas",
                "5 libretas"
              ],
              "correcta": 3,
              "ayuda": "Divide 10 entre 2 (¿cuántas veces cabe 2 dentro de 10?).",
              "resultado": "10 ÷ 2 = 5 libretas compra Marta"
            }
          ]
        }
      ]
    }
  ]
};
