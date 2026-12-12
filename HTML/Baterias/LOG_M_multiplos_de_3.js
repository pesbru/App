// Batería de ejercicios: Identificar múltiplos de 3 (200 números de 1 a 5 cifras)
window.DATOS_BATERIAS = {
  "baterias": [
    {
      "id": "Secuencia_Multiplos_3",
      "titulo": "Múltiplos de 3 (1 a 5 cifras)",
      "ejercicios": [
        {
          "id": 1,
          "numero": 516,
          "cifras": 3,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 516 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 516 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número",
                "Restar la primera cifra a la última",
                "Ver si empieza por 3, 6 o 9"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 516: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 516, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (5)",
                "Sumar 5 + 1 + 6",
                "Quedarnos solo con el 6 final",
                "Restar las cifras entre sí"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 516 y súmalas entre sí.",
              "resultado": "Suma planteada: 5 + 1 + 6"
            },
            {
              "pregunta": "Calcula: 5 + 1 + 6 =",
              "opciones": [
                "11",
                "15",
                "13",
                "12"
              ],
              "correcta": 3,
              "ayuda": "Hazlo por partes: 5 + 1 = 6, y 6 + 6 = 12.",
              "resultado": "5 + 1 + 6 = 12"
            },
            {
              "pregunta": "Para que 516 sea múltiplo de 3, ¿el número calculado (12) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 12 es múltiplo de 3, entonces 516 también lo será. Como 12 tiene dos cifras, volvemos a aplicar el mismo proceso con 12.",
              "resultado": "Comprobamos si 12 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 12 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número",
                "Restar la primera cifra a la última",
                "Comprobar si termina en 3"
              ],
              "correcta": 0,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 12.",
              "resultado": "Criterio elegido para 12: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 12, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 1 + 2",
                "Restar las cifras entre sí",
                "Multiplicar 1 × 2",
                "Quedarnos solo con el 2 final"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 12 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 2"
            },
            {
              "pregunta": "Calcula: 1 + 2 =",
              "opciones": [
                "0",
                "3",
                "5",
                "2"
              ],
              "correcta": 1,
              "ayuda": "Suma 1 + 2.",
              "resultado": "1 + 2 = 3"
            },
            {
              "pregunta": "¿La cifra 3 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 3 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 3 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿516 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (3) es múltiplo de 3, 516 también es múltiplo de 3.",
              "resultado": "516 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 2,
          "numero": 91678,
          "cifras": 5,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 91678 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 91678 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número",
                "Ver si empieza por 3, 6 o 9",
                "Comprobar si termina en 3"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 91678: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 91678, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Sumar 9 + 1 + 6 + 7 + 8",
                "Fijarnos solo en la primera cifra (9)",
                "Multiplicar 9 × 1 × 6 × 7 × 8"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 91678 y súmalas entre sí.",
              "resultado": "Suma planteada: 9 + 1 + 6 + 7 + 8"
            },
            {
              "pregunta": "Calcula: 9 + 1 + 6 + 7 + 8 =",
              "opciones": [
                "30",
                "33",
                "31",
                "28"
              ],
              "correcta": 2,
              "ayuda": "Hazlo por partes: 9 + 1 = 10, y 10 + 6 = 16, y 16 + 7 = 23, y 23 + 8 = 31.",
              "resultado": "9 + 1 + 6 + 7 + 8 = 31"
            },
            {
              "pregunta": "Para que 91678 sea múltiplo de 3, ¿el número calculado (31) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 31 es múltiplo de 3, entonces 91678 también lo será. Como 31 tiene dos cifras, volvemos a aplicar el mismo proceso con 31.",
              "resultado": "Comprobamos si 31 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 31 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Mirar si es un número impar",
                "Fijarse en la última cifra"
              ],
              "correcta": 1,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 31.",
              "resultado": "Criterio elegido para 31: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 31, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 1 final",
                "Multiplicar 3 × 1",
                "Contar cuántas cifras pares tiene",
                "Sumar 3 + 1"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 31 y súmalas entre sí.",
              "resultado": "Suma planteada: 3 + 1"
            },
            {
              "pregunta": "Calcula: 3 + 1 =",
              "opciones": [
                "6",
                "1",
                "3",
                "4"
              ],
              "correcta": 3,
              "ayuda": "Suma 3 + 1.",
              "resultado": "3 + 1 = 4"
            },
            {
              "pregunta": "¿La cifra 4 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 4 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 4 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿91678 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (4) no es múltiplo de 3, 91678 tampoco es múltiplo de 3.",
              "resultado": "91678 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 3,
          "numero": 652,
          "cifras": 3,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 652 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 652 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Fijarse en la última cifra",
                "Restar la primera cifra a la última",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 652: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 652, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 6 + 5 + 2",
                "Multiplicar 6 × 5 × 2",
                "Quedarnos solo con el 2 final",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 652 y súmalas entre sí.",
              "resultado": "Suma planteada: 6 + 5 + 2"
            },
            {
              "pregunta": "Calcula: 6 + 5 + 2 =",
              "opciones": [
                "13",
                "10",
                "16",
                "15"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 6 + 5 = 11, y 11 + 2 = 13.",
              "resultado": "6 + 5 + 2 = 13"
            },
            {
              "pregunta": "Para que 652 sea múltiplo de 3, ¿el número calculado (13) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 13 es múltiplo de 3, entonces 652 también lo será. Como 13 tiene dos cifras, volvemos a aplicar el mismo proceso con 13.",
              "resultado": "Comprobamos si 13 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 13 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última"
              ],
              "correcta": 2,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 13.",
              "resultado": "Criterio elegido para 13: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 13, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Sumar 1 + 3",
                "Quedarnos solo con el 3 final",
                "Multiplicar 1 × 3"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 13 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 3"
            },
            {
              "pregunta": "Calcula: 1 + 3 =",
              "opciones": [
                "5",
                "6",
                "3",
                "4"
              ],
              "correcta": 3,
              "ayuda": "Suma 1 + 3.",
              "resultado": "1 + 3 = 4"
            },
            {
              "pregunta": "¿La cifra 4 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 4 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 4 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿652 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (4) no es múltiplo de 3, 652 tampoco es múltiplo de 3.",
              "resultado": "652 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 4,
          "numero": 63225,
          "cifras": 5,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 63225 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 63225 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Ver si empieza por 3, 6 o 9",
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 63225: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 63225, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 6 + 3 + 2 + 2 + 5",
                "Multiplicar 6 × 3 × 2 × 2 × 5",
                "Quedarnos solo con el 5 final",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 63225 y súmalas entre sí.",
              "resultado": "Suma planteada: 6 + 3 + 2 + 2 + 5"
            },
            {
              "pregunta": "Calcula: 6 + 3 + 2 + 2 + 5 =",
              "opciones": [
                "18",
                "15",
                "20",
                "16"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 6 + 3 = 9, y 9 + 2 = 11, y 11 + 2 = 13, y 13 + 5 = 18.",
              "resultado": "6 + 3 + 2 + 2 + 5 = 18"
            },
            {
              "pregunta": "Para que 63225 sea múltiplo de 3, ¿el número calculado (18) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 18 es múltiplo de 3, entonces 63225 también lo será. Como 18 tiene dos cifras, volvemos a aplicar el mismo proceso con 18.",
              "resultado": "Comprobamos si 18 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 18 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Mirar si es un número impar"
              ],
              "correcta": 2,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 18.",
              "resultado": "Criterio elegido para 18: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 18, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 8 final",
                "Sumar 1 + 8",
                "Contar cuántas cifras pares tiene",
                "Fijarnos solo en la primera cifra (1)"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 18 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 8"
            },
            {
              "pregunta": "Calcula: 1 + 8 =",
              "opciones": [
                "9",
                "6",
                "7",
                "11"
              ],
              "correcta": 0,
              "ayuda": "Suma 1 + 8.",
              "resultado": "1 + 8 = 9"
            },
            {
              "pregunta": "¿La cifra 9 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 9 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 9 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿63225 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (9) es múltiplo de 3, 63225 también es múltiplo de 3.",
              "resultado": "63225 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 5,
          "numero": 847,
          "cifras": 3,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 847 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 847 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Ver si empieza por 3, 6 o 9",
                "Mirar si es un número impar"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 847: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 847, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Sumar 8 + 4 + 7",
                "Quedarnos solo con el 7 final",
                "Fijarnos solo en la primera cifra (8)"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 847 y súmalas entre sí.",
              "resultado": "Suma planteada: 8 + 4 + 7"
            },
            {
              "pregunta": "Calcula: 8 + 4 + 7 =",
              "opciones": [
                "20",
                "22",
                "17",
                "19"
              ],
              "correcta": 3,
              "ayuda": "Hazlo por partes: 8 + 4 = 12, y 12 + 7 = 19.",
              "resultado": "8 + 4 + 7 = 19"
            },
            {
              "pregunta": "Para que 847 sea múltiplo de 3, ¿el número calculado (19) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 19 es múltiplo de 3, entonces 847 también lo será. Como 19 tiene dos cifras, volvemos a aplicar el mismo proceso con 19.",
              "resultado": "Comprobamos si 19 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 19 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última",
                "Comprobar si termina en 3"
              ],
              "correcta": 1,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 19.",
              "resultado": "Criterio elegido para 19: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 19, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 1 + 9",
                "Multiplicar 1 × 9",
                "Contar cuántas cifras pares tiene",
                "Fijarnos solo en la primera cifra (1)"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 19 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 9"
            },
            {
              "pregunta": "Calcula: 1 + 9 =",
              "opciones": [
                "11",
                "10",
                "13",
                "9"
              ],
              "correcta": 1,
              "ayuda": "Suma 1 + 9.",
              "resultado": "1 + 9 = 10"
            },
            {
              "pregunta": "Para que 19 sea múltiplo de 3, ¿el número calculado (10) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 10 es múltiplo de 3, entonces 19 también lo será. Como 10 tiene dos cifras, volvemos a aplicar el mismo proceso con 10.",
              "resultado": "Comprobamos si 10 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 10 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra"
              ],
              "correcta": 2,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 10.",
              "resultado": "Criterio elegido para 10: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 10, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Restar las cifras entre sí",
                "Fijarnos solo en la primera cifra (1)",
                "Sumar 1 + 0"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 10 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 0"
            },
            {
              "pregunta": "Calcula: 1 + 0 =",
              "opciones": [
                "3",
                "2",
                "1",
                "0"
              ],
              "correcta": 2,
              "ayuda": "Suma 1 + 0.",
              "resultado": "1 + 0 = 1"
            },
            {
              "pregunta": "¿La cifra 1 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 1 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 1 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿847 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (1) no es múltiplo de 3, 847 tampoco es múltiplo de 3.",
              "resultado": "847 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 6,
          "numero": 5616,
          "cifras": 4,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 5616 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 5616 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra",
                "Restar la primera cifra a la última"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 5616: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 5616, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 5 + 6 + 1 + 6",
                "Multiplicar 5 × 6 × 1 × 6",
                "Quedarnos solo con el 6 final",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 5616 y súmalas entre sí.",
              "resultado": "Suma planteada: 5 + 6 + 1 + 6"
            },
            {
              "pregunta": "Calcula: 5 + 6 + 1 + 6 =",
              "opciones": [
                "20",
                "18",
                "17",
                "16"
              ],
              "correcta": 1,
              "ayuda": "Hazlo por partes: 5 + 6 = 11, y 11 + 1 = 12, y 12 + 6 = 18.",
              "resultado": "5 + 6 + 1 + 6 = 18"
            },
            {
              "pregunta": "Para que 5616 sea múltiplo de 3, ¿el número calculado (18) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 18 es múltiplo de 3, entonces 5616 también lo será. Como 18 tiene dos cifras, volvemos a aplicar el mismo proceso con 18.",
              "resultado": "Comprobamos si 18 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 18 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Ver si empieza por 3, 6 o 9",
                "Fijarse en la última cifra",
                "Restar la primera cifra a la última"
              ],
              "correcta": 0,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 18.",
              "resultado": "Criterio elegido para 18: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 18, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Contar cuántas cifras pares tiene",
                "Multiplicar 1 × 8",
                "Sumar 1 + 8"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 18 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 8"
            },
            {
              "pregunta": "Calcula: 1 + 8 =",
              "opciones": [
                "6",
                "9",
                "8",
                "10"
              ],
              "correcta": 1,
              "ayuda": "Suma 1 + 8.",
              "resultado": "1 + 8 = 9"
            },
            {
              "pregunta": "¿La cifra 9 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 9 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 9 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿5616 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (9) es múltiplo de 3, 5616 también es múltiplo de 3.",
              "resultado": "5616 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 7,
          "numero": 1,
          "cifras": 1,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 1 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 1 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra",
                "Ver si empieza por 3, 6 o 9",
                "Contar cuántas cifras tiene el número"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 1: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "¿El número 1 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 1 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "El número 1 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿1 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como 1 no está en la tabla del 3, 1 no es múltiplo de 3.",
              "resultado": "1 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 8,
          "numero": 4,
          "cifras": 1,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 4 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 4 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número",
                "Fijarse en la última cifra",
                "Mirar si es un número impar"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 4: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "¿El número 4 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 4 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "El número 4 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿4 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como 4 no está en la tabla del 3, 4 no es múltiplo de 3.",
              "resultado": "4 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 9,
          "numero": 15,
          "cifras": 2,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 15 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 15 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas cifras tiene el número",
                "Restar la primera cifra a la última",
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 15: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 15, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 1 + 5",
                "Multiplicar 1 × 5",
                "Quedarnos solo con el 5 final",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 15 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 5"
            },
            {
              "pregunta": "Calcula: 1 + 5 =",
              "opciones": [
                "9",
                "8",
                "5",
                "6"
              ],
              "correcta": 3,
              "ayuda": "Suma 1 + 5.",
              "resultado": "1 + 5 = 6"
            },
            {
              "pregunta": "¿La cifra 6 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 6 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 6 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿15 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (6) es múltiplo de 3, 15 también es múltiplo de 3.",
              "resultado": "15 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 10,
          "numero": 30,
          "cifras": 2,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 30 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 30 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3",
                "Fijarse en la última cifra",
                "Ver si empieza por 3, 6 o 9"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 30: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 30, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (3)",
                "Restar las cifras entre sí",
                "Sumar 3 + 0",
                "Quedarnos solo con el 0 final"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 30 y súmalas entre sí.",
              "resultado": "Suma planteada: 3 + 0"
            },
            {
              "pregunta": "Calcula: 3 + 0 =",
              "opciones": [
                "5",
                "1",
                "0",
                "3"
              ],
              "correcta": 3,
              "ayuda": "Suma 3 + 0.",
              "resultado": "3 + 0 = 3"
            },
            {
              "pregunta": "¿La cifra 3 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 3 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 3 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿30 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (3) es múltiplo de 3, 30 también es múltiplo de 3.",
              "resultado": "30 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 11,
          "numero": 1722,
          "cifras": 4,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 1722 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 1722 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Ver si empieza por 3, 6 o 9",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 1722: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 1722, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Sumar 1 + 7 + 2 + 2",
                "Multiplicar 1 × 7 × 2 × 2",
                "Fijarnos solo en la primera cifra (1)"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 1722 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 7 + 2 + 2"
            },
            {
              "pregunta": "Calcula: 1 + 7 + 2 + 2 =",
              "opciones": [
                "9",
                "15",
                "14",
                "12"
              ],
              "correcta": 3,
              "ayuda": "Hazlo por partes: 1 + 7 = 8, y 8 + 2 = 10, y 10 + 2 = 12.",
              "resultado": "1 + 7 + 2 + 2 = 12"
            },
            {
              "pregunta": "Para que 1722 sea múltiplo de 3, ¿el número calculado (12) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 12 es múltiplo de 3, entonces 1722 también lo será. Como 12 tiene dos cifras, volvemos a aplicar el mismo proceso con 12.",
              "resultado": "Comprobamos si 12 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 12 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Fijarse en la última cifra",
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 12.",
              "resultado": "Criterio elegido para 12: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 12, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 1 + 2",
                "Contar cuántas cifras pares tiene",
                "Multiplicar 1 × 2",
                "Quedarnos solo con el 2 final"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 12 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 2"
            },
            {
              "pregunta": "Calcula: 1 + 2 =",
              "opciones": [
                "6",
                "3",
                "1",
                "4"
              ],
              "correcta": 1,
              "ayuda": "Suma 1 + 2.",
              "resultado": "1 + 2 = 3"
            },
            {
              "pregunta": "¿La cifra 3 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 3 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 3 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿1722 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (3) es múltiplo de 3, 1722 también es múltiplo de 3.",
              "resultado": "1722 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 12,
          "numero": 97900,
          "cifras": 5,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 97900 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 97900 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Contar cuántas cifras tiene el número",
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 97900: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 97900, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (9)",
                "Contar cuántas cifras pares tiene",
                "Multiplicar 9 × 7 × 9 × 0 × 0",
                "Sumar 9 + 7 + 9 + 0 + 0"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 97900 y súmalas entre sí.",
              "resultado": "Suma planteada: 9 + 7 + 9 + 0 + 0"
            },
            {
              "pregunta": "Calcula: 9 + 7 + 9 + 0 + 0 =",
              "opciones": [
                "22",
                "23",
                "25",
                "28"
              ],
              "correcta": 2,
              "ayuda": "Hazlo por partes: 9 + 7 = 16, y 16 + 9 = 25, y 25 + 0 = 25, y 25 + 0 = 25.",
              "resultado": "9 + 7 + 9 + 0 + 0 = 25"
            },
            {
              "pregunta": "Para que 97900 sea múltiplo de 3, ¿el número calculado (25) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 25 es múltiplo de 3, entonces 97900 también lo será. Como 25 tiene dos cifras, volvemos a aplicar el mismo proceso con 25.",
              "resultado": "Comprobamos si 25 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 25 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Ver si empieza por 3, 6 o 9",
                "Comprobar si termina en 3",
                "Restar la primera cifra a la última"
              ],
              "correcta": 0,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 25.",
              "resultado": "Criterio elegido para 25: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 25, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Multiplicar 2 × 5",
                "Sumar 2 + 5",
                "Fijarnos solo en la primera cifra (2)"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 25 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 5"
            },
            {
              "pregunta": "Calcula: 2 + 5 =",
              "opciones": [
                "10",
                "4",
                "7",
                "8"
              ],
              "correcta": 2,
              "ayuda": "Suma 2 + 5.",
              "resultado": "2 + 5 = 7"
            },
            {
              "pregunta": "¿La cifra 7 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 7 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 7 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿97900 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (7) no es múltiplo de 3, 97900 tampoco es múltiplo de 3.",
              "resultado": "97900 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 13,
          "numero": 5002,
          "cifras": 4,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 5002 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 5002 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última",
                "Fijarse en la última cifra",
                "Ver si empieza por 3, 6 o 9"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 5002: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 5002, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 2 final",
                "Sumar 5 + 0 + 0 + 2",
                "Multiplicar 5 × 0 × 0 × 2",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 5002 y súmalas entre sí.",
              "resultado": "Suma planteada: 5 + 0 + 0 + 2"
            },
            {
              "pregunta": "Calcula: 5 + 0 + 0 + 2 =",
              "opciones": [
                "7",
                "6",
                "5",
                "9"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 5 + 0 = 5, y 5 + 0 = 5, y 5 + 2 = 7.",
              "resultado": "5 + 0 + 0 + 2 = 7"
            },
            {
              "pregunta": "¿La cifra 7 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 7 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 7 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿5002 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (7) no es múltiplo de 3, 5002 tampoco es múltiplo de 3.",
              "resultado": "5002 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 14,
          "numero": 508,
          "cifras": 3,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 508 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 508 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Ver si empieza por 3, 6 o 9",
                "Fijarse en la última cifra",
                "Mirar si es un número impar"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 508: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 508, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 8 final",
                "Restar las cifras entre sí",
                "Multiplicar 5 × 0 × 8",
                "Sumar 5 + 0 + 8"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 508 y súmalas entre sí.",
              "resultado": "Suma planteada: 5 + 0 + 8"
            },
            {
              "pregunta": "Calcula: 5 + 0 + 8 =",
              "opciones": [
                "16",
                "14",
                "11",
                "13"
              ],
              "correcta": 3,
              "ayuda": "Hazlo por partes: 5 + 0 = 5, y 5 + 8 = 13.",
              "resultado": "5 + 0 + 8 = 13"
            },
            {
              "pregunta": "Para que 508 sea múltiplo de 3, ¿el número calculado (13) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 13 es múltiplo de 3, entonces 508 también lo será. Como 13 tiene dos cifras, volvemos a aplicar el mismo proceso con 13.",
              "resultado": "Comprobamos si 13 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 13 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Ver si empieza por 3, 6 o 9",
                "Mirar si es un número impar",
                "Restar la primera cifra a la última"
              ],
              "correcta": 0,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 13.",
              "resultado": "Criterio elegido para 13: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 13, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 1 × 3",
                "Quedarnos solo con el 3 final",
                "Sumar 1 + 3",
                "Fijarnos solo en la primera cifra (1)"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 13 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 3"
            },
            {
              "pregunta": "Calcula: 1 + 3 =",
              "opciones": [
                "6",
                "4",
                "2",
                "3"
              ],
              "correcta": 1,
              "ayuda": "Suma 1 + 3.",
              "resultado": "1 + 3 = 4"
            },
            {
              "pregunta": "¿La cifra 4 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 4 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 4 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿508 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (4) no es múltiplo de 3, 508 tampoco es múltiplo de 3.",
              "resultado": "508 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 15,
          "numero": 3546,
          "cifras": 4,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 3546 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 3546 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 3546: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 3546, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 3 + 5 + 4 + 6",
                "Contar cuántas cifras pares tiene",
                "Quedarnos solo con el 6 final",
                "Fijarnos solo en la primera cifra (3)"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 3546 y súmalas entre sí.",
              "resultado": "Suma planteada: 3 + 5 + 4 + 6"
            },
            {
              "pregunta": "Calcula: 3 + 5 + 4 + 6 =",
              "opciones": [
                "16",
                "19",
                "18",
                "17"
              ],
              "correcta": 2,
              "ayuda": "Hazlo por partes: 3 + 5 = 8, y 8 + 4 = 12, y 12 + 6 = 18.",
              "resultado": "3 + 5 + 4 + 6 = 18"
            },
            {
              "pregunta": "Para que 3546 sea múltiplo de 3, ¿el número calculado (18) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 18 es múltiplo de 3, entonces 3546 también lo será. Como 18 tiene dos cifras, volvemos a aplicar el mismo proceso con 18.",
              "resultado": "Comprobamos si 18 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 18 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas cifras tiene el número",
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3"
              ],
              "correcta": 2,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 18.",
              "resultado": "Criterio elegido para 18: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 18, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 1 × 8",
                "Restar las cifras entre sí",
                "Sumar 1 + 8",
                "Quedarnos solo con el 8 final"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 18 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 8"
            },
            {
              "pregunta": "Calcula: 1 + 8 =",
              "opciones": [
                "9",
                "11",
                "8",
                "10"
              ],
              "correcta": 0,
              "ayuda": "Suma 1 + 8.",
              "resultado": "1 + 8 = 9"
            },
            {
              "pregunta": "¿La cifra 9 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 9 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 9 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿3546 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (9) es múltiplo de 3, 3546 también es múltiplo de 3.",
              "resultado": "3546 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 16,
          "numero": 32241,
          "cifras": 5,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 32241 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 32241 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Comprobar si termina en 3",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 32241: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 32241, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (3)",
                "Contar cuántas cifras pares tiene",
                "Multiplicar 3 × 2 × 2 × 4 × 1",
                "Sumar 3 + 2 + 2 + 4 + 1"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 32241 y súmalas entre sí.",
              "resultado": "Suma planteada: 3 + 2 + 2 + 4 + 1"
            },
            {
              "pregunta": "Calcula: 3 + 2 + 2 + 4 + 1 =",
              "opciones": [
                "9",
                "12",
                "10",
                "14"
              ],
              "correcta": 1,
              "ayuda": "Hazlo por partes: 3 + 2 = 5, y 5 + 2 = 7, y 7 + 4 = 11, y 11 + 1 = 12.",
              "resultado": "3 + 2 + 2 + 4 + 1 = 12"
            },
            {
              "pregunta": "Para que 32241 sea múltiplo de 3, ¿el número calculado (12) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 12 es múltiplo de 3, entonces 32241 también lo será. Como 12 tiene dos cifras, volvemos a aplicar el mismo proceso con 12.",
              "resultado": "Comprobamos si 12 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 12 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Mirar si es un número impar",
                "Restar la primera cifra a la última"
              ],
              "correcta": 1,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 12.",
              "resultado": "Criterio elegido para 12: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 12, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 2 final",
                "Sumar 1 + 2",
                "Multiplicar 1 × 2",
                "Fijarnos solo en la primera cifra (1)"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 12 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 2"
            },
            {
              "pregunta": "Calcula: 1 + 2 =",
              "opciones": [
                "2",
                "5",
                "3",
                "4"
              ],
              "correcta": 2,
              "ayuda": "Suma 1 + 2.",
              "resultado": "1 + 2 = 3"
            },
            {
              "pregunta": "¿La cifra 3 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 3 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 3 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿32241 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (3) es múltiplo de 3, 32241 también es múltiplo de 3.",
              "resultado": "32241 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 17,
          "numero": 39,
          "cifras": 2,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 39 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 39 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3",
                "Restar la primera cifra a la última"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 39: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 39, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Sumar 3 + 9",
                "Fijarnos solo en la primera cifra (3)",
                "Restar las cifras entre sí"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 39 y súmalas entre sí.",
              "resultado": "Suma planteada: 3 + 9"
            },
            {
              "pregunta": "Calcula: 3 + 9 =",
              "opciones": [
                "13",
                "9",
                "12",
                "15"
              ],
              "correcta": 2,
              "ayuda": "Suma 3 + 9.",
              "resultado": "3 + 9 = 12"
            },
            {
              "pregunta": "Para que 39 sea múltiplo de 3, ¿el número calculado (12) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 12 es múltiplo de 3, entonces 39 también lo será. Como 12 tiene dos cifras, volvemos a aplicar el mismo proceso con 12.",
              "resultado": "Comprobamos si 12 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 12 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Fijarse en la última cifra",
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 12.",
              "resultado": "Criterio elegido para 12: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 12, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (1)",
                "Sumar 1 + 2",
                "Contar cuántas cifras pares tiene",
                "Quedarnos solo con el 2 final"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 12 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 2"
            },
            {
              "pregunta": "Calcula: 1 + 2 =",
              "opciones": [
                "3",
                "4",
                "1",
                "6"
              ],
              "correcta": 0,
              "ayuda": "Suma 1 + 2.",
              "resultado": "1 + 2 = 3"
            },
            {
              "pregunta": "¿La cifra 3 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 3 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 3 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿39 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (3) es múltiplo de 3, 39 también es múltiplo de 3.",
              "resultado": "39 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 18,
          "numero": 9900,
          "cifras": 4,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 9900 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 9900 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene el número"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 9900: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 9900, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 9 × 9 × 0 × 0",
                "Sumar 9 + 9 + 0 + 0",
                "Restar las cifras entre sí",
                "Fijarnos solo en la primera cifra (9)"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 9900 y súmalas entre sí.",
              "resultado": "Suma planteada: 9 + 9 + 0 + 0"
            },
            {
              "pregunta": "Calcula: 9 + 9 + 0 + 0 =",
              "opciones": [
                "20",
                "16",
                "18",
                "21"
              ],
              "correcta": 2,
              "ayuda": "Hazlo por partes: 9 + 9 = 18, y 18 + 0 = 18, y 18 + 0 = 18.",
              "resultado": "9 + 9 + 0 + 0 = 18"
            },
            {
              "pregunta": "Para que 9900 sea múltiplo de 3, ¿el número calculado (18) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 18 es múltiplo de 3, entonces 9900 también lo será. Como 18 tiene dos cifras, volvemos a aplicar el mismo proceso con 18.",
              "resultado": "Comprobamos si 18 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 18 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número",
                "Comprobar si termina en 3"
              ],
              "correcta": 1,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 18.",
              "resultado": "Criterio elegido para 18: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 18, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 8 final",
                "Multiplicar 1 × 8",
                "Contar cuántas cifras pares tiene",
                "Sumar 1 + 8"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 18 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 8"
            },
            {
              "pregunta": "Calcula: 1 + 8 =",
              "opciones": [
                "9",
                "10",
                "12",
                "7"
              ],
              "correcta": 0,
              "ayuda": "Suma 1 + 8.",
              "resultado": "1 + 8 = 9"
            },
            {
              "pregunta": "¿La cifra 9 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 9 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 9 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿9900 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (9) es múltiplo de 3, 9900 también es múltiplo de 3.",
              "resultado": "9900 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 19,
          "numero": 75,
          "cifras": 2,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 75 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 75 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3",
                "Ver si empieza por 3, 6 o 9"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 75: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 75, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 7 + 5",
                "Multiplicar 7 × 5",
                "Fijarnos solo en la primera cifra (7)",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 75 y súmalas entre sí.",
              "resultado": "Suma planteada: 7 + 5"
            },
            {
              "pregunta": "Calcula: 7 + 5 =",
              "opciones": [
                "12",
                "11",
                "13",
                "10"
              ],
              "correcta": 0,
              "ayuda": "Suma 7 + 5.",
              "resultado": "7 + 5 = 12"
            },
            {
              "pregunta": "Para que 75 sea múltiplo de 3, ¿el número calculado (12) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 12 es múltiplo de 3, entonces 75 también lo será. Como 12 tiene dos cifras, volvemos a aplicar el mismo proceso con 12.",
              "resultado": "Comprobamos si 12 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 12 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Comprobar si termina en 3",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 12.",
              "resultado": "Criterio elegido para 12: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 12, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Multiplicar 1 × 2",
                "Fijarnos solo en la primera cifra (1)",
                "Sumar 1 + 2"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 12 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 2"
            },
            {
              "pregunta": "Calcula: 1 + 2 =",
              "opciones": [
                "1",
                "2",
                "3",
                "0"
              ],
              "correcta": 2,
              "ayuda": "Suma 1 + 2.",
              "resultado": "1 + 2 = 3"
            },
            {
              "pregunta": "¿La cifra 3 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 3 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 3 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿75 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (3) es múltiplo de 3, 75 también es múltiplo de 3.",
              "resultado": "75 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 20,
          "numero": 4,
          "cifras": 1,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 4 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 4 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Mirar si es un número impar",
                "Comprobar si termina en 3",
                "Contar cuántas cifras tiene el número"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 4: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "¿El número 4 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 4 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "El número 4 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿4 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como 4 no está en la tabla del 3, 4 no es múltiplo de 3.",
              "resultado": "4 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 21,
          "numero": 4335,
          "cifras": 4,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 4335 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 4335 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Comprobar si termina en 3",
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 4335: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 4335, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (4)",
                "Contar cuántas cifras pares tiene",
                "Sumar 4 + 3 + 3 + 5",
                "Quedarnos solo con el 5 final"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 4335 y súmalas entre sí.",
              "resultado": "Suma planteada: 4 + 3 + 3 + 5"
            },
            {
              "pregunta": "Calcula: 4 + 3 + 3 + 5 =",
              "opciones": [
                "16",
                "13",
                "17",
                "15"
              ],
              "correcta": 3,
              "ayuda": "Hazlo por partes: 4 + 3 = 7, y 7 + 3 = 10, y 10 + 5 = 15.",
              "resultado": "4 + 3 + 3 + 5 = 15"
            },
            {
              "pregunta": "Para que 4335 sea múltiplo de 3, ¿el número calculado (15) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 15 es múltiplo de 3, entonces 4335 también lo será. Como 15 tiene dos cifras, volvemos a aplicar el mismo proceso con 15.",
              "resultado": "Comprobamos si 15 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 15 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Fijarse en la última cifra",
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 15.",
              "resultado": "Criterio elegido para 15: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 15, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 1 + 5",
                "Quedarnos solo con el 5 final",
                "Multiplicar 1 × 5",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 15 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 5"
            },
            {
              "pregunta": "Calcula: 1 + 5 =",
              "opciones": [
                "4",
                "5",
                "7",
                "6"
              ],
              "correcta": 3,
              "ayuda": "Suma 1 + 5.",
              "resultado": "1 + 5 = 6"
            },
            {
              "pregunta": "¿La cifra 6 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 6 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 6 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿4335 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (6) es múltiplo de 3, 4335 también es múltiplo de 3.",
              "resultado": "4335 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 22,
          "numero": 6,
          "cifras": 1,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 6 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 6 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Restar la primera cifra a la última",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 6: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "¿El número 6 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 6 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, por tanto es múltiplo de 3.",
              "resultado": "El número 6 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿6 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como 6 está en la tabla del 3, 6 sí es múltiplo de 3.",
              "resultado": "6 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 23,
          "numero": 22,
          "cifras": 2,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 22 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 22 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Comprobar si termina en 3",
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 22: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 22, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (2)",
                "Quedarnos solo con el 2 final",
                "Restar las cifras entre sí",
                "Sumar 2 + 2"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 22 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 2"
            },
            {
              "pregunta": "Calcula: 2 + 2 =",
              "opciones": [
                "5",
                "4",
                "7",
                "2"
              ],
              "correcta": 1,
              "ayuda": "Suma 2 + 2.",
              "resultado": "2 + 2 = 4"
            },
            {
              "pregunta": "¿La cifra 4 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 4 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 4 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿22 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (4) no es múltiplo de 3, 22 tampoco es múltiplo de 3.",
              "resultado": "22 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 24,
          "numero": 1152,
          "cifras": 4,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 1152 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 1152 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Ver si empieza por 3, 6 o 9",
                "Comprobar si termina en 3"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 1152: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 1152, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Fijarnos solo en la primera cifra (1)",
                "Sumar 1 + 1 + 5 + 2",
                "Multiplicar 1 × 1 × 5 × 2"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 1152 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 1 + 5 + 2"
            },
            {
              "pregunta": "Calcula: 1 + 1 + 5 + 2 =",
              "opciones": [
                "9",
                "8",
                "10",
                "7"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 1 + 1 = 2, y 2 + 5 = 7, y 7 + 2 = 9.",
              "resultado": "1 + 1 + 5 + 2 = 9"
            },
            {
              "pregunta": "¿La cifra 9 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 9 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 9 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿1152 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (9) es múltiplo de 3, 1152 también es múltiplo de 3.",
              "resultado": "1152 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 25,
          "numero": 57739,
          "cifras": 5,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 57739 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 57739 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas cifras tiene el número",
                "Fijarse en la última cifra",
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 57739: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 57739, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 5 + 7 + 7 + 3 + 9",
                "Quedarnos solo con el 9 final",
                "Contar cuántas cifras pares tiene",
                "Restar las cifras entre sí"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 57739 y súmalas entre sí.",
              "resultado": "Suma planteada: 5 + 7 + 7 + 3 + 9"
            },
            {
              "pregunta": "Calcula: 5 + 7 + 7 + 3 + 9 =",
              "opciones": [
                "34",
                "28",
                "31",
                "33"
              ],
              "correcta": 2,
              "ayuda": "Hazlo por partes: 5 + 7 = 12, y 12 + 7 = 19, y 19 + 3 = 22, y 22 + 9 = 31.",
              "resultado": "5 + 7 + 7 + 3 + 9 = 31"
            },
            {
              "pregunta": "Para que 57739 sea múltiplo de 3, ¿el número calculado (31) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 31 es múltiplo de 3, entonces 57739 también lo será. Como 31 tiene dos cifras, volvemos a aplicar el mismo proceso con 31.",
              "resultado": "Comprobamos si 31 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 31 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número",
                "Restar la primera cifra a la última",
                "Ver si empieza por 3, 6 o 9"
              ],
              "correcta": 0,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 31.",
              "resultado": "Criterio elegido para 31: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 31, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Quedarnos solo con el 1 final",
                "Sumar 3 + 1",
                "Fijarnos solo en la primera cifra (3)"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 31 y súmalas entre sí.",
              "resultado": "Suma planteada: 3 + 1"
            },
            {
              "pregunta": "Calcula: 3 + 1 =",
              "opciones": [
                "1",
                "2",
                "5",
                "4"
              ],
              "correcta": 3,
              "ayuda": "Suma 3 + 1.",
              "resultado": "3 + 1 = 4"
            },
            {
              "pregunta": "¿La cifra 4 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 4 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 4 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿57739 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (4) no es múltiplo de 3, 57739 tampoco es múltiplo de 3.",
              "resultado": "57739 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 26,
          "numero": 97153,
          "cifras": 5,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 97153 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 97153 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Restar la primera cifra a la última",
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 97153: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 97153, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 9 × 7 × 1 × 5 × 3",
                "Sumar 9 + 7 + 1 + 5 + 3",
                "Fijarnos solo en la primera cifra (9)",
                "Quedarnos solo con el 3 final"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 97153 y súmalas entre sí.",
              "resultado": "Suma planteada: 9 + 7 + 1 + 5 + 3"
            },
            {
              "pregunta": "Calcula: 9 + 7 + 1 + 5 + 3 =",
              "opciones": [
                "25",
                "27",
                "23",
                "26"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 9 + 7 = 16, y 16 + 1 = 17, y 17 + 5 = 22, y 22 + 3 = 25.",
              "resultado": "9 + 7 + 1 + 5 + 3 = 25"
            },
            {
              "pregunta": "Para que 97153 sea múltiplo de 3, ¿el número calculado (25) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 25 es múltiplo de 3, entonces 97153 también lo será. Como 25 tiene dos cifras, volvemos a aplicar el mismo proceso con 25.",
              "resultado": "Comprobamos si 25 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 25 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número",
                "Restar la primera cifra a la última",
                "Mirar si es un número impar"
              ],
              "correcta": 0,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 25.",
              "resultado": "Criterio elegido para 25: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 25, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 5 final",
                "Restar las cifras entre sí",
                "Fijarnos solo en la primera cifra (2)",
                "Sumar 2 + 5"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 25 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 5"
            },
            {
              "pregunta": "Calcula: 2 + 5 =",
              "opciones": [
                "5",
                "4",
                "6",
                "7"
              ],
              "correcta": 3,
              "ayuda": "Suma 2 + 5.",
              "resultado": "2 + 5 = 7"
            },
            {
              "pregunta": "¿La cifra 7 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 7 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 7 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿97153 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (7) no es múltiplo de 3, 97153 tampoco es múltiplo de 3.",
              "resultado": "97153 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 27,
          "numero": 63,
          "cifras": 2,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 63 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 63 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Mirar si es un número impar",
                "Restar la primera cifra a la última"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 63: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 63, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (6)",
                "Restar las cifras entre sí",
                "Sumar 6 + 3",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 63 y súmalas entre sí.",
              "resultado": "Suma planteada: 6 + 3"
            },
            {
              "pregunta": "Calcula: 6 + 3 =",
              "opciones": [
                "12",
                "11",
                "7",
                "9"
              ],
              "correcta": 3,
              "ayuda": "Suma 6 + 3.",
              "resultado": "6 + 3 = 9"
            },
            {
              "pregunta": "¿La cifra 9 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 9 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 9 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿63 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (9) es múltiplo de 3, 63 también es múltiplo de 3.",
              "resultado": "63 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 28,
          "numero": 884,
          "cifras": 3,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 884 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 884 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Mirar si es un número impar",
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 884: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 884, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 4 final",
                "Sumar 8 + 8 + 4",
                "Fijarnos solo en la primera cifra (8)",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 884 y súmalas entre sí.",
              "resultado": "Suma planteada: 8 + 8 + 4"
            },
            {
              "pregunta": "Calcula: 8 + 8 + 4 =",
              "opciones": [
                "19",
                "20",
                "21",
                "17"
              ],
              "correcta": 1,
              "ayuda": "Hazlo por partes: 8 + 8 = 16, y 16 + 4 = 20.",
              "resultado": "8 + 8 + 4 = 20"
            },
            {
              "pregunta": "Para que 884 sea múltiplo de 3, ¿el número calculado (20) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 20 es múltiplo de 3, entonces 884 también lo será. Como 20 tiene dos cifras, volvemos a aplicar el mismo proceso con 20.",
              "resultado": "Comprobamos si 20 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 20 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número",
                "Mirar si es un número impar",
                "Ver si empieza por 3, 6 o 9"
              ],
              "correcta": 0,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 20.",
              "resultado": "Criterio elegido para 20: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 20, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 2 × 0",
                "Contar cuántas cifras pares tiene",
                "Quedarnos solo con el 0 final",
                "Sumar 2 + 0"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 20 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 0"
            },
            {
              "pregunta": "Calcula: 2 + 0 =",
              "opciones": [
                "1",
                "5",
                "2",
                "0"
              ],
              "correcta": 2,
              "ayuda": "Suma 2 + 0.",
              "resultado": "2 + 0 = 2"
            },
            {
              "pregunta": "¿La cifra 2 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 2 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 2 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿884 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (2) no es múltiplo de 3, 884 tampoco es múltiplo de 3.",
              "resultado": "884 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 29,
          "numero": 3,
          "cifras": 1,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 3 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 3 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Mirar si es un número impar",
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 3: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "¿El número 3 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 3 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, por tanto es múltiplo de 3.",
              "resultado": "El número 3 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿3 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como 3 está en la tabla del 3, 3 sí es múltiplo de 3.",
              "resultado": "3 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 30,
          "numero": 86019,
          "cifras": 5,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 86019 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 86019 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3",
                "Fijarse en la última cifra",
                "Mirar si es un número impar"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 86019: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 86019, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 8 × 6 × 0 × 1 × 9",
                "Restar las cifras entre sí",
                "Sumar 8 + 6 + 0 + 1 + 9",
                "Quedarnos solo con el 9 final"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 86019 y súmalas entre sí.",
              "resultado": "Suma planteada: 8 + 6 + 0 + 1 + 9"
            },
            {
              "pregunta": "Calcula: 8 + 6 + 0 + 1 + 9 =",
              "opciones": [
                "21",
                "22",
                "24",
                "25"
              ],
              "correcta": 2,
              "ayuda": "Hazlo por partes: 8 + 6 = 14, y 14 + 0 = 14, y 14 + 1 = 15, y 15 + 9 = 24.",
              "resultado": "8 + 6 + 0 + 1 + 9 = 24"
            },
            {
              "pregunta": "Para que 86019 sea múltiplo de 3, ¿el número calculado (24) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 24 es múltiplo de 3, entonces 86019 también lo será. Como 24 tiene dos cifras, volvemos a aplicar el mismo proceso con 24.",
              "resultado": "Comprobamos si 24 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 24 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Mirar si es un número impar",
                "Restar la primera cifra a la última"
              ],
              "correcta": 1,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 24.",
              "resultado": "Criterio elegido para 24: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 24, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Fijarnos solo en la primera cifra (2)",
                "Contar cuántas cifras pares tiene",
                "Sumar 2 + 4"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 24 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 4"
            },
            {
              "pregunta": "Calcula: 2 + 4 =",
              "opciones": [
                "8",
                "9",
                "3",
                "6"
              ],
              "correcta": 3,
              "ayuda": "Suma 2 + 4.",
              "resultado": "2 + 4 = 6"
            },
            {
              "pregunta": "¿La cifra 6 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 6 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 6 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿86019 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (6) es múltiplo de 3, 86019 también es múltiplo de 3.",
              "resultado": "86019 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 31,
          "numero": 80,
          "cifras": 2,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 80 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 80 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Restar la primera cifra a la última",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 80: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 80, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 8 × 0",
                "Sumar 8 + 0",
                "Fijarnos solo en la primera cifra (8)",
                "Restar las cifras entre sí"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 80 y súmalas entre sí.",
              "resultado": "Suma planteada: 8 + 0"
            },
            {
              "pregunta": "Calcula: 8 + 0 =",
              "opciones": [
                "11",
                "8",
                "5",
                "6"
              ],
              "correcta": 1,
              "ayuda": "Suma 8 + 0.",
              "resultado": "8 + 0 = 8"
            },
            {
              "pregunta": "¿La cifra 8 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 8 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 8 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿80 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (8) no es múltiplo de 3, 80 tampoco es múltiplo de 3.",
              "resultado": "80 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 32,
          "numero": 5905,
          "cifras": 4,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 5905 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 5905 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Ver si empieza por 3, 6 o 9",
                "Mirar si es un número impar",
                "Contar cuántas cifras tiene el número"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 5905: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 5905, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Sumar 5 + 9 + 0 + 5",
                "Fijarnos solo en la primera cifra (5)",
                "Restar las cifras entre sí"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 5905 y súmalas entre sí.",
              "resultado": "Suma planteada: 5 + 9 + 0 + 5"
            },
            {
              "pregunta": "Calcula: 5 + 9 + 0 + 5 =",
              "opciones": [
                "21",
                "17",
                "19",
                "22"
              ],
              "correcta": 2,
              "ayuda": "Hazlo por partes: 5 + 9 = 14, y 14 + 0 = 14, y 14 + 5 = 19.",
              "resultado": "5 + 9 + 0 + 5 = 19"
            },
            {
              "pregunta": "Para que 5905 sea múltiplo de 3, ¿el número calculado (19) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 19 es múltiplo de 3, entonces 5905 también lo será. Como 19 tiene dos cifras, volvemos a aplicar el mismo proceso con 19.",
              "resultado": "Comprobamos si 19 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 19 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número"
              ],
              "correcta": 2,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 19.",
              "resultado": "Criterio elegido para 19: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 19, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 1 + 9",
                "Multiplicar 1 × 9",
                "Restar las cifras entre sí",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 19 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 9"
            },
            {
              "pregunta": "Calcula: 1 + 9 =",
              "opciones": [
                "7",
                "11",
                "9",
                "10"
              ],
              "correcta": 3,
              "ayuda": "Suma 1 + 9.",
              "resultado": "1 + 9 = 10"
            },
            {
              "pregunta": "Para que 19 sea múltiplo de 3, ¿el número calculado (10) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 10 es múltiplo de 3, entonces 19 también lo será. Como 10 tiene dos cifras, volvemos a aplicar el mismo proceso con 10.",
              "resultado": "Comprobamos si 10 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 10 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Ver si empieza por 3, 6 o 9",
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 10.",
              "resultado": "Criterio elegido para 10: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 10, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 1 × 0",
                "Sumar 1 + 0",
                "Quedarnos solo con el 0 final",
                "Fijarnos solo en la primera cifra (1)"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 10 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 0"
            },
            {
              "pregunta": "Calcula: 1 + 0 =",
              "opciones": [
                "1",
                "3",
                "2",
                "4"
              ],
              "correcta": 0,
              "ayuda": "Suma 1 + 0.",
              "resultado": "1 + 0 = 1"
            },
            {
              "pregunta": "¿La cifra 1 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 1 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 1 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿5905 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (1) no es múltiplo de 3, 5905 tampoco es múltiplo de 3.",
              "resultado": "5905 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 33,
          "numero": 1,
          "cifras": 1,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 1 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 1 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Mirar si es un número impar"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 1: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "¿El número 1 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 1 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "El número 1 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿1 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como 1 no está en la tabla del 3, 1 no es múltiplo de 3.",
              "resultado": "1 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 34,
          "numero": 67,
          "cifras": 2,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 67 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 67 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Mirar si es un número impar",
                "Contar cuántas cifras tiene el número"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 67: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 67, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (6)",
                "Restar las cifras entre sí",
                "Sumar 6 + 7",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 67 y súmalas entre sí.",
              "resultado": "Suma planteada: 6 + 7"
            },
            {
              "pregunta": "Calcula: 6 + 7 =",
              "opciones": [
                "13",
                "14",
                "16",
                "10"
              ],
              "correcta": 0,
              "ayuda": "Suma 6 + 7.",
              "resultado": "6 + 7 = 13"
            },
            {
              "pregunta": "Para que 67 sea múltiplo de 3, ¿el número calculado (13) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 13 es múltiplo de 3, entonces 67 también lo será. Como 13 tiene dos cifras, volvemos a aplicar el mismo proceso con 13.",
              "resultado": "Comprobamos si 13 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 13 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra",
                "Mirar si es un número impar"
              ],
              "correcta": 1,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 13.",
              "resultado": "Criterio elegido para 13: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 13, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 1 + 3",
                "Multiplicar 1 × 3",
                "Fijarnos solo en la primera cifra (1)",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 13 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 3"
            },
            {
              "pregunta": "Calcula: 1 + 3 =",
              "opciones": [
                "5",
                "4",
                "1",
                "2"
              ],
              "correcta": 1,
              "ayuda": "Suma 1 + 3.",
              "resultado": "1 + 3 = 4"
            },
            {
              "pregunta": "¿La cifra 4 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 4 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 4 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿67 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (4) no es múltiplo de 3, 67 tampoco es múltiplo de 3.",
              "resultado": "67 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 35,
          "numero": 1128,
          "cifras": 4,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 1128 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 1128 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Ver si empieza por 3, 6 o 9",
                "Fijarse en la última cifra",
                "Mirar si es un número impar"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 1128: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 1128, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 8 final",
                "Sumar 1 + 1 + 2 + 8",
                "Contar cuántas cifras pares tiene",
                "Fijarnos solo en la primera cifra (1)"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 1128 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 1 + 2 + 8"
            },
            {
              "pregunta": "Calcula: 1 + 1 + 2 + 8 =",
              "opciones": [
                "13",
                "12",
                "10",
                "11"
              ],
              "correcta": 1,
              "ayuda": "Hazlo por partes: 1 + 1 = 2, y 2 + 2 = 4, y 4 + 8 = 12.",
              "resultado": "1 + 1 + 2 + 8 = 12"
            },
            {
              "pregunta": "Para que 1128 sea múltiplo de 3, ¿el número calculado (12) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 12 es múltiplo de 3, entonces 1128 también lo será. Como 12 tiene dos cifras, volvemos a aplicar el mismo proceso con 12.",
              "resultado": "Comprobamos si 12 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 12 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Mirar si es un número impar",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 12.",
              "resultado": "Criterio elegido para 12: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 12, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 1 + 2",
                "Fijarnos solo en la primera cifra (1)",
                "Contar cuántas cifras pares tiene",
                "Multiplicar 1 × 2"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 12 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 2"
            },
            {
              "pregunta": "Calcula: 1 + 2 =",
              "opciones": [
                "4",
                "6",
                "3",
                "1"
              ],
              "correcta": 2,
              "ayuda": "Suma 1 + 2.",
              "resultado": "1 + 2 = 3"
            },
            {
              "pregunta": "¿La cifra 3 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 3 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 3 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿1128 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (3) es múltiplo de 3, 1128 también es múltiplo de 3.",
              "resultado": "1128 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 36,
          "numero": 721,
          "cifras": 3,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 721 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 721 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Ver si empieza por 3, 6 o 9",
                "Restar la primera cifra a la última"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 721: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 721, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 7 + 2 + 1",
                "Quedarnos solo con el 1 final",
                "Restar las cifras entre sí",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 721 y súmalas entre sí.",
              "resultado": "Suma planteada: 7 + 2 + 1"
            },
            {
              "pregunta": "Calcula: 7 + 2 + 1 =",
              "opciones": [
                "12",
                "11",
                "10",
                "8"
              ],
              "correcta": 2,
              "ayuda": "Hazlo por partes: 7 + 2 = 9, y 9 + 1 = 10.",
              "resultado": "7 + 2 + 1 = 10"
            },
            {
              "pregunta": "Para que 721 sea múltiplo de 3, ¿el número calculado (10) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 10 es múltiplo de 3, entonces 721 también lo será. Como 10 tiene dos cifras, volvemos a aplicar el mismo proceso con 10.",
              "resultado": "Comprobamos si 10 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 10 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Restar la primera cifra a la última",
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 10.",
              "resultado": "Criterio elegido para 10: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 10, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Fijarnos solo en la primera cifra (1)",
                "Contar cuántas cifras pares tiene",
                "Sumar 1 + 0"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 10 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 0"
            },
            {
              "pregunta": "Calcula: 1 + 0 =",
              "opciones": [
                "4",
                "3",
                "1",
                "2"
              ],
              "correcta": 2,
              "ayuda": "Suma 1 + 0.",
              "resultado": "1 + 0 = 1"
            },
            {
              "pregunta": "¿La cifra 1 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 1 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 1 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿721 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (1) no es múltiplo de 3, 721 tampoco es múltiplo de 3.",
              "resultado": "721 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 37,
          "numero": 85,
          "cifras": 2,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 85 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 85 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3",
                "Fijarse en la última cifra"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 85: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 85, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 8 + 5",
                "Contar cuántas cifras pares tiene",
                "Quedarnos solo con el 5 final",
                "Fijarnos solo en la primera cifra (8)"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 85 y súmalas entre sí.",
              "resultado": "Suma planteada: 8 + 5"
            },
            {
              "pregunta": "Calcula: 8 + 5 =",
              "opciones": [
                "13",
                "15",
                "16",
                "12"
              ],
              "correcta": 0,
              "ayuda": "Suma 8 + 5.",
              "resultado": "8 + 5 = 13"
            },
            {
              "pregunta": "Para que 85 sea múltiplo de 3, ¿el número calculado (13) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 13 es múltiplo de 3, entonces 85 también lo será. Como 13 tiene dos cifras, volvemos a aplicar el mismo proceso con 13.",
              "resultado": "Comprobamos si 13 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 13 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene el número"
              ],
              "correcta": 1,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 13.",
              "resultado": "Criterio elegido para 13: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 13, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 1 × 3",
                "Contar cuántas cifras pares tiene",
                "Sumar 1 + 3",
                "Quedarnos solo con el 3 final"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 13 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 3"
            },
            {
              "pregunta": "Calcula: 1 + 3 =",
              "opciones": [
                "2",
                "6",
                "4",
                "7"
              ],
              "correcta": 2,
              "ayuda": "Suma 1 + 3.",
              "resultado": "1 + 3 = 4"
            },
            {
              "pregunta": "¿La cifra 4 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 4 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 4 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿85 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (4) no es múltiplo de 3, 85 tampoco es múltiplo de 3.",
              "resultado": "85 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 38,
          "numero": 38010,
          "cifras": 5,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 38010 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 38010 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Comprobar si termina en 3",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 38010: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 38010, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (3)",
                "Multiplicar 3 × 8 × 0 × 1 × 0",
                "Restar las cifras entre sí",
                "Sumar 3 + 8 + 0 + 1 + 0"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 38010 y súmalas entre sí.",
              "resultado": "Suma planteada: 3 + 8 + 0 + 1 + 0"
            },
            {
              "pregunta": "Calcula: 3 + 8 + 0 + 1 + 0 =",
              "opciones": [
                "9",
                "15",
                "13",
                "12"
              ],
              "correcta": 3,
              "ayuda": "Hazlo por partes: 3 + 8 = 11, y 11 + 0 = 11, y 11 + 1 = 12, y 12 + 0 = 12.",
              "resultado": "3 + 8 + 0 + 1 + 0 = 12"
            },
            {
              "pregunta": "Para que 38010 sea múltiplo de 3, ¿el número calculado (12) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 12 es múltiplo de 3, entonces 38010 también lo será. Como 12 tiene dos cifras, volvemos a aplicar el mismo proceso con 12.",
              "resultado": "Comprobamos si 12 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 12 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Restar la primera cifra a la última",
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 12.",
              "resultado": "Criterio elegido para 12: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 12, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 2 final",
                "Sumar 1 + 2",
                "Fijarnos solo en la primera cifra (1)",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 12 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 2"
            },
            {
              "pregunta": "Calcula: 1 + 2 =",
              "opciones": [
                "2",
                "5",
                "3",
                "0"
              ],
              "correcta": 2,
              "ayuda": "Suma 1 + 2.",
              "resultado": "1 + 2 = 3"
            },
            {
              "pregunta": "¿La cifra 3 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 3 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 3 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿38010 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (3) es múltiplo de 3, 38010 también es múltiplo de 3.",
              "resultado": "38010 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 39,
          "numero": 18,
          "cifras": 2,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 18 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 18 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Restar la primera cifra a la última",
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 18: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 18, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 1 + 8",
                "Restar las cifras entre sí",
                "Contar cuántas cifras pares tiene",
                "Quedarnos solo con el 8 final"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 18 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 8"
            },
            {
              "pregunta": "Calcula: 1 + 8 =",
              "opciones": [
                "6",
                "9",
                "10",
                "11"
              ],
              "correcta": 1,
              "ayuda": "Suma 1 + 8.",
              "resultado": "1 + 8 = 9"
            },
            {
              "pregunta": "¿La cifra 9 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 9 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 9 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿18 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (9) es múltiplo de 3, 18 también es múltiplo de 3.",
              "resultado": "18 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 40,
          "numero": 10221,
          "cifras": 5,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 10221 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 10221 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última",
                "Contar cuántas cifras tiene el número"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 10221: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 10221, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 1 + 0 + 2 + 2 + 1",
                "Fijarnos solo en la primera cifra (1)",
                "Quedarnos solo con el 1 final",
                "Multiplicar 1 × 0 × 2 × 2 × 1"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 10221 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 0 + 2 + 2 + 1"
            },
            {
              "pregunta": "Calcula: 1 + 0 + 2 + 2 + 1 =",
              "opciones": [
                "5",
                "7",
                "6",
                "3"
              ],
              "correcta": 2,
              "ayuda": "Hazlo por partes: 1 + 0 = 1, y 1 + 2 = 3, y 3 + 2 = 5, y 5 + 1 = 6.",
              "resultado": "1 + 0 + 2 + 2 + 1 = 6"
            },
            {
              "pregunta": "¿La cifra 6 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 6 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 6 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿10221 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (6) es múltiplo de 3, 10221 también es múltiplo de 3.",
              "resultado": "10221 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 41,
          "numero": 62743,
          "cifras": 5,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 62743 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 62743 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Comprobar si termina en 3",
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 62743: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 62743, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 6 × 2 × 7 × 4 × 3",
                "Sumar 6 + 2 + 7 + 4 + 3",
                "Restar las cifras entre sí",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 62743 y súmalas entre sí.",
              "resultado": "Suma planteada: 6 + 2 + 7 + 4 + 3"
            },
            {
              "pregunta": "Calcula: 6 + 2 + 7 + 4 + 3 =",
              "opciones": [
                "20",
                "24",
                "22",
                "21"
              ],
              "correcta": 2,
              "ayuda": "Hazlo por partes: 6 + 2 = 8, y 8 + 7 = 15, y 15 + 4 = 19, y 19 + 3 = 22.",
              "resultado": "6 + 2 + 7 + 4 + 3 = 22"
            },
            {
              "pregunta": "Para que 62743 sea múltiplo de 3, ¿el número calculado (22) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 22 es múltiplo de 3, entonces 62743 también lo será. Como 22 tiene dos cifras, volvemos a aplicar el mismo proceso con 22.",
              "resultado": "Comprobamos si 22 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 22 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número",
                "Restar la primera cifra a la última"
              ],
              "correcta": 1,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 22.",
              "resultado": "Criterio elegido para 22: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 22, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Fijarnos solo en la primera cifra (2)",
                "Sumar 2 + 2",
                "Multiplicar 2 × 2"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 22 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 2"
            },
            {
              "pregunta": "Calcula: 2 + 2 =",
              "opciones": [
                "1",
                "7",
                "4",
                "3"
              ],
              "correcta": 2,
              "ayuda": "Suma 2 + 2.",
              "resultado": "2 + 2 = 4"
            },
            {
              "pregunta": "¿La cifra 4 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 4 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 4 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿62743 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (4) no es múltiplo de 3, 62743 tampoco es múltiplo de 3.",
              "resultado": "62743 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 42,
          "numero": 68,
          "cifras": 2,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 68 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 68 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Contar cuántas cifras tiene el número",
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 68: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 68, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 6 + 8",
                "Fijarnos solo en la primera cifra (6)",
                "Restar las cifras entre sí",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 68 y súmalas entre sí.",
              "resultado": "Suma planteada: 6 + 8"
            },
            {
              "pregunta": "Calcula: 6 + 8 =",
              "opciones": [
                "13",
                "14",
                "15",
                "12"
              ],
              "correcta": 1,
              "ayuda": "Suma 6 + 8.",
              "resultado": "6 + 8 = 14"
            },
            {
              "pregunta": "Para que 68 sea múltiplo de 3, ¿el número calculado (14) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 14 es múltiplo de 3, entonces 68 también lo será. Como 14 tiene dos cifras, volvemos a aplicar el mismo proceso con 14.",
              "resultado": "Comprobamos si 14 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 14 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Contar cuántas cifras tiene el número",
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 14.",
              "resultado": "Criterio elegido para 14: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 14, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 1 × 4",
                "Contar cuántas cifras pares tiene",
                "Sumar 1 + 4",
                "Restar las cifras entre sí"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 14 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 4"
            },
            {
              "pregunta": "Calcula: 1 + 4 =",
              "opciones": [
                "6",
                "2",
                "5",
                "7"
              ],
              "correcta": 2,
              "ayuda": "Suma 1 + 4.",
              "resultado": "1 + 4 = 5"
            },
            {
              "pregunta": "¿La cifra 5 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 5 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 5 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿68 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (5) no es múltiplo de 3, 68 tampoco es múltiplo de 3.",
              "resultado": "68 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 43,
          "numero": 7,
          "cifras": 1,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 7 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 7 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Ver si empieza por 3, 6 o 9",
                "Fijarse en la última cifra"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 7: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "¿El número 7 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 7 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "El número 7 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿7 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como 7 no está en la tabla del 3, 7 no es múltiplo de 3.",
              "resultado": "7 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 44,
          "numero": 5669,
          "cifras": 4,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 5669 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 5669 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última",
                "Comprobar si termina en 3",
                "Fijarse en la última cifra"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 5669: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 5669, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 5 + 6 + 6 + 9",
                "Contar cuántas cifras pares tiene",
                "Quedarnos solo con el 9 final",
                "Multiplicar 5 × 6 × 6 × 9"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 5669 y súmalas entre sí.",
              "resultado": "Suma planteada: 5 + 6 + 6 + 9"
            },
            {
              "pregunta": "Calcula: 5 + 6 + 6 + 9 =",
              "opciones": [
                "29",
                "26",
                "24",
                "25"
              ],
              "correcta": 1,
              "ayuda": "Hazlo por partes: 5 + 6 = 11, y 11 + 6 = 17, y 17 + 9 = 26.",
              "resultado": "5 + 6 + 6 + 9 = 26"
            },
            {
              "pregunta": "Para que 5669 sea múltiplo de 3, ¿el número calculado (26) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 26 es múltiplo de 3, entonces 5669 también lo será. Como 26 tiene dos cifras, volvemos a aplicar el mismo proceso con 26.",
              "resultado": "Comprobamos si 26 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 26 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Comprobar si termina en 3",
                "Restar la primera cifra a la última",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 26.",
              "resultado": "Criterio elegido para 26: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 26, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 2 + 6",
                "Restar las cifras entre sí",
                "Quedarnos solo con el 6 final",
                "Fijarnos solo en la primera cifra (2)"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 26 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 6"
            },
            {
              "pregunta": "Calcula: 2 + 6 =",
              "opciones": [
                "8",
                "6",
                "10",
                "9"
              ],
              "correcta": 0,
              "ayuda": "Suma 2 + 6.",
              "resultado": "2 + 6 = 8"
            },
            {
              "pregunta": "¿La cifra 8 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 8 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 8 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿5669 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (8) no es múltiplo de 3, 5669 tampoco es múltiplo de 3.",
              "resultado": "5669 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 45,
          "numero": 49446,
          "cifras": 5,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 49446 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 49446 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 49446: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 49446, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 4 × 9 × 4 × 4 × 6",
                "Sumar 4 + 9 + 4 + 4 + 6",
                "Quedarnos solo con el 6 final",
                "Fijarnos solo en la primera cifra (4)"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 49446 y súmalas entre sí.",
              "resultado": "Suma planteada: 4 + 9 + 4 + 4 + 6"
            },
            {
              "pregunta": "Calcula: 4 + 9 + 4 + 4 + 6 =",
              "opciones": [
                "26",
                "28",
                "27",
                "25"
              ],
              "correcta": 2,
              "ayuda": "Hazlo por partes: 4 + 9 = 13, y 13 + 4 = 17, y 17 + 4 = 21, y 21 + 6 = 27.",
              "resultado": "4 + 9 + 4 + 4 + 6 = 27"
            },
            {
              "pregunta": "Para que 49446 sea múltiplo de 3, ¿el número calculado (27) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 27 es múltiplo de 3, entonces 49446 también lo será. Como 27 tiene dos cifras, volvemos a aplicar el mismo proceso con 27.",
              "resultado": "Comprobamos si 27 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 27 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra",
                "Comprobar si termina en 3"
              ],
              "correcta": 1,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 27.",
              "resultado": "Criterio elegido para 27: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 27, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Multiplicar 2 × 7",
                "Restar las cifras entre sí",
                "Sumar 2 + 7"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 27 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 7"
            },
            {
              "pregunta": "Calcula: 2 + 7 =",
              "opciones": [
                "6",
                "9",
                "12",
                "7"
              ],
              "correcta": 1,
              "ayuda": "Suma 2 + 7.",
              "resultado": "2 + 7 = 9"
            },
            {
              "pregunta": "¿La cifra 9 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 9 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 9 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿49446 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (9) es múltiplo de 3, 49446 también es múltiplo de 3.",
              "resultado": "49446 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 46,
          "numero": 54,
          "cifras": 2,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 54 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 54 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 54: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 54, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 4 final",
                "Contar cuántas cifras pares tiene",
                "Fijarnos solo en la primera cifra (5)",
                "Sumar 5 + 4"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 54 y súmalas entre sí.",
              "resultado": "Suma planteada: 5 + 4"
            },
            {
              "pregunta": "Calcula: 5 + 4 =",
              "opciones": [
                "7",
                "9",
                "8",
                "11"
              ],
              "correcta": 1,
              "ayuda": "Suma 5 + 4.",
              "resultado": "5 + 4 = 9"
            },
            {
              "pregunta": "¿La cifra 9 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 9 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 9 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿54 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (9) es múltiplo de 3, 54 también es múltiplo de 3.",
              "resultado": "54 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 47,
          "numero": 1158,
          "cifras": 4,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 1158 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 1158 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número",
                "Ver si empieza por 3, 6 o 9"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 1158: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 1158, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 8 final",
                "Restar las cifras entre sí",
                "Multiplicar 1 × 1 × 5 × 8",
                "Sumar 1 + 1 + 5 + 8"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 1158 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 1 + 5 + 8"
            },
            {
              "pregunta": "Calcula: 1 + 1 + 5 + 8 =",
              "opciones": [
                "14",
                "15",
                "12",
                "18"
              ],
              "correcta": 1,
              "ayuda": "Hazlo por partes: 1 + 1 = 2, y 2 + 5 = 7, y 7 + 8 = 15.",
              "resultado": "1 + 1 + 5 + 8 = 15"
            },
            {
              "pregunta": "Para que 1158 sea múltiplo de 3, ¿el número calculado (15) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 15 es múltiplo de 3, entonces 1158 también lo será. Como 15 tiene dos cifras, volvemos a aplicar el mismo proceso con 15.",
              "resultado": "Comprobamos si 15 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 15 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número"
              ],
              "correcta": 2,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 15.",
              "resultado": "Criterio elegido para 15: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 15, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Contar cuántas cifras pares tiene",
                "Sumar 1 + 5",
                "Multiplicar 1 × 5"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 15 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 5"
            },
            {
              "pregunta": "Calcula: 1 + 5 =",
              "opciones": [
                "3",
                "4",
                "6",
                "9"
              ],
              "correcta": 2,
              "ayuda": "Suma 1 + 5.",
              "resultado": "1 + 5 = 6"
            },
            {
              "pregunta": "¿La cifra 6 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 6 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 6 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿1158 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (6) es múltiplo de 3, 1158 también es múltiplo de 3.",
              "resultado": "1158 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 48,
          "numero": 640,
          "cifras": 3,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 640 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 640 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Mirar si es un número impar",
                "Restar la primera cifra a la última",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 640: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 640, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Sumar 6 + 4 + 0",
                "Multiplicar 6 × 4 × 0",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 640 y súmalas entre sí.",
              "resultado": "Suma planteada: 6 + 4 + 0"
            },
            {
              "pregunta": "Calcula: 6 + 4 + 0 =",
              "opciones": [
                "10",
                "11",
                "13",
                "9"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 6 + 4 = 10, y 10 + 0 = 10.",
              "resultado": "6 + 4 + 0 = 10"
            },
            {
              "pregunta": "Para que 640 sea múltiplo de 3, ¿el número calculado (10) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 10 es múltiplo de 3, entonces 640 también lo será. Como 10 tiene dos cifras, volvemos a aplicar el mismo proceso con 10.",
              "resultado": "Comprobamos si 10 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 10 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última",
                "Comprobar si termina en 3",
                "Contar cuántas cifras tiene el número"
              ],
              "correcta": 0,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 10.",
              "resultado": "Criterio elegido para 10: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 10, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Contar cuántas cifras pares tiene",
                "Sumar 1 + 0",
                "Quedarnos solo con el 0 final"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 10 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 0"
            },
            {
              "pregunta": "Calcula: 1 + 0 =",
              "opciones": [
                "3",
                "2",
                "4",
                "1"
              ],
              "correcta": 3,
              "ayuda": "Suma 1 + 0.",
              "resultado": "1 + 0 = 1"
            },
            {
              "pregunta": "¿La cifra 1 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 1 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 1 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿640 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (1) no es múltiplo de 3, 640 tampoco es múltiplo de 3.",
              "resultado": "640 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 49,
          "numero": 662,
          "cifras": 3,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 662 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 662 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Mirar si es un número impar",
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 662: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 662, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (6)",
                "Sumar 6 + 6 + 2",
                "Quedarnos solo con el 2 final",
                "Multiplicar 6 × 6 × 2"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 662 y súmalas entre sí.",
              "resultado": "Suma planteada: 6 + 6 + 2"
            },
            {
              "pregunta": "Calcula: 6 + 6 + 2 =",
              "opciones": [
                "14",
                "12",
                "16",
                "11"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 6 + 6 = 12, y 12 + 2 = 14.",
              "resultado": "6 + 6 + 2 = 14"
            },
            {
              "pregunta": "Para que 662 sea múltiplo de 3, ¿el número calculado (14) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 14 es múltiplo de 3, entonces 662 también lo será. Como 14 tiene dos cifras, volvemos a aplicar el mismo proceso con 14.",
              "resultado": "Comprobamos si 14 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 14 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Mirar si es un número impar",
                "Ver si empieza por 3, 6 o 9",
                "Comprobar si termina en 3"
              ],
              "correcta": 0,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 14.",
              "resultado": "Criterio elegido para 14: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 14, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Sumar 1 + 4",
                "Contar cuántas cifras pares tiene",
                "Multiplicar 1 × 4"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 14 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 4"
            },
            {
              "pregunta": "Calcula: 1 + 4 =",
              "opciones": [
                "8",
                "3",
                "4",
                "5"
              ],
              "correcta": 3,
              "ayuda": "Suma 1 + 4.",
              "resultado": "1 + 4 = 5"
            },
            {
              "pregunta": "¿La cifra 5 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 5 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 5 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿662 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (5) no es múltiplo de 3, 662 tampoco es múltiplo de 3.",
              "resultado": "662 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 50,
          "numero": 187,
          "cifras": 3,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 187 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 187 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 187: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 187, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Contar cuántas cifras pares tiene",
                "Sumar 1 + 8 + 7",
                "Multiplicar 1 × 8 × 7"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 187 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 8 + 7"
            },
            {
              "pregunta": "Calcula: 1 + 8 + 7 =",
              "opciones": [
                "19",
                "15",
                "16",
                "13"
              ],
              "correcta": 2,
              "ayuda": "Hazlo por partes: 1 + 8 = 9, y 9 + 7 = 16.",
              "resultado": "1 + 8 + 7 = 16"
            },
            {
              "pregunta": "Para que 187 sea múltiplo de 3, ¿el número calculado (16) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 16 es múltiplo de 3, entonces 187 también lo será. Como 16 tiene dos cifras, volvemos a aplicar el mismo proceso con 16.",
              "resultado": "Comprobamos si 16 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 16 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas cifras tiene el número",
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3"
              ],
              "correcta": 2,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 16.",
              "resultado": "Criterio elegido para 16: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 16, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Sumar 1 + 6",
                "Multiplicar 1 × 6",
                "Fijarnos solo en la primera cifra (1)"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 16 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 6"
            },
            {
              "pregunta": "Calcula: 1 + 6 =",
              "opciones": [
                "10",
                "7",
                "5",
                "8"
              ],
              "correcta": 1,
              "ayuda": "Suma 1 + 6.",
              "resultado": "1 + 6 = 7"
            },
            {
              "pregunta": "¿La cifra 7 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 7 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 7 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿187 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (7) no es múltiplo de 3, 187 tampoco es múltiplo de 3.",
              "resultado": "187 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 51,
          "numero": 690,
          "cifras": 3,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 690 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 690 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 690: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 690, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 6 + 9 + 0",
                "Contar cuántas cifras pares tiene",
                "Quedarnos solo con el 0 final",
                "Fijarnos solo en la primera cifra (6)"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 690 y súmalas entre sí.",
              "resultado": "Suma planteada: 6 + 9 + 0"
            },
            {
              "pregunta": "Calcula: 6 + 9 + 0 =",
              "opciones": [
                "12",
                "17",
                "16",
                "15"
              ],
              "correcta": 3,
              "ayuda": "Hazlo por partes: 6 + 9 = 15, y 15 + 0 = 15.",
              "resultado": "6 + 9 + 0 = 15"
            },
            {
              "pregunta": "Para que 690 sea múltiplo de 3, ¿el número calculado (15) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 15 es múltiplo de 3, entonces 690 también lo será. Como 15 tiene dos cifras, volvemos a aplicar el mismo proceso con 15.",
              "resultado": "Comprobamos si 15 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 15 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Fijarse en la última cifra",
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 15.",
              "resultado": "Criterio elegido para 15: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 15, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 1 + 5",
                "Quedarnos solo con el 5 final",
                "Contar cuántas cifras pares tiene",
                "Multiplicar 1 × 5"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 15 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 5"
            },
            {
              "pregunta": "Calcula: 1 + 5 =",
              "opciones": [
                "7",
                "6",
                "8",
                "9"
              ],
              "correcta": 1,
              "ayuda": "Suma 1 + 5.",
              "resultado": "1 + 5 = 6"
            },
            {
              "pregunta": "¿La cifra 6 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 6 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 6 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿690 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (6) es múltiplo de 3, 690 también es múltiplo de 3.",
              "resultado": "690 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 52,
          "numero": 767,
          "cifras": 3,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 767 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 767 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número",
                "Comprobar si termina en 3"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 767: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 767, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 7 + 6 + 7",
                "Restar las cifras entre sí",
                "Quedarnos solo con el 7 final",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 767 y súmalas entre sí.",
              "resultado": "Suma planteada: 7 + 6 + 7"
            },
            {
              "pregunta": "Calcula: 7 + 6 + 7 =",
              "opciones": [
                "22",
                "20",
                "23",
                "17"
              ],
              "correcta": 1,
              "ayuda": "Hazlo por partes: 7 + 6 = 13, y 13 + 7 = 20.",
              "resultado": "7 + 6 + 7 = 20"
            },
            {
              "pregunta": "Para que 767 sea múltiplo de 3, ¿el número calculado (20) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 20 es múltiplo de 3, entonces 767 también lo será. Como 20 tiene dos cifras, volvemos a aplicar el mismo proceso con 20.",
              "resultado": "Comprobamos si 20 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 20 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Mirar si es un número impar",
                "Comprobar si termina en 3",
                "Ver si empieza por 3, 6 o 9"
              ],
              "correcta": 0,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 20.",
              "resultado": "Criterio elegido para 20: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 20, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 2 + 0",
                "Contar cuántas cifras pares tiene",
                "Restar las cifras entre sí",
                "Multiplicar 2 × 0"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 20 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 0"
            },
            {
              "pregunta": "Calcula: 2 + 0 =",
              "opciones": [
                "0",
                "5",
                "2",
                "4"
              ],
              "correcta": 2,
              "ayuda": "Suma 2 + 0.",
              "resultado": "2 + 0 = 2"
            },
            {
              "pregunta": "¿La cifra 2 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 2 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 2 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿767 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (2) no es múltiplo de 3, 767 tampoco es múltiplo de 3.",
              "resultado": "767 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 53,
          "numero": 165,
          "cifras": 3,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 165 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 165 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas cifras tiene el número",
                "Ver si empieza por 3, 6 o 9",
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 165: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 165, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 1 × 6 × 5",
                "Quedarnos solo con el 5 final",
                "Contar cuántas cifras pares tiene",
                "Sumar 1 + 6 + 5"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 165 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 6 + 5"
            },
            {
              "pregunta": "Calcula: 1 + 6 + 5 =",
              "opciones": [
                "9",
                "13",
                "12",
                "14"
              ],
              "correcta": 2,
              "ayuda": "Hazlo por partes: 1 + 6 = 7, y 7 + 5 = 12.",
              "resultado": "1 + 6 + 5 = 12"
            },
            {
              "pregunta": "Para que 165 sea múltiplo de 3, ¿el número calculado (12) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 12 es múltiplo de 3, entonces 165 también lo será. Como 12 tiene dos cifras, volvemos a aplicar el mismo proceso con 12.",
              "resultado": "Comprobamos si 12 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 12 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Restar la primera cifra a la última",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra"
              ],
              "correcta": 2,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 12.",
              "resultado": "Criterio elegido para 12: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 12, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (1)",
                "Quedarnos solo con el 2 final",
                "Sumar 1 + 2",
                "Restar las cifras entre sí"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 12 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 2"
            },
            {
              "pregunta": "Calcula: 1 + 2 =",
              "opciones": [
                "0",
                "2",
                "3",
                "1"
              ],
              "correcta": 2,
              "ayuda": "Suma 1 + 2.",
              "resultado": "1 + 2 = 3"
            },
            {
              "pregunta": "¿La cifra 3 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 3 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 3 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿165 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (3) es múltiplo de 3, 165 también es múltiplo de 3.",
              "resultado": "165 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 54,
          "numero": 5333,
          "cifras": 4,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 5333 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 5333 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 5333: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 5333, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 5 + 3 + 3 + 3",
                "Contar cuántas cifras pares tiene",
                "Quedarnos solo con el 3 final",
                "Multiplicar 5 × 3 × 3 × 3"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 5333 y súmalas entre sí.",
              "resultado": "Suma planteada: 5 + 3 + 3 + 3"
            },
            {
              "pregunta": "Calcula: 5 + 3 + 3 + 3 =",
              "opciones": [
                "15",
                "12",
                "13",
                "14"
              ],
              "correcta": 3,
              "ayuda": "Hazlo por partes: 5 + 3 = 8, y 8 + 3 = 11, y 11 + 3 = 14.",
              "resultado": "5 + 3 + 3 + 3 = 14"
            },
            {
              "pregunta": "Para que 5333 sea múltiplo de 3, ¿el número calculado (14) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 14 es múltiplo de 3, entonces 5333 también lo será. Como 14 tiene dos cifras, volvemos a aplicar el mismo proceso con 14.",
              "resultado": "Comprobamos si 14 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 14 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra",
                "Comprobar si termina en 3",
                "Restar la primera cifra a la última"
              ],
              "correcta": 0,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 14.",
              "resultado": "Criterio elegido para 14: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 14, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 1 + 4",
                "Fijarnos solo en la primera cifra (1)",
                "Quedarnos solo con el 4 final",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 14 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 4"
            },
            {
              "pregunta": "Calcula: 1 + 4 =",
              "opciones": [
                "5",
                "6",
                "7",
                "8"
              ],
              "correcta": 0,
              "ayuda": "Suma 1 + 4.",
              "resultado": "1 + 4 = 5"
            },
            {
              "pregunta": "¿La cifra 5 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 5 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 5 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿5333 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (5) no es múltiplo de 3, 5333 tampoco es múltiplo de 3.",
              "resultado": "5333 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 55,
          "numero": 57,
          "cifras": 2,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 57 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 57 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3",
                "Contar cuántas cifras tiene el número"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 57: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 57, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 7 final",
                "Sumar 5 + 7",
                "Contar cuántas cifras pares tiene",
                "Multiplicar 5 × 7"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 57 y súmalas entre sí.",
              "resultado": "Suma planteada: 5 + 7"
            },
            {
              "pregunta": "Calcula: 5 + 7 =",
              "opciones": [
                "9",
                "10",
                "14",
                "12"
              ],
              "correcta": 3,
              "ayuda": "Suma 5 + 7.",
              "resultado": "5 + 7 = 12"
            },
            {
              "pregunta": "Para que 57 sea múltiplo de 3, ¿el número calculado (12) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 12 es múltiplo de 3, entonces 57 también lo será. Como 12 tiene dos cifras, volvemos a aplicar el mismo proceso con 12.",
              "resultado": "Comprobamos si 12 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 12 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número",
                "Comprobar si termina en 3",
                "Mirar si es un número impar"
              ],
              "correcta": 0,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 12.",
              "resultado": "Criterio elegido para 12: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 12, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Quedarnos solo con el 2 final",
                "Restar las cifras entre sí",
                "Sumar 1 + 2"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 12 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 2"
            },
            {
              "pregunta": "Calcula: 1 + 2 =",
              "opciones": [
                "3",
                "0",
                "5",
                "2"
              ],
              "correcta": 0,
              "ayuda": "Suma 1 + 2.",
              "resultado": "1 + 2 = 3"
            },
            {
              "pregunta": "¿La cifra 3 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 3 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 3 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿57 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (3) es múltiplo de 3, 57 también es múltiplo de 3.",
              "resultado": "57 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 56,
          "numero": 9,
          "cifras": 1,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 9 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 9 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra",
                "Restar la primera cifra a la última",
                "Contar cuántas cifras tiene el número"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 9: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "¿El número 9 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 9 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, por tanto es múltiplo de 3.",
              "resultado": "El número 9 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿9 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como 9 está en la tabla del 3, 9 sí es múltiplo de 3.",
              "resultado": "9 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 57,
          "numero": 48752,
          "cifras": 5,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 48752 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 48752 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3",
                "Ver si empieza por 3, 6 o 9"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 48752: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 48752, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Multiplicar 4 × 8 × 7 × 5 × 2",
                "Sumar 4 + 8 + 7 + 5 + 2",
                "Fijarnos solo en la primera cifra (4)"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 48752 y súmalas entre sí.",
              "resultado": "Suma planteada: 4 + 8 + 7 + 5 + 2"
            },
            {
              "pregunta": "Calcula: 4 + 8 + 7 + 5 + 2 =",
              "opciones": [
                "23",
                "25",
                "27",
                "26"
              ],
              "correcta": 3,
              "ayuda": "Hazlo por partes: 4 + 8 = 12, y 12 + 7 = 19, y 19 + 5 = 24, y 24 + 2 = 26.",
              "resultado": "4 + 8 + 7 + 5 + 2 = 26"
            },
            {
              "pregunta": "Para que 48752 sea múltiplo de 3, ¿el número calculado (26) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 26 es múltiplo de 3, entonces 48752 también lo será. Como 26 tiene dos cifras, volvemos a aplicar el mismo proceso con 26.",
              "resultado": "Comprobamos si 26 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 26 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número",
                "Restar la primera cifra a la última"
              ],
              "correcta": 1,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 26.",
              "resultado": "Criterio elegido para 26: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 26, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (2)",
                "Sumar 2 + 6",
                "Restar las cifras entre sí",
                "Multiplicar 2 × 6"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 26 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 6"
            },
            {
              "pregunta": "Calcula: 2 + 6 =",
              "opciones": [
                "8",
                "11",
                "6",
                "7"
              ],
              "correcta": 0,
              "ayuda": "Suma 2 + 6.",
              "resultado": "2 + 6 = 8"
            },
            {
              "pregunta": "¿La cifra 8 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 8 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 8 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿48752 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (8) no es múltiplo de 3, 48752 tampoco es múltiplo de 3.",
              "resultado": "48752 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 58,
          "numero": 66531,
          "cifras": 5,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 66531 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 66531 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Ver si empieza por 3, 6 o 9",
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 66531: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 66531, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 6 + 6 + 5 + 3 + 1",
                "Fijarnos solo en la primera cifra (6)",
                "Multiplicar 6 × 6 × 5 × 3 × 1",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 66531 y súmalas entre sí.",
              "resultado": "Suma planteada: 6 + 6 + 5 + 3 + 1"
            },
            {
              "pregunta": "Calcula: 6 + 6 + 5 + 3 + 1 =",
              "opciones": [
                "18",
                "22",
                "20",
                "21"
              ],
              "correcta": 3,
              "ayuda": "Hazlo por partes: 6 + 6 = 12, y 12 + 5 = 17, y 17 + 3 = 20, y 20 + 1 = 21.",
              "resultado": "6 + 6 + 5 + 3 + 1 = 21"
            },
            {
              "pregunta": "Para que 66531 sea múltiplo de 3, ¿el número calculado (21) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 21 es múltiplo de 3, entonces 66531 también lo será. Como 21 tiene dos cifras, volvemos a aplicar el mismo proceso con 21.",
              "resultado": "Comprobamos si 21 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 21 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Fijarse en la última cifra",
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 21.",
              "resultado": "Criterio elegido para 21: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 21, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 1 final",
                "Sumar 2 + 1",
                "Contar cuántas cifras pares tiene",
                "Fijarnos solo en la primera cifra (2)"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 21 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 1"
            },
            {
              "pregunta": "Calcula: 2 + 1 =",
              "opciones": [
                "1",
                "6",
                "0",
                "3"
              ],
              "correcta": 3,
              "ayuda": "Suma 2 + 1.",
              "resultado": "2 + 1 = 3"
            },
            {
              "pregunta": "¿La cifra 3 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 3 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 3 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿66531 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (3) es múltiplo de 3, 66531 también es múltiplo de 3.",
              "resultado": "66531 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 59,
          "numero": 7,
          "cifras": 1,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 7 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 7 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Ver si empieza por 3, 6 o 9"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 7: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "¿El número 7 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 7 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "El número 7 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿7 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como 7 no está en la tabla del 3, 7 no es múltiplo de 3.",
              "resultado": "7 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 60,
          "numero": 419,
          "cifras": 3,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 419 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 419 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Mirar si es un número impar"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 419: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 419, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Sumar 4 + 1 + 9",
                "Multiplicar 4 × 1 × 9",
                "Quedarnos solo con el 9 final"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 419 y súmalas entre sí.",
              "resultado": "Suma planteada: 4 + 1 + 9"
            },
            {
              "pregunta": "Calcula: 4 + 1 + 9 =",
              "opciones": [
                "13",
                "14",
                "15",
                "16"
              ],
              "correcta": 1,
              "ayuda": "Hazlo por partes: 4 + 1 = 5, y 5 + 9 = 14.",
              "resultado": "4 + 1 + 9 = 14"
            },
            {
              "pregunta": "Para que 419 sea múltiplo de 3, ¿el número calculado (14) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 14 es múltiplo de 3, entonces 419 también lo será. Como 14 tiene dos cifras, volvemos a aplicar el mismo proceso con 14.",
              "resultado": "Comprobamos si 14 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 14 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas cifras tiene el número",
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra"
              ],
              "correcta": 2,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 14.",
              "resultado": "Criterio elegido para 14: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 14, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Sumar 1 + 4",
                "Quedarnos solo con el 4 final",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 14 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 4"
            },
            {
              "pregunta": "Calcula: 1 + 4 =",
              "opciones": [
                "7",
                "6",
                "5",
                "4"
              ],
              "correcta": 2,
              "ayuda": "Suma 1 + 4.",
              "resultado": "1 + 4 = 5"
            },
            {
              "pregunta": "¿La cifra 5 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 5 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 5 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿419 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (5) no es múltiplo de 3, 419 tampoco es múltiplo de 3.",
              "resultado": "419 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 61,
          "numero": 597,
          "cifras": 3,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 597 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 597 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Ver si empieza por 3, 6 o 9",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 597: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 597, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (5)",
                "Sumar 5 + 9 + 7",
                "Restar las cifras entre sí",
                "Quedarnos solo con el 7 final"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 597 y súmalas entre sí.",
              "resultado": "Suma planteada: 5 + 9 + 7"
            },
            {
              "pregunta": "Calcula: 5 + 9 + 7 =",
              "opciones": [
                "22",
                "20",
                "21",
                "23"
              ],
              "correcta": 2,
              "ayuda": "Hazlo por partes: 5 + 9 = 14, y 14 + 7 = 21.",
              "resultado": "5 + 9 + 7 = 21"
            },
            {
              "pregunta": "Para que 597 sea múltiplo de 3, ¿el número calculado (21) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 21 es múltiplo de 3, entonces 597 también lo será. Como 21 tiene dos cifras, volvemos a aplicar el mismo proceso con 21.",
              "resultado": "Comprobamos si 21 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 21 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Contar cuántas cifras tiene el número",
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 21.",
              "resultado": "Criterio elegido para 21: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 21, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 2 × 1",
                "Quedarnos solo con el 1 final",
                "Fijarnos solo en la primera cifra (2)",
                "Sumar 2 + 1"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 21 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 1"
            },
            {
              "pregunta": "Calcula: 2 + 1 =",
              "opciones": [
                "6",
                "3",
                "4",
                "1"
              ],
              "correcta": 1,
              "ayuda": "Suma 2 + 1.",
              "resultado": "2 + 1 = 3"
            },
            {
              "pregunta": "¿La cifra 3 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 3 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 3 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿597 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (3) es múltiplo de 3, 597 también es múltiplo de 3.",
              "resultado": "597 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 62,
          "numero": 55,
          "cifras": 2,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 55 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 55 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Contar cuántas cifras tiene el número",
                "Restar la primera cifra a la última",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 55: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 55, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 5 + 5",
                "Quedarnos solo con el 5 final",
                "Multiplicar 5 × 5",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 55 y súmalas entre sí.",
              "resultado": "Suma planteada: 5 + 5"
            },
            {
              "pregunta": "Calcula: 5 + 5 =",
              "opciones": [
                "10",
                "7",
                "11",
                "13"
              ],
              "correcta": 0,
              "ayuda": "Suma 5 + 5.",
              "resultado": "5 + 5 = 10"
            },
            {
              "pregunta": "Para que 55 sea múltiplo de 3, ¿el número calculado (10) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 10 es múltiplo de 3, entonces 55 también lo será. Como 10 tiene dos cifras, volvemos a aplicar el mismo proceso con 10.",
              "resultado": "Comprobamos si 10 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 10 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas cifras tiene el número",
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3"
              ],
              "correcta": 2,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 10.",
              "resultado": "Criterio elegido para 10: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 10, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (1)",
                "Multiplicar 1 × 0",
                "Sumar 1 + 0",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 10 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 0"
            },
            {
              "pregunta": "Calcula: 1 + 0 =",
              "opciones": [
                "1",
                "2",
                "0",
                "4"
              ],
              "correcta": 0,
              "ayuda": "Suma 1 + 0.",
              "resultado": "1 + 0 = 1"
            },
            {
              "pregunta": "¿La cifra 1 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 1 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 1 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿55 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (1) no es múltiplo de 3, 55 tampoco es múltiplo de 3.",
              "resultado": "55 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 63,
          "numero": 6718,
          "cifras": 4,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 6718 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 6718 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 6718: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 6718, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 6 + 7 + 1 + 8",
                "Fijarnos solo en la primera cifra (6)",
                "Restar las cifras entre sí",
                "Multiplicar 6 × 7 × 1 × 8"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 6718 y súmalas entre sí.",
              "resultado": "Suma planteada: 6 + 7 + 1 + 8"
            },
            {
              "pregunta": "Calcula: 6 + 7 + 1 + 8 =",
              "opciones": [
                "22",
                "21",
                "24",
                "25"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 6 + 7 = 13, y 13 + 1 = 14, y 14 + 8 = 22.",
              "resultado": "6 + 7 + 1 + 8 = 22"
            },
            {
              "pregunta": "Para que 6718 sea múltiplo de 3, ¿el número calculado (22) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 22 es múltiplo de 3, entonces 6718 también lo será. Como 22 tiene dos cifras, volvemos a aplicar el mismo proceso con 22.",
              "resultado": "Comprobamos si 22 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 22 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra",
                "Ver si empieza por 3, 6 o 9",
                "Restar la primera cifra a la última"
              ],
              "correcta": 0,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 22.",
              "resultado": "Criterio elegido para 22: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 22, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 2 + 2",
                "Multiplicar 2 × 2",
                "Restar las cifras entre sí",
                "Quedarnos solo con el 2 final"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 22 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 2"
            },
            {
              "pregunta": "Calcula: 2 + 2 =",
              "opciones": [
                "6",
                "3",
                "4",
                "5"
              ],
              "correcta": 2,
              "ayuda": "Suma 2 + 2.",
              "resultado": "2 + 2 = 4"
            },
            {
              "pregunta": "¿La cifra 4 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 4 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 4 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿6718 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (4) no es múltiplo de 3, 6718 tampoco es múltiplo de 3.",
              "resultado": "6718 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 64,
          "numero": 76469,
          "cifras": 5,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 76469 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 76469 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número",
                "Comprobar si termina en 3"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 76469: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 76469, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 7 + 6 + 4 + 6 + 9",
                "Quedarnos solo con el 9 final",
                "Restar las cifras entre sí",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 76469 y súmalas entre sí.",
              "resultado": "Suma planteada: 7 + 6 + 4 + 6 + 9"
            },
            {
              "pregunta": "Calcula: 7 + 6 + 4 + 6 + 9 =",
              "opciones": [
                "32",
                "35",
                "34",
                "30"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 7 + 6 = 13, y 13 + 4 = 17, y 17 + 6 = 23, y 23 + 9 = 32.",
              "resultado": "7 + 6 + 4 + 6 + 9 = 32"
            },
            {
              "pregunta": "Para que 76469 sea múltiplo de 3, ¿el número calculado (32) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 32 es múltiplo de 3, entonces 76469 también lo será. Como 32 tiene dos cifras, volvemos a aplicar el mismo proceso con 32.",
              "resultado": "Comprobamos si 32 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 32 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas cifras tiene el número",
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3"
              ],
              "correcta": 2,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 32.",
              "resultado": "Criterio elegido para 32: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 32, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 3 + 2",
                "Restar las cifras entre sí",
                "Multiplicar 3 × 2",
                "Quedarnos solo con el 2 final"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 32 y súmalas entre sí.",
              "resultado": "Suma planteada: 3 + 2"
            },
            {
              "pregunta": "Calcula: 3 + 2 =",
              "opciones": [
                "3",
                "4",
                "5",
                "6"
              ],
              "correcta": 2,
              "ayuda": "Suma 3 + 2.",
              "resultado": "3 + 2 = 5"
            },
            {
              "pregunta": "¿La cifra 5 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 5 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 5 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿76469 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (5) no es múltiplo de 3, 76469 tampoco es múltiplo de 3.",
              "resultado": "76469 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 65,
          "numero": 2891,
          "cifras": 4,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 2891 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 2891 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3",
                "Mirar si es un número impar"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 2891: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 2891, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 2 + 8 + 9 + 1",
                "Contar cuántas cifras pares tiene",
                "Multiplicar 2 × 8 × 9 × 1",
                "Quedarnos solo con el 1 final"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 2891 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 8 + 9 + 1"
            },
            {
              "pregunta": "Calcula: 2 + 8 + 9 + 1 =",
              "opciones": [
                "21",
                "17",
                "19",
                "20"
              ],
              "correcta": 3,
              "ayuda": "Hazlo por partes: 2 + 8 = 10, y 10 + 9 = 19, y 19 + 1 = 20.",
              "resultado": "2 + 8 + 9 + 1 = 20"
            },
            {
              "pregunta": "Para que 2891 sea múltiplo de 3, ¿el número calculado (20) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 20 es múltiplo de 3, entonces 2891 también lo será. Como 20 tiene dos cifras, volvemos a aplicar el mismo proceso con 20.",
              "resultado": "Comprobamos si 20 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 20 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3",
                "Ver si empieza por 3, 6 o 9"
              ],
              "correcta": 1,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 20.",
              "resultado": "Criterio elegido para 20: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 20, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 2 × 0",
                "Restar las cifras entre sí",
                "Sumar 2 + 0",
                "Fijarnos solo en la primera cifra (2)"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 20 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 0"
            },
            {
              "pregunta": "Calcula: 2 + 0 =",
              "opciones": [
                "5",
                "0",
                "1",
                "2"
              ],
              "correcta": 3,
              "ayuda": "Suma 2 + 0.",
              "resultado": "2 + 0 = 2"
            },
            {
              "pregunta": "¿La cifra 2 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 2 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 2 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿2891 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (2) no es múltiplo de 3, 2891 tampoco es múltiplo de 3.",
              "resultado": "2891 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 66,
          "numero": 935,
          "cifras": 3,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 935 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 935 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 935: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 935, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 9 + 3 + 5",
                "Fijarnos solo en la primera cifra (9)",
                "Contar cuántas cifras pares tiene",
                "Restar las cifras entre sí"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 935 y súmalas entre sí.",
              "resultado": "Suma planteada: 9 + 3 + 5"
            },
            {
              "pregunta": "Calcula: 9 + 3 + 5 =",
              "opciones": [
                "19",
                "16",
                "17",
                "14"
              ],
              "correcta": 2,
              "ayuda": "Hazlo por partes: 9 + 3 = 12, y 12 + 5 = 17.",
              "resultado": "9 + 3 + 5 = 17"
            },
            {
              "pregunta": "Para que 935 sea múltiplo de 3, ¿el número calculado (17) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 17 es múltiplo de 3, entonces 935 también lo será. Como 17 tiene dos cifras, volvemos a aplicar el mismo proceso con 17.",
              "resultado": "Comprobamos si 17 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 17 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3",
                "Restar la primera cifra a la última"
              ],
              "correcta": 1,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 17.",
              "resultado": "Criterio elegido para 17: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 17, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 1 × 7",
                "Quedarnos solo con el 7 final",
                "Restar las cifras entre sí",
                "Sumar 1 + 7"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 17 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 7"
            },
            {
              "pregunta": "Calcula: 1 + 7 =",
              "opciones": [
                "6",
                "8",
                "11",
                "10"
              ],
              "correcta": 1,
              "ayuda": "Suma 1 + 7.",
              "resultado": "1 + 7 = 8"
            },
            {
              "pregunta": "¿La cifra 8 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 8 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 8 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿935 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (8) no es múltiplo de 3, 935 tampoco es múltiplo de 3.",
              "resultado": "935 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 67,
          "numero": 2753,
          "cifras": 4,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 2753 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 2753 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Ver si empieza por 3, 6 o 9",
                "Comprobar si termina en 3",
                "Fijarse en la última cifra"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 2753: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 2753, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (2)",
                "Contar cuántas cifras pares tiene",
                "Sumar 2 + 7 + 5 + 3",
                "Quedarnos solo con el 3 final"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 2753 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 7 + 5 + 3"
            },
            {
              "pregunta": "Calcula: 2 + 7 + 5 + 3 =",
              "opciones": [
                "18",
                "19",
                "17",
                "16"
              ],
              "correcta": 2,
              "ayuda": "Hazlo por partes: 2 + 7 = 9, y 9 + 5 = 14, y 14 + 3 = 17.",
              "resultado": "2 + 7 + 5 + 3 = 17"
            },
            {
              "pregunta": "Para que 2753 sea múltiplo de 3, ¿el número calculado (17) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 17 es múltiplo de 3, entonces 2753 también lo será. Como 17 tiene dos cifras, volvemos a aplicar el mismo proceso con 17.",
              "resultado": "Comprobamos si 17 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 17 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número",
                "Fijarse en la última cifra"
              ],
              "correcta": 1,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 17.",
              "resultado": "Criterio elegido para 17: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 17, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 1 + 7",
                "Multiplicar 1 × 7",
                "Contar cuántas cifras pares tiene",
                "Quedarnos solo con el 7 final"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 17 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 7"
            },
            {
              "pregunta": "Calcula: 1 + 7 =",
              "opciones": [
                "8",
                "11",
                "7",
                "6"
              ],
              "correcta": 0,
              "ayuda": "Suma 1 + 7.",
              "resultado": "1 + 7 = 8"
            },
            {
              "pregunta": "¿La cifra 8 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 8 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 8 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿2753 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (8) no es múltiplo de 3, 2753 tampoco es múltiplo de 3.",
              "resultado": "2753 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 68,
          "numero": 3,
          "cifras": 1,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 3 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 3 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3",
                "Restar la primera cifra a la última"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 3: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "¿El número 3 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 3 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, por tanto es múltiplo de 3.",
              "resultado": "El número 3 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿3 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como 3 está en la tabla del 3, 3 sí es múltiplo de 3.",
              "resultado": "3 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 69,
          "numero": 2,
          "cifras": 1,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 2 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 2 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número",
                "Ver si empieza por 3, 6 o 9"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 2: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "¿El número 2 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 2 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "El número 2 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿2 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como 2 no está en la tabla del 3, 2 no es múltiplo de 3.",
              "resultado": "2 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 70,
          "numero": 51145,
          "cifras": 5,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 51145 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 51145 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número",
                "Restar la primera cifra a la última",
                "Comprobar si termina en 3"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 51145: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 51145, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Quedarnos solo con el 5 final",
                "Sumar 5 + 1 + 1 + 4 + 5",
                "Fijarnos solo en la primera cifra (5)"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 51145 y súmalas entre sí.",
              "resultado": "Suma planteada: 5 + 1 + 1 + 4 + 5"
            },
            {
              "pregunta": "Calcula: 5 + 1 + 1 + 4 + 5 =",
              "opciones": [
                "18",
                "16",
                "19",
                "13"
              ],
              "correcta": 1,
              "ayuda": "Hazlo por partes: 5 + 1 = 6, y 6 + 1 = 7, y 7 + 4 = 11, y 11 + 5 = 16.",
              "resultado": "5 + 1 + 1 + 4 + 5 = 16"
            },
            {
              "pregunta": "Para que 51145 sea múltiplo de 3, ¿el número calculado (16) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 16 es múltiplo de 3, entonces 51145 también lo será. Como 16 tiene dos cifras, volvemos a aplicar el mismo proceso con 16.",
              "resultado": "Comprobamos si 16 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 16 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3",
                "Ver si empieza por 3, 6 o 9",
                "Restar la primera cifra a la última"
              ],
              "correcta": 0,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 16.",
              "resultado": "Criterio elegido para 16: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 16, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 6 final",
                "Multiplicar 1 × 6",
                "Sumar 1 + 6",
                "Restar las cifras entre sí"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 16 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 6"
            },
            {
              "pregunta": "Calcula: 1 + 6 =",
              "opciones": [
                "8",
                "5",
                "7",
                "4"
              ],
              "correcta": 2,
              "ayuda": "Suma 1 + 6.",
              "resultado": "1 + 6 = 7"
            },
            {
              "pregunta": "¿La cifra 7 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 7 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 7 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿51145 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (7) no es múltiplo de 3, 51145 tampoco es múltiplo de 3.",
              "resultado": "51145 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 71,
          "numero": 5325,
          "cifras": 4,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 5325 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 5325 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Ver si empieza por 3, 6 o 9",
                "Fijarse en la última cifra",
                "Mirar si es un número impar"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 5325: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 5325, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 5 + 3 + 2 + 5",
                "Fijarnos solo en la primera cifra (5)",
                "Multiplicar 5 × 3 × 2 × 5",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 5325 y súmalas entre sí.",
              "resultado": "Suma planteada: 5 + 3 + 2 + 5"
            },
            {
              "pregunta": "Calcula: 5 + 3 + 2 + 5 =",
              "opciones": [
                "17",
                "15",
                "16",
                "18"
              ],
              "correcta": 1,
              "ayuda": "Hazlo por partes: 5 + 3 = 8, y 8 + 2 = 10, y 10 + 5 = 15.",
              "resultado": "5 + 3 + 2 + 5 = 15"
            },
            {
              "pregunta": "Para que 5325 sea múltiplo de 3, ¿el número calculado (15) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 15 es múltiplo de 3, entonces 5325 también lo será. Como 15 tiene dos cifras, volvemos a aplicar el mismo proceso con 15.",
              "resultado": "Comprobamos si 15 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 15 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Ver si empieza por 3, 6 o 9"
              ],
              "correcta": 2,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 15.",
              "resultado": "Criterio elegido para 15: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 15, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Restar las cifras entre sí",
                "Multiplicar 1 × 5",
                "Sumar 1 + 5"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 15 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 5"
            },
            {
              "pregunta": "Calcula: 1 + 5 =",
              "opciones": [
                "6",
                "4",
                "9",
                "3"
              ],
              "correcta": 0,
              "ayuda": "Suma 1 + 5.",
              "resultado": "1 + 5 = 6"
            },
            {
              "pregunta": "¿La cifra 6 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 6 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 6 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿5325 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (6) es múltiplo de 3, 5325 también es múltiplo de 3.",
              "resultado": "5325 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 72,
          "numero": 82667,
          "cifras": 5,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 82667 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 82667 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra",
                "Restar la primera cifra a la última",
                "Contar cuántas cifras tiene el número"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 82667: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 82667, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 8 + 2 + 6 + 6 + 7",
                "Fijarnos solo en la primera cifra (8)",
                "Restar las cifras entre sí",
                "Quedarnos solo con el 7 final"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 82667 y súmalas entre sí.",
              "resultado": "Suma planteada: 8 + 2 + 6 + 6 + 7"
            },
            {
              "pregunta": "Calcula: 8 + 2 + 6 + 6 + 7 =",
              "opciones": [
                "31",
                "32",
                "29",
                "28"
              ],
              "correcta": 2,
              "ayuda": "Hazlo por partes: 8 + 2 = 10, y 10 + 6 = 16, y 16 + 6 = 22, y 22 + 7 = 29.",
              "resultado": "8 + 2 + 6 + 6 + 7 = 29"
            },
            {
              "pregunta": "Para que 82667 sea múltiplo de 3, ¿el número calculado (29) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 29 es múltiplo de 3, entonces 82667 también lo será. Como 29 tiene dos cifras, volvemos a aplicar el mismo proceso con 29.",
              "resultado": "Comprobamos si 29 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 29 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Fijarse en la última cifra",
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 29.",
              "resultado": "Criterio elegido para 29: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 29, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 2 × 9",
                "Contar cuántas cifras pares tiene",
                "Restar las cifras entre sí",
                "Sumar 2 + 9"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 29 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 9"
            },
            {
              "pregunta": "Calcula: 2 + 9 =",
              "opciones": [
                "11",
                "9",
                "10",
                "14"
              ],
              "correcta": 0,
              "ayuda": "Suma 2 + 9.",
              "resultado": "2 + 9 = 11"
            },
            {
              "pregunta": "Para que 29 sea múltiplo de 3, ¿el número calculado (11) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 11 es múltiplo de 3, entonces 29 también lo será. Como 11 tiene dos cifras, volvemos a aplicar el mismo proceso con 11.",
              "resultado": "Comprobamos si 11 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 11 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número",
                "Ver si empieza por 3, 6 o 9",
                "Comprobar si termina en 3"
              ],
              "correcta": 0,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 11.",
              "resultado": "Criterio elegido para 11: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 11, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 1 + 1",
                "Fijarnos solo en la primera cifra (1)",
                "Quedarnos solo con el 1 final",
                "Restar las cifras entre sí"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 11 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 1"
            },
            {
              "pregunta": "Calcula: 1 + 1 =",
              "opciones": [
                "2",
                "0",
                "4",
                "5"
              ],
              "correcta": 0,
              "ayuda": "Suma 1 + 1.",
              "resultado": "1 + 1 = 2"
            },
            {
              "pregunta": "¿La cifra 2 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 2 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 2 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿82667 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (2) no es múltiplo de 3, 82667 tampoco es múltiplo de 3.",
              "resultado": "82667 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 73,
          "numero": 828,
          "cifras": 3,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 828 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 828 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Ver si empieza por 3, 6 o 9",
                "Restar la primera cifra a la última"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 828: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 828, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Fijarnos solo en la primera cifra (8)",
                "Multiplicar 8 × 2 × 8",
                "Sumar 8 + 2 + 8"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 828 y súmalas entre sí.",
              "resultado": "Suma planteada: 8 + 2 + 8"
            },
            {
              "pregunta": "Calcula: 8 + 2 + 8 =",
              "opciones": [
                "19",
                "18",
                "21",
                "15"
              ],
              "correcta": 1,
              "ayuda": "Hazlo por partes: 8 + 2 = 10, y 10 + 8 = 18.",
              "resultado": "8 + 2 + 8 = 18"
            },
            {
              "pregunta": "Para que 828 sea múltiplo de 3, ¿el número calculado (18) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 18 es múltiplo de 3, entonces 828 también lo será. Como 18 tiene dos cifras, volvemos a aplicar el mismo proceso con 18.",
              "resultado": "Comprobamos si 18 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 18 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Comprobar si termina en 3",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 18.",
              "resultado": "Criterio elegido para 18: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 18, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (1)",
                "Sumar 1 + 8",
                "Quedarnos solo con el 8 final",
                "Multiplicar 1 × 8"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 18 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 8"
            },
            {
              "pregunta": "Calcula: 1 + 8 =",
              "opciones": [
                "12",
                "6",
                "10",
                "9"
              ],
              "correcta": 3,
              "ayuda": "Suma 1 + 8.",
              "resultado": "1 + 8 = 9"
            },
            {
              "pregunta": "¿La cifra 9 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 9 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 9 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿828 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (9) es múltiplo de 3, 828 también es múltiplo de 3.",
              "resultado": "828 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 74,
          "numero": 702,
          "cifras": 3,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 702 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 702 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Comprobar si termina en 3",
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 702: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 702, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Quedarnos solo con el 2 final",
                "Restar las cifras entre sí",
                "Sumar 7 + 0 + 2"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 702 y súmalas entre sí.",
              "resultado": "Suma planteada: 7 + 0 + 2"
            },
            {
              "pregunta": "Calcula: 7 + 0 + 2 =",
              "opciones": [
                "7",
                "9",
                "12",
                "11"
              ],
              "correcta": 1,
              "ayuda": "Hazlo por partes: 7 + 0 = 7, y 7 + 2 = 9.",
              "resultado": "7 + 0 + 2 = 9"
            },
            {
              "pregunta": "¿La cifra 9 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 9 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 9 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿702 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (9) es múltiplo de 3, 702 también es múltiplo de 3.",
              "resultado": "702 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 75,
          "numero": 59695,
          "cifras": 5,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 59695 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 59695 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última",
                "Ver si empieza por 3, 6 o 9",
                "Mirar si es un número impar"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 59695: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 59695, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (5)",
                "Contar cuántas cifras pares tiene",
                "Sumar 5 + 9 + 6 + 9 + 5",
                "Multiplicar 5 × 9 × 6 × 9 × 5"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 59695 y súmalas entre sí.",
              "resultado": "Suma planteada: 5 + 9 + 6 + 9 + 5"
            },
            {
              "pregunta": "Calcula: 5 + 9 + 6 + 9 + 5 =",
              "opciones": [
                "37",
                "34",
                "32",
                "35"
              ],
              "correcta": 1,
              "ayuda": "Hazlo por partes: 5 + 9 = 14, y 14 + 6 = 20, y 20 + 9 = 29, y 29 + 5 = 34.",
              "resultado": "5 + 9 + 6 + 9 + 5 = 34"
            },
            {
              "pregunta": "Para que 59695 sea múltiplo de 3, ¿el número calculado (34) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 34 es múltiplo de 3, entonces 59695 también lo será. Como 34 tiene dos cifras, volvemos a aplicar el mismo proceso con 34.",
              "resultado": "Comprobamos si 34 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 34 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Mirar si es un número impar"
              ],
              "correcta": 2,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 34.",
              "resultado": "Criterio elegido para 34: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 34, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 4 final",
                "Multiplicar 3 × 4",
                "Restar las cifras entre sí",
                "Sumar 3 + 4"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 34 y súmalas entre sí.",
              "resultado": "Suma planteada: 3 + 4"
            },
            {
              "pregunta": "Calcula: 3 + 4 =",
              "opciones": [
                "6",
                "7",
                "8",
                "4"
              ],
              "correcta": 1,
              "ayuda": "Suma 3 + 4.",
              "resultado": "3 + 4 = 7"
            },
            {
              "pregunta": "¿La cifra 7 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 7 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 7 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿59695 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (7) no es múltiplo de 3, 59695 tampoco es múltiplo de 3.",
              "resultado": "59695 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 76,
          "numero": 56,
          "cifras": 2,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 56 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 56 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 56: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 56, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 6 final",
                "Multiplicar 5 × 6",
                "Fijarnos solo en la primera cifra (5)",
                "Sumar 5 + 6"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 56 y súmalas entre sí.",
              "resultado": "Suma planteada: 5 + 6"
            },
            {
              "pregunta": "Calcula: 5 + 6 =",
              "opciones": [
                "14",
                "13",
                "11",
                "8"
              ],
              "correcta": 2,
              "ayuda": "Suma 5 + 6.",
              "resultado": "5 + 6 = 11"
            },
            {
              "pregunta": "Para que 56 sea múltiplo de 3, ¿el número calculado (11) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 11 es múltiplo de 3, entonces 56 también lo será. Como 11 tiene dos cifras, volvemos a aplicar el mismo proceso con 11.",
              "resultado": "Comprobamos si 11 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 11 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas cifras tiene el número",
                "Ver si empieza por 3, 6 o 9",
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 11.",
              "resultado": "Criterio elegido para 11: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 11, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (1)",
                "Quedarnos solo con el 1 final",
                "Restar las cifras entre sí",
                "Sumar 1 + 1"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 11 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 1"
            },
            {
              "pregunta": "Calcula: 1 + 1 =",
              "opciones": [
                "2",
                "5",
                "4",
                "3"
              ],
              "correcta": 0,
              "ayuda": "Suma 1 + 1.",
              "resultado": "1 + 1 = 2"
            },
            {
              "pregunta": "¿La cifra 2 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 2 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 2 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿56 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (2) no es múltiplo de 3, 56 tampoco es múltiplo de 3.",
              "resultado": "56 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 77,
          "numero": 979,
          "cifras": 3,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 979 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 979 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Contar cuántas cifras tiene el número",
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 979: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 979, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 9 + 7 + 9",
                "Quedarnos solo con el 9 final",
                "Restar las cifras entre sí",
                "Fijarnos solo en la primera cifra (9)"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 979 y súmalas entre sí.",
              "resultado": "Suma planteada: 9 + 7 + 9"
            },
            {
              "pregunta": "Calcula: 9 + 7 + 9 =",
              "opciones": [
                "25",
                "28",
                "22",
                "24"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 9 + 7 = 16, y 16 + 9 = 25.",
              "resultado": "9 + 7 + 9 = 25"
            },
            {
              "pregunta": "Para que 979 sea múltiplo de 3, ¿el número calculado (25) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 25 es múltiplo de 3, entonces 979 también lo será. Como 25 tiene dos cifras, volvemos a aplicar el mismo proceso con 25.",
              "resultado": "Comprobamos si 25 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 25 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Mirar si es un número impar"
              ],
              "correcta": 2,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 25.",
              "resultado": "Criterio elegido para 25: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 25, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 5 final",
                "Sumar 2 + 5",
                "Fijarnos solo en la primera cifra (2)",
                "Multiplicar 2 × 5"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 25 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 5"
            },
            {
              "pregunta": "Calcula: 2 + 5 =",
              "opciones": [
                "8",
                "9",
                "7",
                "5"
              ],
              "correcta": 2,
              "ayuda": "Suma 2 + 5.",
              "resultado": "2 + 5 = 7"
            },
            {
              "pregunta": "¿La cifra 7 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 7 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 7 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿979 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (7) no es múltiplo de 3, 979 tampoco es múltiplo de 3.",
              "resultado": "979 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 78,
          "numero": 903,
          "cifras": 3,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 903 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 903 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 903: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 903, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 9 + 0 + 3",
                "Restar las cifras entre sí",
                "Quedarnos solo con el 3 final",
                "Fijarnos solo en la primera cifra (9)"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 903 y súmalas entre sí.",
              "resultado": "Suma planteada: 9 + 0 + 3"
            },
            {
              "pregunta": "Calcula: 9 + 0 + 3 =",
              "opciones": [
                "12",
                "13",
                "9",
                "11"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 9 + 0 = 9, y 9 + 3 = 12.",
              "resultado": "9 + 0 + 3 = 12"
            },
            {
              "pregunta": "Para que 903 sea múltiplo de 3, ¿el número calculado (12) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 12 es múltiplo de 3, entonces 903 también lo será. Como 12 tiene dos cifras, volvemos a aplicar el mismo proceso con 12.",
              "resultado": "Comprobamos si 12 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 12 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número",
                "Comprobar si termina en 3",
                "Mirar si es un número impar"
              ],
              "correcta": 0,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 12.",
              "resultado": "Criterio elegido para 12: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 12, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 1 + 2",
                "Quedarnos solo con el 2 final",
                "Fijarnos solo en la primera cifra (1)",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 12 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 2"
            },
            {
              "pregunta": "Calcula: 1 + 2 =",
              "opciones": [
                "3",
                "5",
                "6",
                "0"
              ],
              "correcta": 0,
              "ayuda": "Suma 1 + 2.",
              "resultado": "1 + 2 = 3"
            },
            {
              "pregunta": "¿La cifra 3 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 3 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 3 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿903 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (3) es múltiplo de 3, 903 también es múltiplo de 3.",
              "resultado": "903 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 79,
          "numero": 69,
          "cifras": 2,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 69 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 69 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Mirar si es un número impar",
                "Contar cuántas cifras tiene el número",
                "Comprobar si termina en 3"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 69: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 69, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 6 + 9",
                "Multiplicar 6 × 9",
                "Quedarnos solo con el 9 final",
                "Restar las cifras entre sí"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 69 y súmalas entre sí.",
              "resultado": "Suma planteada: 6 + 9"
            },
            {
              "pregunta": "Calcula: 6 + 9 =",
              "opciones": [
                "15",
                "14",
                "18",
                "13"
              ],
              "correcta": 0,
              "ayuda": "Suma 6 + 9.",
              "resultado": "6 + 9 = 15"
            },
            {
              "pregunta": "Para que 69 sea múltiplo de 3, ¿el número calculado (15) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 15 es múltiplo de 3, entonces 69 también lo será. Como 15 tiene dos cifras, volvemos a aplicar el mismo proceso con 15.",
              "resultado": "Comprobamos si 15 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 15 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas cifras tiene el número",
                "Restar la primera cifra a la última",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3"
              ],
              "correcta": 2,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 15.",
              "resultado": "Criterio elegido para 15: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 15, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 5 final",
                "Multiplicar 1 × 5",
                "Sumar 1 + 5",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 15 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 5"
            },
            {
              "pregunta": "Calcula: 1 + 5 =",
              "opciones": [
                "7",
                "6",
                "9",
                "4"
              ],
              "correcta": 1,
              "ayuda": "Suma 1 + 5.",
              "resultado": "1 + 5 = 6"
            },
            {
              "pregunta": "¿La cifra 6 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 6 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 6 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿69 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (6) es múltiplo de 3, 69 también es múltiplo de 3.",
              "resultado": "69 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 80,
          "numero": 91167,
          "cifras": 5,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 91167 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 91167 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3",
                "Mirar si es un número impar"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 91167: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 91167, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Fijarnos solo en la primera cifra (9)",
                "Sumar 9 + 1 + 1 + 6 + 7",
                "Multiplicar 9 × 1 × 1 × 6 × 7"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 91167 y súmalas entre sí.",
              "resultado": "Suma planteada: 9 + 1 + 1 + 6 + 7"
            },
            {
              "pregunta": "Calcula: 9 + 1 + 1 + 6 + 7 =",
              "opciones": [
                "22",
                "21",
                "25",
                "24"
              ],
              "correcta": 3,
              "ayuda": "Hazlo por partes: 9 + 1 = 10, y 10 + 1 = 11, y 11 + 6 = 17, y 17 + 7 = 24.",
              "resultado": "9 + 1 + 1 + 6 + 7 = 24"
            },
            {
              "pregunta": "Para que 91167 sea múltiplo de 3, ¿el número calculado (24) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 24 es múltiplo de 3, entonces 91167 también lo será. Como 24 tiene dos cifras, volvemos a aplicar el mismo proceso con 24.",
              "resultado": "Comprobamos si 24 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 24 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última",
                "Mirar si es un número impar"
              ],
              "correcta": 1,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 24.",
              "resultado": "Criterio elegido para 24: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 24, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Sumar 2 + 4",
                "Fijarnos solo en la primera cifra (2)",
                "Quedarnos solo con el 4 final"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 24 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 4"
            },
            {
              "pregunta": "Calcula: 2 + 4 =",
              "opciones": [
                "4",
                "6",
                "9",
                "8"
              ],
              "correcta": 1,
              "ayuda": "Suma 2 + 4.",
              "resultado": "2 + 4 = 6"
            },
            {
              "pregunta": "¿La cifra 6 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 6 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 6 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿91167 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (6) es múltiplo de 3, 91167 también es múltiplo de 3.",
              "resultado": "91167 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 81,
          "numero": 294,
          "cifras": 3,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 294 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 294 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Mirar si es un número impar",
                "Comprobar si termina en 3",
                "Restar la primera cifra a la última"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 294: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 294, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (2)",
                "Sumar 2 + 9 + 4",
                "Contar cuántas cifras pares tiene",
                "Quedarnos solo con el 4 final"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 294 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 9 + 4"
            },
            {
              "pregunta": "Calcula: 2 + 9 + 4 =",
              "opciones": [
                "13",
                "15",
                "16",
                "14"
              ],
              "correcta": 1,
              "ayuda": "Hazlo por partes: 2 + 9 = 11, y 11 + 4 = 15.",
              "resultado": "2 + 9 + 4 = 15"
            },
            {
              "pregunta": "Para que 294 sea múltiplo de 3, ¿el número calculado (15) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 15 es múltiplo de 3, entonces 294 también lo será. Como 15 tiene dos cifras, volvemos a aplicar el mismo proceso con 15.",
              "resultado": "Comprobamos si 15 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 15 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra"
              ],
              "correcta": 2,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 15.",
              "resultado": "Criterio elegido para 15: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 15, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (1)",
                "Sumar 1 + 5",
                "Restar las cifras entre sí",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 15 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 5"
            },
            {
              "pregunta": "Calcula: 1 + 5 =",
              "opciones": [
                "4",
                "3",
                "7",
                "6"
              ],
              "correcta": 3,
              "ayuda": "Suma 1 + 5.",
              "resultado": "1 + 5 = 6"
            },
            {
              "pregunta": "¿La cifra 6 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 6 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 6 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿294 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (6) es múltiplo de 3, 294 también es múltiplo de 3.",
              "resultado": "294 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 82,
          "numero": 5915,
          "cifras": 4,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 5915 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 5915 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 5915: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 5915, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Sumar 5 + 9 + 1 + 5",
                "Fijarnos solo en la primera cifra (5)",
                "Multiplicar 5 × 9 × 1 × 5"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 5915 y súmalas entre sí.",
              "resultado": "Suma planteada: 5 + 9 + 1 + 5"
            },
            {
              "pregunta": "Calcula: 5 + 9 + 1 + 5 =",
              "opciones": [
                "20",
                "19",
                "22",
                "17"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 5 + 9 = 14, y 14 + 1 = 15, y 15 + 5 = 20.",
              "resultado": "5 + 9 + 1 + 5 = 20"
            },
            {
              "pregunta": "Para que 5915 sea múltiplo de 3, ¿el número calculado (20) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 20 es múltiplo de 3, entonces 5915 también lo será. Como 20 tiene dos cifras, volvemos a aplicar el mismo proceso con 20.",
              "resultado": "Comprobamos si 20 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 20 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas cifras tiene el número",
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última"
              ],
              "correcta": 2,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 20.",
              "resultado": "Criterio elegido para 20: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 20, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Contar cuántas cifras pares tiene",
                "Quedarnos solo con el 0 final",
                "Sumar 2 + 0"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 20 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 0"
            },
            {
              "pregunta": "Calcula: 2 + 0 =",
              "opciones": [
                "0",
                "4",
                "1",
                "2"
              ],
              "correcta": 3,
              "ayuda": "Suma 2 + 0.",
              "resultado": "2 + 0 = 2"
            },
            {
              "pregunta": "¿La cifra 2 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 2 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 2 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿5915 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (2) no es múltiplo de 3, 5915 tampoco es múltiplo de 3.",
              "resultado": "5915 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 83,
          "numero": 993,
          "cifras": 3,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 993 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 993 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Fijarse en la última cifra",
                "Restar la primera cifra a la última",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 993: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 993, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Sumar 9 + 9 + 3",
                "Multiplicar 9 × 9 × 3",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 993 y súmalas entre sí.",
              "resultado": "Suma planteada: 9 + 9 + 3"
            },
            {
              "pregunta": "Calcula: 9 + 9 + 3 =",
              "opciones": [
                "21",
                "18",
                "24",
                "19"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 9 + 9 = 18, y 18 + 3 = 21.",
              "resultado": "9 + 9 + 3 = 21"
            },
            {
              "pregunta": "Para que 993 sea múltiplo de 3, ¿el número calculado (21) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 21 es múltiplo de 3, entonces 993 también lo será. Como 21 tiene dos cifras, volvemos a aplicar el mismo proceso con 21.",
              "resultado": "Comprobamos si 21 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 21 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra",
                "Ver si empieza por 3, 6 o 9",
                "Restar la primera cifra a la última"
              ],
              "correcta": 0,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 21.",
              "resultado": "Criterio elegido para 21: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 21, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (2)",
                "Quedarnos solo con el 1 final",
                "Contar cuántas cifras pares tiene",
                "Sumar 2 + 1"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 21 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 1"
            },
            {
              "pregunta": "Calcula: 2 + 1 =",
              "opciones": [
                "3",
                "1",
                "4",
                "0"
              ],
              "correcta": 0,
              "ayuda": "Suma 2 + 1.",
              "resultado": "2 + 1 = 3"
            },
            {
              "pregunta": "¿La cifra 3 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 3 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 3 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿993 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (3) es múltiplo de 3, 993 también es múltiplo de 3.",
              "resultado": "993 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 84,
          "numero": 2832,
          "cifras": 4,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 2832 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 2832 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número",
                "Fijarse en la última cifra"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 2832: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 2832, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 2 + 8 + 3 + 2",
                "Multiplicar 2 × 8 × 3 × 2",
                "Fijarnos solo en la primera cifra (2)",
                "Restar las cifras entre sí"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 2832 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 8 + 3 + 2"
            },
            {
              "pregunta": "Calcula: 2 + 8 + 3 + 2 =",
              "opciones": [
                "12",
                "15",
                "18",
                "14"
              ],
              "correcta": 1,
              "ayuda": "Hazlo por partes: 2 + 8 = 10, y 10 + 3 = 13, y 13 + 2 = 15.",
              "resultado": "2 + 8 + 3 + 2 = 15"
            },
            {
              "pregunta": "Para que 2832 sea múltiplo de 3, ¿el número calculado (15) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 15 es múltiplo de 3, entonces 2832 también lo será. Como 15 tiene dos cifras, volvemos a aplicar el mismo proceso con 15.",
              "resultado": "Comprobamos si 15 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 15 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número",
                "Restar la primera cifra a la última",
                "Fijarse en la última cifra"
              ],
              "correcta": 0,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 15.",
              "resultado": "Criterio elegido para 15: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 15, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 5 final",
                "Contar cuántas cifras pares tiene",
                "Fijarnos solo en la primera cifra (1)",
                "Sumar 1 + 5"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 15 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 5"
            },
            {
              "pregunta": "Calcula: 1 + 5 =",
              "opciones": [
                "4",
                "6",
                "9",
                "5"
              ],
              "correcta": 1,
              "ayuda": "Suma 1 + 5.",
              "resultado": "1 + 5 = 6"
            },
            {
              "pregunta": "¿La cifra 6 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 6 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 6 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿2832 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (6) es múltiplo de 3, 2832 también es múltiplo de 3.",
              "resultado": "2832 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 85,
          "numero": 4450,
          "cifras": 4,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 4450 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 4450 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Ver si empieza por 3, 6 o 9",
                "Mirar si es un número impar",
                "Comprobar si termina en 3"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 4450: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 4450, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Contar cuántas cifras pares tiene",
                "Sumar 4 + 4 + 5 + 0",
                "Quedarnos solo con el 0 final"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 4450 y súmalas entre sí.",
              "resultado": "Suma planteada: 4 + 4 + 5 + 0"
            },
            {
              "pregunta": "Calcula: 4 + 4 + 5 + 0 =",
              "opciones": [
                "13",
                "10",
                "14",
                "12"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 4 + 4 = 8, y 8 + 5 = 13, y 13 + 0 = 13.",
              "resultado": "4 + 4 + 5 + 0 = 13"
            },
            {
              "pregunta": "Para que 4450 sea múltiplo de 3, ¿el número calculado (13) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 13 es múltiplo de 3, entonces 4450 también lo será. Como 13 tiene dos cifras, volvemos a aplicar el mismo proceso con 13.",
              "resultado": "Comprobamos si 13 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 13 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número",
                "Restar la primera cifra a la última"
              ],
              "correcta": 1,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 13.",
              "resultado": "Criterio elegido para 13: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 13, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 1 + 3",
                "Multiplicar 1 × 3",
                "Restar las cifras entre sí",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 13 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 3"
            },
            {
              "pregunta": "Calcula: 1 + 3 =",
              "opciones": [
                "7",
                "2",
                "4",
                "3"
              ],
              "correcta": 2,
              "ayuda": "Suma 1 + 3.",
              "resultado": "1 + 3 = 4"
            },
            {
              "pregunta": "¿La cifra 4 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 4 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 4 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿4450 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (4) no es múltiplo de 3, 4450 tampoco es múltiplo de 3.",
              "resultado": "4450 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 86,
          "numero": 27,
          "cifras": 2,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 27 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 27 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra",
                "Ver si empieza por 3, 6 o 9"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 27: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 27, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Sumar 2 + 7",
                "Fijarnos solo en la primera cifra (2)",
                "Restar las cifras entre sí"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 27 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 7"
            },
            {
              "pregunta": "Calcula: 2 + 7 =",
              "opciones": [
                "8",
                "11",
                "9",
                "7"
              ],
              "correcta": 2,
              "ayuda": "Suma 2 + 7.",
              "resultado": "2 + 7 = 9"
            },
            {
              "pregunta": "¿La cifra 9 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 9 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 9 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿27 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (9) es múltiplo de 3, 27 también es múltiplo de 3.",
              "resultado": "27 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 87,
          "numero": 0,
          "cifras": 1,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 0 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 0 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última",
                "Mirar si es un número impar"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 0: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "¿El número 0 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 0 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, por tanto es múltiplo de 3.",
              "resultado": "El número 0 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿0 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como 0 está en la tabla del 3, 0 sí es múltiplo de 3.",
              "resultado": "0 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 88,
          "numero": 9666,
          "cifras": 4,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 9666 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 9666 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 9666: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 9666, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 9 + 6 + 6 + 6",
                "Contar cuántas cifras pares tiene",
                "Restar las cifras entre sí",
                "Quedarnos solo con el 6 final"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 9666 y súmalas entre sí.",
              "resultado": "Suma planteada: 9 + 6 + 6 + 6"
            },
            {
              "pregunta": "Calcula: 9 + 6 + 6 + 6 =",
              "opciones": [
                "27",
                "24",
                "30",
                "28"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 9 + 6 = 15, y 15 + 6 = 21, y 21 + 6 = 27.",
              "resultado": "9 + 6 + 6 + 6 = 27"
            },
            {
              "pregunta": "Para que 9666 sea múltiplo de 3, ¿el número calculado (27) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 27 es múltiplo de 3, entonces 9666 también lo será. Como 27 tiene dos cifras, volvemos a aplicar el mismo proceso con 27.",
              "resultado": "Comprobamos si 27 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 27 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Mirar si es un número impar",
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 27.",
              "resultado": "Criterio elegido para 27: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 27, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Multiplicar 2 × 7",
                "Sumar 2 + 7",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 27 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 7"
            },
            {
              "pregunta": "Calcula: 2 + 7 =",
              "opciones": [
                "9",
                "12",
                "11",
                "6"
              ],
              "correcta": 0,
              "ayuda": "Suma 2 + 7.",
              "resultado": "2 + 7 = 9"
            },
            {
              "pregunta": "¿La cifra 9 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 9 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 9 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿9666 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (9) es múltiplo de 3, 9666 también es múltiplo de 3.",
              "resultado": "9666 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 89,
          "numero": 5345,
          "cifras": 4,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 5345 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 5345 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Comprobar si termina en 3",
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 5345: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 5345, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 5 × 3 × 4 × 5",
                "Quedarnos solo con el 5 final",
                "Sumar 5 + 3 + 4 + 5",
                "Fijarnos solo en la primera cifra (5)"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 5345 y súmalas entre sí.",
              "resultado": "Suma planteada: 5 + 3 + 4 + 5"
            },
            {
              "pregunta": "Calcula: 5 + 3 + 4 + 5 =",
              "opciones": [
                "20",
                "17",
                "14",
                "16"
              ],
              "correcta": 1,
              "ayuda": "Hazlo por partes: 5 + 3 = 8, y 8 + 4 = 12, y 12 + 5 = 17.",
              "resultado": "5 + 3 + 4 + 5 = 17"
            },
            {
              "pregunta": "Para que 5345 sea múltiplo de 3, ¿el número calculado (17) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 17 es múltiplo de 3, entonces 5345 también lo será. Como 17 tiene dos cifras, volvemos a aplicar el mismo proceso con 17.",
              "resultado": "Comprobamos si 17 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 17 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas cifras tiene el número",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3"
              ],
              "correcta": 2,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 17.",
              "resultado": "Criterio elegido para 17: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 17, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 1 × 7",
                "Sumar 1 + 7",
                "Fijarnos solo en la primera cifra (1)",
                "Restar las cifras entre sí"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 17 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 7"
            },
            {
              "pregunta": "Calcula: 1 + 7 =",
              "opciones": [
                "10",
                "5",
                "8",
                "9"
              ],
              "correcta": 2,
              "ayuda": "Suma 1 + 7.",
              "resultado": "1 + 7 = 8"
            },
            {
              "pregunta": "¿La cifra 8 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 8 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 8 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿5345 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (8) no es múltiplo de 3, 5345 tampoco es múltiplo de 3.",
              "resultado": "5345 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 90,
          "numero": 26334,
          "cifras": 5,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 26334 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 26334 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Comprobar si termina en 3",
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 26334: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 26334, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 2 + 6 + 3 + 3 + 4",
                "Contar cuántas cifras pares tiene",
                "Restar las cifras entre sí",
                "Quedarnos solo con el 4 final"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 26334 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 6 + 3 + 3 + 4"
            },
            {
              "pregunta": "Calcula: 2 + 6 + 3 + 3 + 4 =",
              "opciones": [
                "18",
                "15",
                "20",
                "19"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 2 + 6 = 8, y 8 + 3 = 11, y 11 + 3 = 14, y 14 + 4 = 18.",
              "resultado": "2 + 6 + 3 + 3 + 4 = 18"
            },
            {
              "pregunta": "Para que 26334 sea múltiplo de 3, ¿el número calculado (18) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 18 es múltiplo de 3, entonces 26334 también lo será. Como 18 tiene dos cifras, volvemos a aplicar el mismo proceso con 18.",
              "resultado": "Comprobamos si 18 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 18 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última",
                "Comprobar si termina en 3",
                "Mirar si es un número impar"
              ],
              "correcta": 0,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 18.",
              "resultado": "Criterio elegido para 18: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 18, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 1 + 8",
                "Restar las cifras entre sí",
                "Contar cuántas cifras pares tiene",
                "Quedarnos solo con el 8 final"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 18 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 8"
            },
            {
              "pregunta": "Calcula: 1 + 8 =",
              "opciones": [
                "11",
                "9",
                "7",
                "10"
              ],
              "correcta": 1,
              "ayuda": "Suma 1 + 8.",
              "resultado": "1 + 8 = 9"
            },
            {
              "pregunta": "¿La cifra 9 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 9 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 9 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿26334 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (9) es múltiplo de 3, 26334 también es múltiplo de 3.",
              "resultado": "26334 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 91,
          "numero": 20,
          "cifras": 2,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 20 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 20 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Ver si empieza por 3, 6 o 9",
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 20: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 20, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 2 + 0",
                "Contar cuántas cifras pares tiene",
                "Fijarnos solo en la primera cifra (2)",
                "Quedarnos solo con el 0 final"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 20 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 0"
            },
            {
              "pregunta": "Calcula: 2 + 0 =",
              "opciones": [
                "1",
                "2",
                "3",
                "0"
              ],
              "correcta": 1,
              "ayuda": "Suma 2 + 0.",
              "resultado": "2 + 0 = 2"
            },
            {
              "pregunta": "¿La cifra 2 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 2 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 2 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿20 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (2) no es múltiplo de 3, 20 tampoco es múltiplo de 3.",
              "resultado": "20 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 92,
          "numero": 680,
          "cifras": 3,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 680 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 680 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas cifras tiene el número",
                "Restar la primera cifra a la última",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 680: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 680, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Quedarnos solo con el 0 final",
                "Sumar 6 + 8 + 0",
                "Restar las cifras entre sí"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 680 y súmalas entre sí.",
              "resultado": "Suma planteada: 6 + 8 + 0"
            },
            {
              "pregunta": "Calcula: 6 + 8 + 0 =",
              "opciones": [
                "11",
                "17",
                "15",
                "14"
              ],
              "correcta": 3,
              "ayuda": "Hazlo por partes: 6 + 8 = 14, y 14 + 0 = 14.",
              "resultado": "6 + 8 + 0 = 14"
            },
            {
              "pregunta": "Para que 680 sea múltiplo de 3, ¿el número calculado (14) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 14 es múltiplo de 3, entonces 680 también lo será. Como 14 tiene dos cifras, volvemos a aplicar el mismo proceso con 14.",
              "resultado": "Comprobamos si 14 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 14 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Mirar si es un número impar"
              ],
              "correcta": 2,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 14.",
              "resultado": "Criterio elegido para 14: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 14, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 1 × 4",
                "Sumar 1 + 4",
                "Restar las cifras entre sí",
                "Fijarnos solo en la primera cifra (1)"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 14 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 4"
            },
            {
              "pregunta": "Calcula: 1 + 4 =",
              "opciones": [
                "8",
                "5",
                "7",
                "6"
              ],
              "correcta": 1,
              "ayuda": "Suma 1 + 4.",
              "resultado": "1 + 4 = 5"
            },
            {
              "pregunta": "¿La cifra 5 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 5 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 5 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿680 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (5) no es múltiplo de 3, 680 tampoco es múltiplo de 3.",
              "resultado": "680 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 93,
          "numero": 2232,
          "cifras": 4,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 2232 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 2232 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número",
                "Ver si empieza por 3, 6 o 9"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 2232: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 2232, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 2 final",
                "Restar las cifras entre sí",
                "Fijarnos solo en la primera cifra (2)",
                "Sumar 2 + 2 + 3 + 2"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 2232 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 2 + 3 + 2"
            },
            {
              "pregunta": "Calcula: 2 + 2 + 3 + 2 =",
              "opciones": [
                "10",
                "9",
                "6",
                "12"
              ],
              "correcta": 1,
              "ayuda": "Hazlo por partes: 2 + 2 = 4, y 4 + 3 = 7, y 7 + 2 = 9.",
              "resultado": "2 + 2 + 3 + 2 = 9"
            },
            {
              "pregunta": "¿La cifra 9 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 9 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 9 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿2232 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (9) es múltiplo de 3, 2232 también es múltiplo de 3.",
              "resultado": "2232 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 94,
          "numero": 533,
          "cifras": 3,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 533 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 533 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última",
                "Mirar si es un número impar"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 533: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 533, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Multiplicar 5 × 3 × 3",
                "Fijarnos solo en la primera cifra (5)",
                "Sumar 5 + 3 + 3"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 533 y súmalas entre sí.",
              "resultado": "Suma planteada: 5 + 3 + 3"
            },
            {
              "pregunta": "Calcula: 5 + 3 + 3 =",
              "opciones": [
                "14",
                "11",
                "10",
                "8"
              ],
              "correcta": 1,
              "ayuda": "Hazlo por partes: 5 + 3 = 8, y 8 + 3 = 11.",
              "resultado": "5 + 3 + 3 = 11"
            },
            {
              "pregunta": "Para que 533 sea múltiplo de 3, ¿el número calculado (11) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 11 es múltiplo de 3, entonces 533 también lo será. Como 11 tiene dos cifras, volvemos a aplicar el mismo proceso con 11.",
              "resultado": "Comprobamos si 11 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 11 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Mirar si es un número impar",
                "Restar la primera cifra a la última",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 11.",
              "resultado": "Criterio elegido para 11: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 11, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (1)",
                "Quedarnos solo con el 1 final",
                "Restar las cifras entre sí",
                "Sumar 1 + 1"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 11 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 1"
            },
            {
              "pregunta": "Calcula: 1 + 1 =",
              "opciones": [
                "4",
                "2",
                "1",
                "3"
              ],
              "correcta": 1,
              "ayuda": "Suma 1 + 1.",
              "resultado": "1 + 1 = 2"
            },
            {
              "pregunta": "¿La cifra 2 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 2 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 2 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿533 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (2) no es múltiplo de 3, 533 tampoco es múltiplo de 3.",
              "resultado": "533 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 95,
          "numero": 8179,
          "cifras": 4,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 8179 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 8179 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Restar la primera cifra a la última",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 8179: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 8179, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 8 + 1 + 7 + 9",
                "Fijarnos solo en la primera cifra (8)",
                "Multiplicar 8 × 1 × 7 × 9",
                "Quedarnos solo con el 9 final"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 8179 y súmalas entre sí.",
              "resultado": "Suma planteada: 8 + 1 + 7 + 9"
            },
            {
              "pregunta": "Calcula: 8 + 1 + 7 + 9 =",
              "opciones": [
                "23",
                "25",
                "24",
                "22"
              ],
              "correcta": 1,
              "ayuda": "Hazlo por partes: 8 + 1 = 9, y 9 + 7 = 16, y 16 + 9 = 25.",
              "resultado": "8 + 1 + 7 + 9 = 25"
            },
            {
              "pregunta": "Para que 8179 sea múltiplo de 3, ¿el número calculado (25) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 25 es múltiplo de 3, entonces 8179 también lo será. Como 25 tiene dos cifras, volvemos a aplicar el mismo proceso con 25.",
              "resultado": "Comprobamos si 25 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 25 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Comprobar si termina en 3",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 25.",
              "resultado": "Criterio elegido para 25: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 25, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Sumar 2 + 5",
                "Contar cuántas cifras pares tiene",
                "Quedarnos solo con el 5 final"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 25 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 5"
            },
            {
              "pregunta": "Calcula: 2 + 5 =",
              "opciones": [
                "9",
                "8",
                "7",
                "5"
              ],
              "correcta": 2,
              "ayuda": "Suma 2 + 5.",
              "resultado": "2 + 5 = 7"
            },
            {
              "pregunta": "¿La cifra 7 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 7 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 7 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿8179 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (7) no es múltiplo de 3, 8179 tampoco es múltiplo de 3.",
              "resultado": "8179 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 96,
          "numero": 999,
          "cifras": 3,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 999 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 999 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Ver si empieza por 3, 6 o 9"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 999: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 999, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 9 final",
                "Sumar 9 + 9 + 9",
                "Fijarnos solo en la primera cifra (9)",
                "Restar las cifras entre sí"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 999 y súmalas entre sí.",
              "resultado": "Suma planteada: 9 + 9 + 9"
            },
            {
              "pregunta": "Calcula: 9 + 9 + 9 =",
              "opciones": [
                "27",
                "29",
                "24",
                "28"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 9 + 9 = 18, y 18 + 9 = 27.",
              "resultado": "9 + 9 + 9 = 27"
            },
            {
              "pregunta": "Para que 999 sea múltiplo de 3, ¿el número calculado (27) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 27 es múltiplo de 3, entonces 999 también lo será. Como 27 tiene dos cifras, volvemos a aplicar el mismo proceso con 27.",
              "resultado": "Comprobamos si 27 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 27 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número",
                "Fijarse en la última cifra"
              ],
              "correcta": 1,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 27.",
              "resultado": "Criterio elegido para 27: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 27, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 2 × 7",
                "Quedarnos solo con el 7 final",
                "Fijarnos solo en la primera cifra (2)",
                "Sumar 2 + 7"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 27 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 7"
            },
            {
              "pregunta": "Calcula: 2 + 7 =",
              "opciones": [
                "10",
                "11",
                "9",
                "6"
              ],
              "correcta": 2,
              "ayuda": "Suma 2 + 7.",
              "resultado": "2 + 7 = 9"
            },
            {
              "pregunta": "¿La cifra 9 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 9 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 9 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿999 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (9) es múltiplo de 3, 999 también es múltiplo de 3.",
              "resultado": "999 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 97,
          "numero": 38,
          "cifras": 2,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 38 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 38 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 38: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 38, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (3)",
                "Contar cuántas cifras pares tiene",
                "Multiplicar 3 × 8",
                "Sumar 3 + 8"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 38 y súmalas entre sí.",
              "resultado": "Suma planteada: 3 + 8"
            },
            {
              "pregunta": "Calcula: 3 + 8 =",
              "opciones": [
                "12",
                "10",
                "11",
                "8"
              ],
              "correcta": 2,
              "ayuda": "Suma 3 + 8.",
              "resultado": "3 + 8 = 11"
            },
            {
              "pregunta": "Para que 38 sea múltiplo de 3, ¿el número calculado (11) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 11 es múltiplo de 3, entonces 38 también lo será. Como 11 tiene dos cifras, volvemos a aplicar el mismo proceso con 11.",
              "resultado": "Comprobamos si 11 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 11 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas cifras tiene el número",
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última"
              ],
              "correcta": 2,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 11.",
              "resultado": "Criterio elegido para 11: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 11, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Sumar 1 + 1",
                "Fijarnos solo en la primera cifra (1)",
                "Multiplicar 1 × 1"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 11 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 1"
            },
            {
              "pregunta": "Calcula: 1 + 1 =",
              "opciones": [
                "2",
                "5",
                "1",
                "0"
              ],
              "correcta": 0,
              "ayuda": "Suma 1 + 1.",
              "resultado": "1 + 1 = 2"
            },
            {
              "pregunta": "¿La cifra 2 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 2 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 2 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿38 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (2) no es múltiplo de 3, 38 tampoco es múltiplo de 3.",
              "resultado": "38 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 98,
          "numero": 26683,
          "cifras": 5,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 26683 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 26683 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra",
                "Comprobar si termina en 3",
                "Ver si empieza por 3, 6 o 9"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 26683: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 26683, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 2 + 6 + 6 + 8 + 3",
                "Quedarnos solo con el 3 final",
                "Multiplicar 2 × 6 × 6 × 8 × 3",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 26683 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 6 + 6 + 8 + 3"
            },
            {
              "pregunta": "Calcula: 2 + 6 + 6 + 8 + 3 =",
              "opciones": [
                "25",
                "24",
                "26",
                "27"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 2 + 6 = 8, y 8 + 6 = 14, y 14 + 8 = 22, y 22 + 3 = 25.",
              "resultado": "2 + 6 + 6 + 8 + 3 = 25"
            },
            {
              "pregunta": "Para que 26683 sea múltiplo de 3, ¿el número calculado (25) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 25 es múltiplo de 3, entonces 26683 también lo será. Como 25 tiene dos cifras, volvemos a aplicar el mismo proceso con 25.",
              "resultado": "Comprobamos si 25 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 25 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última"
              ],
              "correcta": 2,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 25.",
              "resultado": "Criterio elegido para 25: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 25, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 5 final",
                "Sumar 2 + 5",
                "Contar cuántas cifras pares tiene",
                "Restar las cifras entre sí"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 25 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 5"
            },
            {
              "pregunta": "Calcula: 2 + 5 =",
              "opciones": [
                "5",
                "9",
                "10",
                "7"
              ],
              "correcta": 3,
              "ayuda": "Suma 2 + 5.",
              "resultado": "2 + 5 = 7"
            },
            {
              "pregunta": "¿La cifra 7 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 7 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 7 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿26683 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (7) no es múltiplo de 3, 26683 tampoco es múltiplo de 3.",
              "resultado": "26683 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 99,
          "numero": 170,
          "cifras": 3,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 170 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 170 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Ver si empieza por 3, 6 o 9",
                "Comprobar si termina en 3"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 170: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 170, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (1)",
                "Multiplicar 1 × 7 × 0",
                "Quedarnos solo con el 0 final",
                "Sumar 1 + 7 + 0"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 170 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 7 + 0"
            },
            {
              "pregunta": "Calcula: 1 + 7 + 0 =",
              "opciones": [
                "7",
                "9",
                "8",
                "6"
              ],
              "correcta": 2,
              "ayuda": "Hazlo por partes: 1 + 7 = 8, y 8 + 0 = 8.",
              "resultado": "1 + 7 + 0 = 8"
            },
            {
              "pregunta": "¿La cifra 8 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 8 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 8 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿170 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (8) no es múltiplo de 3, 170 tampoco es múltiplo de 3.",
              "resultado": "170 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 100,
          "numero": 51,
          "cifras": 2,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 51 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 51 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene el número",
                "Restar la primera cifra a la última",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 51: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 51, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Fijarnos solo en la primera cifra (5)",
                "Quedarnos solo con el 1 final",
                "Sumar 5 + 1"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 51 y súmalas entre sí.",
              "resultado": "Suma planteada: 5 + 1"
            },
            {
              "pregunta": "Calcula: 5 + 1 =",
              "opciones": [
                "8",
                "6",
                "9",
                "4"
              ],
              "correcta": 1,
              "ayuda": "Suma 5 + 1.",
              "resultado": "5 + 1 = 6"
            },
            {
              "pregunta": "¿La cifra 6 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 6 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 6 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿51 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (6) es múltiplo de 3, 51 también es múltiplo de 3.",
              "resultado": "51 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 101,
          "numero": 81819,
          "cifras": 5,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 81819 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 81819 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 81819: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 81819, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Sumar 8 + 1 + 8 + 1 + 9",
                "Quedarnos solo con el 9 final",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 81819 y súmalas entre sí.",
              "resultado": "Suma planteada: 8 + 1 + 8 + 1 + 9"
            },
            {
              "pregunta": "Calcula: 8 + 1 + 8 + 1 + 9 =",
              "opciones": [
                "26",
                "24",
                "30",
                "27"
              ],
              "correcta": 3,
              "ayuda": "Hazlo por partes: 8 + 1 = 9, y 9 + 8 = 17, y 17 + 1 = 18, y 18 + 9 = 27.",
              "resultado": "8 + 1 + 8 + 1 + 9 = 27"
            },
            {
              "pregunta": "Para que 81819 sea múltiplo de 3, ¿el número calculado (27) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 27 es múltiplo de 3, entonces 81819 también lo será. Como 27 tiene dos cifras, volvemos a aplicar el mismo proceso con 27.",
              "resultado": "Comprobamos si 27 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 27 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Restar la primera cifra a la última",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número"
              ],
              "correcta": 2,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 27.",
              "resultado": "Criterio elegido para 27: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 27, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 2 + 7",
                "Contar cuántas cifras pares tiene",
                "Quedarnos solo con el 7 final",
                "Fijarnos solo en la primera cifra (2)"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 27 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 7"
            },
            {
              "pregunta": "Calcula: 2 + 7 =",
              "opciones": [
                "7",
                "12",
                "11",
                "9"
              ],
              "correcta": 3,
              "ayuda": "Suma 2 + 7.",
              "resultado": "2 + 7 = 9"
            },
            {
              "pregunta": "¿La cifra 9 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 9 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 9 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿81819 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (9) es múltiplo de 3, 81819 también es múltiplo de 3.",
              "resultado": "81819 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 102,
          "numero": 9,
          "cifras": 1,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 9 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 9 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 9: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "¿El número 9 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 9 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, por tanto es múltiplo de 3.",
              "resultado": "El número 9 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿9 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como 9 está en la tabla del 3, 9 sí es múltiplo de 3.",
              "resultado": "9 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 103,
          "numero": 10,
          "cifras": 2,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 10 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 10 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Ver si empieza por 3, 6 o 9",
                "Fijarse en la última cifra"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 10: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 10, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 1 + 0",
                "Fijarnos solo en la primera cifra (1)",
                "Multiplicar 1 × 0",
                "Restar las cifras entre sí"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 10 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 0"
            },
            {
              "pregunta": "Calcula: 1 + 0 =",
              "opciones": [
                "1",
                "4",
                "0",
                "2"
              ],
              "correcta": 0,
              "ayuda": "Suma 1 + 0.",
              "resultado": "1 + 0 = 1"
            },
            {
              "pregunta": "¿La cifra 1 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 1 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 1 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿10 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (1) no es múltiplo de 3, 10 tampoco es múltiplo de 3.",
              "resultado": "10 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 104,
          "numero": 67905,
          "cifras": 5,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 67905 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 67905 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Ver si empieza por 3, 6 o 9",
                "Contar cuántas cifras tiene el número",
                "Restar la primera cifra a la última"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 67905: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 67905, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 5 final",
                "Multiplicar 6 × 7 × 9 × 0 × 5",
                "Restar las cifras entre sí",
                "Sumar 6 + 7 + 9 + 0 + 5"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 67905 y súmalas entre sí.",
              "resultado": "Suma planteada: 6 + 7 + 9 + 0 + 5"
            },
            {
              "pregunta": "Calcula: 6 + 7 + 9 + 0 + 5 =",
              "opciones": [
                "29",
                "25",
                "27",
                "30"
              ],
              "correcta": 2,
              "ayuda": "Hazlo por partes: 6 + 7 = 13, y 13 + 9 = 22, y 22 + 0 = 22, y 22 + 5 = 27.",
              "resultado": "6 + 7 + 9 + 0 + 5 = 27"
            },
            {
              "pregunta": "Para que 67905 sea múltiplo de 3, ¿el número calculado (27) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 27 es múltiplo de 3, entonces 67905 también lo será. Como 27 tiene dos cifras, volvemos a aplicar el mismo proceso con 27.",
              "resultado": "Comprobamos si 27 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 27 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última"
              ],
              "correcta": 2,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 27.",
              "resultado": "Criterio elegido para 27: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 27, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 2 + 7",
                "Contar cuántas cifras pares tiene",
                "Restar las cifras entre sí",
                "Quedarnos solo con el 7 final"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 27 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 7"
            },
            {
              "pregunta": "Calcula: 2 + 7 =",
              "opciones": [
                "6",
                "8",
                "10",
                "9"
              ],
              "correcta": 3,
              "ayuda": "Suma 2 + 7.",
              "resultado": "2 + 7 = 9"
            },
            {
              "pregunta": "¿La cifra 9 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 9 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 9 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿67905 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (9) es múltiplo de 3, 67905 también es múltiplo de 3.",
              "resultado": "67905 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 105,
          "numero": 269,
          "cifras": 3,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 269 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 269 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Mirar si es un número impar"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 269: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 269, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 9 final",
                "Contar cuántas cifras pares tiene",
                "Fijarnos solo en la primera cifra (2)",
                "Sumar 2 + 6 + 9"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 269 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 6 + 9"
            },
            {
              "pregunta": "Calcula: 2 + 6 + 9 =",
              "opciones": [
                "18",
                "14",
                "17",
                "16"
              ],
              "correcta": 2,
              "ayuda": "Hazlo por partes: 2 + 6 = 8, y 8 + 9 = 17.",
              "resultado": "2 + 6 + 9 = 17"
            },
            {
              "pregunta": "Para que 269 sea múltiplo de 3, ¿el número calculado (17) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 17 es múltiplo de 3, entonces 269 también lo será. Como 17 tiene dos cifras, volvemos a aplicar el mismo proceso con 17.",
              "resultado": "Comprobamos si 17 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 17 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última",
                "Ver si empieza por 3, 6 o 9",
                "Comprobar si termina en 3"
              ],
              "correcta": 0,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 17.",
              "resultado": "Criterio elegido para 17: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 17, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 1 × 7",
                "Restar las cifras entre sí",
                "Sumar 1 + 7",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 17 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 7"
            },
            {
              "pregunta": "Calcula: 1 + 7 =",
              "opciones": [
                "8",
                "7",
                "6",
                "5"
              ],
              "correcta": 0,
              "ayuda": "Suma 1 + 7.",
              "resultado": "1 + 7 = 8"
            },
            {
              "pregunta": "¿La cifra 8 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 8 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 8 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿269 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (8) no es múltiplo de 3, 269 tampoco es múltiplo de 3.",
              "resultado": "269 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 106,
          "numero": 438,
          "cifras": 3,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 438 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 438 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 438: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 438, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Fijarnos solo en la primera cifra (4)",
                "Multiplicar 4 × 3 × 8",
                "Sumar 4 + 3 + 8"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 438 y súmalas entre sí.",
              "resultado": "Suma planteada: 4 + 3 + 8"
            },
            {
              "pregunta": "Calcula: 4 + 3 + 8 =",
              "opciones": [
                "13",
                "12",
                "15",
                "16"
              ],
              "correcta": 2,
              "ayuda": "Hazlo por partes: 4 + 3 = 7, y 7 + 8 = 15.",
              "resultado": "4 + 3 + 8 = 15"
            },
            {
              "pregunta": "Para que 438 sea múltiplo de 3, ¿el número calculado (15) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 15 es múltiplo de 3, entonces 438 también lo será. Como 15 tiene dos cifras, volvemos a aplicar el mismo proceso con 15.",
              "resultado": "Comprobamos si 15 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 15 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número",
                "Mirar si es un número impar"
              ],
              "correcta": 1,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 15.",
              "resultado": "Criterio elegido para 15: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 15, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 5 final",
                "Restar las cifras entre sí",
                "Sumar 1 + 5",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 15 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 5"
            },
            {
              "pregunta": "Calcula: 1 + 5 =",
              "opciones": [
                "5",
                "9",
                "8",
                "6"
              ],
              "correcta": 3,
              "ayuda": "Suma 1 + 5.",
              "resultado": "1 + 5 = 6"
            },
            {
              "pregunta": "¿La cifra 6 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 6 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 6 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿438 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (6) es múltiplo de 3, 438 también es múltiplo de 3.",
              "resultado": "438 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 107,
          "numero": 2697,
          "cifras": 4,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 2697 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 2697 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Ver si empieza por 3, 6 o 9",
                "Comprobar si termina en 3",
                "Contar cuántas cifras tiene el número"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 2697: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 2697, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 2 + 6 + 9 + 7",
                "Restar las cifras entre sí",
                "Fijarnos solo en la primera cifra (2)",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 2697 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 6 + 9 + 7"
            },
            {
              "pregunta": "Calcula: 2 + 6 + 9 + 7 =",
              "opciones": [
                "23",
                "21",
                "22",
                "24"
              ],
              "correcta": 3,
              "ayuda": "Hazlo por partes: 2 + 6 = 8, y 8 + 9 = 17, y 17 + 7 = 24.",
              "resultado": "2 + 6 + 9 + 7 = 24"
            },
            {
              "pregunta": "Para que 2697 sea múltiplo de 3, ¿el número calculado (24) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 24 es múltiplo de 3, entonces 2697 también lo será. Como 24 tiene dos cifras, volvemos a aplicar el mismo proceso con 24.",
              "resultado": "Comprobamos si 24 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 24 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Contar cuántas cifras tiene el número",
                "Restar la primera cifra a la última",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 24.",
              "resultado": "Criterio elegido para 24: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 24, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 2 × 4",
                "Contar cuántas cifras pares tiene",
                "Sumar 2 + 4",
                "Fijarnos solo en la primera cifra (2)"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 24 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 4"
            },
            {
              "pregunta": "Calcula: 2 + 4 =",
              "opciones": [
                "5",
                "3",
                "9",
                "6"
              ],
              "correcta": 3,
              "ayuda": "Suma 2 + 4.",
              "resultado": "2 + 4 = 6"
            },
            {
              "pregunta": "¿La cifra 6 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 6 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 6 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿2697 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (6) es múltiplo de 3, 2697 también es múltiplo de 3.",
              "resultado": "2697 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 108,
          "numero": 3584,
          "cifras": 4,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 3584 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 3584 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 3584: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 3584, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Sumar 3 + 5 + 8 + 4",
                "Quedarnos solo con el 4 final",
                "Multiplicar 3 × 5 × 8 × 4"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 3584 y súmalas entre sí.",
              "resultado": "Suma planteada: 3 + 5 + 8 + 4"
            },
            {
              "pregunta": "Calcula: 3 + 5 + 8 + 4 =",
              "opciones": [
                "22",
                "18",
                "21",
                "20"
              ],
              "correcta": 3,
              "ayuda": "Hazlo por partes: 3 + 5 = 8, y 8 + 8 = 16, y 16 + 4 = 20.",
              "resultado": "3 + 5 + 8 + 4 = 20"
            },
            {
              "pregunta": "Para que 3584 sea múltiplo de 3, ¿el número calculado (20) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 20 es múltiplo de 3, entonces 3584 también lo será. Como 20 tiene dos cifras, volvemos a aplicar el mismo proceso con 20.",
              "resultado": "Comprobamos si 20 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 20 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Comprobar si termina en 3",
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 20.",
              "resultado": "Criterio elegido para 20: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 20, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (2)",
                "Sumar 2 + 0",
                "Contar cuántas cifras pares tiene",
                "Quedarnos solo con el 0 final"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 20 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 0"
            },
            {
              "pregunta": "Calcula: 2 + 0 =",
              "opciones": [
                "1",
                "2",
                "0",
                "5"
              ],
              "correcta": 1,
              "ayuda": "Suma 2 + 0.",
              "resultado": "2 + 0 = 2"
            },
            {
              "pregunta": "¿La cifra 2 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 2 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 2 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿3584 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (2) no es múltiplo de 3, 3584 tampoco es múltiplo de 3.",
              "resultado": "3584 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 109,
          "numero": 50538,
          "cifras": 5,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 50538 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 50538 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Mirar si es un número impar",
                "Restar la primera cifra a la última"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 50538: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 50538, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 5 × 0 × 5 × 3 × 8",
                "Quedarnos solo con el 8 final",
                "Sumar 5 + 0 + 5 + 3 + 8",
                "Fijarnos solo en la primera cifra (5)"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 50538 y súmalas entre sí.",
              "resultado": "Suma planteada: 5 + 0 + 5 + 3 + 8"
            },
            {
              "pregunta": "Calcula: 5 + 0 + 5 + 3 + 8 =",
              "opciones": [
                "23",
                "19",
                "24",
                "21"
              ],
              "correcta": 3,
              "ayuda": "Hazlo por partes: 5 + 0 = 5, y 5 + 5 = 10, y 10 + 3 = 13, y 13 + 8 = 21.",
              "resultado": "5 + 0 + 5 + 3 + 8 = 21"
            },
            {
              "pregunta": "Para que 50538 sea múltiplo de 3, ¿el número calculado (21) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 21 es múltiplo de 3, entonces 50538 también lo será. Como 21 tiene dos cifras, volvemos a aplicar el mismo proceso con 21.",
              "resultado": "Comprobamos si 21 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 21 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Ver si empieza por 3, 6 o 9",
                "Restar la primera cifra a la última",
                "Contar cuántas cifras tiene el número"
              ],
              "correcta": 0,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 21.",
              "resultado": "Criterio elegido para 21: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 21, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 2 + 1",
                "Multiplicar 2 × 1",
                "Quedarnos solo con el 1 final",
                "Restar las cifras entre sí"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 21 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 1"
            },
            {
              "pregunta": "Calcula: 2 + 1 =",
              "opciones": [
                "5",
                "6",
                "2",
                "3"
              ],
              "correcta": 3,
              "ayuda": "Suma 2 + 1.",
              "resultado": "2 + 1 = 3"
            },
            {
              "pregunta": "¿La cifra 3 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 3 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 3 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿50538 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (3) es múltiplo de 3, 50538 también es múltiplo de 3.",
              "resultado": "50538 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 110,
          "numero": 3144,
          "cifras": 4,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 3144 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 3144 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Contar cuántas cifras tiene el número",
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 3144: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 3144, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 3 × 1 × 4 × 4",
                "Quedarnos solo con el 4 final",
                "Sumar 3 + 1 + 4 + 4",
                "Restar las cifras entre sí"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 3144 y súmalas entre sí.",
              "resultado": "Suma planteada: 3 + 1 + 4 + 4"
            },
            {
              "pregunta": "Calcula: 3 + 1 + 4 + 4 =",
              "opciones": [
                "12",
                "14",
                "15",
                "9"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 3 + 1 = 4, y 4 + 4 = 8, y 8 + 4 = 12.",
              "resultado": "3 + 1 + 4 + 4 = 12"
            },
            {
              "pregunta": "Para que 3144 sea múltiplo de 3, ¿el número calculado (12) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 12 es múltiplo de 3, entonces 3144 también lo será. Como 12 tiene dos cifras, volvemos a aplicar el mismo proceso con 12.",
              "resultado": "Comprobamos si 12 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 12 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3",
                "Ver si empieza por 3, 6 o 9",
                "Fijarse en la última cifra"
              ],
              "correcta": 0,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 12.",
              "resultado": "Criterio elegido para 12: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 12, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Restar las cifras entre sí",
                "Sumar 1 + 2",
                "Quedarnos solo con el 2 final"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 12 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 2"
            },
            {
              "pregunta": "Calcula: 1 + 2 =",
              "opciones": [
                "3",
                "4",
                "0",
                "2"
              ],
              "correcta": 0,
              "ayuda": "Suma 1 + 2.",
              "resultado": "1 + 2 = 3"
            },
            {
              "pregunta": "¿La cifra 3 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 3 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 3 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿3144 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (3) es múltiplo de 3, 3144 también es múltiplo de 3.",
              "resultado": "3144 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 111,
          "numero": 49363,
          "cifras": 5,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 49363 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 49363 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Restar la primera cifra a la última",
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 49363: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 49363, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 4 + 9 + 3 + 6 + 3",
                "Fijarnos solo en la primera cifra (4)",
                "Contar cuántas cifras pares tiene",
                "Multiplicar 4 × 9 × 3 × 6 × 3"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 49363 y súmalas entre sí.",
              "resultado": "Suma planteada: 4 + 9 + 3 + 6 + 3"
            },
            {
              "pregunta": "Calcula: 4 + 9 + 3 + 6 + 3 =",
              "opciones": [
                "25",
                "26",
                "23",
                "22"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 4 + 9 = 13, y 13 + 3 = 16, y 16 + 6 = 22, y 22 + 3 = 25.",
              "resultado": "4 + 9 + 3 + 6 + 3 = 25"
            },
            {
              "pregunta": "Para que 49363 sea múltiplo de 3, ¿el número calculado (25) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 25 es múltiplo de 3, entonces 49363 también lo será. Como 25 tiene dos cifras, volvemos a aplicar el mismo proceso con 25.",
              "resultado": "Comprobamos si 25 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 25 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3",
                "Fijarse en la última cifra"
              ],
              "correcta": 1,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 25.",
              "resultado": "Criterio elegido para 25: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 25, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 5 final",
                "Sumar 2 + 5",
                "Fijarnos solo en la primera cifra (2)",
                "Multiplicar 2 × 5"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 25 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 5"
            },
            {
              "pregunta": "Calcula: 2 + 5 =",
              "opciones": [
                "4",
                "5",
                "6",
                "7"
              ],
              "correcta": 3,
              "ayuda": "Suma 2 + 5.",
              "resultado": "2 + 5 = 7"
            },
            {
              "pregunta": "¿La cifra 7 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 7 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 7 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿49363 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (7) no es múltiplo de 3, 49363 tampoco es múltiplo de 3.",
              "resultado": "49363 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 112,
          "numero": 8491,
          "cifras": 4,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 8491 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 8491 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Mirar si es un número impar",
                "Comprobar si termina en 3",
                "Ver si empieza por 3, 6 o 9"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 8491: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 8491, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 8 + 4 + 9 + 1",
                "Multiplicar 8 × 4 × 9 × 1",
                "Fijarnos solo en la primera cifra (8)",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 8491 y súmalas entre sí.",
              "resultado": "Suma planteada: 8 + 4 + 9 + 1"
            },
            {
              "pregunta": "Calcula: 8 + 4 + 9 + 1 =",
              "opciones": [
                "21",
                "22",
                "24",
                "23"
              ],
              "correcta": 1,
              "ayuda": "Hazlo por partes: 8 + 4 = 12, y 12 + 9 = 21, y 21 + 1 = 22.",
              "resultado": "8 + 4 + 9 + 1 = 22"
            },
            {
              "pregunta": "Para que 8491 sea múltiplo de 3, ¿el número calculado (22) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 22 es múltiplo de 3, entonces 8491 también lo será. Como 22 tiene dos cifras, volvemos a aplicar el mismo proceso con 22.",
              "resultado": "Comprobamos si 22 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 22 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3",
                "Restar la primera cifra a la última"
              ],
              "correcta": 1,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 22.",
              "resultado": "Criterio elegido para 22: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 22, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 2 + 2",
                "Contar cuántas cifras pares tiene",
                "Multiplicar 2 × 2",
                "Quedarnos solo con el 2 final"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 22 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 2"
            },
            {
              "pregunta": "Calcula: 2 + 2 =",
              "opciones": [
                "7",
                "1",
                "4",
                "5"
              ],
              "correcta": 2,
              "ayuda": "Suma 2 + 2.",
              "resultado": "2 + 2 = 4"
            },
            {
              "pregunta": "¿La cifra 4 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 4 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 4 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿8491 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (4) no es múltiplo de 3, 8491 tampoco es múltiplo de 3.",
              "resultado": "8491 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 113,
          "numero": 99,
          "cifras": 2,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 99 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 99 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Fijarse en la última cifra",
                "Restar la primera cifra a la última",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 99: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 99, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 9 + 9",
                "Multiplicar 9 × 9",
                "Contar cuántas cifras pares tiene",
                "Quedarnos solo con el 9 final"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 99 y súmalas entre sí.",
              "resultado": "Suma planteada: 9 + 9"
            },
            {
              "pregunta": "Calcula: 9 + 9 =",
              "opciones": [
                "18",
                "21",
                "16",
                "20"
              ],
              "correcta": 0,
              "ayuda": "Suma 9 + 9.",
              "resultado": "9 + 9 = 18"
            },
            {
              "pregunta": "Para que 99 sea múltiplo de 3, ¿el número calculado (18) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 18 es múltiplo de 3, entonces 99 también lo será. Como 18 tiene dos cifras, volvemos a aplicar el mismo proceso con 18.",
              "resultado": "Comprobamos si 18 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 18 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene el número",
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 18.",
              "resultado": "Criterio elegido para 18: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 18, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 1 × 8",
                "Restar las cifras entre sí",
                "Quedarnos solo con el 8 final",
                "Sumar 1 + 8"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 18 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 8"
            },
            {
              "pregunta": "Calcula: 1 + 8 =",
              "opciones": [
                "8",
                "11",
                "10",
                "9"
              ],
              "correcta": 3,
              "ayuda": "Suma 1 + 8.",
              "resultado": "1 + 8 = 9"
            },
            {
              "pregunta": "¿La cifra 9 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 9 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 9 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿99 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (9) es múltiplo de 3, 99 también es múltiplo de 3.",
              "resultado": "99 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 114,
          "numero": 47,
          "cifras": 2,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 47 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 47 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Mirar si es un número impar",
                "Ver si empieza por 3, 6 o 9"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 47: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 47, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 7 final",
                "Contar cuántas cifras pares tiene",
                "Sumar 4 + 7",
                "Fijarnos solo en la primera cifra (4)"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 47 y súmalas entre sí.",
              "resultado": "Suma planteada: 4 + 7"
            },
            {
              "pregunta": "Calcula: 4 + 7 =",
              "opciones": [
                "10",
                "13",
                "11",
                "14"
              ],
              "correcta": 2,
              "ayuda": "Suma 4 + 7.",
              "resultado": "4 + 7 = 11"
            },
            {
              "pregunta": "Para que 47 sea múltiplo de 3, ¿el número calculado (11) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 11 es múltiplo de 3, entonces 47 también lo será. Como 11 tiene dos cifras, volvemos a aplicar el mismo proceso con 11.",
              "resultado": "Comprobamos si 11 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 11 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Fijarse en la última cifra",
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 11.",
              "resultado": "Criterio elegido para 11: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 11, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 1 + 1",
                "Fijarnos solo en la primera cifra (1)",
                "Contar cuántas cifras pares tiene",
                "Restar las cifras entre sí"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 11 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 1"
            },
            {
              "pregunta": "Calcula: 1 + 1 =",
              "opciones": [
                "0",
                "1",
                "3",
                "2"
              ],
              "correcta": 3,
              "ayuda": "Suma 1 + 1.",
              "resultado": "1 + 1 = 2"
            },
            {
              "pregunta": "¿La cifra 2 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 2 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 2 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿47 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (2) no es múltiplo de 3, 47 tampoco es múltiplo de 3.",
              "resultado": "47 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 115,
          "numero": 96951,
          "cifras": 5,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 96951 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 96951 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 96951: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 96951, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (9)",
                "Quedarnos solo con el 1 final",
                "Sumar 9 + 6 + 9 + 5 + 1",
                "Multiplicar 9 × 6 × 9 × 5 × 1"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 96951 y súmalas entre sí.",
              "resultado": "Suma planteada: 9 + 6 + 9 + 5 + 1"
            },
            {
              "pregunta": "Calcula: 9 + 6 + 9 + 5 + 1 =",
              "opciones": [
                "30",
                "27",
                "33",
                "29"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 9 + 6 = 15, y 15 + 9 = 24, y 24 + 5 = 29, y 29 + 1 = 30.",
              "resultado": "9 + 6 + 9 + 5 + 1 = 30"
            },
            {
              "pregunta": "Para que 96951 sea múltiplo de 3, ¿el número calculado (30) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 30 es múltiplo de 3, entonces 96951 también lo será. Como 30 tiene dos cifras, volvemos a aplicar el mismo proceso con 30.",
              "resultado": "Comprobamos si 30 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 30 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Mirar si es un número impar",
                "Restar la primera cifra a la última",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 30.",
              "resultado": "Criterio elegido para 30: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 30, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 0 final",
                "Fijarnos solo en la primera cifra (3)",
                "Sumar 3 + 0",
                "Multiplicar 3 × 0"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 30 y súmalas entre sí.",
              "resultado": "Suma planteada: 3 + 0"
            },
            {
              "pregunta": "Calcula: 3 + 0 =",
              "opciones": [
                "0",
                "5",
                "1",
                "3"
              ],
              "correcta": 3,
              "ayuda": "Suma 3 + 0.",
              "resultado": "3 + 0 = 3"
            },
            {
              "pregunta": "¿La cifra 3 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 3 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 3 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿96951 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (3) es múltiplo de 3, 96951 también es múltiplo de 3.",
              "resultado": "96951 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 116,
          "numero": 9966,
          "cifras": 4,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 9966 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 9966 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Ver si empieza por 3, 6 o 9"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 9966: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 9966, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 6 final",
                "Fijarnos solo en la primera cifra (9)",
                "Restar las cifras entre sí",
                "Sumar 9 + 9 + 6 + 6"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 9966 y súmalas entre sí.",
              "resultado": "Suma planteada: 9 + 9 + 6 + 6"
            },
            {
              "pregunta": "Calcula: 9 + 9 + 6 + 6 =",
              "opciones": [
                "31",
                "28",
                "27",
                "30"
              ],
              "correcta": 3,
              "ayuda": "Hazlo por partes: 9 + 9 = 18, y 18 + 6 = 24, y 24 + 6 = 30.",
              "resultado": "9 + 9 + 6 + 6 = 30"
            },
            {
              "pregunta": "Para que 9966 sea múltiplo de 3, ¿el número calculado (30) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 30 es múltiplo de 3, entonces 9966 también lo será. Como 30 tiene dos cifras, volvemos a aplicar el mismo proceso con 30.",
              "resultado": "Comprobamos si 30 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 30 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3",
                "Restar la primera cifra a la última",
                "Contar cuántas cifras tiene el número"
              ],
              "correcta": 0,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 30.",
              "resultado": "Criterio elegido para 30: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 30, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Restar las cifras entre sí",
                "Sumar 3 + 0",
                "Quedarnos solo con el 0 final"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 30 y súmalas entre sí.",
              "resultado": "Suma planteada: 3 + 0"
            },
            {
              "pregunta": "Calcula: 3 + 0 =",
              "opciones": [
                "3",
                "6",
                "2",
                "4"
              ],
              "correcta": 0,
              "ayuda": "Suma 3 + 0.",
              "resultado": "3 + 0 = 3"
            },
            {
              "pregunta": "¿La cifra 3 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 3 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 3 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿9966 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (3) es múltiplo de 3, 9966 también es múltiplo de 3.",
              "resultado": "9966 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 117,
          "numero": 2127,
          "cifras": 4,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 2127 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 2127 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Mirar si es un número impar",
                "Fijarse en la última cifra"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 2127: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 2127, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (2)",
                "Contar cuántas cifras pares tiene",
                "Multiplicar 2 × 1 × 2 × 7",
                "Sumar 2 + 1 + 2 + 7"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 2127 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 1 + 2 + 7"
            },
            {
              "pregunta": "Calcula: 2 + 1 + 2 + 7 =",
              "opciones": [
                "9",
                "15",
                "13",
                "12"
              ],
              "correcta": 3,
              "ayuda": "Hazlo por partes: 2 + 1 = 3, y 3 + 2 = 5, y 5 + 7 = 12.",
              "resultado": "2 + 1 + 2 + 7 = 12"
            },
            {
              "pregunta": "Para que 2127 sea múltiplo de 3, ¿el número calculado (12) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 12 es múltiplo de 3, entonces 2127 también lo será. Como 12 tiene dos cifras, volvemos a aplicar el mismo proceso con 12.",
              "resultado": "Comprobamos si 12 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 12 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Ver si empieza por 3, 6 o 9",
                "Restar la primera cifra a la última",
                "Contar cuántas cifras tiene el número"
              ],
              "correcta": 0,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 12.",
              "resultado": "Criterio elegido para 12: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 12, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 1 × 2",
                "Sumar 1 + 2",
                "Fijarnos solo en la primera cifra (1)",
                "Restar las cifras entre sí"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 12 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 2"
            },
            {
              "pregunta": "Calcula: 1 + 2 =",
              "opciones": [
                "1",
                "4",
                "5",
                "3"
              ],
              "correcta": 3,
              "ayuda": "Suma 1 + 2.",
              "resultado": "1 + 2 = 3"
            },
            {
              "pregunta": "¿La cifra 3 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 3 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 3 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿2127 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (3) es múltiplo de 3, 2127 también es múltiplo de 3.",
              "resultado": "2127 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 118,
          "numero": 1590,
          "cifras": 4,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 1590 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 1590 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Contar cuántas cifras tiene el número",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 1590: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 1590, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Sumar 1 + 5 + 9 + 0",
                "Quedarnos solo con el 0 final",
                "Multiplicar 1 × 5 × 9 × 0"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 1590 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 5 + 9 + 0"
            },
            {
              "pregunta": "Calcula: 1 + 5 + 9 + 0 =",
              "opciones": [
                "15",
                "17",
                "13",
                "18"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 1 + 5 = 6, y 6 + 9 = 15, y 15 + 0 = 15.",
              "resultado": "1 + 5 + 9 + 0 = 15"
            },
            {
              "pregunta": "Para que 1590 sea múltiplo de 3, ¿el número calculado (15) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 15 es múltiplo de 3, entonces 1590 también lo será. Como 15 tiene dos cifras, volvemos a aplicar el mismo proceso con 15.",
              "resultado": "Comprobamos si 15 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 15 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última"
              ],
              "correcta": 2,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 15.",
              "resultado": "Criterio elegido para 15: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 15, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (1)",
                "Sumar 1 + 5",
                "Restar las cifras entre sí",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 15 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 5"
            },
            {
              "pregunta": "Calcula: 1 + 5 =",
              "opciones": [
                "3",
                "6",
                "7",
                "8"
              ],
              "correcta": 1,
              "ayuda": "Suma 1 + 5.",
              "resultado": "1 + 5 = 6"
            },
            {
              "pregunta": "¿La cifra 6 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 6 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 6 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿1590 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (6) es múltiplo de 3, 1590 también es múltiplo de 3.",
              "resultado": "1590 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 119,
          "numero": 2200,
          "cifras": 4,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 2200 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 2200 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Comprobar si termina en 3",
                "Restar la primera cifra a la última",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 2200: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 2200, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 2 + 2 + 0 + 0",
                "Multiplicar 2 × 2 × 0 × 0",
                "Fijarnos solo en la primera cifra (2)",
                "Restar las cifras entre sí"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 2200 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 2 + 0 + 0"
            },
            {
              "pregunta": "Calcula: 2 + 2 + 0 + 0 =",
              "opciones": [
                "1",
                "5",
                "4",
                "2"
              ],
              "correcta": 2,
              "ayuda": "Hazlo por partes: 2 + 2 = 4, y 4 + 0 = 4, y 4 + 0 = 4.",
              "resultado": "2 + 2 + 0 + 0 = 4"
            },
            {
              "pregunta": "¿La cifra 4 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 4 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 4 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿2200 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (4) no es múltiplo de 3, 2200 tampoco es múltiplo de 3.",
              "resultado": "2200 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 120,
          "numero": 25,
          "cifras": 2,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 25 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 25 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas cifras tiene el número",
                "Restar la primera cifra a la última",
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 25: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 25, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 5 final",
                "Sumar 2 + 5",
                "Contar cuántas cifras pares tiene",
                "Multiplicar 2 × 5"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 25 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 5"
            },
            {
              "pregunta": "Calcula: 2 + 5 =",
              "opciones": [
                "7",
                "6",
                "9",
                "8"
              ],
              "correcta": 0,
              "ayuda": "Suma 2 + 5.",
              "resultado": "2 + 5 = 7"
            },
            {
              "pregunta": "¿La cifra 7 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 7 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 7 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿25 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (7) no es múltiplo de 3, 25 tampoco es múltiplo de 3.",
              "resultado": "25 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 121,
          "numero": 645,
          "cifras": 3,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 645 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 645 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3",
                "Mirar si es un número impar"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 645: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 645, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 6 + 4 + 5",
                "Fijarnos solo en la primera cifra (6)",
                "Contar cuántas cifras pares tiene",
                "Multiplicar 6 × 4 × 5"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 645 y súmalas entre sí.",
              "resultado": "Suma planteada: 6 + 4 + 5"
            },
            {
              "pregunta": "Calcula: 6 + 4 + 5 =",
              "opciones": [
                "15",
                "16",
                "17",
                "18"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 6 + 4 = 10, y 10 + 5 = 15.",
              "resultado": "6 + 4 + 5 = 15"
            },
            {
              "pregunta": "Para que 645 sea múltiplo de 3, ¿el número calculado (15) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 15 es múltiplo de 3, entonces 645 también lo será. Como 15 tiene dos cifras, volvemos a aplicar el mismo proceso con 15.",
              "resultado": "Comprobamos si 15 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 15 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Restar la primera cifra a la última",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 15.",
              "resultado": "Criterio elegido para 15: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 15, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Sumar 1 + 5",
                "Fijarnos solo en la primera cifra (1)",
                "Multiplicar 1 × 5"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 15 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 5"
            },
            {
              "pregunta": "Calcula: 1 + 5 =",
              "opciones": [
                "3",
                "5",
                "9",
                "6"
              ],
              "correcta": 3,
              "ayuda": "Suma 1 + 5.",
              "resultado": "1 + 5 = 6"
            },
            {
              "pregunta": "¿La cifra 6 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 6 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 6 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿645 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (6) es múltiplo de 3, 645 también es múltiplo de 3.",
              "resultado": "645 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 122,
          "numero": 228,
          "cifras": 3,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 228 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 228 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas cifras tiene el número",
                "Fijarse en la última cifra",
                "Restar la primera cifra a la última",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 228: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 228, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 2 × 2 × 8",
                "Quedarnos solo con el 8 final",
                "Fijarnos solo en la primera cifra (2)",
                "Sumar 2 + 2 + 8"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 228 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 2 + 8"
            },
            {
              "pregunta": "Calcula: 2 + 2 + 8 =",
              "opciones": [
                "10",
                "15",
                "13",
                "12"
              ],
              "correcta": 3,
              "ayuda": "Hazlo por partes: 2 + 2 = 4, y 4 + 8 = 12.",
              "resultado": "2 + 2 + 8 = 12"
            },
            {
              "pregunta": "Para que 228 sea múltiplo de 3, ¿el número calculado (12) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 12 es múltiplo de 3, entonces 228 también lo será. Como 12 tiene dos cifras, volvemos a aplicar el mismo proceso con 12.",
              "resultado": "Comprobamos si 12 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 12 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Mirar si es un número impar",
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene el número"
              ],
              "correcta": 0,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 12.",
              "resultado": "Criterio elegido para 12: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 12, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Sumar 1 + 2",
                "Fijarnos solo en la primera cifra (1)",
                "Multiplicar 1 × 2"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 12 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 2"
            },
            {
              "pregunta": "Calcula: 1 + 2 =",
              "opciones": [
                "0",
                "2",
                "3",
                "6"
              ],
              "correcta": 2,
              "ayuda": "Suma 1 + 2.",
              "resultado": "1 + 2 = 3"
            },
            {
              "pregunta": "¿La cifra 3 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 3 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 3 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿228 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (3) es múltiplo de 3, 228 también es múltiplo de 3.",
              "resultado": "228 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 123,
          "numero": 2,
          "cifras": 1,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 2 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 2 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene el número"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 2: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "¿El número 2 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 2 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "El número 2 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿2 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como 2 no está en la tabla del 3, 2 no es múltiplo de 3.",
              "resultado": "2 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 124,
          "numero": 159,
          "cifras": 3,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 159 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 159 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Mirar si es un número impar"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 159: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 159, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 1 + 5 + 9",
                "Contar cuántas cifras pares tiene",
                "Restar las cifras entre sí",
                "Multiplicar 1 × 5 × 9"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 159 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 5 + 9"
            },
            {
              "pregunta": "Calcula: 1 + 5 + 9 =",
              "opciones": [
                "15",
                "18",
                "17",
                "12"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 1 + 5 = 6, y 6 + 9 = 15.",
              "resultado": "1 + 5 + 9 = 15"
            },
            {
              "pregunta": "Para que 159 sea múltiplo de 3, ¿el número calculado (15) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 15 es múltiplo de 3, entonces 159 también lo será. Como 15 tiene dos cifras, volvemos a aplicar el mismo proceso con 15.",
              "resultado": "Comprobamos si 15 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 15 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Ver si empieza por 3, 6 o 9",
                "Mirar si es un número impar"
              ],
              "correcta": 1,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 15.",
              "resultado": "Criterio elegido para 15: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 15, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 5 final",
                "Restar las cifras entre sí",
                "Contar cuántas cifras pares tiene",
                "Sumar 1 + 5"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 15 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 5"
            },
            {
              "pregunta": "Calcula: 1 + 5 =",
              "opciones": [
                "4",
                "3",
                "6",
                "5"
              ],
              "correcta": 2,
              "ayuda": "Suma 1 + 5.",
              "resultado": "1 + 5 = 6"
            },
            {
              "pregunta": "¿La cifra 6 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 6 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 6 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿159 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (6) es múltiplo de 3, 159 también es múltiplo de 3.",
              "resultado": "159 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 125,
          "numero": 35825,
          "cifras": 5,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 35825 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 35825 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra",
                "Restar la primera cifra a la última"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 35825: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 35825, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Sumar 3 + 5 + 8 + 2 + 5",
                "Multiplicar 3 × 5 × 8 × 2 × 5",
                "Fijarnos solo en la primera cifra (3)"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 35825 y súmalas entre sí.",
              "resultado": "Suma planteada: 3 + 5 + 8 + 2 + 5"
            },
            {
              "pregunta": "Calcula: 3 + 5 + 8 + 2 + 5 =",
              "opciones": [
                "23",
                "20",
                "26",
                "24"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 3 + 5 = 8, y 8 + 8 = 16, y 16 + 2 = 18, y 18 + 5 = 23.",
              "resultado": "3 + 5 + 8 + 2 + 5 = 23"
            },
            {
              "pregunta": "Para que 35825 sea múltiplo de 3, ¿el número calculado (23) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 23 es múltiplo de 3, entonces 35825 también lo será. Como 23 tiene dos cifras, volvemos a aplicar el mismo proceso con 23.",
              "resultado": "Comprobamos si 23 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 23 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3",
                "Mirar si es un número impar",
                "Restar la primera cifra a la última"
              ],
              "correcta": 0,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 23.",
              "resultado": "Criterio elegido para 23: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 23, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 2 + 3",
                "Multiplicar 2 × 3",
                "Restar las cifras entre sí",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 23 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 3"
            },
            {
              "pregunta": "Calcula: 2 + 3 =",
              "opciones": [
                "6",
                "5",
                "8",
                "7"
              ],
              "correcta": 1,
              "ayuda": "Suma 2 + 3.",
              "resultado": "2 + 3 = 5"
            },
            {
              "pregunta": "¿La cifra 5 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 5 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 5 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿35825 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (5) no es múltiplo de 3, 35825 tampoco es múltiplo de 3.",
              "resultado": "35825 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 126,
          "numero": 9808,
          "cifras": 4,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 9808 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 9808 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Ver si empieza por 3, 6 o 9",
                "Contar cuántas cifras tiene el número",
                "Mirar si es un número impar"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 9808: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 9808, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 9 + 8 + 0 + 8",
                "Contar cuántas cifras pares tiene",
                "Quedarnos solo con el 8 final",
                "Restar las cifras entre sí"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 9808 y súmalas entre sí.",
              "resultado": "Suma planteada: 9 + 8 + 0 + 8"
            },
            {
              "pregunta": "Calcula: 9 + 8 + 0 + 8 =",
              "opciones": [
                "26",
                "24",
                "25",
                "27"
              ],
              "correcta": 2,
              "ayuda": "Hazlo por partes: 9 + 8 = 17, y 17 + 0 = 17, y 17 + 8 = 25.",
              "resultado": "9 + 8 + 0 + 8 = 25"
            },
            {
              "pregunta": "Para que 9808 sea múltiplo de 3, ¿el número calculado (25) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 25 es múltiplo de 3, entonces 9808 también lo será. Como 25 tiene dos cifras, volvemos a aplicar el mismo proceso con 25.",
              "resultado": "Comprobamos si 25 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 25 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Contar cuántas cifras tiene el número",
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 25.",
              "resultado": "Criterio elegido para 25: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 25, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 5 final",
                "Sumar 2 + 5",
                "Restar las cifras entre sí",
                "Multiplicar 2 × 5"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 25 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 5"
            },
            {
              "pregunta": "Calcula: 2 + 5 =",
              "opciones": [
                "9",
                "5",
                "8",
                "7"
              ],
              "correcta": 3,
              "ayuda": "Suma 2 + 5.",
              "resultado": "2 + 5 = 7"
            },
            {
              "pregunta": "¿La cifra 7 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 7 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 7 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿9808 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (7) no es múltiplo de 3, 9808 tampoco es múltiplo de 3.",
              "resultado": "9808 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 127,
          "numero": 586,
          "cifras": 3,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 586 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 586 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Mirar si es un número impar",
                "Restar la primera cifra a la última",
                "Contar cuántas cifras tiene el número"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 586: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 586, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Sumar 5 + 8 + 6",
                "Quedarnos solo con el 6 final",
                "Fijarnos solo en la primera cifra (5)"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 586 y súmalas entre sí.",
              "resultado": "Suma planteada: 5 + 8 + 6"
            },
            {
              "pregunta": "Calcula: 5 + 8 + 6 =",
              "opciones": [
                "16",
                "19",
                "22",
                "17"
              ],
              "correcta": 1,
              "ayuda": "Hazlo por partes: 5 + 8 = 13, y 13 + 6 = 19.",
              "resultado": "5 + 8 + 6 = 19"
            },
            {
              "pregunta": "Para que 586 sea múltiplo de 3, ¿el número calculado (19) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 19 es múltiplo de 3, entonces 586 también lo será. Como 19 tiene dos cifras, volvemos a aplicar el mismo proceso con 19.",
              "resultado": "Comprobamos si 19 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 19 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene el número",
                "Comprobar si termina en 3"
              ],
              "correcta": 0,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 19.",
              "resultado": "Criterio elegido para 19: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 19, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 1 × 9",
                "Sumar 1 + 9",
                "Quedarnos solo con el 9 final",
                "Fijarnos solo en la primera cifra (1)"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 19 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 9"
            },
            {
              "pregunta": "Calcula: 1 + 9 =",
              "opciones": [
                "13",
                "12",
                "7",
                "10"
              ],
              "correcta": 3,
              "ayuda": "Suma 1 + 9.",
              "resultado": "1 + 9 = 10"
            },
            {
              "pregunta": "Para que 19 sea múltiplo de 3, ¿el número calculado (10) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 10 es múltiplo de 3, entonces 19 también lo será. Como 10 tiene dos cifras, volvemos a aplicar el mismo proceso con 10.",
              "resultado": "Comprobamos si 10 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 10 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Ver si empieza por 3, 6 o 9",
                "Restar la primera cifra a la última",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 10.",
              "resultado": "Criterio elegido para 10: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 10, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 0 final",
                "Fijarnos solo en la primera cifra (1)",
                "Sumar 1 + 0",
                "Multiplicar 1 × 0"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 10 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 0"
            },
            {
              "pregunta": "Calcula: 1 + 0 =",
              "opciones": [
                "4",
                "2",
                "3",
                "1"
              ],
              "correcta": 3,
              "ayuda": "Suma 1 + 0.",
              "resultado": "1 + 0 = 1"
            },
            {
              "pregunta": "¿La cifra 1 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 1 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 1 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿586 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (1) no es múltiplo de 3, 586 tampoco es múltiplo de 3.",
              "resultado": "586 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 128,
          "numero": 231,
          "cifras": 3,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 231 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 231 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Ver si empieza por 3, 6 o 9",
                "Mirar si es un número impar",
                "Fijarse en la última cifra"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 231: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 231, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 2 + 3 + 1",
                "Contar cuántas cifras pares tiene",
                "Quedarnos solo con el 1 final",
                "Restar las cifras entre sí"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 231 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 3 + 1"
            },
            {
              "pregunta": "Calcula: 2 + 3 + 1 =",
              "opciones": [
                "3",
                "5",
                "7",
                "6"
              ],
              "correcta": 3,
              "ayuda": "Hazlo por partes: 2 + 3 = 5, y 5 + 1 = 6.",
              "resultado": "2 + 3 + 1 = 6"
            },
            {
              "pregunta": "¿La cifra 6 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 6 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 6 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿231 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (6) es múltiplo de 3, 231 también es múltiplo de 3.",
              "resultado": "231 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 129,
          "numero": 81,
          "cifras": 2,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 81 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 81 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Ver si empieza por 3, 6 o 9",
                "Contar cuántas cifras tiene el número",
                "Restar la primera cifra a la última"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 81: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 81, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (8)",
                "Restar las cifras entre sí",
                "Sumar 8 + 1",
                "Quedarnos solo con el 1 final"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 81 y súmalas entre sí.",
              "resultado": "Suma planteada: 8 + 1"
            },
            {
              "pregunta": "Calcula: 8 + 1 =",
              "opciones": [
                "11",
                "9",
                "7",
                "12"
              ],
              "correcta": 1,
              "ayuda": "Suma 8 + 1.",
              "resultado": "8 + 1 = 9"
            },
            {
              "pregunta": "¿La cifra 9 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 9 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 9 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿81 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (9) es múltiplo de 3, 81 también es múltiplo de 3.",
              "resultado": "81 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 130,
          "numero": 180,
          "cifras": 3,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 180 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 180 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Mirar si es un número impar",
                "Contar cuántas cifras tiene el número",
                "Restar la primera cifra a la última"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 180: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 180, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 1 × 8 × 0",
                "Restar las cifras entre sí",
                "Contar cuántas cifras pares tiene",
                "Sumar 1 + 8 + 0"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 180 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 8 + 0"
            },
            {
              "pregunta": "Calcula: 1 + 8 + 0 =",
              "opciones": [
                "10",
                "7",
                "11",
                "9"
              ],
              "correcta": 3,
              "ayuda": "Hazlo por partes: 1 + 8 = 9, y 9 + 0 = 9.",
              "resultado": "1 + 8 + 0 = 9"
            },
            {
              "pregunta": "¿La cifra 9 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 9 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 9 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿180 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (9) es múltiplo de 3, 180 también es múltiplo de 3.",
              "resultado": "180 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 131,
          "numero": 806,
          "cifras": 3,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 806 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 806 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Mirar si es un número impar",
                "Fijarse en la última cifra",
                "Restar la primera cifra a la última"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 806: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 806, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 8 × 0 × 6",
                "Restar las cifras entre sí",
                "Sumar 8 + 0 + 6",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 806 y súmalas entre sí.",
              "resultado": "Suma planteada: 8 + 0 + 6"
            },
            {
              "pregunta": "Calcula: 8 + 0 + 6 =",
              "opciones": [
                "12",
                "13",
                "14",
                "15"
              ],
              "correcta": 2,
              "ayuda": "Hazlo por partes: 8 + 0 = 8, y 8 + 6 = 14.",
              "resultado": "8 + 0 + 6 = 14"
            },
            {
              "pregunta": "Para que 806 sea múltiplo de 3, ¿el número calculado (14) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 14 es múltiplo de 3, entonces 806 también lo será. Como 14 tiene dos cifras, volvemos a aplicar el mismo proceso con 14.",
              "resultado": "Comprobamos si 14 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 14 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Restar la primera cifra a la última",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 14.",
              "resultado": "Criterio elegido para 14: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 14, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Fijarnos solo en la primera cifra (1)",
                "Restar las cifras entre sí",
                "Sumar 1 + 4"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 14 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 4"
            },
            {
              "pregunta": "Calcula: 1 + 4 =",
              "opciones": [
                "8",
                "7",
                "4",
                "5"
              ],
              "correcta": 3,
              "ayuda": "Suma 1 + 4.",
              "resultado": "1 + 4 = 5"
            },
            {
              "pregunta": "¿La cifra 5 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 5 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 5 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿806 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (5) no es múltiplo de 3, 806 tampoco es múltiplo de 3.",
              "resultado": "806 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 132,
          "numero": 87,
          "cifras": 2,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 87 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 87 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Fijarse en la última cifra",
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 87: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 87, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Contar cuántas cifras pares tiene",
                "Sumar 8 + 7",
                "Quedarnos solo con el 7 final"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 87 y súmalas entre sí.",
              "resultado": "Suma planteada: 8 + 7"
            },
            {
              "pregunta": "Calcula: 8 + 7 =",
              "opciones": [
                "13",
                "15",
                "14",
                "18"
              ],
              "correcta": 1,
              "ayuda": "Suma 8 + 7.",
              "resultado": "8 + 7 = 15"
            },
            {
              "pregunta": "Para que 87 sea múltiplo de 3, ¿el número calculado (15) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 15 es múltiplo de 3, entonces 87 también lo será. Como 15 tiene dos cifras, volvemos a aplicar el mismo proceso con 15.",
              "resultado": "Comprobamos si 15 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 15 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas cifras tiene el número",
                "Ver si empieza por 3, 6 o 9",
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 15.",
              "resultado": "Criterio elegido para 15: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 15, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 1 × 5",
                "Quedarnos solo con el 5 final",
                "Fijarnos solo en la primera cifra (1)",
                "Sumar 1 + 5"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 15 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 5"
            },
            {
              "pregunta": "Calcula: 1 + 5 =",
              "opciones": [
                "6",
                "7",
                "4",
                "5"
              ],
              "correcta": 0,
              "ayuda": "Suma 1 + 5.",
              "resultado": "1 + 5 = 6"
            },
            {
              "pregunta": "¿La cifra 6 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 6 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 6 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿87 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (6) es múltiplo de 3, 87 también es múltiplo de 3.",
              "resultado": "87 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 133,
          "numero": 878,
          "cifras": 3,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 878 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 878 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3",
                "Ver si empieza por 3, 6 o 9"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 878: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 878, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (8)",
                "Sumar 8 + 7 + 8",
                "Quedarnos solo con el 8 final",
                "Multiplicar 8 × 7 × 8"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 878 y súmalas entre sí.",
              "resultado": "Suma planteada: 8 + 7 + 8"
            },
            {
              "pregunta": "Calcula: 8 + 7 + 8 =",
              "opciones": [
                "23",
                "20",
                "25",
                "26"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 8 + 7 = 15, y 15 + 8 = 23.",
              "resultado": "8 + 7 + 8 = 23"
            },
            {
              "pregunta": "Para que 878 sea múltiplo de 3, ¿el número calculado (23) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 23 es múltiplo de 3, entonces 878 también lo será. Como 23 tiene dos cifras, volvemos a aplicar el mismo proceso con 23.",
              "resultado": "Comprobamos si 23 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 23 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Mirar si es un número impar",
                "Fijarse en la última cifra"
              ],
              "correcta": 1,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 23.",
              "resultado": "Criterio elegido para 23: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 23, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 2 + 3",
                "Fijarnos solo en la primera cifra (2)",
                "Quedarnos solo con el 3 final",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 23 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 3"
            },
            {
              "pregunta": "Calcula: 2 + 3 =",
              "opciones": [
                "3",
                "6",
                "8",
                "5"
              ],
              "correcta": 3,
              "ayuda": "Suma 2 + 3.",
              "resultado": "2 + 3 = 5"
            },
            {
              "pregunta": "¿La cifra 5 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 5 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 5 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿878 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (5) no es múltiplo de 3, 878 tampoco es múltiplo de 3.",
              "resultado": "878 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 134,
          "numero": 8007,
          "cifras": 4,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 8007 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 8007 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última",
                "Mirar si es un número impar"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 8007: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 8007, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 7 final",
                "Fijarnos solo en la primera cifra (8)",
                "Sumar 8 + 0 + 0 + 7",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 8007 y súmalas entre sí.",
              "resultado": "Suma planteada: 8 + 0 + 0 + 7"
            },
            {
              "pregunta": "Calcula: 8 + 0 + 0 + 7 =",
              "opciones": [
                "18",
                "12",
                "15",
                "14"
              ],
              "correcta": 2,
              "ayuda": "Hazlo por partes: 8 + 0 = 8, y 8 + 0 = 8, y 8 + 7 = 15.",
              "resultado": "8 + 0 + 0 + 7 = 15"
            },
            {
              "pregunta": "Para que 8007 sea múltiplo de 3, ¿el número calculado (15) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 15 es múltiplo de 3, entonces 8007 también lo será. Como 15 tiene dos cifras, volvemos a aplicar el mismo proceso con 15.",
              "resultado": "Comprobamos si 15 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 15 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3",
                "Fijarse en la última cifra"
              ],
              "correcta": 1,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 15.",
              "resultado": "Criterio elegido para 15: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 15, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (1)",
                "Restar las cifras entre sí",
                "Multiplicar 1 × 5",
                "Sumar 1 + 5"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 15 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 5"
            },
            {
              "pregunta": "Calcula: 1 + 5 =",
              "opciones": [
                "6",
                "9",
                "7",
                "8"
              ],
              "correcta": 0,
              "ayuda": "Suma 1 + 5.",
              "resultado": "1 + 5 = 6"
            },
            {
              "pregunta": "¿La cifra 6 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 6 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 6 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿8007 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (6) es múltiplo de 3, 8007 también es múltiplo de 3.",
              "resultado": "8007 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 135,
          "numero": 80575,
          "cifras": 5,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 80575 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 80575 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3",
                "Ver si empieza por 3, 6 o 9",
                "Fijarse en la última cifra"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 80575: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 80575, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 5 final",
                "Restar las cifras entre sí",
                "Multiplicar 8 × 0 × 5 × 7 × 5",
                "Sumar 8 + 0 + 5 + 7 + 5"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 80575 y súmalas entre sí.",
              "resultado": "Suma planteada: 8 + 0 + 5 + 7 + 5"
            },
            {
              "pregunta": "Calcula: 8 + 0 + 5 + 7 + 5 =",
              "opciones": [
                "28",
                "25",
                "26",
                "24"
              ],
              "correcta": 1,
              "ayuda": "Hazlo por partes: 8 + 0 = 8, y 8 + 5 = 13, y 13 + 7 = 20, y 20 + 5 = 25.",
              "resultado": "8 + 0 + 5 + 7 + 5 = 25"
            },
            {
              "pregunta": "Para que 80575 sea múltiplo de 3, ¿el número calculado (25) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 25 es múltiplo de 3, entonces 80575 también lo será. Como 25 tiene dos cifras, volvemos a aplicar el mismo proceso con 25.",
              "resultado": "Comprobamos si 25 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 25 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Contar cuántas cifras tiene el número",
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 25.",
              "resultado": "Criterio elegido para 25: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 25, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 2 × 5",
                "Contar cuántas cifras pares tiene",
                "Quedarnos solo con el 5 final",
                "Sumar 2 + 5"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 25 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 5"
            },
            {
              "pregunta": "Calcula: 2 + 5 =",
              "opciones": [
                "7",
                "9",
                "8",
                "6"
              ],
              "correcta": 0,
              "ayuda": "Suma 2 + 5.",
              "resultado": "2 + 5 = 7"
            },
            {
              "pregunta": "¿La cifra 7 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 7 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 7 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿80575 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (7) no es múltiplo de 3, 80575 tampoco es múltiplo de 3.",
              "resultado": "80575 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 136,
          "numero": 8508,
          "cifras": 4,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 8508 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 8508 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última",
                "Mirar si es un número impar"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 8508: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 8508, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 8 × 5 × 0 × 8",
                "Restar las cifras entre sí",
                "Contar cuántas cifras pares tiene",
                "Sumar 8 + 5 + 0 + 8"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 8508 y súmalas entre sí.",
              "resultado": "Suma planteada: 8 + 5 + 0 + 8"
            },
            {
              "pregunta": "Calcula: 8 + 5 + 0 + 8 =",
              "opciones": [
                "19",
                "24",
                "21",
                "20"
              ],
              "correcta": 2,
              "ayuda": "Hazlo por partes: 8 + 5 = 13, y 13 + 0 = 13, y 13 + 8 = 21.",
              "resultado": "8 + 5 + 0 + 8 = 21"
            },
            {
              "pregunta": "Para que 8508 sea múltiplo de 3, ¿el número calculado (21) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 21 es múltiplo de 3, entonces 8508 también lo será. Como 21 tiene dos cifras, volvemos a aplicar el mismo proceso con 21.",
              "resultado": "Comprobamos si 21 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 21 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última"
              ],
              "correcta": 2,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 21.",
              "resultado": "Criterio elegido para 21: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 21, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 2 × 1",
                "Restar las cifras entre sí",
                "Contar cuántas cifras pares tiene",
                "Sumar 2 + 1"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 21 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 1"
            },
            {
              "pregunta": "Calcula: 2 + 1 =",
              "opciones": [
                "3",
                "6",
                "4",
                "0"
              ],
              "correcta": 0,
              "ayuda": "Suma 2 + 1.",
              "resultado": "2 + 1 = 3"
            },
            {
              "pregunta": "¿La cifra 3 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 3 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 3 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿8508 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (3) es múltiplo de 3, 8508 también es múltiplo de 3.",
              "resultado": "8508 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 137,
          "numero": 60,
          "cifras": 2,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 60 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 60 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Ver si empieza por 3, 6 o 9",
                "Comprobar si termina en 3",
                "Contar cuántas cifras tiene el número"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 60: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 60, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 0 final",
                "Sumar 6 + 0",
                "Fijarnos solo en la primera cifra (6)",
                "Multiplicar 6 × 0"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 60 y súmalas entre sí.",
              "resultado": "Suma planteada: 6 + 0"
            },
            {
              "pregunta": "Calcula: 6 + 0 =",
              "opciones": [
                "4",
                "9",
                "8",
                "6"
              ],
              "correcta": 3,
              "ayuda": "Suma 6 + 0.",
              "resultado": "6 + 0 = 6"
            },
            {
              "pregunta": "¿La cifra 6 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 6 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 6 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿60 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (6) es múltiplo de 3, 60 también es múltiplo de 3.",
              "resultado": "60 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 138,
          "numero": 97410,
          "cifras": 5,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 97410 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 97410 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Restar la primera cifra a la última",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 97410: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 97410, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 9 + 7 + 4 + 1 + 0",
                "Contar cuántas cifras pares tiene",
                "Multiplicar 9 × 7 × 4 × 1 × 0",
                "Fijarnos solo en la primera cifra (9)"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 97410 y súmalas entre sí.",
              "resultado": "Suma planteada: 9 + 7 + 4 + 1 + 0"
            },
            {
              "pregunta": "Calcula: 9 + 7 + 4 + 1 + 0 =",
              "opciones": [
                "21",
                "23",
                "19",
                "18"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 9 + 7 = 16, y 16 + 4 = 20, y 20 + 1 = 21, y 21 + 0 = 21.",
              "resultado": "9 + 7 + 4 + 1 + 0 = 21"
            },
            {
              "pregunta": "Para que 97410 sea múltiplo de 3, ¿el número calculado (21) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 21 es múltiplo de 3, entonces 97410 también lo será. Como 21 tiene dos cifras, volvemos a aplicar el mismo proceso con 21.",
              "resultado": "Comprobamos si 21 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 21 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3",
                "Ver si empieza por 3, 6 o 9",
                "Restar la primera cifra a la última"
              ],
              "correcta": 0,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 21.",
              "resultado": "Criterio elegido para 21: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 21, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Fijarnos solo en la primera cifra (2)",
                "Sumar 2 + 1",
                "Quedarnos solo con el 1 final"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 21 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 1"
            },
            {
              "pregunta": "Calcula: 2 + 1 =",
              "opciones": [
                "5",
                "6",
                "3",
                "2"
              ],
              "correcta": 2,
              "ayuda": "Suma 2 + 1.",
              "resultado": "2 + 1 = 3"
            },
            {
              "pregunta": "¿La cifra 3 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 3 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 3 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿97410 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (3) es múltiplo de 3, 97410 también es múltiplo de 3.",
              "resultado": "97410 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 139,
          "numero": 5462,
          "cifras": 4,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 5462 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 5462 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número",
                "Comprobar si termina en 3"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 5462: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 5462, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 5 + 4 + 6 + 2",
                "Quedarnos solo con el 2 final",
                "Restar las cifras entre sí",
                "Fijarnos solo en la primera cifra (5)"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 5462 y súmalas entre sí.",
              "resultado": "Suma planteada: 5 + 4 + 6 + 2"
            },
            {
              "pregunta": "Calcula: 5 + 4 + 6 + 2 =",
              "opciones": [
                "17",
                "15",
                "20",
                "14"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 5 + 4 = 9, y 9 + 6 = 15, y 15 + 2 = 17.",
              "resultado": "5 + 4 + 6 + 2 = 17"
            },
            {
              "pregunta": "Para que 5462 sea múltiplo de 3, ¿el número calculado (17) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 17 es múltiplo de 3, entonces 5462 también lo será. Como 17 tiene dos cifras, volvemos a aplicar el mismo proceso con 17.",
              "resultado": "Comprobamos si 17 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 17 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3"
              ],
              "correcta": 2,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 17.",
              "resultado": "Criterio elegido para 17: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 17, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (1)",
                "Sumar 1 + 7",
                "Multiplicar 1 × 7",
                "Restar las cifras entre sí"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 17 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 7"
            },
            {
              "pregunta": "Calcula: 1 + 7 =",
              "opciones": [
                "7",
                "6",
                "8",
                "9"
              ],
              "correcta": 2,
              "ayuda": "Suma 1 + 7.",
              "resultado": "1 + 7 = 8"
            },
            {
              "pregunta": "¿La cifra 8 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 8 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 8 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿5462 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (8) no es múltiplo de 3, 5462 tampoco es múltiplo de 3.",
              "resultado": "5462 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 140,
          "numero": 684,
          "cifras": 3,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 684 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 684 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 684: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 684, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 6 × 8 × 4",
                "Restar las cifras entre sí",
                "Quedarnos solo con el 4 final",
                "Sumar 6 + 8 + 4"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 684 y súmalas entre sí.",
              "resultado": "Suma planteada: 6 + 8 + 4"
            },
            {
              "pregunta": "Calcula: 6 + 8 + 4 =",
              "opciones": [
                "18",
                "15",
                "21",
                "20"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 6 + 8 = 14, y 14 + 4 = 18.",
              "resultado": "6 + 8 + 4 = 18"
            },
            {
              "pregunta": "Para que 684 sea múltiplo de 3, ¿el número calculado (18) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 18 es múltiplo de 3, entonces 684 también lo será. Como 18 tiene dos cifras, volvemos a aplicar el mismo proceso con 18.",
              "resultado": "Comprobamos si 18 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 18 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Mirar si es un número impar"
              ],
              "correcta": 2,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 18.",
              "resultado": "Criterio elegido para 18: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 18, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 8 final",
                "Sumar 1 + 8",
                "Fijarnos solo en la primera cifra (1)",
                "Multiplicar 1 × 8"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 18 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 8"
            },
            {
              "pregunta": "Calcula: 1 + 8 =",
              "opciones": [
                "9",
                "8",
                "12",
                "11"
              ],
              "correcta": 0,
              "ayuda": "Suma 1 + 8.",
              "resultado": "1 + 8 = 9"
            },
            {
              "pregunta": "¿La cifra 9 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 9 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 9 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿684 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (9) es múltiplo de 3, 684 también es múltiplo de 3.",
              "resultado": "684 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 141,
          "numero": 79,
          "cifras": 2,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 79 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 79 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Ver si empieza por 3, 6 o 9",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 79: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 79, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (7)",
                "Sumar 7 + 9",
                "Quedarnos solo con el 9 final",
                "Restar las cifras entre sí"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 79 y súmalas entre sí.",
              "resultado": "Suma planteada: 7 + 9"
            },
            {
              "pregunta": "Calcula: 7 + 9 =",
              "opciones": [
                "14",
                "17",
                "16",
                "18"
              ],
              "correcta": 2,
              "ayuda": "Suma 7 + 9.",
              "resultado": "7 + 9 = 16"
            },
            {
              "pregunta": "Para que 79 sea múltiplo de 3, ¿el número calculado (16) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 16 es múltiplo de 3, entonces 79 también lo será. Como 16 tiene dos cifras, volvemos a aplicar el mismo proceso con 16.",
              "resultado": "Comprobamos si 16 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 16 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Contar cuántas cifras tiene el número",
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 16.",
              "resultado": "Criterio elegido para 16: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 16, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 1 + 6",
                "Restar las cifras entre sí",
                "Contar cuántas cifras pares tiene",
                "Quedarnos solo con el 6 final"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 16 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 6"
            },
            {
              "pregunta": "Calcula: 1 + 6 =",
              "opciones": [
                "5",
                "8",
                "4",
                "7"
              ],
              "correcta": 3,
              "ayuda": "Suma 1 + 6.",
              "resultado": "1 + 6 = 7"
            },
            {
              "pregunta": "¿La cifra 7 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 7 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 7 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿79 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (7) no es múltiplo de 3, 79 tampoco es múltiplo de 3.",
              "resultado": "79 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 142,
          "numero": 8796,
          "cifras": 4,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 8796 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 8796 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última",
                "Fijarse en la última cifra"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 8796: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 8796, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (8)",
                "Sumar 8 + 7 + 9 + 6",
                "Multiplicar 8 × 7 × 9 × 6",
                "Restar las cifras entre sí"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 8796 y súmalas entre sí.",
              "resultado": "Suma planteada: 8 + 7 + 9 + 6"
            },
            {
              "pregunta": "Calcula: 8 + 7 + 9 + 6 =",
              "opciones": [
                "27",
                "30",
                "32",
                "33"
              ],
              "correcta": 1,
              "ayuda": "Hazlo por partes: 8 + 7 = 15, y 15 + 9 = 24, y 24 + 6 = 30.",
              "resultado": "8 + 7 + 9 + 6 = 30"
            },
            {
              "pregunta": "Para que 8796 sea múltiplo de 3, ¿el número calculado (30) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 30 es múltiplo de 3, entonces 8796 también lo será. Como 30 tiene dos cifras, volvemos a aplicar el mismo proceso con 30.",
              "resultado": "Comprobamos si 30 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 30 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Mirar si es un número impar",
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 30.",
              "resultado": "Criterio elegido para 30: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 30, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 0 final",
                "Restar las cifras entre sí",
                "Sumar 3 + 0",
                "Fijarnos solo en la primera cifra (3)"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 30 y súmalas entre sí.",
              "resultado": "Suma planteada: 3 + 0"
            },
            {
              "pregunta": "Calcula: 3 + 0 =",
              "opciones": [
                "4",
                "5",
                "3",
                "6"
              ],
              "correcta": 2,
              "ayuda": "Suma 3 + 0.",
              "resultado": "3 + 0 = 3"
            },
            {
              "pregunta": "¿La cifra 3 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 3 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 3 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿8796 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (3) es múltiplo de 3, 8796 también es múltiplo de 3.",
              "resultado": "8796 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 143,
          "numero": 8,
          "cifras": 1,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 8 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 8 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Ver si empieza por 3, 6 o 9",
                "Restar la primera cifra a la última"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 8: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "¿El número 8 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 8 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "El número 8 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿8 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como 8 no está en la tabla del 3, 8 no es múltiplo de 3.",
              "resultado": "8 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 144,
          "numero": 84,
          "cifras": 2,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 84 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 84 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene el número",
                "Restar la primera cifra a la última",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 84: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 84, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 8 × 4",
                "Sumar 8 + 4",
                "Contar cuántas cifras pares tiene",
                "Fijarnos solo en la primera cifra (8)"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 84 y súmalas entre sí.",
              "resultado": "Suma planteada: 8 + 4"
            },
            {
              "pregunta": "Calcula: 8 + 4 =",
              "opciones": [
                "13",
                "12",
                "15",
                "14"
              ],
              "correcta": 1,
              "ayuda": "Suma 8 + 4.",
              "resultado": "8 + 4 = 12"
            },
            {
              "pregunta": "Para que 84 sea múltiplo de 3, ¿el número calculado (12) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 12 es múltiplo de 3, entonces 84 también lo será. Como 12 tiene dos cifras, volvemos a aplicar el mismo proceso con 12.",
              "resultado": "Comprobamos si 12 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 12 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última",
                "Ver si empieza por 3, 6 o 9",
                "Comprobar si termina en 3"
              ],
              "correcta": 0,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 12.",
              "resultado": "Criterio elegido para 12: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 12, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Sumar 1 + 2",
                "Quedarnos solo con el 2 final",
                "Multiplicar 1 × 2"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 12 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 2"
            },
            {
              "pregunta": "Calcula: 1 + 2 =",
              "opciones": [
                "6",
                "2",
                "0",
                "3"
              ],
              "correcta": 3,
              "ayuda": "Suma 1 + 2.",
              "resultado": "1 + 2 = 3"
            },
            {
              "pregunta": "¿La cifra 3 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 3 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 3 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿84 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (3) es múltiplo de 3, 84 también es múltiplo de 3.",
              "resultado": "84 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 145,
          "numero": 305,
          "cifras": 3,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 305 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 305 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Mirar si es un número impar",
                "Comprobar si termina en 3",
                "Fijarse en la última cifra"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 305: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 305, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 3 + 0 + 5",
                "Restar las cifras entre sí",
                "Fijarnos solo en la primera cifra (3)",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 305 y súmalas entre sí.",
              "resultado": "Suma planteada: 3 + 0 + 5"
            },
            {
              "pregunta": "Calcula: 3 + 0 + 5 =",
              "opciones": [
                "9",
                "8",
                "11",
                "6"
              ],
              "correcta": 1,
              "ayuda": "Hazlo por partes: 3 + 0 = 3, y 3 + 5 = 8.",
              "resultado": "3 + 0 + 5 = 8"
            },
            {
              "pregunta": "¿La cifra 8 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 8 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 8 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿305 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (8) no es múltiplo de 3, 305 tampoco es múltiplo de 3.",
              "resultado": "305 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 146,
          "numero": 830,
          "cifras": 3,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 830 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 830 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 830: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 830, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 0 final",
                "Sumar 8 + 3 + 0",
                "Fijarnos solo en la primera cifra (8)",
                "Multiplicar 8 × 3 × 0"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 830 y súmalas entre sí.",
              "resultado": "Suma planteada: 8 + 3 + 0"
            },
            {
              "pregunta": "Calcula: 8 + 3 + 0 =",
              "opciones": [
                "13",
                "11",
                "14",
                "12"
              ],
              "correcta": 1,
              "ayuda": "Hazlo por partes: 8 + 3 = 11, y 11 + 0 = 11.",
              "resultado": "8 + 3 + 0 = 11"
            },
            {
              "pregunta": "Para que 830 sea múltiplo de 3, ¿el número calculado (11) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 11 es múltiplo de 3, entonces 830 también lo será. Como 11 tiene dos cifras, volvemos a aplicar el mismo proceso con 11.",
              "resultado": "Comprobamos si 11 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 11 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas cifras tiene el número",
                "Mirar si es un número impar",
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 11.",
              "resultado": "Criterio elegido para 11: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 11, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 1 + 1",
                "Contar cuántas cifras pares tiene",
                "Fijarnos solo en la primera cifra (1)",
                "Quedarnos solo con el 1 final"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 11 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 1"
            },
            {
              "pregunta": "Calcula: 1 + 1 =",
              "opciones": [
                "1",
                "3",
                "2",
                "0"
              ],
              "correcta": 2,
              "ayuda": "Suma 1 + 1.",
              "resultado": "1 + 1 = 2"
            },
            {
              "pregunta": "¿La cifra 2 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 2 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 2 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿830 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (2) no es múltiplo de 3, 830 tampoco es múltiplo de 3.",
              "resultado": "830 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 147,
          "numero": 2188,
          "cifras": 4,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 2188 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 2188 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Mirar si es un número impar",
                "Restar la primera cifra a la última",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 2188: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 2188, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Contar cuántas cifras pares tiene",
                "Multiplicar 2 × 1 × 8 × 8",
                "Sumar 2 + 1 + 8 + 8"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 2188 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 1 + 8 + 8"
            },
            {
              "pregunta": "Calcula: 2 + 1 + 8 + 8 =",
              "opciones": [
                "17",
                "19",
                "22",
                "16"
              ],
              "correcta": 1,
              "ayuda": "Hazlo por partes: 2 + 1 = 3, y 3 + 8 = 11, y 11 + 8 = 19.",
              "resultado": "2 + 1 + 8 + 8 = 19"
            },
            {
              "pregunta": "Para que 2188 sea múltiplo de 3, ¿el número calculado (19) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 19 es múltiplo de 3, entonces 2188 también lo será. Como 19 tiene dos cifras, volvemos a aplicar el mismo proceso con 19.",
              "resultado": "Comprobamos si 19 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 19 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última",
                "Contar cuántas cifras tiene el número"
              ],
              "correcta": 1,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 19.",
              "resultado": "Criterio elegido para 19: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 19, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 9 final",
                "Fijarnos solo en la primera cifra (1)",
                "Sumar 1 + 9",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 19 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 9"
            },
            {
              "pregunta": "Calcula: 1 + 9 =",
              "opciones": [
                "7",
                "10",
                "13",
                "8"
              ],
              "correcta": 1,
              "ayuda": "Suma 1 + 9.",
              "resultado": "1 + 9 = 10"
            },
            {
              "pregunta": "Para que 19 sea múltiplo de 3, ¿el número calculado (10) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 10 es múltiplo de 3, entonces 19 también lo será. Como 10 tiene dos cifras, volvemos a aplicar el mismo proceso con 10.",
              "resultado": "Comprobamos si 10 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 10 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última",
                "Ver si empieza por 3, 6 o 9"
              ],
              "correcta": 1,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 10.",
              "resultado": "Criterio elegido para 10: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 10, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Sumar 1 + 0",
                "Multiplicar 1 × 0",
                "Fijarnos solo en la primera cifra (1)"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 10 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 0"
            },
            {
              "pregunta": "Calcula: 1 + 0 =",
              "opciones": [
                "0",
                "4",
                "2",
                "1"
              ],
              "correcta": 3,
              "ayuda": "Suma 1 + 0.",
              "resultado": "1 + 0 = 1"
            },
            {
              "pregunta": "¿La cifra 1 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 1 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 1 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿2188 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (1) no es múltiplo de 3, 2188 tampoco es múltiplo de 3.",
              "resultado": "2188 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 148,
          "numero": 36,
          "cifras": 2,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 36 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 36 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última",
                "Contar cuántas cifras tiene el número"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 36: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 36, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 6 final",
                "Sumar 3 + 6",
                "Restar las cifras entre sí",
                "Multiplicar 3 × 6"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 36 y súmalas entre sí.",
              "resultado": "Suma planteada: 3 + 6"
            },
            {
              "pregunta": "Calcula: 3 + 6 =",
              "opciones": [
                "9",
                "12",
                "7",
                "10"
              ],
              "correcta": 0,
              "ayuda": "Suma 3 + 6.",
              "resultado": "3 + 6 = 9"
            },
            {
              "pregunta": "¿La cifra 9 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 9 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 9 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿36 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (9) es múltiplo de 3, 36 también es múltiplo de 3.",
              "resultado": "36 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 149,
          "numero": 873,
          "cifras": 3,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 873 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 873 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Restar la primera cifra a la última",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Ver si empieza por 3, 6 o 9"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 873: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 873, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 8 + 7 + 3",
                "Restar las cifras entre sí",
                "Contar cuántas cifras pares tiene",
                "Multiplicar 8 × 7 × 3"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 873 y súmalas entre sí.",
              "resultado": "Suma planteada: 8 + 7 + 3"
            },
            {
              "pregunta": "Calcula: 8 + 7 + 3 =",
              "opciones": [
                "15",
                "20",
                "18",
                "21"
              ],
              "correcta": 2,
              "ayuda": "Hazlo por partes: 8 + 7 = 15, y 15 + 3 = 18.",
              "resultado": "8 + 7 + 3 = 18"
            },
            {
              "pregunta": "Para que 873 sea múltiplo de 3, ¿el número calculado (18) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 18 es múltiplo de 3, entonces 873 también lo será. Como 18 tiene dos cifras, volvemos a aplicar el mismo proceso con 18.",
              "resultado": "Comprobamos si 18 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 18 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número",
                "Fijarse en la última cifra",
                "Restar la primera cifra a la última"
              ],
              "correcta": 0,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 18.",
              "resultado": "Criterio elegido para 18: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 18, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Fijarnos solo en la primera cifra (1)",
                "Quedarnos solo con el 8 final",
                "Sumar 1 + 8"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 18 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 8"
            },
            {
              "pregunta": "Calcula: 1 + 8 =",
              "opciones": [
                "10",
                "6",
                "9",
                "7"
              ],
              "correcta": 2,
              "ayuda": "Suma 1 + 8.",
              "resultado": "1 + 8 = 9"
            },
            {
              "pregunta": "¿La cifra 9 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 9 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 9 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿873 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (9) es múltiplo de 3, 873 también es múltiplo de 3.",
              "resultado": "873 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 150,
          "numero": 35,
          "cifras": 2,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 35 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 35 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número",
                "Fijarse en la última cifra",
                "Restar la primera cifra a la última"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 35: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 35, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Sumar 3 + 5",
                "Fijarnos solo en la primera cifra (3)",
                "Multiplicar 3 × 5"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 35 y súmalas entre sí.",
              "resultado": "Suma planteada: 3 + 5"
            },
            {
              "pregunta": "Calcula: 3 + 5 =",
              "opciones": [
                "7",
                "5",
                "11",
                "8"
              ],
              "correcta": 3,
              "ayuda": "Suma 3 + 5.",
              "resultado": "3 + 5 = 8"
            },
            {
              "pregunta": "¿La cifra 8 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 8 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 8 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿35 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (8) no es múltiplo de 3, 35 tampoco es múltiplo de 3.",
              "resultado": "35 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 151,
          "numero": 6180,
          "cifras": 4,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 6180 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 6180 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas cifras tiene el número",
                "Mirar si es un número impar",
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 6180: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 6180, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Quedarnos solo con el 0 final",
                "Fijarnos solo en la primera cifra (6)",
                "Sumar 6 + 1 + 8 + 0"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 6180 y súmalas entre sí.",
              "resultado": "Suma planteada: 6 + 1 + 8 + 0"
            },
            {
              "pregunta": "Calcula: 6 + 1 + 8 + 0 =",
              "opciones": [
                "15",
                "13",
                "17",
                "12"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 6 + 1 = 7, y 7 + 8 = 15, y 15 + 0 = 15.",
              "resultado": "6 + 1 + 8 + 0 = 15"
            },
            {
              "pregunta": "Para que 6180 sea múltiplo de 3, ¿el número calculado (15) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 15 es múltiplo de 3, entonces 6180 también lo será. Como 15 tiene dos cifras, volvemos a aplicar el mismo proceso con 15.",
              "resultado": "Comprobamos si 15 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 15 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Comprobar si termina en 3",
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 15.",
              "resultado": "Criterio elegido para 15: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 15, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Quedarnos solo con el 5 final",
                "Contar cuántas cifras pares tiene",
                "Sumar 1 + 5"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 15 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 5"
            },
            {
              "pregunta": "Calcula: 1 + 5 =",
              "opciones": [
                "6",
                "5",
                "9",
                "4"
              ],
              "correcta": 0,
              "ayuda": "Suma 1 + 5.",
              "resultado": "1 + 5 = 6"
            },
            {
              "pregunta": "¿La cifra 6 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 6 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 6 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿6180 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (6) es múltiplo de 3, 6180 también es múltiplo de 3.",
              "resultado": "6180 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 152,
          "numero": 9288,
          "cifras": 4,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 9288 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 9288 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Fijarse en la última cifra",
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 9288: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 9288, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Quedarnos solo con el 8 final",
                "Multiplicar 9 × 2 × 8 × 8",
                "Sumar 9 + 2 + 8 + 8"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 9288 y súmalas entre sí.",
              "resultado": "Suma planteada: 9 + 2 + 8 + 8"
            },
            {
              "pregunta": "Calcula: 9 + 2 + 8 + 8 =",
              "opciones": [
                "27",
                "29",
                "28",
                "24"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 9 + 2 = 11, y 11 + 8 = 19, y 19 + 8 = 27.",
              "resultado": "9 + 2 + 8 + 8 = 27"
            },
            {
              "pregunta": "Para que 9288 sea múltiplo de 3, ¿el número calculado (27) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 27 es múltiplo de 3, entonces 9288 también lo será. Como 27 tiene dos cifras, volvemos a aplicar el mismo proceso con 27.",
              "resultado": "Comprobamos si 27 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 27 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número"
              ],
              "correcta": 2,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 27.",
              "resultado": "Criterio elegido para 27: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 27, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Multiplicar 2 × 7",
                "Sumar 2 + 7",
                "Quedarnos solo con el 7 final"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 27 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 7"
            },
            {
              "pregunta": "Calcula: 2 + 7 =",
              "opciones": [
                "9",
                "7",
                "10",
                "6"
              ],
              "correcta": 0,
              "ayuda": "Suma 2 + 7.",
              "resultado": "2 + 7 = 9"
            },
            {
              "pregunta": "¿La cifra 9 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 9 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 9 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿9288 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (9) es múltiplo de 3, 9288 también es múltiplo de 3.",
              "resultado": "9288 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 153,
          "numero": 0,
          "cifras": 1,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 0 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 0 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Ver si empieza por 3, 6 o 9",
                "Comprobar si termina en 3"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 0: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "¿El número 0 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 0 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, por tanto es múltiplo de 3.",
              "resultado": "El número 0 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿0 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como 0 está en la tabla del 3, 0 sí es múltiplo de 3.",
              "resultado": "0 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 154,
          "numero": 840,
          "cifras": 3,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 840 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 840 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3",
                "Ver si empieza por 3, 6 o 9",
                "Mirar si es un número impar"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 840: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 840, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 8 + 4 + 0",
                "Multiplicar 8 × 4 × 0",
                "Restar las cifras entre sí",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 840 y súmalas entre sí.",
              "resultado": "Suma planteada: 8 + 4 + 0"
            },
            {
              "pregunta": "Calcula: 8 + 4 + 0 =",
              "opciones": [
                "13",
                "12",
                "14",
                "9"
              ],
              "correcta": 1,
              "ayuda": "Hazlo por partes: 8 + 4 = 12, y 12 + 0 = 12.",
              "resultado": "8 + 4 + 0 = 12"
            },
            {
              "pregunta": "Para que 840 sea múltiplo de 3, ¿el número calculado (12) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 12 es múltiplo de 3, entonces 840 también lo será. Como 12 tiene dos cifras, volvemos a aplicar el mismo proceso con 12.",
              "resultado": "Comprobamos si 12 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 12 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Mirar si es un número impar",
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 12.",
              "resultado": "Criterio elegido para 12: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 12, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 2 final",
                "Restar las cifras entre sí",
                "Multiplicar 1 × 2",
                "Sumar 1 + 2"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 12 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 2"
            },
            {
              "pregunta": "Calcula: 1 + 2 =",
              "opciones": [
                "3",
                "5",
                "2",
                "6"
              ],
              "correcta": 0,
              "ayuda": "Suma 1 + 2.",
              "resultado": "1 + 2 = 3"
            },
            {
              "pregunta": "¿La cifra 3 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 3 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 3 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿840 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (3) es múltiplo de 3, 840 también es múltiplo de 3.",
              "resultado": "840 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 155,
          "numero": 316,
          "cifras": 3,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 316 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 316 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Contar cuántas cifras tiene el número",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 316: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 316, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Sumar 3 + 1 + 6",
                "Fijarnos solo en la primera cifra (3)",
                "Multiplicar 3 × 1 × 6"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 316 y súmalas entre sí.",
              "resultado": "Suma planteada: 3 + 1 + 6"
            },
            {
              "pregunta": "Calcula: 3 + 1 + 6 =",
              "opciones": [
                "10",
                "11",
                "9",
                "8"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 3 + 1 = 4, y 4 + 6 = 10.",
              "resultado": "3 + 1 + 6 = 10"
            },
            {
              "pregunta": "Para que 316 sea múltiplo de 3, ¿el número calculado (10) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 10 es múltiplo de 3, entonces 316 también lo será. Como 10 tiene dos cifras, volvemos a aplicar el mismo proceso con 10.",
              "resultado": "Comprobamos si 10 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 10 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra",
                "Ver si empieza por 3, 6 o 9"
              ],
              "correcta": 1,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 10.",
              "resultado": "Criterio elegido para 10: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 10, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 1 + 0",
                "Restar las cifras entre sí",
                "Contar cuántas cifras pares tiene",
                "Fijarnos solo en la primera cifra (1)"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 10 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 0"
            },
            {
              "pregunta": "Calcula: 1 + 0 =",
              "opciones": [
                "1",
                "2",
                "3",
                "4"
              ],
              "correcta": 0,
              "ayuda": "Suma 1 + 0.",
              "resultado": "1 + 0 = 1"
            },
            {
              "pregunta": "¿La cifra 1 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 1 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 1 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿316 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (1) no es múltiplo de 3, 316 tampoco es múltiplo de 3.",
              "resultado": "316 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 156,
          "numero": 775,
          "cifras": 3,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 775 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 775 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 775: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 775, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 7 + 7 + 5",
                "Fijarnos solo en la primera cifra (7)",
                "Contar cuántas cifras pares tiene",
                "Quedarnos solo con el 5 final"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 775 y súmalas entre sí.",
              "resultado": "Suma planteada: 7 + 7 + 5"
            },
            {
              "pregunta": "Calcula: 7 + 7 + 5 =",
              "opciones": [
                "20",
                "16",
                "17",
                "19"
              ],
              "correcta": 3,
              "ayuda": "Hazlo por partes: 7 + 7 = 14, y 14 + 5 = 19.",
              "resultado": "7 + 7 + 5 = 19"
            },
            {
              "pregunta": "Para que 775 sea múltiplo de 3, ¿el número calculado (19) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 19 es múltiplo de 3, entonces 775 también lo será. Como 19 tiene dos cifras, volvemos a aplicar el mismo proceso con 19.",
              "resultado": "Comprobamos si 19 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 19 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número",
                "Comprobar si termina en 3"
              ],
              "correcta": 1,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 19.",
              "resultado": "Criterio elegido para 19: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 19, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 1 + 9",
                "Multiplicar 1 × 9",
                "Fijarnos solo en la primera cifra (1)",
                "Restar las cifras entre sí"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 19 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 9"
            },
            {
              "pregunta": "Calcula: 1 + 9 =",
              "opciones": [
                "9",
                "7",
                "10",
                "12"
              ],
              "correcta": 2,
              "ayuda": "Suma 1 + 9.",
              "resultado": "1 + 9 = 10"
            },
            {
              "pregunta": "Para que 19 sea múltiplo de 3, ¿el número calculado (10) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 10 es múltiplo de 3, entonces 19 también lo será. Como 10 tiene dos cifras, volvemos a aplicar el mismo proceso con 10.",
              "resultado": "Comprobamos si 10 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 10 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra",
                "Comprobar si termina en 3",
                "Mirar si es un número impar"
              ],
              "correcta": 0,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 10.",
              "resultado": "Criterio elegido para 10: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 10, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 0 final",
                "Fijarnos solo en la primera cifra (1)",
                "Sumar 1 + 0",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 10 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 0"
            },
            {
              "pregunta": "Calcula: 1 + 0 =",
              "opciones": [
                "1",
                "3",
                "4",
                "0"
              ],
              "correcta": 0,
              "ayuda": "Suma 1 + 0.",
              "resultado": "1 + 0 = 1"
            },
            {
              "pregunta": "¿La cifra 1 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 1 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 1 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿775 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (1) no es múltiplo de 3, 775 tampoco es múltiplo de 3.",
              "resultado": "775 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 157,
          "numero": 37,
          "cifras": 2,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 37 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 37 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número",
                "Fijarse en la última cifra"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 37: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 37, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 7 final",
                "Contar cuántas cifras pares tiene",
                "Multiplicar 3 × 7",
                "Sumar 3 + 7"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 37 y súmalas entre sí.",
              "resultado": "Suma planteada: 3 + 7"
            },
            {
              "pregunta": "Calcula: 3 + 7 =",
              "opciones": [
                "10",
                "9",
                "12",
                "7"
              ],
              "correcta": 0,
              "ayuda": "Suma 3 + 7.",
              "resultado": "3 + 7 = 10"
            },
            {
              "pregunta": "Para que 37 sea múltiplo de 3, ¿el número calculado (10) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 10 es múltiplo de 3, entonces 37 también lo será. Como 10 tiene dos cifras, volvemos a aplicar el mismo proceso con 10.",
              "resultado": "Comprobamos si 10 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 10 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número",
                "Comprobar si termina en 3"
              ],
              "correcta": 1,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 10.",
              "resultado": "Criterio elegido para 10: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 10, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 0 final",
                "Sumar 1 + 0",
                "Restar las cifras entre sí",
                "Fijarnos solo en la primera cifra (1)"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 10 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 0"
            },
            {
              "pregunta": "Calcula: 1 + 0 =",
              "opciones": [
                "1",
                "2",
                "3",
                "0"
              ],
              "correcta": 0,
              "ayuda": "Suma 1 + 0.",
              "resultado": "1 + 0 = 1"
            },
            {
              "pregunta": "¿La cifra 1 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 1 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 1 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿37 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (1) no es múltiplo de 3, 37 tampoco es múltiplo de 3.",
              "resultado": "37 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 158,
          "numero": 132,
          "cifras": 3,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 132 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 132 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número",
                "Mirar si es un número impar",
                "Fijarse en la última cifra"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 132: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 132, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 1 × 3 × 2",
                "Sumar 1 + 3 + 2",
                "Restar las cifras entre sí",
                "Fijarnos solo en la primera cifra (1)"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 132 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 3 + 2"
            },
            {
              "pregunta": "Calcula: 1 + 3 + 2 =",
              "opciones": [
                "4",
                "3",
                "8",
                "6"
              ],
              "correcta": 3,
              "ayuda": "Hazlo por partes: 1 + 3 = 4, y 4 + 2 = 6.",
              "resultado": "1 + 3 + 2 = 6"
            },
            {
              "pregunta": "¿La cifra 6 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 6 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 6 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿132 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (6) es múltiplo de 3, 132 también es múltiplo de 3.",
              "resultado": "132 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 159,
          "numero": 78146,
          "cifras": 5,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 78146 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 78146 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Comprobar si termina en 3",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 78146: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 78146, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Quedarnos solo con el 6 final",
                "Sumar 7 + 8 + 1 + 4 + 6",
                "Multiplicar 7 × 8 × 1 × 4 × 6"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 78146 y súmalas entre sí.",
              "resultado": "Suma planteada: 7 + 8 + 1 + 4 + 6"
            },
            {
              "pregunta": "Calcula: 7 + 8 + 1 + 4 + 6 =",
              "opciones": [
                "29",
                "26",
                "24",
                "27"
              ],
              "correcta": 1,
              "ayuda": "Hazlo por partes: 7 + 8 = 15, y 15 + 1 = 16, y 16 + 4 = 20, y 20 + 6 = 26.",
              "resultado": "7 + 8 + 1 + 4 + 6 = 26"
            },
            {
              "pregunta": "Para que 78146 sea múltiplo de 3, ¿el número calculado (26) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 26 es múltiplo de 3, entonces 78146 también lo será. Como 26 tiene dos cifras, volvemos a aplicar el mismo proceso con 26.",
              "resultado": "Comprobamos si 26 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 26 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última",
                "Contar cuántas cifras tiene el número",
                "Mirar si es un número impar"
              ],
              "correcta": 0,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 26.",
              "resultado": "Criterio elegido para 26: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 26, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 6 final",
                "Multiplicar 2 × 6",
                "Sumar 2 + 6",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 26 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 6"
            },
            {
              "pregunta": "Calcula: 2 + 6 =",
              "opciones": [
                "8",
                "11",
                "5",
                "6"
              ],
              "correcta": 0,
              "ayuda": "Suma 2 + 6.",
              "resultado": "2 + 6 = 8"
            },
            {
              "pregunta": "¿La cifra 8 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 8 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 8 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿78146 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (8) no es múltiplo de 3, 78146 tampoco es múltiplo de 3.",
              "resultado": "78146 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 160,
          "numero": 63528,
          "cifras": 5,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 63528 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 63528 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene el número"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 63528: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 63528, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 6 + 3 + 5 + 2 + 8",
                "Quedarnos solo con el 8 final",
                "Fijarnos solo en la primera cifra (6)",
                "Restar las cifras entre sí"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 63528 y súmalas entre sí.",
              "resultado": "Suma planteada: 6 + 3 + 5 + 2 + 8"
            },
            {
              "pregunta": "Calcula: 6 + 3 + 5 + 2 + 8 =",
              "opciones": [
                "24",
                "23",
                "21",
                "22"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 6 + 3 = 9, y 9 + 5 = 14, y 14 + 2 = 16, y 16 + 8 = 24.",
              "resultado": "6 + 3 + 5 + 2 + 8 = 24"
            },
            {
              "pregunta": "Para que 63528 sea múltiplo de 3, ¿el número calculado (24) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 24 es múltiplo de 3, entonces 63528 también lo será. Como 24 tiene dos cifras, volvemos a aplicar el mismo proceso con 24.",
              "resultado": "Comprobamos si 24 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 24 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Ver si empieza por 3, 6 o 9",
                "Contar cuántas cifras tiene el número"
              ],
              "correcta": 1,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 24.",
              "resultado": "Criterio elegido para 24: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 24, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Quedarnos solo con el 4 final",
                "Multiplicar 2 × 4",
                "Sumar 2 + 4"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 24 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 4"
            },
            {
              "pregunta": "Calcula: 2 + 4 =",
              "opciones": [
                "6",
                "9",
                "3",
                "8"
              ],
              "correcta": 0,
              "ayuda": "Suma 2 + 4.",
              "resultado": "2 + 4 = 6"
            },
            {
              "pregunta": "¿La cifra 6 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 6 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 6 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿63528 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (6) es múltiplo de 3, 63528 también es múltiplo de 3.",
              "resultado": "63528 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 161,
          "numero": 371,
          "cifras": 3,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 371 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 371 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Mirar si es un número impar",
                "Contar cuántas cifras tiene el número"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 371: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 371, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 3 + 7 + 1",
                "Contar cuántas cifras pares tiene",
                "Multiplicar 3 × 7 × 1",
                "Fijarnos solo en la primera cifra (3)"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 371 y súmalas entre sí.",
              "resultado": "Suma planteada: 3 + 7 + 1"
            },
            {
              "pregunta": "Calcula: 3 + 7 + 1 =",
              "opciones": [
                "8",
                "13",
                "10",
                "11"
              ],
              "correcta": 3,
              "ayuda": "Hazlo por partes: 3 + 7 = 10, y 10 + 1 = 11.",
              "resultado": "3 + 7 + 1 = 11"
            },
            {
              "pregunta": "Para que 371 sea múltiplo de 3, ¿el número calculado (11) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 11 es múltiplo de 3, entonces 371 también lo será. Como 11 tiene dos cifras, volvemos a aplicar el mismo proceso con 11.",
              "resultado": "Comprobamos si 11 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 11 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3"
              ],
              "correcta": 2,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 11.",
              "resultado": "Criterio elegido para 11: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 11, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 1 × 1",
                "Restar las cifras entre sí",
                "Sumar 1 + 1",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 11 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 1"
            },
            {
              "pregunta": "Calcula: 1 + 1 =",
              "opciones": [
                "1",
                "2",
                "0",
                "3"
              ],
              "correcta": 1,
              "ayuda": "Suma 1 + 1.",
              "resultado": "1 + 1 = 2"
            },
            {
              "pregunta": "¿La cifra 2 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 2 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 2 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿371 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (2) no es múltiplo de 3, 371 tampoco es múltiplo de 3.",
              "resultado": "371 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 162,
          "numero": 47196,
          "cifras": 5,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 47196 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 47196 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número",
                "Ver si empieza por 3, 6 o 9"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 47196: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 47196, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 4 × 7 × 1 × 9 × 6",
                "Sumar 4 + 7 + 1 + 9 + 6",
                "Contar cuántas cifras pares tiene",
                "Restar las cifras entre sí"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 47196 y súmalas entre sí.",
              "resultado": "Suma planteada: 4 + 7 + 1 + 9 + 6"
            },
            {
              "pregunta": "Calcula: 4 + 7 + 1 + 9 + 6 =",
              "opciones": [
                "28",
                "26",
                "30",
                "27"
              ],
              "correcta": 3,
              "ayuda": "Hazlo por partes: 4 + 7 = 11, y 11 + 1 = 12, y 12 + 9 = 21, y 21 + 6 = 27.",
              "resultado": "4 + 7 + 1 + 9 + 6 = 27"
            },
            {
              "pregunta": "Para que 47196 sea múltiplo de 3, ¿el número calculado (27) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 27 es múltiplo de 3, entonces 47196 también lo será. Como 27 tiene dos cifras, volvemos a aplicar el mismo proceso con 27.",
              "resultado": "Comprobamos si 27 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 27 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Fijarse en la última cifra",
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 27.",
              "resultado": "Criterio elegido para 27: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 27, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Sumar 2 + 7",
                "Multiplicar 2 × 7",
                "Fijarnos solo en la primera cifra (2)"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 27 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 7"
            },
            {
              "pregunta": "Calcula: 2 + 7 =",
              "opciones": [
                "8",
                "9",
                "12",
                "7"
              ],
              "correcta": 1,
              "ayuda": "Suma 2 + 7.",
              "resultado": "2 + 7 = 9"
            },
            {
              "pregunta": "¿La cifra 9 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 9 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 9 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿47196 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (9) es múltiplo de 3, 47196 también es múltiplo de 3.",
              "resultado": "47196 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 163,
          "numero": 53,
          "cifras": 2,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 53 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 53 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Contar cuántas cifras tiene el número",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 53: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 53, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Sumar 5 + 3",
                "Fijarnos solo en la primera cifra (5)",
                "Quedarnos solo con el 3 final"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 53 y súmalas entre sí.",
              "resultado": "Suma planteada: 5 + 3"
            },
            {
              "pregunta": "Calcula: 5 + 3 =",
              "opciones": [
                "8",
                "5",
                "10",
                "6"
              ],
              "correcta": 0,
              "ayuda": "Suma 5 + 3.",
              "resultado": "5 + 3 = 8"
            },
            {
              "pregunta": "¿La cifra 8 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 8 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 8 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿53 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (8) no es múltiplo de 3, 53 tampoco es múltiplo de 3.",
              "resultado": "53 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 164,
          "numero": 19171,
          "cifras": 5,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 19171 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 19171 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene el número",
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 19171: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 19171, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (1)",
                "Sumar 1 + 9 + 1 + 7 + 1",
                "Quedarnos solo con el 1 final",
                "Multiplicar 1 × 9 × 1 × 7 × 1"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 19171 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 9 + 1 + 7 + 1"
            },
            {
              "pregunta": "Calcula: 1 + 9 + 1 + 7 + 1 =",
              "opciones": [
                "21",
                "19",
                "18",
                "16"
              ],
              "correcta": 1,
              "ayuda": "Hazlo por partes: 1 + 9 = 10, y 10 + 1 = 11, y 11 + 7 = 18, y 18 + 1 = 19.",
              "resultado": "1 + 9 + 1 + 7 + 1 = 19"
            },
            {
              "pregunta": "Para que 19171 sea múltiplo de 3, ¿el número calculado (19) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 19 es múltiplo de 3, entonces 19171 también lo será. Como 19 tiene dos cifras, volvemos a aplicar el mismo proceso con 19.",
              "resultado": "Comprobamos si 19 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 19 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última"
              ],
              "correcta": 2,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 19.",
              "resultado": "Criterio elegido para 19: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 19, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (1)",
                "Contar cuántas cifras pares tiene",
                "Restar las cifras entre sí",
                "Sumar 1 + 9"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 19 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 9"
            },
            {
              "pregunta": "Calcula: 1 + 9 =",
              "opciones": [
                "10",
                "11",
                "13",
                "12"
              ],
              "correcta": 0,
              "ayuda": "Suma 1 + 9.",
              "resultado": "1 + 9 = 10"
            },
            {
              "pregunta": "Para que 19 sea múltiplo de 3, ¿el número calculado (10) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 10 es múltiplo de 3, entonces 19 también lo será. Como 10 tiene dos cifras, volvemos a aplicar el mismo proceso con 10.",
              "resultado": "Comprobamos si 10 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 10 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3",
                "Contar cuántas cifras tiene el número",
                "Restar la primera cifra a la última"
              ],
              "correcta": 0,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 10.",
              "resultado": "Criterio elegido para 10: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 10, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Multiplicar 1 × 0",
                "Contar cuántas cifras pares tiene",
                "Sumar 1 + 0"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 10 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 0"
            },
            {
              "pregunta": "Calcula: 1 + 0 =",
              "opciones": [
                "3",
                "4",
                "0",
                "1"
              ],
              "correcta": 3,
              "ayuda": "Suma 1 + 0.",
              "resultado": "1 + 0 = 1"
            },
            {
              "pregunta": "¿La cifra 1 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 1 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 1 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿19171 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (1) no es múltiplo de 3, 19171 tampoco es múltiplo de 3.",
              "resultado": "19171 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 165,
          "numero": 346,
          "cifras": 3,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 346 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 346 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3",
                "Mirar si es un número impar",
                "Ver si empieza por 3, 6 o 9"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 346: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 346, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 6 final",
                "Sumar 3 + 4 + 6",
                "Contar cuántas cifras pares tiene",
                "Restar las cifras entre sí"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 346 y súmalas entre sí.",
              "resultado": "Suma planteada: 3 + 4 + 6"
            },
            {
              "pregunta": "Calcula: 3 + 4 + 6 =",
              "opciones": [
                "10",
                "16",
                "13",
                "14"
              ],
              "correcta": 2,
              "ayuda": "Hazlo por partes: 3 + 4 = 7, y 7 + 6 = 13.",
              "resultado": "3 + 4 + 6 = 13"
            },
            {
              "pregunta": "Para que 346 sea múltiplo de 3, ¿el número calculado (13) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 13 es múltiplo de 3, entonces 346 también lo será. Como 13 tiene dos cifras, volvemos a aplicar el mismo proceso con 13.",
              "resultado": "Comprobamos si 13 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 13 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Ver si empieza por 3, 6 o 9",
                "Fijarse en la última cifra"
              ],
              "correcta": 1,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 13.",
              "resultado": "Criterio elegido para 13: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 13, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 1 + 3",
                "Quedarnos solo con el 3 final",
                "Contar cuántas cifras pares tiene",
                "Multiplicar 1 × 3"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 13 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 3"
            },
            {
              "pregunta": "Calcula: 1 + 3 =",
              "opciones": [
                "4",
                "3",
                "2",
                "6"
              ],
              "correcta": 0,
              "ayuda": "Suma 1 + 3.",
              "resultado": "1 + 3 = 4"
            },
            {
              "pregunta": "¿La cifra 4 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 4 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 4 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿346 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (4) no es múltiplo de 3, 346 tampoco es múltiplo de 3.",
              "resultado": "346 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 166,
          "numero": 52753,
          "cifras": 5,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 52753 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 52753 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número",
                "Restar la primera cifra a la última",
                "Fijarse en la última cifra"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 52753: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 52753, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 5 + 2 + 7 + 5 + 3",
                "Restar las cifras entre sí",
                "Fijarnos solo en la primera cifra (5)",
                "Multiplicar 5 × 2 × 7 × 5 × 3"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 52753 y súmalas entre sí.",
              "resultado": "Suma planteada: 5 + 2 + 7 + 5 + 3"
            },
            {
              "pregunta": "Calcula: 5 + 2 + 7 + 5 + 3 =",
              "opciones": [
                "22",
                "23",
                "20",
                "21"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 5 + 2 = 7, y 7 + 7 = 14, y 14 + 5 = 19, y 19 + 3 = 22.",
              "resultado": "5 + 2 + 7 + 5 + 3 = 22"
            },
            {
              "pregunta": "Para que 52753 sea múltiplo de 3, ¿el número calculado (22) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 22 es múltiplo de 3, entonces 52753 también lo será. Como 22 tiene dos cifras, volvemos a aplicar el mismo proceso con 22.",
              "resultado": "Comprobamos si 22 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 22 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Restar la primera cifra a la última",
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 22.",
              "resultado": "Criterio elegido para 22: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 22, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Multiplicar 2 × 2",
                "Quedarnos solo con el 2 final",
                "Sumar 2 + 2"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 22 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 2"
            },
            {
              "pregunta": "Calcula: 2 + 2 =",
              "opciones": [
                "2",
                "5",
                "6",
                "4"
              ],
              "correcta": 3,
              "ayuda": "Suma 2 + 2.",
              "resultado": "2 + 2 = 4"
            },
            {
              "pregunta": "¿La cifra 4 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 4 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 4 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿52753 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (4) no es múltiplo de 3, 52753 tampoco es múltiplo de 3.",
              "resultado": "52753 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 167,
          "numero": 58,
          "cifras": 2,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 58 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 58 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Mirar si es un número impar",
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 58: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 58, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 5 + 8",
                "Restar las cifras entre sí",
                "Contar cuántas cifras pares tiene",
                "Quedarnos solo con el 8 final"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 58 y súmalas entre sí.",
              "resultado": "Suma planteada: 5 + 8"
            },
            {
              "pregunta": "Calcula: 5 + 8 =",
              "opciones": [
                "16",
                "13",
                "15",
                "14"
              ],
              "correcta": 1,
              "ayuda": "Suma 5 + 8.",
              "resultado": "5 + 8 = 13"
            },
            {
              "pregunta": "Para que 58 sea múltiplo de 3, ¿el número calculado (13) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 13 es múltiplo de 3, entonces 58 también lo será. Como 13 tiene dos cifras, volvemos a aplicar el mismo proceso con 13.",
              "resultado": "Comprobamos si 13 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 13 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última"
              ],
              "correcta": 2,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 13.",
              "resultado": "Criterio elegido para 13: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 13, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Sumar 1 + 3",
                "Restar las cifras entre sí",
                "Multiplicar 1 × 3"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 13 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 3"
            },
            {
              "pregunta": "Calcula: 1 + 3 =",
              "opciones": [
                "7",
                "5",
                "1",
                "4"
              ],
              "correcta": 3,
              "ayuda": "Suma 1 + 3.",
              "resultado": "1 + 3 = 4"
            },
            {
              "pregunta": "¿La cifra 4 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 4 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 4 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿58 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (4) no es múltiplo de 3, 58 tampoco es múltiplo de 3.",
              "resultado": "58 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 168,
          "numero": 5,
          "cifras": 1,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 5 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 5 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra",
                "Restar la primera cifra a la última",
                "Mirar si es un número impar"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 5: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "¿El número 5 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 5 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "El número 5 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿5 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como 5 no está en la tabla del 3, 5 no es múltiplo de 3.",
              "resultado": "5 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 169,
          "numero": 765,
          "cifras": 3,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 765 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 765 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra",
                "Comprobar si termina en 3",
                "Ver si empieza por 3, 6 o 9"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 765: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 765, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 7 × 6 × 5",
                "Restar las cifras entre sí",
                "Quedarnos solo con el 5 final",
                "Sumar 7 + 6 + 5"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 765 y súmalas entre sí.",
              "resultado": "Suma planteada: 7 + 6 + 5"
            },
            {
              "pregunta": "Calcula: 7 + 6 + 5 =",
              "opciones": [
                "19",
                "18",
                "15",
                "20"
              ],
              "correcta": 1,
              "ayuda": "Hazlo por partes: 7 + 6 = 13, y 13 + 5 = 18.",
              "resultado": "7 + 6 + 5 = 18"
            },
            {
              "pregunta": "Para que 765 sea múltiplo de 3, ¿el número calculado (18) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 18 es múltiplo de 3, entonces 765 también lo será. Como 18 tiene dos cifras, volvemos a aplicar el mismo proceso con 18.",
              "resultado": "Comprobamos si 18 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 18 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Ver si empieza por 3, 6 o 9",
                "Restar la primera cifra a la última",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 18.",
              "resultado": "Criterio elegido para 18: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 18, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 1 + 8",
                "Restar las cifras entre sí",
                "Fijarnos solo en la primera cifra (1)",
                "Multiplicar 1 × 8"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 18 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 8"
            },
            {
              "pregunta": "Calcula: 1 + 8 =",
              "opciones": [
                "9",
                "11",
                "10",
                "12"
              ],
              "correcta": 0,
              "ayuda": "Suma 1 + 8.",
              "resultado": "1 + 8 = 9"
            },
            {
              "pregunta": "¿La cifra 9 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 9 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 9 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿765 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (9) es múltiplo de 3, 765 también es múltiplo de 3.",
              "resultado": "765 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 170,
          "numero": 7054,
          "cifras": 4,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 7054 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 7054 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Ver si empieza por 3, 6 o 9",
                "Contar cuántas cifras tiene el número"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 7054: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 7054, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Multiplicar 7 × 0 × 5 × 4",
                "Fijarnos solo en la primera cifra (7)",
                "Sumar 7 + 0 + 5 + 4"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 7054 y súmalas entre sí.",
              "resultado": "Suma planteada: 7 + 0 + 5 + 4"
            },
            {
              "pregunta": "Calcula: 7 + 0 + 5 + 4 =",
              "opciones": [
                "16",
                "19",
                "14",
                "15"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 7 + 0 = 7, y 7 + 5 = 12, y 12 + 4 = 16.",
              "resultado": "7 + 0 + 5 + 4 = 16"
            },
            {
              "pregunta": "Para que 7054 sea múltiplo de 3, ¿el número calculado (16) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 16 es múltiplo de 3, entonces 7054 también lo será. Como 16 tiene dos cifras, volvemos a aplicar el mismo proceso con 16.",
              "resultado": "Comprobamos si 16 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 16 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última",
                "Mirar si es un número impar"
              ],
              "correcta": 1,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 16.",
              "resultado": "Criterio elegido para 16: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 16, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 1 × 6",
                "Sumar 1 + 6",
                "Quedarnos solo con el 6 final",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 16 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 6"
            },
            {
              "pregunta": "Calcula: 1 + 6 =",
              "opciones": [
                "6",
                "10",
                "7",
                "4"
              ],
              "correcta": 2,
              "ayuda": "Suma 1 + 6.",
              "resultado": "1 + 6 = 7"
            },
            {
              "pregunta": "¿La cifra 7 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 7 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 7 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿7054 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (7) no es múltiplo de 3, 7054 tampoco es múltiplo de 3.",
              "resultado": "7054 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 171,
          "numero": 849,
          "cifras": 3,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 849 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 849 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 849: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 849, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 8 + 4 + 9",
                "Fijarnos solo en la primera cifra (8)",
                "Multiplicar 8 × 4 × 9",
                "Quedarnos solo con el 9 final"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 849 y súmalas entre sí.",
              "resultado": "Suma planteada: 8 + 4 + 9"
            },
            {
              "pregunta": "Calcula: 8 + 4 + 9 =",
              "opciones": [
                "24",
                "22",
                "21",
                "18"
              ],
              "correcta": 2,
              "ayuda": "Hazlo por partes: 8 + 4 = 12, y 12 + 9 = 21.",
              "resultado": "8 + 4 + 9 = 21"
            },
            {
              "pregunta": "Para que 849 sea múltiplo de 3, ¿el número calculado (21) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 21 es múltiplo de 3, entonces 849 también lo será. Como 21 tiene dos cifras, volvemos a aplicar el mismo proceso con 21.",
              "resultado": "Comprobamos si 21 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 21 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra"
              ],
              "correcta": 2,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 21.",
              "resultado": "Criterio elegido para 21: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 21, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 2 + 1",
                "Quedarnos solo con el 1 final",
                "Restar las cifras entre sí",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 21 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 1"
            },
            {
              "pregunta": "Calcula: 2 + 1 =",
              "opciones": [
                "1",
                "6",
                "3",
                "2"
              ],
              "correcta": 2,
              "ayuda": "Suma 2 + 1.",
              "resultado": "2 + 1 = 3"
            },
            {
              "pregunta": "¿La cifra 3 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 3 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 3 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿849 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (3) es múltiplo de 3, 849 también es múltiplo de 3.",
              "resultado": "849 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 172,
          "numero": 64,
          "cifras": 2,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 64 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 64 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número",
                "Mirar si es un número impar",
                "Fijarse en la última cifra"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 64: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 64, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Fijarnos solo en la primera cifra (6)",
                "Sumar 6 + 4",
                "Multiplicar 6 × 4"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 64 y súmalas entre sí.",
              "resultado": "Suma planteada: 6 + 4"
            },
            {
              "pregunta": "Calcula: 6 + 4 =",
              "opciones": [
                "11",
                "13",
                "9",
                "10"
              ],
              "correcta": 3,
              "ayuda": "Suma 6 + 4.",
              "resultado": "6 + 4 = 10"
            },
            {
              "pregunta": "Para que 64 sea múltiplo de 3, ¿el número calculado (10) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 10 es múltiplo de 3, entonces 64 también lo será. Como 10 tiene dos cifras, volvemos a aplicar el mismo proceso con 10.",
              "resultado": "Comprobamos si 10 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 10 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Comprobar si termina en 3",
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 10.",
              "resultado": "Criterio elegido para 10: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 10, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (1)",
                "Sumar 1 + 0",
                "Restar las cifras entre sí",
                "Multiplicar 1 × 0"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 10 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 0"
            },
            {
              "pregunta": "Calcula: 1 + 0 =",
              "opciones": [
                "4",
                "3",
                "2",
                "1"
              ],
              "correcta": 3,
              "ayuda": "Suma 1 + 0.",
              "resultado": "1 + 0 = 1"
            },
            {
              "pregunta": "¿La cifra 1 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 1 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 1 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿64 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (1) no es múltiplo de 3, 64 tampoco es múltiplo de 3.",
              "resultado": "64 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 173,
          "numero": 348,
          "cifras": 3,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 348 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 348 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número",
                "Comprobar si termina en 3"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 348: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 348, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Contar cuántas cifras pares tiene",
                "Sumar 3 + 4 + 8",
                "Quedarnos solo con el 8 final"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 348 y súmalas entre sí.",
              "resultado": "Suma planteada: 3 + 4 + 8"
            },
            {
              "pregunta": "Calcula: 3 + 4 + 8 =",
              "opciones": [
                "15",
                "14",
                "18",
                "13"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 3 + 4 = 7, y 7 + 8 = 15.",
              "resultado": "3 + 4 + 8 = 15"
            },
            {
              "pregunta": "Para que 348 sea múltiplo de 3, ¿el número calculado (15) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 15 es múltiplo de 3, entonces 348 también lo será. Como 15 tiene dos cifras, volvemos a aplicar el mismo proceso con 15.",
              "resultado": "Comprobamos si 15 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 15 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Comprobar si termina en 3",
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 15.",
              "resultado": "Criterio elegido para 15: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 15, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Quedarnos solo con el 5 final",
                "Multiplicar 1 × 5",
                "Sumar 1 + 5"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 15 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 5"
            },
            {
              "pregunta": "Calcula: 1 + 5 =",
              "opciones": [
                "6",
                "3",
                "8",
                "4"
              ],
              "correcta": 0,
              "ayuda": "Suma 1 + 5.",
              "resultado": "1 + 5 = 6"
            },
            {
              "pregunta": "¿La cifra 6 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 6 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 6 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿348 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (6) es múltiplo de 3, 348 también es múltiplo de 3.",
              "resultado": "348 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 174,
          "numero": 97062,
          "cifras": 5,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 97062 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 97062 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Mirar si es un número impar"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 97062: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 97062, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 9 + 7 + 0 + 6 + 2",
                "Restar las cifras entre sí",
                "Quedarnos solo con el 2 final",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 97062 y súmalas entre sí.",
              "resultado": "Suma planteada: 9 + 7 + 0 + 6 + 2"
            },
            {
              "pregunta": "Calcula: 9 + 7 + 0 + 6 + 2 =",
              "opciones": [
                "24",
                "25",
                "26",
                "23"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 9 + 7 = 16, y 16 + 0 = 16, y 16 + 6 = 22, y 22 + 2 = 24.",
              "resultado": "9 + 7 + 0 + 6 + 2 = 24"
            },
            {
              "pregunta": "Para que 97062 sea múltiplo de 3, ¿el número calculado (24) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 24 es múltiplo de 3, entonces 97062 también lo será. Como 24 tiene dos cifras, volvemos a aplicar el mismo proceso con 24.",
              "resultado": "Comprobamos si 24 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 24 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas cifras tiene el número",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Mirar si es un número impar"
              ],
              "correcta": 2,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 24.",
              "resultado": "Criterio elegido para 24: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 24, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Sumar 2 + 4",
                "Fijarnos solo en la primera cifra (2)",
                "Restar las cifras entre sí"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 24 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 4"
            },
            {
              "pregunta": "Calcula: 2 + 4 =",
              "opciones": [
                "6",
                "4",
                "9",
                "7"
              ],
              "correcta": 0,
              "ayuda": "Suma 2 + 4.",
              "resultado": "2 + 4 = 6"
            },
            {
              "pregunta": "¿La cifra 6 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 6 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 6 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿97062 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (6) es múltiplo de 3, 97062 también es múltiplo de 3.",
              "resultado": "97062 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 175,
          "numero": 21114,
          "cifras": 5,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 21114 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 21114 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Mirar si es un número impar",
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 21114: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 21114, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (2)",
                "Restar las cifras entre sí",
                "Multiplicar 2 × 1 × 1 × 1 × 4",
                "Sumar 2 + 1 + 1 + 1 + 4"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 21114 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 1 + 1 + 1 + 4"
            },
            {
              "pregunta": "Calcula: 2 + 1 + 1 + 1 + 4 =",
              "opciones": [
                "6",
                "11",
                "8",
                "9"
              ],
              "correcta": 3,
              "ayuda": "Hazlo por partes: 2 + 1 = 3, y 3 + 1 = 4, y 4 + 1 = 5, y 5 + 4 = 9.",
              "resultado": "2 + 1 + 1 + 1 + 4 = 9"
            },
            {
              "pregunta": "¿La cifra 9 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 9 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 9 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿21114 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (9) es múltiplo de 3, 21114 también es múltiplo de 3.",
              "resultado": "21114 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 176,
          "numero": 43,
          "cifras": 2,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 43 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 43 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra",
                "Ver si empieza por 3, 6 o 9",
                "Restar la primera cifra a la última"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 43: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 43, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 4 + 3",
                "Contar cuántas cifras pares tiene",
                "Multiplicar 4 × 3",
                "Quedarnos solo con el 3 final"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 43 y súmalas entre sí.",
              "resultado": "Suma planteada: 4 + 3"
            },
            {
              "pregunta": "Calcula: 4 + 3 =",
              "opciones": [
                "8",
                "7",
                "5",
                "10"
              ],
              "correcta": 1,
              "ayuda": "Suma 4 + 3.",
              "resultado": "4 + 3 = 7"
            },
            {
              "pregunta": "¿La cifra 7 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 7 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 7 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿43 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (7) no es múltiplo de 3, 43 tampoco es múltiplo de 3.",
              "resultado": "43 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 177,
          "numero": 4492,
          "cifras": 4,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 4492 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 4492 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas cifras tiene el número",
                "Restar la primera cifra a la última",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 4492: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 4492, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 4 × 4 × 9 × 2",
                "Contar cuántas cifras pares tiene",
                "Fijarnos solo en la primera cifra (4)",
                "Sumar 4 + 4 + 9 + 2"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 4492 y súmalas entre sí.",
              "resultado": "Suma planteada: 4 + 4 + 9 + 2"
            },
            {
              "pregunta": "Calcula: 4 + 4 + 9 + 2 =",
              "opciones": [
                "19",
                "21",
                "20",
                "17"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 4 + 4 = 8, y 8 + 9 = 17, y 17 + 2 = 19.",
              "resultado": "4 + 4 + 9 + 2 = 19"
            },
            {
              "pregunta": "Para que 4492 sea múltiplo de 3, ¿el número calculado (19) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 19 es múltiplo de 3, entonces 4492 también lo será. Como 19 tiene dos cifras, volvemos a aplicar el mismo proceso con 19.",
              "resultado": "Comprobamos si 19 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 19 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última"
              ],
              "correcta": 2,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 19.",
              "resultado": "Criterio elegido para 19: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 19, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (1)",
                "Multiplicar 1 × 9",
                "Sumar 1 + 9",
                "Quedarnos solo con el 9 final"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 19 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 9"
            },
            {
              "pregunta": "Calcula: 1 + 9 =",
              "opciones": [
                "9",
                "10",
                "8",
                "13"
              ],
              "correcta": 1,
              "ayuda": "Suma 1 + 9.",
              "resultado": "1 + 9 = 10"
            },
            {
              "pregunta": "Para que 19 sea múltiplo de 3, ¿el número calculado (10) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 10 es múltiplo de 3, entonces 19 también lo será. Como 10 tiene dos cifras, volvemos a aplicar el mismo proceso con 10.",
              "resultado": "Comprobamos si 10 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 10 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra"
              ],
              "correcta": 2,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 10.",
              "resultado": "Criterio elegido para 10: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 10, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Multiplicar 1 × 0",
                "Sumar 1 + 0",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 10 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 0"
            },
            {
              "pregunta": "Calcula: 1 + 0 =",
              "opciones": [
                "0",
                "2",
                "1",
                "3"
              ],
              "correcta": 2,
              "ayuda": "Suma 1 + 0.",
              "resultado": "1 + 0 = 1"
            },
            {
              "pregunta": "¿La cifra 1 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 1 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 1 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿4492 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (1) no es múltiplo de 3, 4492 tampoco es múltiplo de 3.",
              "resultado": "4492 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 178,
          "numero": 72021,
          "cifras": 5,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 72021 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 72021 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Mirar si es un número impar"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 72021: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 72021, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Multiplicar 7 × 2 × 0 × 2 × 1",
                "Fijarnos solo en la primera cifra (7)",
                "Sumar 7 + 2 + 0 + 2 + 1"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 72021 y súmalas entre sí.",
              "resultado": "Suma planteada: 7 + 2 + 0 + 2 + 1"
            },
            {
              "pregunta": "Calcula: 7 + 2 + 0 + 2 + 1 =",
              "opciones": [
                "15",
                "14",
                "11",
                "12"
              ],
              "correcta": 3,
              "ayuda": "Hazlo por partes: 7 + 2 = 9, y 9 + 0 = 9, y 9 + 2 = 11, y 11 + 1 = 12.",
              "resultado": "7 + 2 + 0 + 2 + 1 = 12"
            },
            {
              "pregunta": "Para que 72021 sea múltiplo de 3, ¿el número calculado (12) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 12 es múltiplo de 3, entonces 72021 también lo será. Como 12 tiene dos cifras, volvemos a aplicar el mismo proceso con 12.",
              "resultado": "Comprobamos si 12 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 12 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas cifras tiene el número",
                "Ver si empieza por 3, 6 o 9",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 12.",
              "resultado": "Criterio elegido para 12: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 12, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 1 × 2",
                "Sumar 1 + 2",
                "Quedarnos solo con el 2 final",
                "Fijarnos solo en la primera cifra (1)"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 12 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 2"
            },
            {
              "pregunta": "Calcula: 1 + 2 =",
              "opciones": [
                "4",
                "1",
                "3",
                "2"
              ],
              "correcta": 2,
              "ayuda": "Suma 1 + 2.",
              "resultado": "1 + 2 = 3"
            },
            {
              "pregunta": "¿La cifra 3 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 3 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 3 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿72021 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (3) es múltiplo de 3, 72021 también es múltiplo de 3.",
              "resultado": "72021 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 179,
          "numero": 2638,
          "cifras": 4,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 2638 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 2638 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Mirar si es un número impar",
                "Contar cuántas cifras tiene el número"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 2638: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 2638, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 2 + 6 + 3 + 8",
                "Multiplicar 2 × 6 × 3 × 8",
                "Contar cuántas cifras pares tiene",
                "Fijarnos solo en la primera cifra (2)"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 2638 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 6 + 3 + 8"
            },
            {
              "pregunta": "Calcula: 2 + 6 + 3 + 8 =",
              "opciones": [
                "17",
                "21",
                "20",
                "19"
              ],
              "correcta": 3,
              "ayuda": "Hazlo por partes: 2 + 6 = 8, y 8 + 3 = 11, y 11 + 8 = 19.",
              "resultado": "2 + 6 + 3 + 8 = 19"
            },
            {
              "pregunta": "Para que 2638 sea múltiplo de 3, ¿el número calculado (19) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 19 es múltiplo de 3, entonces 2638 también lo será. Como 19 tiene dos cifras, volvemos a aplicar el mismo proceso con 19.",
              "resultado": "Comprobamos si 19 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 19 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Mirar si es un número impar",
                "Restar la primera cifra a la última",
                "Ver si empieza por 3, 6 o 9"
              ],
              "correcta": 0,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 19.",
              "resultado": "Criterio elegido para 19: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 19, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Restar las cifras entre sí",
                "Sumar 1 + 9",
                "Fijarnos solo en la primera cifra (1)"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 19 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 9"
            },
            {
              "pregunta": "Calcula: 1 + 9 =",
              "opciones": [
                "11",
                "12",
                "10",
                "13"
              ],
              "correcta": 2,
              "ayuda": "Suma 1 + 9.",
              "resultado": "1 + 9 = 10"
            },
            {
              "pregunta": "Para que 19 sea múltiplo de 3, ¿el número calculado (10) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 10 es múltiplo de 3, entonces 19 también lo será. Como 10 tiene dos cifras, volvemos a aplicar el mismo proceso con 10.",
              "resultado": "Comprobamos si 10 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 10 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Restar la primera cifra a la última",
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 10.",
              "resultado": "Criterio elegido para 10: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 10, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 1 + 0",
                "Fijarnos solo en la primera cifra (1)",
                "Contar cuántas cifras pares tiene",
                "Multiplicar 1 × 0"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 10 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 0"
            },
            {
              "pregunta": "Calcula: 1 + 0 =",
              "opciones": [
                "1",
                "2",
                "3",
                "4"
              ],
              "correcta": 0,
              "ayuda": "Suma 1 + 0.",
              "resultado": "1 + 0 = 1"
            },
            {
              "pregunta": "¿La cifra 1 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 1 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 1 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿2638 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (1) no es múltiplo de 3, 2638 tampoco es múltiplo de 3.",
              "resultado": "2638 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 180,
          "numero": 5956,
          "cifras": 4,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 5956 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 5956 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra",
                "Restar la primera cifra a la última"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 5956: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 5956, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Contar cuántas cifras pares tiene",
                "Multiplicar 5 × 9 × 5 × 6",
                "Sumar 5 + 9 + 5 + 6"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 5956 y súmalas entre sí.",
              "resultado": "Suma planteada: 5 + 9 + 5 + 6"
            },
            {
              "pregunta": "Calcula: 5 + 9 + 5 + 6 =",
              "opciones": [
                "23",
                "26",
                "25",
                "22"
              ],
              "correcta": 2,
              "ayuda": "Hazlo por partes: 5 + 9 = 14, y 14 + 5 = 19, y 19 + 6 = 25.",
              "resultado": "5 + 9 + 5 + 6 = 25"
            },
            {
              "pregunta": "Para que 5956 sea múltiplo de 3, ¿el número calculado (25) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 25 es múltiplo de 3, entonces 5956 también lo será. Como 25 tiene dos cifras, volvemos a aplicar el mismo proceso con 25.",
              "resultado": "Comprobamos si 25 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 25 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número",
                "Comprobar si termina en 3"
              ],
              "correcta": 1,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 25.",
              "resultado": "Criterio elegido para 25: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 25, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Fijarnos solo en la primera cifra (2)",
                "Sumar 2 + 5",
                "Restar las cifras entre sí"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 25 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 5"
            },
            {
              "pregunta": "Calcula: 2 + 5 =",
              "opciones": [
                "5",
                "6",
                "7",
                "9"
              ],
              "correcta": 2,
              "ayuda": "Suma 2 + 5.",
              "resultado": "2 + 5 = 7"
            },
            {
              "pregunta": "¿La cifra 7 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 7 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 7 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿5956 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (7) no es múltiplo de 3, 5956 tampoco es múltiplo de 3.",
              "resultado": "5956 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 181,
          "numero": 45,
          "cifras": 2,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 45 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 45 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Ver si empieza por 3, 6 o 9"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 45: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 45, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 4 + 5",
                "Contar cuántas cifras pares tiene",
                "Fijarnos solo en la primera cifra (4)",
                "Restar las cifras entre sí"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 45 y súmalas entre sí.",
              "resultado": "Suma planteada: 4 + 5"
            },
            {
              "pregunta": "Calcula: 4 + 5 =",
              "opciones": [
                "11",
                "8",
                "9",
                "6"
              ],
              "correcta": 2,
              "ayuda": "Suma 4 + 5.",
              "resultado": "4 + 5 = 9"
            },
            {
              "pregunta": "¿La cifra 9 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 9 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 9 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿45 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (9) es múltiplo de 3, 45 también es múltiplo de 3.",
              "resultado": "45 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 182,
          "numero": 23,
          "cifras": 2,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 23 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 23 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 23: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 23, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Sumar 2 + 3",
                "Multiplicar 2 × 3",
                "Quedarnos solo con el 3 final"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 23 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 3"
            },
            {
              "pregunta": "Calcula: 2 + 3 =",
              "opciones": [
                "7",
                "8",
                "5",
                "6"
              ],
              "correcta": 2,
              "ayuda": "Suma 2 + 3.",
              "resultado": "2 + 3 = 5"
            },
            {
              "pregunta": "¿La cifra 5 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 5 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 5 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿23 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (5) no es múltiplo de 3, 23 tampoco es múltiplo de 3.",
              "resultado": "23 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 183,
          "numero": 90,
          "cifras": 2,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 90 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 90 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Ver si empieza por 3, 6 o 9",
                "Restar la primera cifra a la última",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 90: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 90, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 9 + 0",
                "Contar cuántas cifras pares tiene",
                "Fijarnos solo en la primera cifra (9)",
                "Multiplicar 9 × 0"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 90 y súmalas entre sí.",
              "resultado": "Suma planteada: 9 + 0"
            },
            {
              "pregunta": "Calcula: 9 + 0 =",
              "opciones": [
                "9",
                "11",
                "12",
                "10"
              ],
              "correcta": 0,
              "ayuda": "Suma 9 + 0.",
              "resultado": "9 + 0 = 9"
            },
            {
              "pregunta": "¿La cifra 9 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 9 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 9 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿90 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (9) es múltiplo de 3, 90 también es múltiplo de 3.",
              "resultado": "90 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 184,
          "numero": 8,
          "cifras": 1,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 8 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 8 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra",
                "Comprobar si termina en 3"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 8: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "¿El número 8 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 8 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "El número 8 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿8 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como 8 no está en la tabla del 3, 8 no es múltiplo de 3.",
              "resultado": "8 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 185,
          "numero": 6,
          "cifras": 1,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 6 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 6 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Ver si empieza por 3, 6 o 9",
                "Fijarse en la última cifra"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 6: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "¿El número 6 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 6 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, por tanto es múltiplo de 3.",
              "resultado": "El número 6 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿6 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como 6 está en la tabla del 3, 6 sí es múltiplo de 3.",
              "resultado": "6 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 186,
          "numero": 330,
          "cifras": 3,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 330 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 330 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Fijarse en la última cifra",
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 330: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 330, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 3 + 3 + 0",
                "Fijarnos solo en la primera cifra (3)",
                "Quedarnos solo con el 0 final",
                "Multiplicar 3 × 3 × 0"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 330 y súmalas entre sí.",
              "resultado": "Suma planteada: 3 + 3 + 0"
            },
            {
              "pregunta": "Calcula: 3 + 3 + 0 =",
              "opciones": [
                "6",
                "4",
                "5",
                "8"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 3 + 3 = 6, y 6 + 0 = 6.",
              "resultado": "3 + 3 + 0 = 6"
            },
            {
              "pregunta": "¿La cifra 6 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 6 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 6 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿330 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (6) es múltiplo de 3, 330 también es múltiplo de 3.",
              "resultado": "330 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 187,
          "numero": 3200,
          "cifras": 4,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 3200 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 3200 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Fijarse en la última cifra",
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 3200: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 3200, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 3 + 2 + 0 + 0",
                "Restar las cifras entre sí",
                "Contar cuántas cifras pares tiene",
                "Fijarnos solo en la primera cifra (3)"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 3200 y súmalas entre sí.",
              "resultado": "Suma planteada: 3 + 2 + 0 + 0"
            },
            {
              "pregunta": "Calcula: 3 + 2 + 0 + 0 =",
              "opciones": [
                "7",
                "4",
                "5",
                "6"
              ],
              "correcta": 2,
              "ayuda": "Hazlo por partes: 3 + 2 = 5, y 5 + 0 = 5, y 5 + 0 = 5.",
              "resultado": "3 + 2 + 0 + 0 = 5"
            },
            {
              "pregunta": "¿La cifra 5 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 5 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 5 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿3200 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (5) no es múltiplo de 3, 3200 tampoco es múltiplo de 3.",
              "resultado": "3200 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 188,
          "numero": 93,
          "cifras": 2,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 93 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 93 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 93: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 93, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 9 + 3",
                "Fijarnos solo en la primera cifra (9)",
                "Contar cuántas cifras pares tiene",
                "Quedarnos solo con el 3 final"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 93 y súmalas entre sí.",
              "resultado": "Suma planteada: 9 + 3"
            },
            {
              "pregunta": "Calcula: 9 + 3 =",
              "opciones": [
                "14",
                "13",
                "12",
                "10"
              ],
              "correcta": 2,
              "ayuda": "Suma 9 + 3.",
              "resultado": "9 + 3 = 12"
            },
            {
              "pregunta": "Para que 93 sea múltiplo de 3, ¿el número calculado (12) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 12 es múltiplo de 3, entonces 93 también lo será. Como 12 tiene dos cifras, volvemos a aplicar el mismo proceso con 12.",
              "resultado": "Comprobamos si 12 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 12 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última",
                "Mirar si es un número impar",
                "Contar cuántas cifras tiene el número"
              ],
              "correcta": 0,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 12.",
              "resultado": "Criterio elegido para 12: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 12, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (1)",
                "Quedarnos solo con el 2 final",
                "Sumar 1 + 2",
                "Restar las cifras entre sí"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 12 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 2"
            },
            {
              "pregunta": "Calcula: 1 + 2 =",
              "opciones": [
                "3",
                "6",
                "5",
                "0"
              ],
              "correcta": 0,
              "ayuda": "Suma 1 + 2.",
              "resultado": "1 + 2 = 3"
            },
            {
              "pregunta": "¿La cifra 3 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 3 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 3 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿93 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (3) es múltiplo de 3, 93 también es múltiplo de 3.",
              "resultado": "93 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 189,
          "numero": 3170,
          "cifras": 4,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 3170 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 3170 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Restar la primera cifra a la última",
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 3170: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 3170, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Fijarnos solo en la primera cifra (3)",
                "Restar las cifras entre sí",
                "Sumar 3 + 1 + 7 + 0"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 3170 y súmalas entre sí.",
              "resultado": "Suma planteada: 3 + 1 + 7 + 0"
            },
            {
              "pregunta": "Calcula: 3 + 1 + 7 + 0 =",
              "opciones": [
                "8",
                "11",
                "12",
                "10"
              ],
              "correcta": 1,
              "ayuda": "Hazlo por partes: 3 + 1 = 4, y 4 + 7 = 11, y 11 + 0 = 11.",
              "resultado": "3 + 1 + 7 + 0 = 11"
            },
            {
              "pregunta": "Para que 3170 sea múltiplo de 3, ¿el número calculado (11) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 11 es múltiplo de 3, entonces 3170 también lo será. Como 11 tiene dos cifras, volvemos a aplicar el mismo proceso con 11.",
              "resultado": "Comprobamos si 11 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 11 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Restar la primera cifra a la última",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Ver si empieza por 3, 6 o 9"
              ],
              "correcta": 2,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 11.",
              "resultado": "Criterio elegido para 11: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 11, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 1 × 1",
                "Sumar 1 + 1",
                "Quedarnos solo con el 1 final",
                "Fijarnos solo en la primera cifra (1)"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 11 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 1"
            },
            {
              "pregunta": "Calcula: 1 + 1 =",
              "opciones": [
                "0",
                "3",
                "1",
                "2"
              ],
              "correcta": 3,
              "ayuda": "Suma 1 + 1.",
              "resultado": "1 + 1 = 2"
            },
            {
              "pregunta": "¿La cifra 2 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 2 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 2 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿3170 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (2) no es múltiplo de 3, 3170 tampoco es múltiplo de 3.",
              "resultado": "3170 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 190,
          "numero": 10053,
          "cifras": 5,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 10053 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 10053 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3",
                "Mirar si es un número impar"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 10053: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 10053, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Multiplicar 1 × 0 × 0 × 5 × 3",
                "Quedarnos solo con el 3 final",
                "Sumar 1 + 0 + 0 + 5 + 3"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 10053 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 0 + 0 + 5 + 3"
            },
            {
              "pregunta": "Calcula: 1 + 0 + 0 + 5 + 3 =",
              "opciones": [
                "11",
                "8",
                "9",
                "12"
              ],
              "correcta": 2,
              "ayuda": "Hazlo por partes: 1 + 0 = 1, y 1 + 0 = 1, y 1 + 5 = 6, y 6 + 3 = 9.",
              "resultado": "1 + 0 + 0 + 5 + 3 = 9"
            },
            {
              "pregunta": "¿La cifra 9 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 9 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 9 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿10053 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (9) es múltiplo de 3, 10053 también es múltiplo de 3.",
              "resultado": "10053 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 191,
          "numero": 29,
          "cifras": 2,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 29 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 29 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Ver si empieza por 3, 6 o 9",
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 29: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 29, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 2 + 9",
                "Fijarnos solo en la primera cifra (2)",
                "Contar cuántas cifras pares tiene",
                "Restar las cifras entre sí"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 29 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 9"
            },
            {
              "pregunta": "Calcula: 2 + 9 =",
              "opciones": [
                "8",
                "11",
                "13",
                "12"
              ],
              "correcta": 1,
              "ayuda": "Suma 2 + 9.",
              "resultado": "2 + 9 = 11"
            },
            {
              "pregunta": "Para que 29 sea múltiplo de 3, ¿el número calculado (11) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 11 es múltiplo de 3, entonces 29 también lo será. Como 11 tiene dos cifras, volvemos a aplicar el mismo proceso con 11.",
              "resultado": "Comprobamos si 11 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 11 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Mirar si es un número impar",
                "Restar la primera cifra a la última"
              ],
              "correcta": 1,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 11.",
              "resultado": "Criterio elegido para 11: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 11, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 1 × 1",
                "Restar las cifras entre sí",
                "Quedarnos solo con el 1 final",
                "Sumar 1 + 1"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 11 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 1"
            },
            {
              "pregunta": "Calcula: 1 + 1 =",
              "opciones": [
                "5",
                "2",
                "4",
                "3"
              ],
              "correcta": 1,
              "ayuda": "Suma 1 + 1.",
              "resultado": "1 + 1 = 2"
            },
            {
              "pregunta": "¿La cifra 2 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 2 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 2 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿29 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (2) no es múltiplo de 3, 29 tampoco es múltiplo de 3.",
              "resultado": "29 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 192,
          "numero": 35144,
          "cifras": 5,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 35144 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 35144 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última",
                "Ver si empieza por 3, 6 o 9",
                "Fijarse en la última cifra"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 35144: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 35144, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Multiplicar 3 × 5 × 1 × 4 × 4",
                "Sumar 3 + 5 + 1 + 4 + 4",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 35144 y súmalas entre sí.",
              "resultado": "Suma planteada: 3 + 5 + 1 + 4 + 4"
            },
            {
              "pregunta": "Calcula: 3 + 5 + 1 + 4 + 4 =",
              "opciones": [
                "19",
                "17",
                "20",
                "15"
              ],
              "correcta": 1,
              "ayuda": "Hazlo por partes: 3 + 5 = 8, y 8 + 1 = 9, y 9 + 4 = 13, y 13 + 4 = 17.",
              "resultado": "3 + 5 + 1 + 4 + 4 = 17"
            },
            {
              "pregunta": "Para que 35144 sea múltiplo de 3, ¿el número calculado (17) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 17 es múltiplo de 3, entonces 35144 también lo será. Como 17 tiene dos cifras, volvemos a aplicar el mismo proceso con 17.",
              "resultado": "Comprobamos si 17 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 17 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Ver si empieza por 3, 6 o 9",
                "Restar la primera cifra a la última",
                "Contar cuántas cifras tiene el número"
              ],
              "correcta": 0,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 17.",
              "resultado": "Criterio elegido para 17: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 17, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 1 + 7",
                "Quedarnos solo con el 7 final",
                "Restar las cifras entre sí",
                "Fijarnos solo en la primera cifra (1)"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 17 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 7"
            },
            {
              "pregunta": "Calcula: 1 + 7 =",
              "opciones": [
                "11",
                "6",
                "10",
                "8"
              ],
              "correcta": 3,
              "ayuda": "Suma 1 + 7.",
              "resultado": "1 + 7 = 8"
            },
            {
              "pregunta": "¿La cifra 8 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 8 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 8 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿35144 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (8) no es múltiplo de 3, 35144 tampoco es múltiplo de 3.",
              "resultado": "35144 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 193,
          "numero": 21,
          "cifras": 2,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 21 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 21 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3",
                "Contar cuántas cifras tiene el número"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 21: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 21, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (2)",
                "Contar cuántas cifras pares tiene",
                "Sumar 2 + 1",
                "Multiplicar 2 × 1"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 21 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 1"
            },
            {
              "pregunta": "Calcula: 2 + 1 =",
              "opciones": [
                "6",
                "3",
                "5",
                "1"
              ],
              "correcta": 1,
              "ayuda": "Suma 2 + 1.",
              "resultado": "2 + 1 = 3"
            },
            {
              "pregunta": "¿La cifra 3 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 3 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 3 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿21 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (3) es múltiplo de 3, 21 también es múltiplo de 3.",
              "resultado": "21 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 194,
          "numero": 89,
          "cifras": 2,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 89 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 89 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número",
                "Fijarse en la última cifra"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 89: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 89, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 9 final",
                "Fijarnos solo en la primera cifra (8)",
                "Sumar 8 + 9",
                "Multiplicar 8 × 9"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 89 y súmalas entre sí.",
              "resultado": "Suma planteada: 8 + 9"
            },
            {
              "pregunta": "Calcula: 8 + 9 =",
              "opciones": [
                "15",
                "17",
                "16",
                "14"
              ],
              "correcta": 1,
              "ayuda": "Suma 8 + 9.",
              "resultado": "8 + 9 = 17"
            },
            {
              "pregunta": "Para que 89 sea múltiplo de 3, ¿el número calculado (17) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 17 es múltiplo de 3, entonces 89 también lo será. Como 17 tiene dos cifras, volvemos a aplicar el mismo proceso con 17.",
              "resultado": "Comprobamos si 17 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 17 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Fijarse en la última cifra",
                "Restar la primera cifra a la última",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 17.",
              "resultado": "Criterio elegido para 17: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 17, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 1 × 7",
                "Fijarnos solo en la primera cifra (1)",
                "Sumar 1 + 7",
                "Quedarnos solo con el 7 final"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 17 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 7"
            },
            {
              "pregunta": "Calcula: 1 + 7 =",
              "opciones": [
                "9",
                "7",
                "6",
                "8"
              ],
              "correcta": 3,
              "ayuda": "Suma 1 + 7.",
              "resultado": "1 + 7 = 8"
            },
            {
              "pregunta": "¿La cifra 8 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 8 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 8 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿89 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (8) no es múltiplo de 3, 89 tampoco es múltiplo de 3.",
              "resultado": "89 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 195,
          "numero": 78,
          "cifras": 2,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 78 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 78 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Contar cuántas cifras tiene el número",
                "Restar la primera cifra a la última"
              ],
              "correcta": 1,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 78: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 78, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 7 + 8",
                "Multiplicar 7 × 8",
                "Restar las cifras entre sí",
                "Fijarnos solo en la primera cifra (7)"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 78 y súmalas entre sí.",
              "resultado": "Suma planteada: 7 + 8"
            },
            {
              "pregunta": "Calcula: 7 + 8 =",
              "opciones": [
                "15",
                "14",
                "17",
                "13"
              ],
              "correcta": 0,
              "ayuda": "Suma 7 + 8.",
              "resultado": "7 + 8 = 15"
            },
            {
              "pregunta": "Para que 78 sea múltiplo de 3, ¿el número calculado (15) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 15 es múltiplo de 3, entonces 78 también lo será. Como 15 tiene dos cifras, volvemos a aplicar el mismo proceso con 15.",
              "resultado": "Comprobamos si 15 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 15 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si empieza por 3, 6 o 9",
                "Contar cuántas cifras tiene el número",
                "Mirar si es un número impar",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 15.",
              "resultado": "Criterio elegido para 15: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 15, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (1)",
                "Restar las cifras entre sí",
                "Contar cuántas cifras pares tiene",
                "Sumar 1 + 5"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 15 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 5"
            },
            {
              "pregunta": "Calcula: 1 + 5 =",
              "opciones": [
                "6",
                "3",
                "5",
                "8"
              ],
              "correcta": 0,
              "ayuda": "Suma 1 + 5.",
              "resultado": "1 + 5 = 6"
            },
            {
              "pregunta": "¿La cifra 6 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 6 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 6 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿78 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (6) es múltiplo de 3, 78 también es múltiplo de 3.",
              "resultado": "78 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 196,
          "numero": 774,
          "cifras": 3,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 774 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 774 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Ver si empieza por 3, 6 o 9",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 774: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 774, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Multiplicar 7 × 7 × 4",
                "Fijarnos solo en la primera cifra (7)",
                "Sumar 7 + 7 + 4",
                "Restar las cifras entre sí"
              ],
              "correcta": 2,
              "ayuda": "Toma cada una de las cifras que forman el 774 y súmalas entre sí.",
              "resultado": "Suma planteada: 7 + 7 + 4"
            },
            {
              "pregunta": "Calcula: 7 + 7 + 4 =",
              "opciones": [
                "18",
                "21",
                "15",
                "19"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 7 + 7 = 14, y 14 + 4 = 18.",
              "resultado": "7 + 7 + 4 = 18"
            },
            {
              "pregunta": "Para que 774 sea múltiplo de 3, ¿el número calculado (18) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 18 es múltiplo de 3, entonces 774 también lo será. Como 18 tiene dos cifras, volvemos a aplicar el mismo proceso con 18.",
              "resultado": "Comprobamos si 18 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 18 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Restar la primera cifra a la última",
                "Contar cuántas cifras tiene el número"
              ],
              "correcta": 1,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 18.",
              "resultado": "Criterio elegido para 18: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 18, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Contar cuántas cifras pares tiene",
                "Restar las cifras entre sí",
                "Fijarnos solo en la primera cifra (1)",
                "Sumar 1 + 8"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 18 y súmalas entre sí.",
              "resultado": "Suma planteada: 1 + 8"
            },
            {
              "pregunta": "Calcula: 1 + 8 =",
              "opciones": [
                "6",
                "9",
                "11",
                "7"
              ],
              "correcta": 1,
              "ayuda": "Suma 1 + 8.",
              "resultado": "1 + 8 = 9"
            },
            {
              "pregunta": "¿La cifra 9 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 9 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 9 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿774 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (9) es múltiplo de 3, 774 también es múltiplo de 3.",
              "resultado": "774 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 197,
          "numero": 65108,
          "cifras": 5,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 65108 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 65108 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Restar la primera cifra a la última",
                "Fijarse en la última cifra",
                "Comprobar si termina en 3",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 65108: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 65108, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Fijarnos solo en la primera cifra (6)",
                "Contar cuántas cifras pares tiene",
                "Quedarnos solo con el 8 final",
                "Sumar 6 + 5 + 1 + 0 + 8"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 65108 y súmalas entre sí.",
              "resultado": "Suma planteada: 6 + 5 + 1 + 0 + 8"
            },
            {
              "pregunta": "Calcula: 6 + 5 + 1 + 0 + 8 =",
              "opciones": [
                "20",
                "23",
                "22",
                "17"
              ],
              "correcta": 0,
              "ayuda": "Hazlo por partes: 6 + 5 = 11, y 11 + 1 = 12, y 12 + 0 = 12, y 12 + 8 = 20.",
              "resultado": "6 + 5 + 1 + 0 + 8 = 20"
            },
            {
              "pregunta": "Para que 65108 sea múltiplo de 3, ¿el número calculado (20) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 20 es múltiplo de 3, entonces 65108 también lo será. Como 20 tiene dos cifras, volvemos a aplicar el mismo proceso con 20.",
              "resultado": "Comprobamos si 20 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 20 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Contar cuántas cifras tiene el número",
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 20.",
              "resultado": "Criterio elegido para 20: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 20, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Sumar 2 + 0",
                "Fijarnos solo en la primera cifra (2)",
                "Quedarnos solo con el 0 final"
              ],
              "correcta": 1,
              "ayuda": "Toma cada una de las cifras que forman el 20 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 0"
            },
            {
              "pregunta": "Calcula: 2 + 0 =",
              "opciones": [
                "5",
                "2",
                "3",
                "0"
              ],
              "correcta": 1,
              "ayuda": "Suma 2 + 0.",
              "resultado": "2 + 0 = 2"
            },
            {
              "pregunta": "¿La cifra 2 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 2 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 2 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿65108 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (2) no es múltiplo de 3, 65108 tampoco es múltiplo de 3.",
              "resultado": "65108 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 198,
          "numero": 5,
          "cifras": 1,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 5 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 5 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas cifras tiene el número",
                "Restar la primera cifra a la última",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra"
              ],
              "correcta": 2,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 5: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "¿El número 5 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 5 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "El número 5 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿5 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como 5 no está en la tabla del 3, 5 no es múltiplo de 3.",
              "resultado": "5 no es múltiplo de 3"
            }
          ]
        },
        {
          "id": 199,
          "numero": 24,
          "cifras": 2,
          "multiplo_de_3": true,
          "enunciado": "Comprueba si 24 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 24 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si es un número impar",
                "Comprobar si termina en 3",
                "Ver si empieza por 3, 6 o 9",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3"
              ],
              "correcta": 3,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 24: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 24, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Sumar 2 + 4",
                "Restar las cifras entre sí",
                "Quedarnos solo con el 4 final",
                "Contar cuántas cifras pares tiene"
              ],
              "correcta": 0,
              "ayuda": "Toma cada una de las cifras que forman el 24 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 4"
            },
            {
              "pregunta": "Calcula: 2 + 4 =",
              "opciones": [
                "5",
                "7",
                "6",
                "8"
              ],
              "correcta": 2,
              "ayuda": "Suma 2 + 4.",
              "resultado": "2 + 4 = 6"
            },
            {
              "pregunta": "¿La cifra 6 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Busca 6 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): sí aparece, así que es múltiplo de 3.",
              "resultado": "La cifra 6 está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿24 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 0,
              "ayuda": "Como el resultado reducido (6) es múltiplo de 3, 24 también es múltiplo de 3.",
              "resultado": "24 sí es múltiplo de 3"
            }
          ]
        },
        {
          "id": 200,
          "numero": 53279,
          "cifras": 5,
          "multiplo_de_3": false,
          "enunciado": "Comprueba si 53279 es múltiplo de 3",
          "pasos": [
            {
              "pregunta": "Para saber si 53279 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Comprobar si termina en 3",
                "Ver si empieza por 3, 6 o 9",
                "Fijarse en la última cifra"
              ],
              "correcta": 0,
              "ayuda": "Para saber si un número es múltiplo de 3 no basta con mirar su última cifra; hay que sumar todas sus cifras.",
              "resultado": "Criterio elegido para 53279: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 53279, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Quedarnos solo con el 9 final",
                "Fijarnos solo en la primera cifra (5)",
                "Restar las cifras entre sí",
                "Sumar 5 + 3 + 2 + 7 + 9"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 53279 y súmalas entre sí.",
              "resultado": "Suma planteada: 5 + 3 + 2 + 7 + 9"
            },
            {
              "pregunta": "Calcula: 5 + 3 + 2 + 7 + 9 =",
              "opciones": [
                "23",
                "26",
                "28",
                "24"
              ],
              "correcta": 1,
              "ayuda": "Hazlo por partes: 5 + 3 = 8, y 8 + 2 = 10, y 10 + 7 = 17, y 17 + 9 = 26.",
              "resultado": "5 + 3 + 2 + 7 + 9 = 26"
            },
            {
              "pregunta": "Para que 53279 sea múltiplo de 3, ¿el número calculado (26) tendría que ser múltiplo de 3?",
              "opciones": [
                "Sí, tiene que ser múltiplo de 3",
                "No, no hace falta"
              ],
              "correcta": 0,
              "ayuda": "Si 26 es múltiplo de 3, entonces 53279 también lo será. Como 26 tiene dos cifras, volvemos a aplicar el mismo proceso con 26.",
              "resultado": "Comprobamos si 26 es múltiplo de 3"
            },
            {
              "pregunta": "Para saber si 26 es múltiplo de 3, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas cifras tiene el número",
                "Sumar todas sus cifras y comprobar si es múltiplo de 3",
                "Fijarse en la última cifra",
                "Restar la primera cifra a la última"
              ],
              "correcta": 1,
              "ayuda": "Aplicamos exactamente el mismo criterio de divisibilidad del 3 al número 26.",
              "resultado": "Criterio elegido para 26: sumar todas sus cifras y comprobar si es múltiplo de 3"
            },
            {
              "pregunta": "Para aplicar este criterio a 26, ¿qué debemos hacer con sus cifras?",
              "opciones": [
                "Restar las cifras entre sí",
                "Contar cuántas cifras pares tiene",
                "Fijarnos solo en la primera cifra (2)",
                "Sumar 2 + 6"
              ],
              "correcta": 3,
              "ayuda": "Toma cada una de las cifras que forman el 26 y súmalas entre sí.",
              "resultado": "Suma planteada: 2 + 6"
            },
            {
              "pregunta": "Calcula: 2 + 6 =",
              "opciones": [
                "9",
                "6",
                "7",
                "8"
              ],
              "correcta": 3,
              "ayuda": "Suma 2 + 6.",
              "resultado": "2 + 6 = 8"
            },
            {
              "pregunta": "¿La cifra 8 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Busca 8 en los primeros resultados de la tabla del 3 (0, 3, 6, 9): no aparece, así que no es múltiplo de 3.",
              "resultado": "La cifra 8 no está en la tabla del 3"
            },
            {
              "pregunta": "Entonces, ¿53279 es múltiplo de 3?",
              "opciones": [
                "Sí, es múltiplo de 3",
                "No, no es múltiplo de 3"
              ],
              "correcta": 1,
              "ayuda": "Como el resultado reducido (8) no es múltiplo de 3, 53279 tampoco es múltiplo de 3.",
              "resultado": "53279 no es múltiplo de 3"
            }
          ]
        }
      ]
    }
  ]
};
