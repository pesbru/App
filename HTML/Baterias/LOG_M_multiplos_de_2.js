// Batería de ejercicios: Identificar múltiplos de 2 (200 números de 1 a 5 cifras)
window.DATOS_BATERIAS = {
  "baterias": [
    {
      "id": "Secuencia_Multiplos_2",
      "titulo": "Múltiplos de 2 (1 a 5 cifras)",
      "ejercicios": [
        {
          "id": 1,
          "numero": 23911,
          "cifras": 5,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 23911 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 23911 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si al leerlo al revés termina en 0",
                "Fijarse si el número es par o impar",
                "Mirar si la primera cifra es un número primo",
                "Comprobar si el número tiene exactamente dos cifras iguales"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 23911: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 23911 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Fijarse solo en la primera cifra de la izquierda",
                "Contar cuántas cifras tiene en total el número",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 23911, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 23911?",
              "opciones": [
                "1",
                "9",
                "7",
                "4"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 23911.",
              "resultado": "Última cifra de 23911: 1"
            },
            {
              "pregunta": "¿La cifra 1 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 1 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 1 es impar"
            },
            {
              "pregunta": "Entonces, ¿23911 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "23911 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 2,
          "numero": 4652,
          "cifras": 4,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 4652 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 4652 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Fijarse si el número es par o impar",
                "Ver si al leerlo al revés termina en 0",
                "Multiplicar la primera cifra por la última y restarle 1"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 4652: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 4652 es par, ¿qué hay que hacer?",
              "opciones": [
                "Sumar todas sus cifras y ver si da más de 5",
                "Contar cuántas cifras tiene en total el número",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 4652, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 4652?",
              "opciones": [
                "2",
                "7",
                "3",
                "5"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 4652.",
              "resultado": "Última cifra de 4652: 2"
            },
            {
              "pregunta": "¿La cifra 2 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 2 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 2 es par"
            },
            {
              "pregunta": "Entonces, ¿4652 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "4652 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 3,
          "numero": 41,
          "cifras": 2,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 41 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 41 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas curvas tiene el número al escribirlo",
                "Fijarse si el número es par o impar",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 41: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 41 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras",
                "Contar cuántas cifras tiene en total el número"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 41, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 41?",
              "opciones": [
                "4",
                "3",
                "6",
                "1"
              ],
              "correcta": 3,
              "ayuda": "Mira el dígito situado más a la derecha en 41.",
              "resultado": "Última cifra de 41: 1"
            },
            {
              "pregunta": "¿La cifra 1 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 1 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 1 es impar"
            },
            {
              "pregunta": "Entonces, ¿41 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "41 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 4,
          "numero": 299,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 299 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 299 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Contar cuántas curvas tiene el número al escribirlo",
                "Mirar si la primera cifra es un número primo"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 299: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 299 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse solo en la primera cifra de la izquierda",
                "Contar cuántas cifras tiene en total el número",
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 299, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 299?",
              "opciones": [
                "1",
                "3",
                "4",
                "9"
              ],
              "correcta": 3,
              "ayuda": "Mira el dígito situado más a la derecha en 299.",
              "resultado": "Última cifra de 299: 9"
            },
            {
              "pregunta": "¿La cifra 9 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 9 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 9 es impar"
            },
            {
              "pregunta": "Entonces, ¿299 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "299 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 5,
          "numero": 521,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 521 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 521 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si la primera cifra es un número primo",
                "Fijarse si el número es par o impar",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 521: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 521 es par, ¿qué hay que hacer?",
              "opciones": [
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse solo en la primera cifra de la izquierda",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 521, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 521?",
              "opciones": [
                "3",
                "1",
                "0",
                "2"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 521.",
              "resultado": "Última cifra de 521: 1"
            },
            {
              "pregunta": "¿La cifra 1 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 1 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 1 es impar"
            },
            {
              "pregunta": "Entonces, ¿521 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "521 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 6,
          "numero": 1,
          "cifras": 1,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 1 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 1 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 1: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 1 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras",
                "Contar cuántas cifras tiene en total el número"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Al tener una sola cifra, el número a comprobar es 1"
            },
            {
              "pregunta": "¿El número 1 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 1 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "El número 1 es impar"
            },
            {
              "pregunta": "Entonces, ¿1 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "1 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 7,
          "numero": 6135,
          "cifras": 4,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 6135 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 6135 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Fijarse si el número es par o impar",
                "Mirar si la primera cifra es un número primo",
                "Ver si al leerlo al revés termina en 0"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 6135: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 6135 es par, ¿qué hay que hacer?",
              "opciones": [
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse solo en la primera cifra de la izquierda",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 6135, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 6135?",
              "opciones": [
                "5",
                "6",
                "3",
                "2"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 6135.",
              "resultado": "Última cifra de 6135: 5"
            },
            {
              "pregunta": "¿La cifra 5 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 5 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 5 es impar"
            },
            {
              "pregunta": "Entonces, ¿6135 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "6135 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 8,
          "numero": 21,
          "cifras": 2,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 21 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 21 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Multiplicar la primera cifra por la última y restarle 1",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Fijarse si el número es par o impar",
                "Ver si al leerlo al revés termina en 0"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 21: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 21 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene en total el número",
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 21, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 21?",
              "opciones": [
                "8",
                "1",
                "0",
                "3"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 21.",
              "resultado": "Última cifra de 21: 1"
            },
            {
              "pregunta": "¿La cifra 1 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 1 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 1 es impar"
            },
            {
              "pregunta": "Entonces, ¿21 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "21 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 9,
          "numero": 78161,
          "cifras": 5,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 78161 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 78161 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Mirar si la primera cifra es un número primo",
                "Contar cuántas curvas tiene el número al escribirlo",
                "Ver si al leerlo al revés termina en 0"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 78161: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 78161 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5",
                "Contar cuántas cifras tiene en total el número",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 78161, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 78161?",
              "opciones": [
                "7",
                "2",
                "1",
                "3"
              ],
              "correcta": 2,
              "ayuda": "Mira el dígito situado más a la derecha en 78161.",
              "resultado": "Última cifra de 78161: 1"
            },
            {
              "pregunta": "¿La cifra 1 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 1 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 1 es impar"
            },
            {
              "pregunta": "Entonces, ¿78161 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "78161 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 10,
          "numero": 365,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 365 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 365 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Multiplicar la primera cifra por la última y restarle 1",
                "Fijarse si el número es par o impar",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Mirar si la primera cifra es un número primo"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 365: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 365 es par, ¿qué hay que hacer?",
              "opciones": [
                "Contar cuántas cifras tiene en total el número",
                "Tener en cuenta todas las cifras",
                "Fijarse solo en la primera cifra de la izquierda",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 365, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 365?",
              "opciones": [
                "5",
                "1",
                "8",
                "7"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 365.",
              "resultado": "Última cifra de 365: 5"
            },
            {
              "pregunta": "¿La cifra 5 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 5 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 5 es impar"
            },
            {
              "pregunta": "Entonces, ¿365 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "365 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 11,
          "numero": 7,
          "cifras": 1,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 7 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 7 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas curvas tiene el número al escribirlo",
                "Fijarse si el número es par o impar",
                "Mirar si la primera cifra es un número primo",
                "Multiplicar la primera cifra por la última y restarle 1"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 7: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 7 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Fijarse solo en la primera cifra de la izquierda",
                "Contar cuántas cifras tiene en total el número"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Al tener una sola cifra, el número a comprobar es 7"
            },
            {
              "pregunta": "¿El número 7 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 7 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "El número 7 es impar"
            },
            {
              "pregunta": "Entonces, ¿7 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "7 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 12,
          "numero": 9269,
          "cifras": 4,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 9269 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 9269 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas curvas tiene el número al escribirlo",
                "Mirar si la primera cifra es un número primo",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 9269: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 9269 es par, ¿qué hay que hacer?",
              "opciones": [
                "Contar cuántas cifras tiene en total el número",
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 9269, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 9269?",
              "opciones": [
                "9",
                "2",
                "4",
                "6"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 9269.",
              "resultado": "Última cifra de 9269: 9"
            },
            {
              "pregunta": "¿La cifra 9 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 9 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 9 es impar"
            },
            {
              "pregunta": "Entonces, ¿9269 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "9269 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 13,
          "numero": 18,
          "cifras": 2,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 18 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 18 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Mirar si la primera cifra es un número primo",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Contar cuántas curvas tiene el número al escribirlo"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 18: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 18 es par, ¿qué hay que hacer?",
              "opciones": [
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras",
                "Contar cuántas cifras tiene en total el número",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 18, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 18?",
              "opciones": [
                "6",
                "9",
                "8",
                "0"
              ],
              "correcta": 2,
              "ayuda": "Mira el dígito situado más a la derecha en 18.",
              "resultado": "Última cifra de 18: 8"
            },
            {
              "pregunta": "¿La cifra 8 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 8 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 8 es par"
            },
            {
              "pregunta": "Entonces, ¿18 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "18 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 14,
          "numero": 372,
          "cifras": 3,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 372 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 372 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si la primera cifra es un número primo",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Fijarse si el número es par o impar",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 372: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 372 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Fijarse solo en la primera cifra de la izquierda",
                "Contar cuántas cifras tiene en total el número"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 372, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 372?",
              "opciones": [
                "2",
                "5",
                "0",
                "8"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 372.",
              "resultado": "Última cifra de 372: 2"
            },
            {
              "pregunta": "¿La cifra 2 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 2 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 2 es par"
            },
            {
              "pregunta": "Entonces, ¿372 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "372 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 15,
          "numero": 9060,
          "cifras": 4,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 9060 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 9060 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Ver si al leerlo al revés termina en 0",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 9060: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 9060 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene en total el número"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 9060, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 9060?",
              "opciones": [
                "5",
                "1",
                "0",
                "6"
              ],
              "correcta": 2,
              "ayuda": "Mira el dígito situado más a la derecha en 9060.",
              "resultado": "Última cifra de 9060: 0"
            },
            {
              "pregunta": "¿La cifra 0 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 0 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 0 es par"
            },
            {
              "pregunta": "Entonces, ¿9060 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "9060 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 16,
          "numero": 627,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 627 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 627 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Mirar si la primera cifra es un número primo"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 627: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 627 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Contar cuántas cifras tiene en total el número",
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 627, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 627?",
              "opciones": [
                "7",
                "2",
                "3",
                "5"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 627.",
              "resultado": "Última cifra de 627: 7"
            },
            {
              "pregunta": "¿La cifra 7 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 7 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 7 es impar"
            },
            {
              "pregunta": "Entonces, ¿627 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "627 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 17,
          "numero": 8749,
          "cifras": 4,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 8749 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 8749 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas curvas tiene el número al escribirlo",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Fijarse si el número es par o impar",
                "Ver si al leerlo al revés termina en 0"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 8749: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 8749 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Fijarse solo en la primera cifra de la izquierda",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y ver si da más de 5"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 8749, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 8749?",
              "opciones": [
                "7",
                "9",
                "5",
                "2"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 8749.",
              "resultado": "Última cifra de 8749: 9"
            },
            {
              "pregunta": "¿La cifra 9 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 9 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 9 es impar"
            },
            {
              "pregunta": "Entonces, ¿8749 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "8749 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 18,
          "numero": 48,
          "cifras": 2,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 48 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 48 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Mirar si la primera cifra es un número primo",
                "Ver si al leerlo al revés termina en 0"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 48: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 48 es par, ¿qué hay que hacer?",
              "opciones": [
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene en total el número",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 1,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 48, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 48?",
              "opciones": [
                "7",
                "3",
                "8",
                "2"
              ],
              "correcta": 2,
              "ayuda": "Mira el dígito situado más a la derecha en 48.",
              "resultado": "Última cifra de 48: 8"
            },
            {
              "pregunta": "¿La cifra 8 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 8 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 8 es par"
            },
            {
              "pregunta": "Entonces, ¿48 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "48 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 19,
          "numero": 11,
          "cifras": 2,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 11 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 11 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Contar cuántas curvas tiene el número al escribirlo",
                "Mirar si la primera cifra es un número primo",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 11: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 11 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse solo en la primera cifra de la izquierda",
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 11, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 11?",
              "opciones": [
                "9",
                "1",
                "2",
                "6"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 11.",
              "resultado": "Última cifra de 11: 1"
            },
            {
              "pregunta": "¿La cifra 1 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 1 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 1 es impar"
            },
            {
              "pregunta": "Entonces, ¿11 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "11 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 20,
          "numero": 22,
          "cifras": 2,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 22 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 22 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Fijarse si el número es par o impar",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Mirar si la primera cifra es un número primo"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 22: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 22 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 22, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 22?",
              "opciones": [
                "9",
                "5",
                "2",
                "3"
              ],
              "correcta": 2,
              "ayuda": "Mira el dígito situado más a la derecha en 22.",
              "resultado": "Última cifra de 22: 2"
            },
            {
              "pregunta": "¿La cifra 2 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 2 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 2 es par"
            },
            {
              "pregunta": "Entonces, ¿22 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "22 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 21,
          "numero": 6,
          "cifras": 1,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 6 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 6 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas curvas tiene el número al escribirlo",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Fijarse si el número es par o impar",
                "Mirar si la primera cifra es un número primo"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 6: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 6 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Contar cuántas cifras tiene en total el número",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y ver si da más de 5"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Al tener una sola cifra, el número a comprobar es 6"
            },
            {
              "pregunta": "¿El número 6 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 6 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "El número 6 es par"
            },
            {
              "pregunta": "Entonces, ¿6 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "6 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 22,
          "numero": 865,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 865 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 865 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas curvas tiene el número al escribirlo",
                "Fijarse si el número es par o impar",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Ver si al leerlo al revés termina en 0"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 865: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 865 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Fijarse solo en la primera cifra de la izquierda",
                "Contar cuántas cifras tiene en total el número"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 865, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 865?",
              "opciones": [
                "6",
                "1",
                "9",
                "5"
              ],
              "correcta": 3,
              "ayuda": "Mira el dígito situado más a la derecha en 865.",
              "resultado": "Última cifra de 865: 5"
            },
            {
              "pregunta": "¿La cifra 5 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 5 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 5 es impar"
            },
            {
              "pregunta": "Entonces, ¿865 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "865 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 23,
          "numero": 26,
          "cifras": 2,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 26 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 26 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si al leerlo al revés termina en 0",
                "Contar cuántas curvas tiene el número al escribirlo",
                "Fijarse si el número es par o impar",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 26: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 26 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5",
                "Contar cuántas cifras tiene en total el número",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 26, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 26?",
              "opciones": [
                "3",
                "1",
                "9",
                "6"
              ],
              "correcta": 3,
              "ayuda": "Mira el dígito situado más a la derecha en 26.",
              "resultado": "Última cifra de 26: 6"
            },
            {
              "pregunta": "¿La cifra 6 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 6 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 6 es par"
            },
            {
              "pregunta": "Entonces, ¿26 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "26 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 24,
          "numero": 89,
          "cifras": 2,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 89 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 89 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Contar cuántas curvas tiene el número al escribirlo",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 89: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 89 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse solo en la primera cifra de la izquierda",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 89, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 89?",
              "opciones": [
                "9",
                "6",
                "3",
                "2"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 89.",
              "resultado": "Última cifra de 89: 9"
            },
            {
              "pregunta": "¿La cifra 9 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 9 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 9 es impar"
            },
            {
              "pregunta": "Entonces, ¿89 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "89 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 25,
          "numero": 11852,
          "cifras": 5,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 11852 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 11852 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas curvas tiene el número al escribirlo",
                "Fijarse si el número es par o impar",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Ver si al leerlo al revés termina en 0"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 11852: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 11852 es par, ¿qué hay que hacer?",
              "opciones": [
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 11852, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 11852?",
              "opciones": [
                "8",
                "7",
                "2",
                "9"
              ],
              "correcta": 2,
              "ayuda": "Mira el dígito situado más a la derecha en 11852.",
              "resultado": "Última cifra de 11852: 2"
            },
            {
              "pregunta": "¿La cifra 2 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 2 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 2 es par"
            },
            {
              "pregunta": "Entonces, ¿11852 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "11852 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 26,
          "numero": 82,
          "cifras": 2,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 82 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 82 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Multiplicar la primera cifra por la última y restarle 1",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Fijarse si el número es par o impar",
                "Mirar si la primera cifra es un número primo"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 82: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 82 es par, ¿qué hay que hacer?",
              "opciones": [
                "Contar cuántas cifras tiene en total el número",
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 82, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 82?",
              "opciones": [
                "9",
                "3",
                "1",
                "2"
              ],
              "correcta": 3,
              "ayuda": "Mira el dígito situado más a la derecha en 82.",
              "resultado": "Última cifra de 82: 2"
            },
            {
              "pregunta": "¿La cifra 2 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 2 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 2 es par"
            },
            {
              "pregunta": "Entonces, ¿82 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "82 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 27,
          "numero": 71,
          "cifras": 2,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 71 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 71 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Fijarse si el número es par o impar",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Contar cuántas curvas tiene el número al escribirlo"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 71: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 71 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse solo en la primera cifra de la izquierda",
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 71, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 71?",
              "opciones": [
                "1",
                "4",
                "5",
                "6"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 71.",
              "resultado": "Última cifra de 71: 1"
            },
            {
              "pregunta": "¿La cifra 1 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 1 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 1 es impar"
            },
            {
              "pregunta": "Entonces, ¿71 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "71 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 28,
          "numero": 19625,
          "cifras": 5,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 19625 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 19625 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si la primera cifra es un número primo",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Contar cuántas curvas tiene el número al escribirlo",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 19625: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 19625 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse solo en la primera cifra de la izquierda",
                "Contar cuántas cifras tiene en total el número",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 19625, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 19625?",
              "opciones": [
                "5",
                "2",
                "9",
                "8"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 19625.",
              "resultado": "Última cifra de 19625: 5"
            },
            {
              "pregunta": "¿La cifra 5 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 5 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 5 es impar"
            },
            {
              "pregunta": "Entonces, ¿19625 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "19625 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 29,
          "numero": 72,
          "cifras": 2,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 72 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 72 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Ver si al leerlo al revés termina en 0",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 72: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 72 es par, ¿qué hay que hacer?",
              "opciones": [
                "Contar cuántas cifras tiene en total el número",
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 72, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 72?",
              "opciones": [
                "0",
                "2",
                "8",
                "1"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 72.",
              "resultado": "Última cifra de 72: 2"
            },
            {
              "pregunta": "¿La cifra 2 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 2 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 2 es par"
            },
            {
              "pregunta": "Entonces, ¿72 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "72 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 30,
          "numero": 7,
          "cifras": 1,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 7 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 7 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Fijarse si el número es par o impar",
                "Ver si al leerlo al revés termina en 0",
                "Multiplicar la primera cifra por la última y restarle 1"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 7: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 7 es par, ¿qué hay que hacer?",
              "opciones": [
                "Contar cuántas cifras tiene en total el número",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y ver si da más de 5"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Al tener una sola cifra, el número a comprobar es 7"
            },
            {
              "pregunta": "¿El número 7 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 7 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "El número 7 es impar"
            },
            {
              "pregunta": "Entonces, ¿7 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "7 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 31,
          "numero": 374,
          "cifras": 3,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 374 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 374 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Ver si al leerlo al revés termina en 0",
                "Mirar si la primera cifra es un número primo",
                "Contar cuántas curvas tiene el número al escribirlo"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 374: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 374 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Fijarse solo en la primera cifra de la izquierda",
                "Tener en cuenta todas las cifras",
                "Contar cuántas cifras tiene en total el número"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 374, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 374?",
              "opciones": [
                "3",
                "4",
                "6",
                "9"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 374.",
              "resultado": "Última cifra de 374: 4"
            },
            {
              "pregunta": "¿La cifra 4 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 4 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 4 es par"
            },
            {
              "pregunta": "Entonces, ¿374 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "374 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 32,
          "numero": 912,
          "cifras": 3,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 912 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 912 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Multiplicar la primera cifra por la última y restarle 1",
                "Fijarse si el número es par o impar",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Contar cuántas curvas tiene el número al escribirlo"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 912: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 912 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse solo en la primera cifra de la izquierda",
                "Contar cuántas cifras tiene en total el número",
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 912, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 912?",
              "opciones": [
                "2",
                "4",
                "9",
                "8"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 912.",
              "resultado": "Última cifra de 912: 2"
            },
            {
              "pregunta": "¿La cifra 2 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 2 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 2 es par"
            },
            {
              "pregunta": "Entonces, ¿912 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "912 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 33,
          "numero": 39,
          "cifras": 2,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 39 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 39 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas curvas tiene el número al escribirlo",
                "Fijarse si el número es par o impar",
                "Mirar si la primera cifra es un número primo",
                "Ver si al leerlo al revés termina en 0"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 39: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 39 es par, ¿qué hay que hacer?",
              "opciones": [
                "Sumar todas sus cifras y ver si da más de 5",
                "Contar cuántas cifras tiene en total el número",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 39, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 39?",
              "opciones": [
                "1",
                "9",
                "8",
                "4"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 39.",
              "resultado": "Última cifra de 39: 9"
            },
            {
              "pregunta": "¿La cifra 9 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 9 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 9 es impar"
            },
            {
              "pregunta": "Entonces, ¿39 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "39 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 34,
          "numero": 465,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 465 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 465 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas curvas tiene el número al escribirlo",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 465: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 465 es par, ¿qué hay que hacer?",
              "opciones": [
                "Contar cuántas cifras tiene en total el número",
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 1,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 465, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 465?",
              "opciones": [
                "0",
                "5",
                "7",
                "4"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 465.",
              "resultado": "Última cifra de 465: 5"
            },
            {
              "pregunta": "¿La cifra 5 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 5 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 5 es impar"
            },
            {
              "pregunta": "Entonces, ¿465 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "465 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 35,
          "numero": 50,
          "cifras": 2,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 50 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 50 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Ver si al leerlo al revés termina en 0",
                "Mirar si la primera cifra es un número primo",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 50: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 50 es par, ¿qué hay que hacer?",
              "opciones": [
                "Sumar todas sus cifras y ver si da más de 5",
                "Contar cuántas cifras tiene en total el número",
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 50, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 50?",
              "opciones": [
                "7",
                "8",
                "0",
                "6"
              ],
              "correcta": 2,
              "ayuda": "Mira el dígito situado más a la derecha en 50.",
              "resultado": "Última cifra de 50: 0"
            },
            {
              "pregunta": "¿La cifra 0 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 0 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 0 es par"
            },
            {
              "pregunta": "Entonces, ¿50 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "50 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 36,
          "numero": 735,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 735 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 735 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Ver si al leerlo al revés termina en 0",
                "Mirar si la primera cifra es un número primo"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 735: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 735 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 735, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 735?",
              "opciones": [
                "5",
                "8",
                "0",
                "4"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 735.",
              "resultado": "Última cifra de 735: 5"
            },
            {
              "pregunta": "¿La cifra 5 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 5 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 5 es impar"
            },
            {
              "pregunta": "Entonces, ¿735 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "735 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 37,
          "numero": 17,
          "cifras": 2,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 17 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 17 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Multiplicar la primera cifra por la última y restarle 1",
                "Fijarse si el número es par o impar",
                "Mirar si la primera cifra es un número primo",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 17: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 17 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra",
                "Fijarse solo en la primera cifra de la izquierda",
                "Sumar todas sus cifras y ver si da más de 5"
              ],
              "correcta": 1,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 17, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 17?",
              "opciones": [
                "4",
                "7",
                "9",
                "6"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 17.",
              "resultado": "Última cifra de 17: 7"
            },
            {
              "pregunta": "¿La cifra 7 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 7 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 7 es impar"
            },
            {
              "pregunta": "Entonces, ¿17 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "17 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 38,
          "numero": 198,
          "cifras": 3,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 198 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 198 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas curvas tiene el número al escribirlo",
                "Fijarse si el número es par o impar",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Ver si al leerlo al revés termina en 0"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 198: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 198 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Fijarse solo en la primera cifra de la izquierda",
                "Tener en cuenta todas las cifras",
                "Contar cuántas cifras tiene en total el número"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 198, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 198?",
              "opciones": [
                "8",
                "0",
                "9",
                "5"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 198.",
              "resultado": "Última cifra de 198: 8"
            },
            {
              "pregunta": "¿La cifra 8 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 8 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 8 es par"
            },
            {
              "pregunta": "Entonces, ¿198 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "198 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 39,
          "numero": 91,
          "cifras": 2,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 91 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 91 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si la primera cifra es un número primo",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Fijarse si el número es par o impar",
                "Contar cuántas curvas tiene el número al escribirlo"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 91: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 91 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene en total el número",
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 91, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 91?",
              "opciones": [
                "6",
                "1",
                "7",
                "5"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 91.",
              "resultado": "Última cifra de 91: 1"
            },
            {
              "pregunta": "¿La cifra 1 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 1 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 1 es impar"
            },
            {
              "pregunta": "Entonces, ¿91 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "91 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 40,
          "numero": 5,
          "cifras": 1,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 5 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 5 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas curvas tiene el número al escribirlo",
                "Fijarse si el número es par o impar",
                "Mirar si la primera cifra es un número primo",
                "Ver si al leerlo al revés termina en 0"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 5: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 5 es par, ¿qué hay que hacer?",
              "opciones": [
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse solo en la primera cifra de la izquierda",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Al tener una sola cifra, el número a comprobar es 5"
            },
            {
              "pregunta": "¿El número 5 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 5 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "El número 5 es impar"
            },
            {
              "pregunta": "Entonces, ¿5 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "5 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 41,
          "numero": 3217,
          "cifras": 4,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 3217 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 3217 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si la primera cifra es un número primo",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Contar cuántas curvas tiene el número al escribirlo",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 3217: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 3217 es par, ¿qué hay que hacer?",
              "opciones": [
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 3217, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 3217?",
              "opciones": [
                "7",
                "9",
                "8",
                "1"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 3217.",
              "resultado": "Última cifra de 3217: 7"
            },
            {
              "pregunta": "¿La cifra 7 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 7 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 7 es impar"
            },
            {
              "pregunta": "Entonces, ¿3217 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "3217 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 42,
          "numero": 145,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 145 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 145 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Mirar si la primera cifra es un número primo",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Contar cuántas curvas tiene el número al escribirlo"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 145: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 145 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Fijarse solo en la primera cifra de la izquierda",
                "Sumar todas sus cifras y ver si da más de 5"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 145, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 145?",
              "opciones": [
                "5",
                "1",
                "3",
                "7"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 145.",
              "resultado": "Última cifra de 145: 5"
            },
            {
              "pregunta": "¿La cifra 5 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 5 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 5 es impar"
            },
            {
              "pregunta": "Entonces, ¿145 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "145 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 43,
          "numero": 57,
          "cifras": 2,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 57 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 57 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Multiplicar la primera cifra por la última y restarle 1",
                "Mirar si la primera cifra es un número primo",
                "Ver si al leerlo al revés termina en 0",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 57: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 57 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse solo en la primera cifra de la izquierda",
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene en total el número",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 1,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 57, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 57?",
              "opciones": [
                "2",
                "0",
                "7",
                "5"
              ],
              "correcta": 2,
              "ayuda": "Mira el dígito situado más a la derecha en 57.",
              "resultado": "Última cifra de 57: 7"
            },
            {
              "pregunta": "¿La cifra 7 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 7 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 7 es impar"
            },
            {
              "pregunta": "Entonces, ¿57 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "57 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 44,
          "numero": 548,
          "cifras": 3,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 548 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 548 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si al leerlo al revés termina en 0",
                "Fijarse si el número es par o impar",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Mirar si la primera cifra es un número primo"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 548: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 548 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras",
                "Contar cuántas cifras tiene en total el número"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 548, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 548?",
              "opciones": [
                "5",
                "6",
                "8",
                "1"
              ],
              "correcta": 2,
              "ayuda": "Mira el dígito situado más a la derecha en 548.",
              "resultado": "Última cifra de 548: 8"
            },
            {
              "pregunta": "¿La cifra 8 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 8 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 8 es par"
            },
            {
              "pregunta": "Entonces, ¿548 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "548 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 45,
          "numero": 544,
          "cifras": 3,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 544 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 544 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si la primera cifra es un número primo",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Ver si al leerlo al revés termina en 0",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 544: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 544 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse solo en la primera cifra de la izquierda",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene en total el número"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 544, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 544?",
              "opciones": [
                "2",
                "5",
                "7",
                "4"
              ],
              "correcta": 3,
              "ayuda": "Mira el dígito situado más a la derecha en 544.",
              "resultado": "Última cifra de 544: 4"
            },
            {
              "pregunta": "¿La cifra 4 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 4 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 4 es par"
            },
            {
              "pregunta": "Entonces, ¿544 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "544 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 46,
          "numero": 55,
          "cifras": 2,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 55 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 55 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Ver si al leerlo al revés termina en 0",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Multiplicar la primera cifra por la última y restarle 1"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 55: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 55 es par, ¿qué hay que hacer?",
              "opciones": [
                "Contar cuántas cifras tiene en total el número",
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 55, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 55?",
              "opciones": [
                "7",
                "3",
                "5",
                "6"
              ],
              "correcta": 2,
              "ayuda": "Mira el dígito situado más a la derecha en 55.",
              "resultado": "Última cifra de 55: 5"
            },
            {
              "pregunta": "¿La cifra 5 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 5 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 5 es impar"
            },
            {
              "pregunta": "Entonces, ¿55 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "55 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 47,
          "numero": 49,
          "cifras": 2,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 49 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 49 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Contar cuántas curvas tiene el número al escribirlo",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Mirar si la primera cifra es un número primo"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 49: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 49 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse solo en la primera cifra de la izquierda",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene en total el número"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 49, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 49?",
              "opciones": [
                "9",
                "7",
                "5",
                "0"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 49.",
              "resultado": "Última cifra de 49: 9"
            },
            {
              "pregunta": "¿La cifra 9 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 9 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 9 es impar"
            },
            {
              "pregunta": "Entonces, ¿49 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "49 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 48,
          "numero": 52,
          "cifras": 2,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 52 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 52 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si al leerlo al revés termina en 0",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 52: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 52 es par, ¿qué hay que hacer?",
              "opciones": [
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras",
                "Contar cuántas cifras tiene en total el número",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 52, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 52?",
              "opciones": [
                "8",
                "9",
                "1",
                "2"
              ],
              "correcta": 3,
              "ayuda": "Mira el dígito situado más a la derecha en 52.",
              "resultado": "Última cifra de 52: 2"
            },
            {
              "pregunta": "¿La cifra 2 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 2 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 2 es par"
            },
            {
              "pregunta": "Entonces, ¿52 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "52 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 49,
          "numero": 6013,
          "cifras": 4,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 6013 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 6013 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Mirar si la primera cifra es un número primo",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 6013: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 6013 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 6013, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 6013?",
              "opciones": [
                "8",
                "6",
                "2",
                "3"
              ],
              "correcta": 3,
              "ayuda": "Mira el dígito situado más a la derecha en 6013.",
              "resultado": "Última cifra de 6013: 3"
            },
            {
              "pregunta": "¿La cifra 3 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 3 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 3 es impar"
            },
            {
              "pregunta": "Entonces, ¿6013 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "6013 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 50,
          "numero": 35,
          "cifras": 2,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 35 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 35 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Contar cuántas curvas tiene el número al escribirlo",
                "Fijarse si el número es par o impar",
                "Multiplicar la primera cifra por la última y restarle 1"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 35: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 35 es par, ¿qué hay que hacer?",
              "opciones": [
                "Contar cuántas cifras tiene en total el número",
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 35, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 35?",
              "opciones": [
                "5",
                "9",
                "7",
                "8"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 35.",
              "resultado": "Última cifra de 35: 5"
            },
            {
              "pregunta": "¿La cifra 5 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 5 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 5 es impar"
            },
            {
              "pregunta": "Entonces, ¿35 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "35 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 51,
          "numero": 977,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 977 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 977 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Contar cuántas curvas tiene el número al escribirlo",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 977: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 977 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene en total el número",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 1,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 977, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 977?",
              "opciones": [
                "0",
                "1",
                "5",
                "7"
              ],
              "correcta": 3,
              "ayuda": "Mira el dígito situado más a la derecha en 977.",
              "resultado": "Última cifra de 977: 7"
            },
            {
              "pregunta": "¿La cifra 7 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 7 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 7 es impar"
            },
            {
              "pregunta": "Entonces, ¿977 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "977 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 52,
          "numero": 2,
          "cifras": 1,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 2 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 2 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si la primera cifra es un número primo",
                "Ver si al leerlo al revés termina en 0",
                "Fijarse si el número es par o impar",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 2: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 2 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Al tener una sola cifra, el número a comprobar es 2"
            },
            {
              "pregunta": "¿El número 2 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 2 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "El número 2 es par"
            },
            {
              "pregunta": "Entonces, ¿2 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "2 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 53,
          "numero": 97,
          "cifras": 2,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 97 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 97 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Mirar si la primera cifra es un número primo",
                "Fijarse si el número es par o impar",
                "Multiplicar la primera cifra por la última y restarle 1"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 97: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 97 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse solo en la primera cifra de la izquierda",
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 97, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 97?",
              "opciones": [
                "4",
                "7",
                "5",
                "3"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 97.",
              "resultado": "Última cifra de 97: 7"
            },
            {
              "pregunta": "¿La cifra 7 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 7 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 7 es impar"
            },
            {
              "pregunta": "Entonces, ¿97 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "97 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 54,
          "numero": 5,
          "cifras": 1,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 5 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 5 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si la primera cifra es un número primo",
                "Ver si al leerlo al revés termina en 0",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 5: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 5 es par, ¿qué hay que hacer?",
              "opciones": [
                "Contar cuántas cifras tiene en total el número",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Al tener una sola cifra, el número a comprobar es 5"
            },
            {
              "pregunta": "¿El número 5 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 5 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "El número 5 es impar"
            },
            {
              "pregunta": "Entonces, ¿5 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "5 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 55,
          "numero": 56321,
          "cifras": 5,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 56321 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 56321 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Contar cuántas curvas tiene el número al escribirlo",
                "Mirar si la primera cifra es un número primo",
                "Comprobar si el número tiene exactamente dos cifras iguales"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 56321: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 56321 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras",
                "Contar cuántas cifras tiene en total el número"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 56321, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 56321?",
              "opciones": [
                "6",
                "1",
                "2",
                "9"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 56321.",
              "resultado": "Última cifra de 56321: 1"
            },
            {
              "pregunta": "¿La cifra 1 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 1 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 1 es impar"
            },
            {
              "pregunta": "Entonces, ¿56321 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "56321 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 56,
          "numero": 5762,
          "cifras": 4,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 5762 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 5762 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Ver si al leerlo al revés termina en 0",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Comprobar si el número tiene exactamente dos cifras iguales"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 5762: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 5762 es par, ¿qué hay que hacer?",
              "opciones": [
                "Contar cuántas cifras tiene en total el número",
                "Fijarse solo en la primera cifra de la izquierda",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 5762, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 5762?",
              "opciones": [
                "6",
                "2",
                "0",
                "7"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 5762.",
              "resultado": "Última cifra de 5762: 2"
            },
            {
              "pregunta": "¿La cifra 2 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 2 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 2 es par"
            },
            {
              "pregunta": "Entonces, ¿5762 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "5762 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 57,
          "numero": 287,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 287 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 287 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si la primera cifra es un número primo",
                "Fijarse si el número es par o impar",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 287: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 287 es par, ¿qué hay que hacer?",
              "opciones": [
                "Contar cuántas cifras tiene en total el número",
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 287, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 287?",
              "opciones": [
                "1",
                "7",
                "5",
                "3"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 287.",
              "resultado": "Última cifra de 287: 7"
            },
            {
              "pregunta": "¿La cifra 7 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 7 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 7 es impar"
            },
            {
              "pregunta": "Entonces, ¿287 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "287 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 58,
          "numero": 19,
          "cifras": 2,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 19 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 19 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Ver si al leerlo al revés termina en 0",
                "Mirar si la primera cifra es un número primo"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 19: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 19 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5",
                "Contar cuántas cifras tiene en total el número"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 19, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 19?",
              "opciones": [
                "0",
                "9",
                "7",
                "8"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 19.",
              "resultado": "Última cifra de 19: 9"
            },
            {
              "pregunta": "¿La cifra 9 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 9 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 9 es impar"
            },
            {
              "pregunta": "Entonces, ¿19 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "19 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 59,
          "numero": 468,
          "cifras": 3,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 468 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 468 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Multiplicar la primera cifra por la última y restarle 1",
                "Fijarse si el número es par o impar",
                "Contar cuántas curvas tiene el número al escribirlo",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 468: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 468 es par, ¿qué hay que hacer?",
              "opciones": [
                "Contar cuántas cifras tiene en total el número",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 1,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 468, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 468?",
              "opciones": [
                "7",
                "8",
                "0",
                "6"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 468.",
              "resultado": "Última cifra de 468: 8"
            },
            {
              "pregunta": "¿La cifra 8 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 8 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 8 es par"
            },
            {
              "pregunta": "Entonces, ¿468 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "468 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 60,
          "numero": 96,
          "cifras": 2,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 96 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 96 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Contar cuántas curvas tiene el número al escribirlo",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Comprobar si el número tiene exactamente dos cifras iguales"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 96: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 96 es par, ¿qué hay que hacer?",
              "opciones": [
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 96, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 96?",
              "opciones": [
                "0",
                "3",
                "1",
                "6"
              ],
              "correcta": 3,
              "ayuda": "Mira el dígito situado más a la derecha en 96.",
              "resultado": "Última cifra de 96: 6"
            },
            {
              "pregunta": "¿La cifra 6 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 6 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 6 es par"
            },
            {
              "pregunta": "Entonces, ¿96 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "96 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 61,
          "numero": 95,
          "cifras": 2,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 95 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 95 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas curvas tiene el número al escribirlo",
                "Fijarse si el número es par o impar",
                "Ver si al leerlo al revés termina en 0",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 95: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 95 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse solo en la primera cifra de la izquierda",
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 95, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 95?",
              "opciones": [
                "5",
                "2",
                "9",
                "1"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 95.",
              "resultado": "Última cifra de 95: 5"
            },
            {
              "pregunta": "¿La cifra 5 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 5 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 5 es impar"
            },
            {
              "pregunta": "Entonces, ¿95 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "95 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 62,
          "numero": 36,
          "cifras": 2,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 36 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 36 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas curvas tiene el número al escribirlo",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Ver si al leerlo al revés termina en 0",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 36: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 36 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene en total el número",
                "Tener en cuenta todas las cifras",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 36, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 36?",
              "opciones": [
                "8",
                "6",
                "1",
                "4"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 36.",
              "resultado": "Última cifra de 36: 6"
            },
            {
              "pregunta": "¿La cifra 6 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 6 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 6 es par"
            },
            {
              "pregunta": "Entonces, ¿36 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "36 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 63,
          "numero": 31,
          "cifras": 2,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 31 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 31 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Fijarse si el número es par o impar",
                "Ver si al leerlo al revés termina en 0",
                "Mirar si la primera cifra es un número primo"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 31: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 31 es par, ¿qué hay que hacer?",
              "opciones": [
                "Contar cuántas cifras tiene en total el número",
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 31, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 31?",
              "opciones": [
                "3",
                "1",
                "2",
                "9"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 31.",
              "resultado": "Última cifra de 31: 1"
            },
            {
              "pregunta": "¿La cifra 1 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 1 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 1 es impar"
            },
            {
              "pregunta": "Entonces, ¿31 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "31 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 64,
          "numero": 779,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 779 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 779 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si al leerlo al revés termina en 0",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Fijarse si el número es par o impar",
                "Multiplicar la primera cifra por la última y restarle 1"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 779: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 779 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Fijarse solo en la primera cifra de la izquierda",
                "Sumar todas sus cifras y ver si da más de 5"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 779, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 779?",
              "opciones": [
                "7",
                "9",
                "5",
                "1"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 779.",
              "resultado": "Última cifra de 779: 9"
            },
            {
              "pregunta": "¿La cifra 9 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 9 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 9 es impar"
            },
            {
              "pregunta": "Entonces, ¿779 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "779 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 65,
          "numero": 6,
          "cifras": 1,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 6 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 6 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Fijarse si el número es par o impar",
                "Mirar si la primera cifra es un número primo",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 6: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 6 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse solo en la primera cifra de la izquierda",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Al tener una sola cifra, el número a comprobar es 6"
            },
            {
              "pregunta": "¿El número 6 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 6 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "El número 6 es par"
            },
            {
              "pregunta": "Entonces, ¿6 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "6 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 66,
          "numero": 3149,
          "cifras": 4,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 3149 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 3149 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Fijarse si el número es par o impar",
                "Ver si al leerlo al revés termina en 0"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 3149: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 3149 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene en total el número",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 1,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 3149, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 3149?",
              "opciones": [
                "1",
                "8",
                "9",
                "4"
              ],
              "correcta": 2,
              "ayuda": "Mira el dígito situado más a la derecha en 3149.",
              "resultado": "Última cifra de 3149: 9"
            },
            {
              "pregunta": "¿La cifra 9 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 9 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 9 es impar"
            },
            {
              "pregunta": "Entonces, ¿3149 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "3149 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 67,
          "numero": 46,
          "cifras": 2,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 46 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 46 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Contar cuántas curvas tiene el número al escribirlo",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 46: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 46 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 46, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 46?",
              "opciones": [
                "1",
                "4",
                "3",
                "6"
              ],
              "correcta": 3,
              "ayuda": "Mira el dígito situado más a la derecha en 46.",
              "resultado": "Última cifra de 46: 6"
            },
            {
              "pregunta": "¿La cifra 6 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 6 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 6 es par"
            },
            {
              "pregunta": "Entonces, ¿46 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "46 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 68,
          "numero": 7844,
          "cifras": 4,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 7844 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 7844 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Contar cuántas curvas tiene el número al escribirlo",
                "Ver si al leerlo al revés termina en 0",
                "Comprobar si el número tiene exactamente dos cifras iguales"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 7844: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 7844 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Fijarse solo en la primera cifra de la izquierda",
                "Contar cuántas cifras tiene en total el número",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 7844, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 7844?",
              "opciones": [
                "6",
                "3",
                "4",
                "5"
              ],
              "correcta": 2,
              "ayuda": "Mira el dígito situado más a la derecha en 7844.",
              "resultado": "Última cifra de 7844: 4"
            },
            {
              "pregunta": "¿La cifra 4 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 4 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 4 es par"
            },
            {
              "pregunta": "Entonces, ¿7844 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "7844 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 69,
          "numero": 16733,
          "cifras": 5,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 16733 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 16733 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Multiplicar la primera cifra por la última y restarle 1"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 16733: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 16733 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5",
                "Contar cuántas cifras tiene en total el número"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 16733, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 16733?",
              "opciones": [
                "3",
                "7",
                "8",
                "0"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 16733.",
              "resultado": "Última cifra de 16733: 3"
            },
            {
              "pregunta": "¿La cifra 3 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 3 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 3 es impar"
            },
            {
              "pregunta": "Entonces, ¿16733 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "16733 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 70,
          "numero": 1084,
          "cifras": 4,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 1084 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 1084 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Contar cuántas curvas tiene el número al escribirlo"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 1084: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 1084 es par, ¿qué hay que hacer?",
              "opciones": [
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse solo en la primera cifra de la izquierda",
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 1084, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 1084?",
              "opciones": [
                "6",
                "1",
                "0",
                "4"
              ],
              "correcta": 3,
              "ayuda": "Mira el dígito situado más a la derecha en 1084.",
              "resultado": "Última cifra de 1084: 4"
            },
            {
              "pregunta": "¿La cifra 4 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 4 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 4 es par"
            },
            {
              "pregunta": "Entonces, ¿1084 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "1084 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 71,
          "numero": 23,
          "cifras": 2,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 23 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 23 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Contar cuántas curvas tiene el número al escribirlo",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Comprobar si el número tiene exactamente dos cifras iguales"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 23: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 23 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse solo en la primera cifra de la izquierda",
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene en total el número",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 1,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 23, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 23?",
              "opciones": [
                "9",
                "4",
                "1",
                "3"
              ],
              "correcta": 3,
              "ayuda": "Mira el dígito situado más a la derecha en 23.",
              "resultado": "Última cifra de 23: 3"
            },
            {
              "pregunta": "¿La cifra 3 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 3 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 3 es impar"
            },
            {
              "pregunta": "Entonces, ¿23 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "23 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 72,
          "numero": 258,
          "cifras": 3,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 258 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 258 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Ver si al leerlo al revés termina en 0",
                "Multiplicar la primera cifra por la última y restarle 1"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 258: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 258 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Fijarse solo en la primera cifra de la izquierda",
                "Tener en cuenta todas las cifras",
                "Contar cuántas cifras tiene en total el número"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 258, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 258?",
              "opciones": [
                "8",
                "3",
                "2",
                "1"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 258.",
              "resultado": "Última cifra de 258: 8"
            },
            {
              "pregunta": "¿La cifra 8 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 8 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 8 es par"
            },
            {
              "pregunta": "Entonces, ¿258 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "258 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 73,
          "numero": 133,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 133 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 133 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Multiplicar la primera cifra por la última y restarle 1",
                "Mirar si la primera cifra es un número primo",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 133: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 133 es par, ¿qué hay que hacer?",
              "opciones": [
                "Contar cuántas cifras tiene en total el número",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 133, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 133?",
              "opciones": [
                "3",
                "2",
                "8",
                "5"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 133.",
              "resultado": "Última cifra de 133: 3"
            },
            {
              "pregunta": "¿La cifra 3 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 3 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 3 es impar"
            },
            {
              "pregunta": "Entonces, ¿133 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "133 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 74,
          "numero": 69,
          "cifras": 2,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 69 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 69 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Multiplicar la primera cifra por la última y restarle 1",
                "Mirar si la primera cifra es un número primo",
                "Fijarse si el número es par o impar",
                "Ver si al leerlo al revés termina en 0"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 69: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 69 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5",
                "Contar cuántas cifras tiene en total el número"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 69, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 69?",
              "opciones": [
                "9",
                "3",
                "5",
                "2"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 69.",
              "resultado": "Última cifra de 69: 9"
            },
            {
              "pregunta": "¿La cifra 9 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 9 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 9 es impar"
            },
            {
              "pregunta": "Entonces, ¿69 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "69 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 75,
          "numero": 74,
          "cifras": 2,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 74 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 74 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas curvas tiene el número al escribirlo",
                "Mirar si la primera cifra es un número primo",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 74: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 74 es par, ¿qué hay que hacer?",
              "opciones": [
                "Contar cuántas cifras tiene en total el número",
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5"
              ],
              "correcta": 1,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 74, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 74?",
              "opciones": [
                "1",
                "0",
                "7",
                "4"
              ],
              "correcta": 3,
              "ayuda": "Mira el dígito situado más a la derecha en 74.",
              "resultado": "Última cifra de 74: 4"
            },
            {
              "pregunta": "¿La cifra 4 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 4 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 4 es par"
            },
            {
              "pregunta": "Entonces, ¿74 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "74 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 76,
          "numero": 771,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 771 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 771 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Fijarse si el número es par o impar",
                "Multiplicar la primera cifra por la última y restarle 1"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 771: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 771 es par, ¿qué hay que hacer?",
              "opciones": [
                "Contar cuántas cifras tiene en total el número",
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 771, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 771?",
              "opciones": [
                "9",
                "4",
                "1",
                "0"
              ],
              "correcta": 2,
              "ayuda": "Mira el dígito situado más a la derecha en 771.",
              "resultado": "Última cifra de 771: 1"
            },
            {
              "pregunta": "¿La cifra 1 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 1 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 1 es impar"
            },
            {
              "pregunta": "Entonces, ¿771 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "771 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 77,
          "numero": 623,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 623 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 623 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas curvas tiene el número al escribirlo",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Fijarse si el número es par o impar",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 623: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 623 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5",
                "Contar cuántas cifras tiene en total el número",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 623, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 623?",
              "opciones": [
                "2",
                "4",
                "0",
                "3"
              ],
              "correcta": 3,
              "ayuda": "Mira el dígito situado más a la derecha en 623.",
              "resultado": "Última cifra de 623: 3"
            },
            {
              "pregunta": "¿La cifra 3 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 3 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 3 es impar"
            },
            {
              "pregunta": "Entonces, ¿623 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "623 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 78,
          "numero": 366,
          "cifras": 3,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 366 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 366 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Ver si al leerlo al revés termina en 0",
                "Multiplicar la primera cifra por la última y restarle 1"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 366: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 366 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse solo en la primera cifra de la izquierda",
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5"
              ],
              "correcta": 1,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 366, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 366?",
              "opciones": [
                "6",
                "1",
                "2",
                "0"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 366.",
              "resultado": "Última cifra de 366: 6"
            },
            {
              "pregunta": "¿La cifra 6 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 6 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 6 es par"
            },
            {
              "pregunta": "Entonces, ¿366 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "366 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 79,
          "numero": 4,
          "cifras": 1,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 4 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 4 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas curvas tiene el número al escribirlo",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Fijarse si el número es par o impar",
                "Mirar si la primera cifra es un número primo"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 4: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 4 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Al tener una sola cifra, el número a comprobar es 4"
            },
            {
              "pregunta": "¿El número 4 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 4 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "El número 4 es par"
            },
            {
              "pregunta": "Entonces, ¿4 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "4 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 80,
          "numero": 1,
          "cifras": 1,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 1 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 1 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Ver si al leerlo al revés termina en 0",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 1: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 1 es par, ¿qué hay que hacer?",
              "opciones": [
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Contar cuántas cifras tiene en total el número"
              ],
              "correcta": 1,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Al tener una sola cifra, el número a comprobar es 1"
            },
            {
              "pregunta": "¿El número 1 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 1 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "El número 1 es impar"
            },
            {
              "pregunta": "Entonces, ¿1 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "1 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 81,
          "numero": 54,
          "cifras": 2,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 54 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 54 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Ver si al leerlo al revés termina en 0",
                "Fijarse si el número es par o impar",
                "Multiplicar la primera cifra por la última y restarle 1"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 54: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 54 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Fijarse solo en la primera cifra de la izquierda",
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 54, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 54?",
              "opciones": [
                "3",
                "4",
                "5",
                "2"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 54.",
              "resultado": "Última cifra de 54: 4"
            },
            {
              "pregunta": "¿La cifra 4 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 4 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 4 es par"
            },
            {
              "pregunta": "Entonces, ¿54 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "54 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 82,
          "numero": 724,
          "cifras": 3,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 724 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 724 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Contar cuántas curvas tiene el número al escribirlo",
                "Fijarse si el número es par o impar",
                "Multiplicar la primera cifra por la última y restarle 1"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 724: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 724 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Fijarse solo en la primera cifra de la izquierda",
                "Contar cuántas cifras tiene en total el número"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 724, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 724?",
              "opciones": [
                "9",
                "1",
                "2",
                "4"
              ],
              "correcta": 3,
              "ayuda": "Mira el dígito situado más a la derecha en 724.",
              "resultado": "Última cifra de 724: 4"
            },
            {
              "pregunta": "¿La cifra 4 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 4 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 4 es par"
            },
            {
              "pregunta": "Entonces, ¿724 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "724 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 83,
          "numero": 79,
          "cifras": 2,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 79 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 79 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Multiplicar la primera cifra por la última y restarle 1",
                "Mirar si la primera cifra es un número primo",
                "Fijarse si el número es par o impar",
                "Comprobar si el número tiene exactamente dos cifras iguales"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 79: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 79 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Fijarse solo en la primera cifra de la izquierda",
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 79, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 79?",
              "opciones": [
                "6",
                "1",
                "3",
                "9"
              ],
              "correcta": 3,
              "ayuda": "Mira el dígito situado más a la derecha en 79.",
              "resultado": "Última cifra de 79: 9"
            },
            {
              "pregunta": "¿La cifra 9 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 9 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 9 es impar"
            },
            {
              "pregunta": "Entonces, ¿79 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "79 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 84,
          "numero": 9318,
          "cifras": 4,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 9318 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 9318 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Multiplicar la primera cifra por la última y restarle 1",
                "Mirar si la primera cifra es un número primo",
                "Fijarse si el número es par o impar",
                "Comprobar si el número tiene exactamente dos cifras iguales"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 9318: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 9318 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Fijarse solo en la primera cifra de la izquierda",
                "Sumar todas sus cifras y ver si da más de 5"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 9318, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 9318?",
              "opciones": [
                "1",
                "6",
                "4",
                "8"
              ],
              "correcta": 3,
              "ayuda": "Mira el dígito situado más a la derecha en 9318.",
              "resultado": "Última cifra de 9318: 8"
            },
            {
              "pregunta": "¿La cifra 8 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 8 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 8 es par"
            },
            {
              "pregunta": "Entonces, ¿9318 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "9318 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 85,
          "numero": 869,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 869 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 869 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Contar cuántas curvas tiene el número al escribirlo"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 869: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 869 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Contar cuántas cifras tiene en total el número",
                "Fijarse en la última cifra",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 869, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 869?",
              "opciones": [
                "4",
                "1",
                "0",
                "9"
              ],
              "correcta": 3,
              "ayuda": "Mira el dígito situado más a la derecha en 869.",
              "resultado": "Última cifra de 869: 9"
            },
            {
              "pregunta": "¿La cifra 9 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 9 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 9 es impar"
            },
            {
              "pregunta": "Entonces, ¿869 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "869 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 86,
          "numero": 8,
          "cifras": 1,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 8 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 8 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si la primera cifra es un número primo",
                "Fijarse si el número es par o impar",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Multiplicar la primera cifra por la última y restarle 1"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 8: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 8 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y ver si da más de 5",
                "Contar cuántas cifras tiene en total el número",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Al tener una sola cifra, el número a comprobar es 8"
            },
            {
              "pregunta": "¿El número 8 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 8 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "El número 8 es par"
            },
            {
              "pregunta": "Entonces, ¿8 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "8 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 87,
          "numero": 10,
          "cifras": 2,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 10 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 10 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si la primera cifra es un número primo",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Ver si al leerlo al revés termina en 0",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 10: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 10 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene en total el número"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 10, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 10?",
              "opciones": [
                "6",
                "3",
                "0",
                "4"
              ],
              "correcta": 2,
              "ayuda": "Mira el dígito situado más a la derecha en 10.",
              "resultado": "Última cifra de 10: 0"
            },
            {
              "pregunta": "¿La cifra 0 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 0 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 0 es par"
            },
            {
              "pregunta": "Entonces, ¿10 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "10 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 88,
          "numero": 885,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 885 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 885 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si al leerlo al revés termina en 0",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Fijarse si el número es par o impar",
                "Contar cuántas curvas tiene el número al escribirlo"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 885: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 885 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Contar cuántas cifras tiene en total el número",
                "Sumar todas sus cifras y ver si da más de 5"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 885, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 885?",
              "opciones": [
                "1",
                "5",
                "0",
                "2"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 885.",
              "resultado": "Última cifra de 885: 5"
            },
            {
              "pregunta": "¿La cifra 5 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 5 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 5 es impar"
            },
            {
              "pregunta": "Entonces, ¿885 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "885 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 89,
          "numero": 28,
          "cifras": 2,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 28 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 28 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Ver si al leerlo al revés termina en 0",
                "Fijarse si el número es par o impar",
                "Multiplicar la primera cifra por la última y restarle 1"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 28: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 28 es par, ¿qué hay que hacer?",
              "opciones": [
                "Sumar todas sus cifras y ver si da más de 5",
                "Contar cuántas cifras tiene en total el número",
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 28, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 28?",
              "opciones": [
                "2",
                "8",
                "5",
                "3"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 28.",
              "resultado": "Última cifra de 28: 8"
            },
            {
              "pregunta": "¿La cifra 8 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 8 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 8 es par"
            },
            {
              "pregunta": "Entonces, ¿28 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "28 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 90,
          "numero": 253,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 253 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 253 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Multiplicar la primera cifra por la última y restarle 1",
                "Fijarse si el número es par o impar",
                "Mirar si la primera cifra es un número primo",
                "Ver si al leerlo al revés termina en 0"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 253: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 253 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse solo en la primera cifra de la izquierda",
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5"
              ],
              "correcta": 1,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 253, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 253?",
              "opciones": [
                "6",
                "4",
                "7",
                "3"
              ],
              "correcta": 3,
              "ayuda": "Mira el dígito situado más a la derecha en 253.",
              "resultado": "Última cifra de 253: 3"
            },
            {
              "pregunta": "¿La cifra 3 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 3 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 3 es impar"
            },
            {
              "pregunta": "Entonces, ¿253 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "253 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 91,
          "numero": 13,
          "cifras": 2,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 13 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 13 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si al leerlo al revés termina en 0",
                "Fijarse si el número es par o impar",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Contar cuántas curvas tiene el número al escribirlo"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 13: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 13 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra",
                "Fijarse solo en la primera cifra de la izquierda",
                "Contar cuántas cifras tiene en total el número"
              ],
              "correcta": 1,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 13, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 13?",
              "opciones": [
                "6",
                "9",
                "0",
                "3"
              ],
              "correcta": 3,
              "ayuda": "Mira el dígito situado más a la derecha en 13.",
              "resultado": "Última cifra de 13: 3"
            },
            {
              "pregunta": "¿La cifra 3 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 3 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 3 es impar"
            },
            {
              "pregunta": "Entonces, ¿13 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "13 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 92,
          "numero": 98,
          "cifras": 2,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 98 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 98 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Fijarse si el número es par o impar",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Mirar si la primera cifra es un número primo"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 98: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 98 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene en total el número"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 98, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 98?",
              "opciones": [
                "9",
                "7",
                "8",
                "2"
              ],
              "correcta": 2,
              "ayuda": "Mira el dígito situado más a la derecha en 98.",
              "resultado": "Última cifra de 98: 8"
            },
            {
              "pregunta": "¿La cifra 8 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 8 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 8 es par"
            },
            {
              "pregunta": "Entonces, ¿98 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "98 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 93,
          "numero": 3623,
          "cifras": 4,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 3623 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 3623 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas curvas tiene el número al escribirlo",
                "Mirar si la primera cifra es un número primo",
                "Fijarse si el número es par o impar",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 3623: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 3623 es par, ¿qué hay que hacer?",
              "opciones": [
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 3623, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 3623?",
              "opciones": [
                "4",
                "3",
                "2",
                "1"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 3623.",
              "resultado": "Última cifra de 3623: 3"
            },
            {
              "pregunta": "¿La cifra 3 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 3 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 3 es impar"
            },
            {
              "pregunta": "Entonces, ¿3623 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "3623 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 94,
          "numero": 93,
          "cifras": 2,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 93 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 93 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas curvas tiene el número al escribirlo",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Ver si al leerlo al revés termina en 0",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 93: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 93 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse en la última cifra",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 93, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 93?",
              "opciones": [
                "2",
                "3",
                "1",
                "9"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 93.",
              "resultado": "Última cifra de 93: 3"
            },
            {
              "pregunta": "¿La cifra 3 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 3 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 3 es impar"
            },
            {
              "pregunta": "Entonces, ¿93 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "93 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 95,
          "numero": 304,
          "cifras": 3,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 304 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 304 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Contar cuántas curvas tiene el número al escribirlo",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 304: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 304 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Fijarse solo en la primera cifra de la izquierda",
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 304, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 304?",
              "opciones": [
                "4",
                "5",
                "7",
                "9"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 304.",
              "resultado": "Última cifra de 304: 4"
            },
            {
              "pregunta": "¿La cifra 4 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 4 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 4 es par"
            },
            {
              "pregunta": "Entonces, ¿304 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "304 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 96,
          "numero": 956,
          "cifras": 3,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 956 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 956 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Multiplicar la primera cifra por la última y restarle 1",
                "Mirar si la primera cifra es un número primo",
                "Contar cuántas curvas tiene el número al escribirlo",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 956: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 956 es par, ¿qué hay que hacer?",
              "opciones": [
                "Contar cuántas cifras tiene en total el número",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 1,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 956, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 956?",
              "opciones": [
                "6",
                "3",
                "7",
                "8"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 956.",
              "resultado": "Última cifra de 956: 6"
            },
            {
              "pregunta": "¿La cifra 6 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 6 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 6 es par"
            },
            {
              "pregunta": "Entonces, ¿956 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "956 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 97,
          "numero": 51,
          "cifras": 2,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 51 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 51 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas curvas tiene el número al escribirlo",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 51: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 51 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Fijarse solo en la primera cifra de la izquierda",
                "Contar cuántas cifras tiene en total el número",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 51, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 51?",
              "opciones": [
                "1",
                "6",
                "4",
                "7"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 51.",
              "resultado": "Última cifra de 51: 1"
            },
            {
              "pregunta": "¿La cifra 1 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 1 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 1 es impar"
            },
            {
              "pregunta": "Entonces, ¿51 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "51 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 98,
          "numero": 27,
          "cifras": 2,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 27 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 27 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si la primera cifra es un número primo",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Fijarse si el número es par o impar",
                "Multiplicar la primera cifra por la última y restarle 1"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 27: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 27 es par, ¿qué hay que hacer?",
              "opciones": [
                "Contar cuántas cifras tiene en total el número",
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 27, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 27?",
              "opciones": [
                "3",
                "8",
                "7",
                "6"
              ],
              "correcta": 2,
              "ayuda": "Mira el dígito situado más a la derecha en 27.",
              "resultado": "Última cifra de 27: 7"
            },
            {
              "pregunta": "¿La cifra 7 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 7 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 7 es impar"
            },
            {
              "pregunta": "Entonces, ¿27 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "27 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 99,
          "numero": 8,
          "cifras": 1,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 8 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 8 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si la primera cifra es un número primo",
                "Ver si al leerlo al revés termina en 0",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 8: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 8 es par, ¿qué hay que hacer?",
              "opciones": [
                "Contar cuántas cifras tiene en total el número",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 1,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Al tener una sola cifra, el número a comprobar es 8"
            },
            {
              "pregunta": "¿El número 8 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 8 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "El número 8 es par"
            },
            {
              "pregunta": "Entonces, ¿8 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "8 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 100,
          "numero": 805,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 805 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 805 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si la primera cifra es un número primo",
                "Contar cuántas curvas tiene el número al escribirlo",
                "Fijarse si el número es par o impar",
                "Multiplicar la primera cifra por la última y restarle 1"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 805: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 805 es par, ¿qué hay que hacer?",
              "opciones": [
                "Contar cuántas cifras tiene en total el número",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 1,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 805, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 805?",
              "opciones": [
                "5",
                "2",
                "7",
                "9"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 805.",
              "resultado": "Última cifra de 805: 5"
            },
            {
              "pregunta": "¿La cifra 5 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 5 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 5 es impar"
            },
            {
              "pregunta": "Entonces, ¿805 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "805 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 101,
          "numero": 16,
          "cifras": 2,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 16 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 16 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 16: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 16 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene en total el número",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 1,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 16, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 16?",
              "opciones": [
                "6",
                "8",
                "9",
                "3"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 16.",
              "resultado": "Última cifra de 16: 6"
            },
            {
              "pregunta": "¿La cifra 6 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 6 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 6 es par"
            },
            {
              "pregunta": "Entonces, ¿16 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "16 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 102,
          "numero": 635,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 635 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 635 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Ver si al leerlo al revés termina en 0",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 635: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 635 es par, ¿qué hay que hacer?",
              "opciones": [
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 1,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 635, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 635?",
              "opciones": [
                "0",
                "7",
                "2",
                "5"
              ],
              "correcta": 3,
              "ayuda": "Mira el dígito situado más a la derecha en 635.",
              "resultado": "Última cifra de 635: 5"
            },
            {
              "pregunta": "¿La cifra 5 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 5 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 5 es impar"
            },
            {
              "pregunta": "Entonces, ¿635 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "635 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 103,
          "numero": 114,
          "cifras": 3,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 114 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 114 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Ver si al leerlo al revés termina en 0",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Contar cuántas curvas tiene el número al escribirlo"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 114: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 114 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse en la última cifra",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 114, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 114?",
              "opciones": [
                "5",
                "4",
                "2",
                "7"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 114.",
              "resultado": "Última cifra de 114: 4"
            },
            {
              "pregunta": "¿La cifra 4 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 4 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 4 es par"
            },
            {
              "pregunta": "Entonces, ¿114 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "114 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 104,
          "numero": 32,
          "cifras": 2,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 32 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 32 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Multiplicar la primera cifra por la última y restarle 1",
                "Mirar si la primera cifra es un número primo",
                "Ver si al leerlo al revés termina en 0",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 32: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 32 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5",
                "Contar cuántas cifras tiene en total el número"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 32, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 32?",
              "opciones": [
                "4",
                "2",
                "8",
                "9"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 32.",
              "resultado": "Última cifra de 32: 2"
            },
            {
              "pregunta": "¿La cifra 2 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 2 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 2 es par"
            },
            {
              "pregunta": "Entonces, ¿32 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "32 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 105,
          "numero": 60,
          "cifras": 2,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 60 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 60 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Fijarse si el número es par o impar",
                "Mirar si la primera cifra es un número primo",
                "Contar cuántas curvas tiene el número al escribirlo"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 60: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 60 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Fijarse solo en la primera cifra de la izquierda",
                "Contar cuántas cifras tiene en total el número",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 60, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 60?",
              "opciones": [
                "2",
                "5",
                "0",
                "3"
              ],
              "correcta": 2,
              "ayuda": "Mira el dígito situado más a la derecha en 60.",
              "resultado": "Última cifra de 60: 0"
            },
            {
              "pregunta": "¿La cifra 0 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 0 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 0 es par"
            },
            {
              "pregunta": "Entonces, ¿60 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "60 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 106,
          "numero": 597,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 597 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 597 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas curvas tiene el número al escribirlo",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Ver si al leerlo al revés termina en 0",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 597: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 597 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Contar cuántas cifras tiene en total el número",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 597, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 597?",
              "opciones": [
                "7",
                "4",
                "1",
                "3"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 597.",
              "resultado": "Última cifra de 597: 7"
            },
            {
              "pregunta": "¿La cifra 7 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 7 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 7 es impar"
            },
            {
              "pregunta": "Entonces, ¿597 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "597 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 107,
          "numero": 7750,
          "cifras": 4,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 7750 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 7750 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Multiplicar la primera cifra por la última y restarle 1",
                "Fijarse si el número es par o impar",
                "Mirar si la primera cifra es un número primo",
                "Comprobar si el número tiene exactamente dos cifras iguales"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 7750: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 7750 es par, ¿qué hay que hacer?",
              "opciones": [
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras",
                "Contar cuántas cifras tiene en total el número",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 7750, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 7750?",
              "opciones": [
                "1",
                "3",
                "0",
                "8"
              ],
              "correcta": 2,
              "ayuda": "Mira el dígito situado más a la derecha en 7750.",
              "resultado": "Última cifra de 7750: 0"
            },
            {
              "pregunta": "¿La cifra 0 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 0 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 0 es par"
            },
            {
              "pregunta": "Entonces, ¿7750 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "7750 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 108,
          "numero": 845,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 845 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 845 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas curvas tiene el número al escribirlo",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Mirar si la primera cifra es un número primo",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 845: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 845 es par, ¿qué hay que hacer?",
              "opciones": [
                "Contar cuántas cifras tiene en total el número",
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 1,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 845, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 845?",
              "opciones": [
                "5",
                "7",
                "8",
                "2"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 845.",
              "resultado": "Última cifra de 845: 5"
            },
            {
              "pregunta": "¿La cifra 5 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 5 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 5 es impar"
            },
            {
              "pregunta": "Entonces, ¿845 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "845 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 109,
          "numero": 7,
          "cifras": 1,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 7 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 7 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si la primera cifra es un número primo",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Fijarse si el número es par o impar",
                "Ver si al leerlo al revés termina en 0"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 7: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 7 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Fijarse solo en la primera cifra de la izquierda",
                "Contar cuántas cifras tiene en total el número",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Al tener una sola cifra, el número a comprobar es 7"
            },
            {
              "pregunta": "¿El número 7 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 7 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "El número 7 es impar"
            },
            {
              "pregunta": "Entonces, ¿7 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "7 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 110,
          "numero": 58,
          "cifras": 2,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 58 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 58 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Mirar si la primera cifra es un número primo"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 58: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 58 es par, ¿qué hay que hacer?",
              "opciones": [
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse solo en la primera cifra de la izquierda",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 58, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 58?",
              "opciones": [
                "4",
                "7",
                "8",
                "1"
              ],
              "correcta": 2,
              "ayuda": "Mira el dígito situado más a la derecha en 58.",
              "resultado": "Última cifra de 58: 8"
            },
            {
              "pregunta": "¿La cifra 8 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 8 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 8 es par"
            },
            {
              "pregunta": "Entonces, ¿58 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "58 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 111,
          "numero": 30,
          "cifras": 2,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 30 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 30 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Contar cuántas curvas tiene el número al escribirlo",
                "Ver si al leerlo al revés termina en 0",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 30: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 30 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Fijarse solo en la primera cifra de la izquierda",
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 30, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 30?",
              "opciones": [
                "7",
                "1",
                "0",
                "6"
              ],
              "correcta": 2,
              "ayuda": "Mira el dígito situado más a la derecha en 30.",
              "resultado": "Última cifra de 30: 0"
            },
            {
              "pregunta": "¿La cifra 0 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 0 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 0 es par"
            },
            {
              "pregunta": "Entonces, ¿30 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "30 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 112,
          "numero": 424,
          "cifras": 3,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 424 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 424 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Fijarse si el número es par o impar",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Mirar si la primera cifra es un número primo"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 424: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 424 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse solo en la primera cifra de la izquierda",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 424, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 424?",
              "opciones": [
                "4",
                "8",
                "9",
                "6"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 424.",
              "resultado": "Última cifra de 424: 4"
            },
            {
              "pregunta": "¿La cifra 4 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 4 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 4 es par"
            },
            {
              "pregunta": "Entonces, ¿424 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "424 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 113,
          "numero": 833,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 833 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 833 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Ver si al leerlo al revés termina en 0",
                "Contar cuántas curvas tiene el número al escribirlo"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 833: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 833 es par, ¿qué hay que hacer?",
              "opciones": [
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene en total el número"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 833, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 833?",
              "opciones": [
                "1",
                "3",
                "6",
                "5"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 833.",
              "resultado": "Última cifra de 833: 3"
            },
            {
              "pregunta": "¿La cifra 3 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 3 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 3 es impar"
            },
            {
              "pregunta": "Entonces, ¿833 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "833 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 114,
          "numero": 764,
          "cifras": 3,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 764 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 764 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas curvas tiene el número al escribirlo",
                "Fijarse si el número es par o impar",
                "Ver si al leerlo al revés termina en 0",
                "Multiplicar la primera cifra por la última y restarle 1"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 764: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 764 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Fijarse solo en la primera cifra de la izquierda",
                "Contar cuántas cifras tiene en total el número",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 764, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 764?",
              "opciones": [
                "9",
                "2",
                "4",
                "6"
              ],
              "correcta": 2,
              "ayuda": "Mira el dígito situado más a la derecha en 764.",
              "resultado": "Última cifra de 764: 4"
            },
            {
              "pregunta": "¿La cifra 4 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 4 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 4 es par"
            },
            {
              "pregunta": "Entonces, ¿764 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "764 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 115,
          "numero": 922,
          "cifras": 3,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 922 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 922 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si la primera cifra es un número primo",
                "Ver si al leerlo al revés termina en 0",
                "Fijarse si el número es par o impar",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 922: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 922 es par, ¿qué hay que hacer?",
              "opciones": [
                "Contar cuántas cifras tiene en total el número",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 1,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 922, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 922?",
              "opciones": [
                "4",
                "9",
                "2",
                "6"
              ],
              "correcta": 2,
              "ayuda": "Mira el dígito situado más a la derecha en 922.",
              "resultado": "Última cifra de 922: 2"
            },
            {
              "pregunta": "¿La cifra 2 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 2 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 2 es par"
            },
            {
              "pregunta": "Entonces, ¿922 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "922 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 116,
          "numero": 100,
          "cifras": 3,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 100 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 100 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si al leerlo al revés termina en 0",
                "Mirar si la primera cifra es un número primo",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 100: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 100 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5",
                "Contar cuántas cifras tiene en total el número",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 100, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 100?",
              "opciones": [
                "7",
                "0",
                "2",
                "8"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 100.",
              "resultado": "Última cifra de 100: 0"
            },
            {
              "pregunta": "¿La cifra 0 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 0 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 0 es par"
            },
            {
              "pregunta": "Entonces, ¿100 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "100 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 117,
          "numero": 2383,
          "cifras": 4,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 2383 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 2383 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Mirar si la primera cifra es un número primo",
                "Fijarse si el número es par o impar",
                "Multiplicar la primera cifra por la última y restarle 1"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 2383: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 2383 es par, ¿qué hay que hacer?",
              "opciones": [
                "Sumar todas sus cifras y ver si da más de 5",
                "Contar cuántas cifras tiene en total el número",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 2383, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 2383?",
              "opciones": [
                "9",
                "3",
                "1",
                "4"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 2383.",
              "resultado": "Última cifra de 2383: 3"
            },
            {
              "pregunta": "¿La cifra 3 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 3 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 3 es impar"
            },
            {
              "pregunta": "Entonces, ¿2383 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "2383 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 118,
          "numero": 94,
          "cifras": 2,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 94 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 94 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si al leerlo al revés termina en 0",
                "Fijarse si el número es par o impar",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Multiplicar la primera cifra por la última y restarle 1"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 94: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 94 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse solo en la primera cifra de la izquierda",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene en total el número"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 94, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 94?",
              "opciones": [
                "4",
                "0",
                "1",
                "2"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 94.",
              "resultado": "Última cifra de 94: 4"
            },
            {
              "pregunta": "¿La cifra 4 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 4 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 4 es par"
            },
            {
              "pregunta": "Entonces, ¿94 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "94 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 119,
          "numero": 88,
          "cifras": 2,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 88 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 88 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Mirar si la primera cifra es un número primo",
                "Contar cuántas curvas tiene el número al escribirlo",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 88: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 88 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 88, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 88?",
              "opciones": [
                "4",
                "9",
                "5",
                "8"
              ],
              "correcta": 3,
              "ayuda": "Mira el dígito situado más a la derecha en 88.",
              "resultado": "Última cifra de 88: 8"
            },
            {
              "pregunta": "¿La cifra 8 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 8 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 8 es par"
            },
            {
              "pregunta": "Entonces, ¿88 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "88 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 120,
          "numero": 87,
          "cifras": 2,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 87 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 87 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si la primera cifra es un número primo",
                "Ver si al leerlo al revés termina en 0",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 87: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 87 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse solo en la primera cifra de la izquierda",
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 87, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 87?",
              "opciones": [
                "7",
                "0",
                "6",
                "4"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 87.",
              "resultado": "Última cifra de 87: 7"
            },
            {
              "pregunta": "¿La cifra 7 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 7 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 7 es impar"
            },
            {
              "pregunta": "Entonces, ¿87 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "87 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 121,
          "numero": 609,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 609 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 609 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Contar cuántas curvas tiene el número al escribirlo",
                "Mirar si la primera cifra es un número primo"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 609: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 609 es par, ¿qué hay que hacer?",
              "opciones": [
                "Contar cuántas cifras tiene en total el número",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y ver si da más de 5"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 609, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 609?",
              "opciones": [
                "9",
                "4",
                "8",
                "7"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 609.",
              "resultado": "Última cifra de 609: 9"
            },
            {
              "pregunta": "¿La cifra 9 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 9 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 9 es impar"
            },
            {
              "pregunta": "Entonces, ¿609 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "609 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 122,
          "numero": 750,
          "cifras": 3,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 750 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 750 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Ver si al leerlo al revés termina en 0",
                "Fijarse si el número es par o impar",
                "Multiplicar la primera cifra por la última y restarle 1"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 750: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 750 es par, ¿qué hay que hacer?",
              "opciones": [
                "Contar cuántas cifras tiene en total el número",
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 750, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 750?",
              "opciones": [
                "9",
                "3",
                "6",
                "0"
              ],
              "correcta": 3,
              "ayuda": "Mira el dígito situado más a la derecha en 750.",
              "resultado": "Última cifra de 750: 0"
            },
            {
              "pregunta": "¿La cifra 0 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 0 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 0 es par"
            },
            {
              "pregunta": "Entonces, ¿750 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "750 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 123,
          "numero": 931,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 931 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 931 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Mirar si la primera cifra es un número primo"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 931: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 931 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Fijarse solo en la primera cifra de la izquierda",
                "Contar cuántas cifras tiene en total el número",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 931, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 931?",
              "opciones": [
                "2",
                "1",
                "6",
                "9"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 931.",
              "resultado": "Última cifra de 931: 1"
            },
            {
              "pregunta": "¿La cifra 1 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 1 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 1 es impar"
            },
            {
              "pregunta": "Entonces, ¿931 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "931 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 124,
          "numero": 2,
          "cifras": 1,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 2 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 2 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Ver si al leerlo al revés termina en 0",
                "Mirar si la primera cifra es un número primo"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 2: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 2 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse solo en la primera cifra de la izquierda",
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Al tener una sola cifra, el número a comprobar es 2"
            },
            {
              "pregunta": "¿El número 2 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 2 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "El número 2 es par"
            },
            {
              "pregunta": "Entonces, ¿2 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "2 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 125,
          "numero": 81,
          "cifras": 2,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 81 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 81 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas curvas tiene el número al escribirlo",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Fijarse si el número es par o impar",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 81: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 81 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Fijarse solo en la primera cifra de la izquierda",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y ver si da más de 5"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 81, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 81?",
              "opciones": [
                "1",
                "6",
                "4",
                "9"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 81.",
              "resultado": "Última cifra de 81: 1"
            },
            {
              "pregunta": "¿La cifra 1 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 1 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 1 es impar"
            },
            {
              "pregunta": "Entonces, ¿81 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "81 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 126,
          "numero": 53,
          "cifras": 2,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 53 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 53 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 53: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 53 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Contar cuántas cifras tiene en total el número",
                "Fijarse solo en la primera cifra de la izquierda",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 53, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 53?",
              "opciones": [
                "1",
                "0",
                "7",
                "3"
              ],
              "correcta": 3,
              "ayuda": "Mira el dígito situado más a la derecha en 53.",
              "resultado": "Última cifra de 53: 3"
            },
            {
              "pregunta": "¿La cifra 3 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 3 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 3 es impar"
            },
            {
              "pregunta": "Entonces, ¿53 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "53 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 127,
          "numero": 194,
          "cifras": 3,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 194 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 194 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si al leerlo al revés termina en 0",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Fijarse si el número es par o impar",
                "Contar cuántas curvas tiene el número al escribirlo"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 194: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 194 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Contar cuántas cifras tiene en total el número",
                "Fijarse solo en la primera cifra de la izquierda",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 194, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 194?",
              "opciones": [
                "7",
                "6",
                "4",
                "3"
              ],
              "correcta": 2,
              "ayuda": "Mira el dígito situado más a la derecha en 194.",
              "resultado": "Última cifra de 194: 4"
            },
            {
              "pregunta": "¿La cifra 4 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 4 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 4 es par"
            },
            {
              "pregunta": "Entonces, ¿194 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "194 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 128,
          "numero": 75,
          "cifras": 2,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 75 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 75 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Multiplicar la primera cifra por la última y restarle 1",
                "Contar cuántas curvas tiene el número al escribirlo",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 75: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 75 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Fijarse solo en la primera cifra de la izquierda",
                "Contar cuántas cifras tiene en total el número",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 75, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 75?",
              "opciones": [
                "5",
                "1",
                "4",
                "8"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 75.",
              "resultado": "Última cifra de 75: 5"
            },
            {
              "pregunta": "¿La cifra 5 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 5 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 5 es impar"
            },
            {
              "pregunta": "Entonces, ¿75 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "75 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 129,
          "numero": 37,
          "cifras": 2,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 37 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 37 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas curvas tiene el número al escribirlo",
                "Fijarse si el número es par o impar",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Mirar si la primera cifra es un número primo"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 37: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 37 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Fijarse solo en la primera cifra de la izquierda",
                "Sumar todas sus cifras y ver si da más de 5"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 37, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 37?",
              "opciones": [
                "6",
                "7",
                "9",
                "4"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 37.",
              "resultado": "Última cifra de 37: 7"
            },
            {
              "pregunta": "¿La cifra 7 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 7 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 7 es impar"
            },
            {
              "pregunta": "Entonces, ¿37 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "37 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 130,
          "numero": 78,
          "cifras": 2,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 78 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 78 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Fijarse si el número es par o impar",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Multiplicar la primera cifra por la última y restarle 1"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 78: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 78 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 78, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 78?",
              "opciones": [
                "5",
                "8",
                "4",
                "3"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 78.",
              "resultado": "Última cifra de 78: 8"
            },
            {
              "pregunta": "¿La cifra 8 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 8 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 8 es par"
            },
            {
              "pregunta": "Entonces, ¿78 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "78 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 131,
          "numero": 927,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 927 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 927 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Fijarse si el número es par o impar",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Mirar si la primera cifra es un número primo"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 927: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 927 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse solo en la primera cifra de la izquierda",
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 927, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 927?",
              "opciones": [
                "2",
                "9",
                "6",
                "7"
              ],
              "correcta": 3,
              "ayuda": "Mira el dígito situado más a la derecha en 927.",
              "resultado": "Última cifra de 927: 7"
            },
            {
              "pregunta": "¿La cifra 7 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 7 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 7 es impar"
            },
            {
              "pregunta": "Entonces, ¿927 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "927 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 132,
          "numero": 223,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 223 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 223 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas curvas tiene el número al escribirlo",
                "Mirar si la primera cifra es un número primo",
                "Fijarse si el número es par o impar",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 223: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 223 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene en total el número",
                "Tener en cuenta todas las cifras",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 223, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 223?",
              "opciones": [
                "7",
                "2",
                "3",
                "8"
              ],
              "correcta": 2,
              "ayuda": "Mira el dígito situado más a la derecha en 223.",
              "resultado": "Última cifra de 223: 3"
            },
            {
              "pregunta": "¿La cifra 3 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 3 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 3 es impar"
            },
            {
              "pregunta": "Entonces, ¿223 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "223 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 133,
          "numero": 185,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 185 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 185 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Mirar si la primera cifra es un número primo",
                "Fijarse si el número es par o impar",
                "Comprobar si el número tiene exactamente dos cifras iguales"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 185: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 185 es par, ¿qué hay que hacer?",
              "opciones": [
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 185, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 185?",
              "opciones": [
                "5",
                "3",
                "4",
                "6"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 185.",
              "resultado": "Última cifra de 185: 5"
            },
            {
              "pregunta": "¿La cifra 5 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 5 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 5 es impar"
            },
            {
              "pregunta": "Entonces, ¿185 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "185 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 134,
          "numero": 35781,
          "cifras": 5,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 35781 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 35781 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Contar cuántas curvas tiene el número al escribirlo",
                "Fijarse si el número es par o impar",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 35781: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 35781 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse solo en la primera cifra de la izquierda",
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 35781, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 35781?",
              "opciones": [
                "1",
                "6",
                "4",
                "9"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 35781.",
              "resultado": "Última cifra de 35781: 1"
            },
            {
              "pregunta": "¿La cifra 1 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 1 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 1 es impar"
            },
            {
              "pregunta": "Entonces, ¿35781 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "35781 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 135,
          "numero": 24,
          "cifras": 2,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 24 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 24 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si la primera cifra es un número primo",
                "Ver si al leerlo al revés termina en 0",
                "Fijarse si el número es par o impar",
                "Contar cuántas curvas tiene el número al escribirlo"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 24: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 24 es par, ¿qué hay que hacer?",
              "opciones": [
                "Contar cuántas cifras tiene en total el número",
                "Fijarse solo en la primera cifra de la izquierda",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 24, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 24?",
              "opciones": [
                "9",
                "4",
                "1",
                "2"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 24.",
              "resultado": "Última cifra de 24: 4"
            },
            {
              "pregunta": "¿La cifra 4 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 4 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 4 es par"
            },
            {
              "pregunta": "Entonces, ¿24 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "24 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 136,
          "numero": 7396,
          "cifras": 4,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 7396 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 7396 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Mirar si la primera cifra es un número primo",
                "Contar cuántas curvas tiene el número al escribirlo"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 7396: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 7396 es par, ¿qué hay que hacer?",
              "opciones": [
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Contar cuántas cifras tiene en total el número"
              ],
              "correcta": 1,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 7396, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 7396?",
              "opciones": [
                "6",
                "5",
                "3",
                "7"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 7396.",
              "resultado": "Última cifra de 7396: 6"
            },
            {
              "pregunta": "¿La cifra 6 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 6 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 6 es par"
            },
            {
              "pregunta": "Entonces, ¿7396 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "7396 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 137,
          "numero": 86,
          "cifras": 2,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 86 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 86 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si la primera cifra es un número primo",
                "Fijarse si el número es par o impar",
                "Ver si al leerlo al revés termina en 0",
                "Multiplicar la primera cifra por la última y restarle 1"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 86: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 86 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse solo en la primera cifra de la izquierda",
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 86, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 86?",
              "opciones": [
                "1",
                "6",
                "3",
                "2"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 86.",
              "resultado": "Última cifra de 86: 6"
            },
            {
              "pregunta": "¿La cifra 6 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 6 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 6 es par"
            },
            {
              "pregunta": "Entonces, ¿86 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "86 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 138,
          "numero": 560,
          "cifras": 3,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 560 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 560 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si al leerlo al revés termina en 0",
                "Fijarse si el número es par o impar",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Multiplicar la primera cifra por la última y restarle 1"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 560: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 560 es par, ¿qué hay que hacer?",
              "opciones": [
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Contar cuántas cifras tiene en total el número"
              ],
              "correcta": 1,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 560, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 560?",
              "opciones": [
                "0",
                "5",
                "7",
                "3"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 560.",
              "resultado": "Última cifra de 560: 0"
            },
            {
              "pregunta": "¿La cifra 0 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 0 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 0 es par"
            },
            {
              "pregunta": "Entonces, ¿560 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "560 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 139,
          "numero": 29468,
          "cifras": 5,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 29468 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 29468 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Multiplicar la primera cifra por la última y restarle 1",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Fijarse si el número es par o impar",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 29468: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 29468 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene en total el número",
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 29468, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 29468?",
              "opciones": [
                "2",
                "1",
                "8",
                "5"
              ],
              "correcta": 2,
              "ayuda": "Mira el dígito situado más a la derecha en 29468.",
              "resultado": "Última cifra de 29468: 8"
            },
            {
              "pregunta": "¿La cifra 8 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 8 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 8 es par"
            },
            {
              "pregunta": "Entonces, ¿29468 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "29468 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 140,
          "numero": 951,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 951 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 951 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Contar cuántas curvas tiene el número al escribirlo",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Mirar si la primera cifra es un número primo"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 951: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 951 es par, ¿qué hay que hacer?",
              "opciones": [
                "Contar cuántas cifras tiene en total el número",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y ver si da más de 5"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 951, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 951?",
              "opciones": [
                "2",
                "9",
                "7",
                "1"
              ],
              "correcta": 3,
              "ayuda": "Mira el dígito situado más a la derecha en 951.",
              "resultado": "Última cifra de 951: 1"
            },
            {
              "pregunta": "¿La cifra 1 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 1 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 1 es impar"
            },
            {
              "pregunta": "Entonces, ¿951 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "951 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 141,
          "numero": 70,
          "cifras": 2,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 70 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 70 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Contar cuántas curvas tiene el número al escribirlo",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Mirar si la primera cifra es un número primo"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 70: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 70 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Fijarse solo en la primera cifra de la izquierda",
                "Tener en cuenta todas las cifras",
                "Contar cuántas cifras tiene en total el número"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 70, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 70?",
              "opciones": [
                "1",
                "0",
                "4",
                "5"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 70.",
              "resultado": "Última cifra de 70: 0"
            },
            {
              "pregunta": "¿La cifra 0 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 0 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 0 es par"
            },
            {
              "pregunta": "Entonces, ¿70 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "70 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 142,
          "numero": 875,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 875 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 875 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si al leerlo al revés termina en 0",
                "Fijarse si el número es par o impar",
                "Contar cuántas curvas tiene el número al escribirlo",
                "Multiplicar la primera cifra por la última y restarle 1"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 875: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 875 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Fijarse solo en la primera cifra de la izquierda",
                "Sumar todas sus cifras y ver si da más de 5"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 875, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 875?",
              "opciones": [
                "1",
                "5",
                "7",
                "6"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 875.",
              "resultado": "Última cifra de 875: 5"
            },
            {
              "pregunta": "¿La cifra 5 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 5 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 5 es impar"
            },
            {
              "pregunta": "Entonces, ¿875 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "875 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 143,
          "numero": 25,
          "cifras": 2,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 25 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 25 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas curvas tiene el número al escribirlo",
                "Mirar si la primera cifra es un número primo",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 25: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 25 es par, ¿qué hay que hacer?",
              "opciones": [
                "Sumar todas sus cifras y ver si da más de 5",
                "Contar cuántas cifras tiene en total el número",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 25, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 25?",
              "opciones": [
                "5",
                "9",
                "7",
                "3"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 25.",
              "resultado": "Última cifra de 25: 5"
            },
            {
              "pregunta": "¿La cifra 5 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 5 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 5 es impar"
            },
            {
              "pregunta": "Entonces, ¿25 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "25 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 144,
          "numero": 694,
          "cifras": 3,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 694 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 694 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si al leerlo al revés termina en 0",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Fijarse si el número es par o impar",
                "Multiplicar la primera cifra por la última y restarle 1"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 694: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 694 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene en total el número",
                "Fijarse solo en la primera cifra de la izquierda",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 694, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 694?",
              "opciones": [
                "0",
                "3",
                "1",
                "4"
              ],
              "correcta": 3,
              "ayuda": "Mira el dígito situado más a la derecha en 694.",
              "resultado": "Última cifra de 694: 4"
            },
            {
              "pregunta": "¿La cifra 4 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 4 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 4 es par"
            },
            {
              "pregunta": "Entonces, ¿694 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "694 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 145,
          "numero": 63,
          "cifras": 2,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 63 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 63 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si al leerlo al revés termina en 0",
                "Mirar si la primera cifra es un número primo",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 63: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 63 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene en total el número",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 1,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 63, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 63?",
              "opciones": [
                "0",
                "3",
                "7",
                "1"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 63.",
              "resultado": "Última cifra de 63: 3"
            },
            {
              "pregunta": "¿La cifra 3 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 3 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 3 es impar"
            },
            {
              "pregunta": "Entonces, ¿63 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "63 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 146,
          "numero": 711,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 711 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 711 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si la primera cifra es un número primo",
                "Ver si al leerlo al revés termina en 0",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 711: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 711 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse solo en la primera cifra de la izquierda",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 1,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 711, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 711?",
              "opciones": [
                "8",
                "1",
                "5",
                "0"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 711.",
              "resultado": "Última cifra de 711: 1"
            },
            {
              "pregunta": "¿La cifra 1 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 1 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 1 es impar"
            },
            {
              "pregunta": "Entonces, ¿711 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "711 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 147,
          "numero": 42,
          "cifras": 2,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 42 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 42 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Multiplicar la primera cifra por la última y restarle 1",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Fijarse si el número es par o impar",
                "Contar cuántas curvas tiene el número al escribirlo"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 42: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 42 es par, ¿qué hay que hacer?",
              "opciones": [
                "Contar cuántas cifras tiene en total el número",
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 42, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 42?",
              "opciones": [
                "4",
                "2",
                "0",
                "7"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 42.",
              "resultado": "Última cifra de 42: 2"
            },
            {
              "pregunta": "¿La cifra 2 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 2 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 2 es par"
            },
            {
              "pregunta": "Entonces, ¿42 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "42 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 148,
          "numero": 809,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 809 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 809 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Fijarse si el número es par o impar",
                "Ver si al leerlo al revés termina en 0",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 809: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 809 es par, ¿qué hay que hacer?",
              "opciones": [
                "Contar cuántas cifras tiene en total el número",
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 809, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 809?",
              "opciones": [
                "9",
                "5",
                "2",
                "0"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 809.",
              "resultado": "Última cifra de 809: 9"
            },
            {
              "pregunta": "¿La cifra 9 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 9 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 9 es impar"
            },
            {
              "pregunta": "Entonces, ¿809 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "809 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 149,
          "numero": 165,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 165 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 165 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Mirar si la primera cifra es un número primo",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 165: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 165 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene en total el número",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 1,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 165, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 165?",
              "opciones": [
                "7",
                "5",
                "3",
                "4"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 165.",
              "resultado": "Última cifra de 165: 5"
            },
            {
              "pregunta": "¿La cifra 5 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 5 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 5 es impar"
            },
            {
              "pregunta": "Entonces, ¿165 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "165 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 150,
          "numero": 577,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 577 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 577 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si la primera cifra es un número primo",
                "Ver si al leerlo al revés termina en 0",
                "Fijarse si el número es par o impar",
                "Multiplicar la primera cifra por la última y restarle 1"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 577: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 577 es par, ¿qué hay que hacer?",
              "opciones": [
                "Contar cuántas cifras tiene en total el número",
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 577, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 577?",
              "opciones": [
                "6",
                "0",
                "5",
                "7"
              ],
              "correcta": 3,
              "ayuda": "Mira el dígito situado más a la derecha en 577.",
              "resultado": "Última cifra de 577: 7"
            },
            {
              "pregunta": "¿La cifra 7 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 7 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 7 es impar"
            },
            {
              "pregunta": "Entonces, ¿577 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "577 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 151,
          "numero": 84,
          "cifras": 2,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 84 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 84 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Multiplicar la primera cifra por la última y restarle 1",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Fijarse si el número es par o impar",
                "Contar cuántas curvas tiene el número al escribirlo"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 84: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 84 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y ver si da más de 5",
                "Contar cuántas cifras tiene en total el número",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 84, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 84?",
              "opciones": [
                "8",
                "1",
                "9",
                "4"
              ],
              "correcta": 3,
              "ayuda": "Mira el dígito situado más a la derecha en 84.",
              "resultado": "Última cifra de 84: 4"
            },
            {
              "pregunta": "¿La cifra 4 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 4 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 4 es par"
            },
            {
              "pregunta": "Entonces, ¿84 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "84 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 152,
          "numero": 569,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 569 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 569 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Ver si al leerlo al revés termina en 0",
                "Multiplicar la primera cifra por la última y restarle 1"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 569: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 569 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y ver si da más de 5",
                "Contar cuántas cifras tiene en total el número",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 569, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 569?",
              "opciones": [
                "8",
                "9",
                "0",
                "4"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 569.",
              "resultado": "Última cifra de 569: 9"
            },
            {
              "pregunta": "¿La cifra 9 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 9 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 9 es impar"
            },
            {
              "pregunta": "Entonces, ¿569 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "569 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 153,
          "numero": 99,
          "cifras": 2,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 99 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 99 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Multiplicar la primera cifra por la última y restarle 1",
                "Mirar si la primera cifra es un número primo",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 99: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 99 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene en total el número",
                "Tener en cuenta todas las cifras",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 99, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 99?",
              "opciones": [
                "1",
                "7",
                "9",
                "6"
              ],
              "correcta": 2,
              "ayuda": "Mira el dígito situado más a la derecha en 99.",
              "resultado": "Última cifra de 99: 9"
            },
            {
              "pregunta": "¿La cifra 9 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 9 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 9 es impar"
            },
            {
              "pregunta": "Entonces, ¿99 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "99 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 154,
          "numero": 64,
          "cifras": 2,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 64 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 64 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Multiplicar la primera cifra por la última y restarle 1",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Contar cuántas curvas tiene el número al escribirlo",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 64: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 64 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse solo en la primera cifra de la izquierda",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 64, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 64?",
              "opciones": [
                "0",
                "5",
                "4",
                "9"
              ],
              "correcta": 2,
              "ayuda": "Mira el dígito situado más a la derecha en 64.",
              "resultado": "Última cifra de 64: 4"
            },
            {
              "pregunta": "¿La cifra 4 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 4 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 4 es par"
            },
            {
              "pregunta": "Entonces, ¿64 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "64 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 155,
          "numero": 83,
          "cifras": 2,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 83 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 83 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 83: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 83 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Fijarse solo en la primera cifra de la izquierda",
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 83, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 83?",
              "opciones": [
                "2",
                "0",
                "1",
                "3"
              ],
              "correcta": 3,
              "ayuda": "Mira el dígito situado más a la derecha en 83.",
              "resultado": "Última cifra de 83: 3"
            },
            {
              "pregunta": "¿La cifra 3 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 3 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 3 es impar"
            },
            {
              "pregunta": "Entonces, ¿83 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "83 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 156,
          "numero": 535,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 535 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 535 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas curvas tiene el número al escribirlo",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 535: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 535 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Contar cuántas cifras tiene en total el número",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 535, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 535?",
              "opciones": [
                "6",
                "2",
                "5",
                "7"
              ],
              "correcta": 2,
              "ayuda": "Mira el dígito situado más a la derecha en 535.",
              "resultado": "Última cifra de 535: 5"
            },
            {
              "pregunta": "¿La cifra 5 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 5 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 5 es impar"
            },
            {
              "pregunta": "Entonces, ¿535 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "535 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 157,
          "numero": 43,
          "cifras": 2,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 43 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 43 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Ver si al leerlo al revés termina en 0",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 43: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 43 es par, ¿qué hay que hacer?",
              "opciones": [
                "Contar cuántas cifras tiene en total el número",
                "Fijarse solo en la primera cifra de la izquierda",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 43, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 43?",
              "opciones": [
                "5",
                "3",
                "9",
                "6"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 43.",
              "resultado": "Última cifra de 43: 3"
            },
            {
              "pregunta": "¿La cifra 3 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 3 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 3 es impar"
            },
            {
              "pregunta": "Entonces, ¿43 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "43 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 158,
          "numero": 590,
          "cifras": 3,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 590 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 590 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Mirar si la primera cifra es un número primo",
                "Contar cuántas curvas tiene el número al escribirlo",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 590: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 590 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Fijarse solo en la primera cifra de la izquierda",
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 590, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 590?",
              "opciones": [
                "2",
                "0",
                "5",
                "4"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 590.",
              "resultado": "Última cifra de 590: 0"
            },
            {
              "pregunta": "¿La cifra 0 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 0 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 0 es par"
            },
            {
              "pregunta": "Entonces, ¿590 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "590 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 159,
          "numero": 68,
          "cifras": 2,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 68 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 68 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Contar cuántas curvas tiene el número al escribirlo"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 68: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 68 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene en total el número",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 1,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 68, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 68?",
              "opciones": [
                "0",
                "4",
                "8",
                "1"
              ],
              "correcta": 2,
              "ayuda": "Mira el dígito situado más a la derecha en 68.",
              "resultado": "Última cifra de 68: 8"
            },
            {
              "pregunta": "¿La cifra 8 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 8 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 8 es par"
            },
            {
              "pregunta": "Entonces, ¿68 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "68 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 160,
          "numero": 9,
          "cifras": 1,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 9 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 9 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Multiplicar la primera cifra por la última y restarle 1",
                "Fijarse si el número es par o impar",
                "Mirar si la primera cifra es un número primo",
                "Comprobar si el número tiene exactamente dos cifras iguales"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 9: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 9 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Fijarse solo en la primera cifra de la izquierda",
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Al tener una sola cifra, el número a comprobar es 9"
            },
            {
              "pregunta": "¿El número 9 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 9 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "El número 9 es impar"
            },
            {
              "pregunta": "Entonces, ¿9 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "9 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 161,
          "numero": 200,
          "cifras": 3,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 200 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 200 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si al leerlo al revés termina en 0",
                "Mirar si la primera cifra es un número primo",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 200: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 200 es par, ¿qué hay que hacer?",
              "opciones": [
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene en total el número"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 200, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 200?",
              "opciones": [
                "0",
                "9",
                "1",
                "2"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 200.",
              "resultado": "Última cifra de 200: 0"
            },
            {
              "pregunta": "¿La cifra 0 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 0 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 0 es par"
            },
            {
              "pregunta": "Entonces, ¿200 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "200 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 162,
          "numero": 76,
          "cifras": 2,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 76 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 76 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Contar cuántas curvas tiene el número al escribirlo",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 76: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 76 es par, ¿qué hay que hacer?",
              "opciones": [
                "Contar cuántas cifras tiene en total el número",
                "Fijarse en la última cifra",
                "Fijarse solo en la primera cifra de la izquierda",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 1,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 76, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 76?",
              "opciones": [
                "7",
                "8",
                "3",
                "6"
              ],
              "correcta": 3,
              "ayuda": "Mira el dígito situado más a la derecha en 76.",
              "resultado": "Última cifra de 76: 6"
            },
            {
              "pregunta": "¿La cifra 6 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 6 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 6 es par"
            },
            {
              "pregunta": "Entonces, ¿76 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "76 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 163,
          "numero": 59283,
          "cifras": 5,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 59283 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 59283 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Ver si al leerlo al revés termina en 0",
                "Contar cuántas curvas tiene el número al escribirlo",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 59283: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 59283 es par, ¿qué hay que hacer?",
              "opciones": [
                "Contar cuántas cifras tiene en total el número",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 1,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 59283, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 59283?",
              "opciones": [
                "7",
                "3",
                "5",
                "9"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 59283.",
              "resultado": "Última cifra de 59283: 3"
            },
            {
              "pregunta": "¿La cifra 3 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 3 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 3 es impar"
            },
            {
              "pregunta": "Entonces, ¿59283 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "59283 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 164,
          "numero": 6,
          "cifras": 1,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 6 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 6 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Fijarse si el número es par o impar",
                "Multiplicar la primera cifra por la última y restarle 1"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 6: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 6 es par, ¿qué hay que hacer?",
              "opciones": [
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene en total el número",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 1,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Al tener una sola cifra, el número a comprobar es 6"
            },
            {
              "pregunta": "¿El número 6 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 6 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "El número 6 es par"
            },
            {
              "pregunta": "Entonces, ¿6 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "6 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 165,
          "numero": 610,
          "cifras": 3,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 610 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 610 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Contar cuántas curvas tiene el número al escribirlo",
                "Ver si al leerlo al revés termina en 0"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 610: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 610 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene en total el número",
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 610, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 610?",
              "opciones": [
                "8",
                "0",
                "1",
                "9"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 610.",
              "resultado": "Última cifra de 610: 0"
            },
            {
              "pregunta": "¿La cifra 0 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 0 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 0 es par"
            },
            {
              "pregunta": "Entonces, ¿610 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "610 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 166,
          "numero": 3,
          "cifras": 1,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 3 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 3 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Multiplicar la primera cifra por la última y restarle 1",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Fijarse si el número es par o impar",
                "Ver si al leerlo al revés termina en 0"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 3: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 3 es par, ¿qué hay que hacer?",
              "opciones": [
                "Sumar todas sus cifras y ver si da más de 5",
                "Contar cuántas cifras tiene en total el número",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Al tener una sola cifra, el número a comprobar es 3"
            },
            {
              "pregunta": "¿El número 3 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 3 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "El número 3 es impar"
            },
            {
              "pregunta": "Entonces, ¿3 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "3 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 167,
          "numero": 73,
          "cifras": 2,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 73 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 73 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Contar cuántas curvas tiene el número al escribirlo"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 73: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 73 es par, ¿qué hay que hacer?",
              "opciones": [
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Contar cuántas cifras tiene en total el número"
              ],
              "correcta": 1,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 73, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 73?",
              "opciones": [
                "9",
                "6",
                "3",
                "4"
              ],
              "correcta": 2,
              "ayuda": "Mira el dígito situado más a la derecha en 73.",
              "resultado": "Última cifra de 73: 3"
            },
            {
              "pregunta": "¿La cifra 3 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 3 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 3 es impar"
            },
            {
              "pregunta": "Entonces, ¿73 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "73 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 168,
          "numero": 784,
          "cifras": 3,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 784 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 784 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Multiplicar la primera cifra por la última y restarle 1",
                "Fijarse si el número es par o impar",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Contar cuántas curvas tiene el número al escribirlo"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 784: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 784 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene en total el número",
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 784, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 784?",
              "opciones": [
                "9",
                "4",
                "2",
                "5"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 784.",
              "resultado": "Última cifra de 784: 4"
            },
            {
              "pregunta": "¿La cifra 4 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 4 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 4 es par"
            },
            {
              "pregunta": "Entonces, ¿784 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "784 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 169,
          "numero": 65,
          "cifras": 2,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 65 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 65 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas curvas tiene el número al escribirlo",
                "Fijarse si el número es par o impar",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Ver si al leerlo al revés termina en 0"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 65: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 65 es par, ¿qué hay que hacer?",
              "opciones": [
                "Contar cuántas cifras tiene en total el número",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y ver si da más de 5"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 65, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 65?",
              "opciones": [
                "9",
                "8",
                "6",
                "5"
              ],
              "correcta": 3,
              "ayuda": "Mira el dígito situado más a la derecha en 65.",
              "resultado": "Última cifra de 65: 5"
            },
            {
              "pregunta": "¿La cifra 5 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 5 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 5 es impar"
            },
            {
              "pregunta": "Entonces, ¿65 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "65 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 170,
          "numero": 8,
          "cifras": 1,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 8 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 8 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Fijarse si el número es par o impar",
                "Contar cuántas curvas tiene el número al escribirlo",
                "Mirar si la primera cifra es un número primo"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 8: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 8 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras",
                "Contar cuántas cifras tiene en total el número"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Al tener una sola cifra, el número a comprobar es 8"
            },
            {
              "pregunta": "¿El número 8 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 8 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "El número 8 es par"
            },
            {
              "pregunta": "Entonces, ¿8 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "8 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 171,
          "numero": 601,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 601 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 601 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Contar cuántas curvas tiene el número al escribirlo"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 601: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 601 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse solo en la primera cifra de la izquierda",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 601, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 601?",
              "opciones": [
                "7",
                "8",
                "1",
                "2"
              ],
              "correcta": 2,
              "ayuda": "Mira el dígito situado más a la derecha en 601.",
              "resultado": "Última cifra de 601: 1"
            },
            {
              "pregunta": "¿La cifra 1 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 1 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 1 es impar"
            },
            {
              "pregunta": "Entonces, ¿601 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "601 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 172,
          "numero": 479,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 479 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 479 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si al leerlo al revés termina en 0",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 479: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 479 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse solo en la primera cifra de la izquierda",
                "Contar cuántas cifras tiene en total el número",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 479, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 479?",
              "opciones": [
                "5",
                "9",
                "3",
                "1"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 479.",
              "resultado": "Última cifra de 479: 9"
            },
            {
              "pregunta": "¿La cifra 9 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 9 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 9 es impar"
            },
            {
              "pregunta": "Entonces, ¿479 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "479 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 173,
          "numero": 7,
          "cifras": 1,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 7 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 7 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Mirar si la primera cifra es un número primo",
                "Contar cuántas curvas tiene el número al escribirlo"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 7: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 7 es par, ¿qué hay que hacer?",
              "opciones": [
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene en total el número"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Al tener una sola cifra, el número a comprobar es 7"
            },
            {
              "pregunta": "¿El número 7 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 7 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "El número 7 es impar"
            },
            {
              "pregunta": "Entonces, ¿7 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "7 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 174,
          "numero": 3209,
          "cifras": 4,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 3209 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 3209 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Multiplicar la primera cifra por la última y restarle 1",
                "Fijarse si el número es par o impar",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Comprobar si el número tiene exactamente dos cifras iguales"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 3209: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 3209 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5",
                "Contar cuántas cifras tiene en total el número"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 3209, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 3209?",
              "opciones": [
                "8",
                "9",
                "1",
                "4"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 3209.",
              "resultado": "Última cifra de 3209: 9"
            },
            {
              "pregunta": "¿La cifra 9 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 9 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 9 es impar"
            },
            {
              "pregunta": "Entonces, ¿3209 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "3209 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 175,
          "numero": 40,
          "cifras": 2,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 40 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 40 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Mirar si la primera cifra es un número primo"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 40: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 40 es par, ¿qué hay que hacer?",
              "opciones": [
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 1,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 40, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 40?",
              "opciones": [
                "7",
                "0",
                "5",
                "9"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 40.",
              "resultado": "Última cifra de 40: 0"
            },
            {
              "pregunta": "¿La cifra 0 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 0 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 0 es par"
            },
            {
              "pregunta": "Entonces, ¿40 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "40 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 176,
          "numero": 659,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 659 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 659 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas curvas tiene el número al escribirlo",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Mirar si la primera cifra es un número primo",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 659: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 659 es par, ¿qué hay que hacer?",
              "opciones": [
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 1,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 659, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 659?",
              "opciones": [
                "2",
                "9",
                "7",
                "0"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 659.",
              "resultado": "Última cifra de 659: 9"
            },
            {
              "pregunta": "¿La cifra 9 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 9 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 9 es impar"
            },
            {
              "pregunta": "Entonces, ¿659 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "659 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 177,
          "numero": 134,
          "cifras": 3,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 134 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 134 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Multiplicar la primera cifra por la última y restarle 1",
                "Contar cuántas curvas tiene el número al escribirlo",
                "Fijarse si el número es par o impar",
                "Mirar si la primera cifra es un número primo"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 134: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 134 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y ver si da más de 5",
                "Contar cuántas cifras tiene en total el número",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 134, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 134?",
              "opciones": [
                "8",
                "4",
                "9",
                "0"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 134.",
              "resultado": "Última cifra de 134: 4"
            },
            {
              "pregunta": "¿La cifra 4 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 4 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 4 es par"
            },
            {
              "pregunta": "Entonces, ¿134 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "134 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 178,
          "numero": 67,
          "cifras": 2,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 67 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 67 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas curvas tiene el número al escribirlo",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Fijarse si el número es par o impar",
                "Mirar si la primera cifra es un número primo"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 67: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 67 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse solo en la primera cifra de la izquierda",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 67, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 67?",
              "opciones": [
                "2",
                "9",
                "7",
                "8"
              ],
              "correcta": 2,
              "ayuda": "Mira el dígito situado más a la derecha en 67.",
              "resultado": "Última cifra de 67: 7"
            },
            {
              "pregunta": "¿La cifra 7 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 7 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 7 es impar"
            },
            {
              "pregunta": "Entonces, ¿67 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "67 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 179,
          "numero": 353,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 353 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 353 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Fijarse si el número es par o impar",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Mirar si la primera cifra es un número primo"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 353: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 353 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene en total el número",
                "Sumar todas sus cifras y ver si da más de 5"
              ],
              "correcta": 1,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 353, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 353?",
              "opciones": [
                "0",
                "6",
                "3",
                "9"
              ],
              "correcta": 2,
              "ayuda": "Mira el dígito situado más a la derecha en 353.",
              "resultado": "Última cifra de 353: 3"
            },
            {
              "pregunta": "¿La cifra 3 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 3 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 3 es impar"
            },
            {
              "pregunta": "Entonces, ¿353 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "353 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 180,
          "numero": 946,
          "cifras": 3,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 946 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 946 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Mirar si la primera cifra es un número primo",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Ver si al leerlo al revés termina en 0"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 946: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 946 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene en total el número",
                "Tener en cuenta todas las cifras",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 946, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 946?",
              "opciones": [
                "9",
                "8",
                "6",
                "7"
              ],
              "correcta": 2,
              "ayuda": "Mira el dígito situado más a la derecha en 946.",
              "resultado": "Última cifra de 946: 6"
            },
            {
              "pregunta": "¿La cifra 6 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 6 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 6 es par"
            },
            {
              "pregunta": "Entonces, ¿946 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "946 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 181,
          "numero": 66,
          "cifras": 2,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 66 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 66 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si la primera cifra es un número primo",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Fijarse si el número es par o impar",
                "Multiplicar la primera cifra por la última y restarle 1"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 66: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 66 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse solo en la primera cifra de la izquierda",
                "Contar cuántas cifras tiene en total el número",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 66, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 66?",
              "opciones": [
                "4",
                "6",
                "8",
                "3"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 66.",
              "resultado": "Última cifra de 66: 6"
            },
            {
              "pregunta": "¿La cifra 6 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 6 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 6 es par"
            },
            {
              "pregunta": "Entonces, ¿66 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "66 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 182,
          "numero": 962,
          "cifras": 3,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 962 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 962 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Multiplicar la primera cifra por la última y restarle 1",
                "Ver si al leerlo al revés termina en 0",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 962: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 962 es par, ¿qué hay que hacer?",
              "opciones": [
                "Contar cuántas cifras tiene en total el número",
                "Fijarse solo en la primera cifra de la izquierda",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 962, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 962?",
              "opciones": [
                "2",
                "7",
                "0",
                "9"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 962.",
              "resultado": "Última cifra de 962: 2"
            },
            {
              "pregunta": "¿La cifra 2 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 2 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 2 es par"
            },
            {
              "pregunta": "Entonces, ¿962 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "962 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 183,
          "numero": 562,
          "cifras": 3,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 562 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 562 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Mirar si la primera cifra es un número primo",
                "Fijarse si el número es par o impar",
                "Ver si al leerlo al revés termina en 0"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 562: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 562 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Fijarse solo en la primera cifra de la izquierda",
                "Contar cuántas cifras tiene en total el número",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 562, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 562?",
              "opciones": [
                "2",
                "8",
                "9",
                "1"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 562.",
              "resultado": "Última cifra de 562: 2"
            },
            {
              "pregunta": "¿La cifra 2 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 2 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 2 es par"
            },
            {
              "pregunta": "Entonces, ¿562 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "562 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 184,
          "numero": 56,
          "cifras": 2,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 56 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 56 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Mirar si la primera cifra es un número primo",
                "Ver si al leerlo al revés termina en 0",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 56: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 56 es par, ¿qué hay que hacer?",
              "opciones": [
                "Contar cuántas cifras tiene en total el número",
                "Fijarse solo en la primera cifra de la izquierda",
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 56, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 56?",
              "opciones": [
                "3",
                "0",
                "6",
                "5"
              ],
              "correcta": 2,
              "ayuda": "Mira el dígito situado más a la derecha en 56.",
              "resultado": "Última cifra de 56: 6"
            },
            {
              "pregunta": "¿La cifra 6 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 6 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 6 es par"
            },
            {
              "pregunta": "Entonces, ¿56 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "56 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 185,
          "numero": 61,
          "cifras": 2,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 61 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 61 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Mirar si la primera cifra es un número primo"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 61: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 61 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse solo en la primera cifra de la izquierda",
                "Contar cuántas cifras tiene en total el número",
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 61, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 61?",
              "opciones": [
                "4",
                "8",
                "1",
                "7"
              ],
              "correcta": 2,
              "ayuda": "Mira el dígito situado más a la derecha en 61.",
              "resultado": "Última cifra de 61: 1"
            },
            {
              "pregunta": "¿La cifra 1 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 1 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 1 es impar"
            },
            {
              "pregunta": "Entonces, ¿61 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "61 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 186,
          "numero": 303,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 303 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 303 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si la primera cifra es un número primo",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Contar cuántas curvas tiene el número al escribirlo",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 303: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 303 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene en total el número",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 1,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 303, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 303?",
              "opciones": [
                "6",
                "0",
                "9",
                "3"
              ],
              "correcta": 3,
              "ayuda": "Mira el dígito situado más a la derecha en 303.",
              "resultado": "Última cifra de 303: 3"
            },
            {
              "pregunta": "¿La cifra 3 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 3 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 3 es impar"
            },
            {
              "pregunta": "Entonces, ¿303 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "303 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 187,
          "numero": 249,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 249 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 249 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Ver si al leerlo al revés termina en 0",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Comprobar si el número tiene exactamente dos cifras iguales"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 249: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 249 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene en total el número",
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 249, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 249?",
              "opciones": [
                "7",
                "9",
                "1",
                "0"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 249.",
              "resultado": "Última cifra de 249: 9"
            },
            {
              "pregunta": "¿La cifra 9 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 9 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 9 es impar"
            },
            {
              "pregunta": "Entonces, ¿249 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "249 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 188,
          "numero": 397,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 397 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 397 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Ver si al leerlo al revés termina en 0",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Multiplicar la primera cifra por la última y restarle 1"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 397: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 397 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse solo en la primera cifra de la izquierda",
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5"
              ],
              "correcta": 1,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 397, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 397?",
              "opciones": [
                "6",
                "9",
                "7",
                "5"
              ],
              "correcta": 2,
              "ayuda": "Mira el dígito situado más a la derecha en 397.",
              "resultado": "Última cifra de 397: 7"
            },
            {
              "pregunta": "¿La cifra 7 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 7 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 7 es impar"
            },
            {
              "pregunta": "Entonces, ¿397 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "397 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 189,
          "numero": 903,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 903 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 903 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si la primera cifra es un número primo",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 903: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 903 es par, ¿qué hay que hacer?",
              "opciones": [
                "Contar cuántas cifras tiene en total el número",
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 1,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 903, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 903?",
              "opciones": [
                "2",
                "8",
                "6",
                "3"
              ],
              "correcta": 3,
              "ayuda": "Mira el dígito situado más a la derecha en 903.",
              "resultado": "Última cifra de 903: 3"
            },
            {
              "pregunta": "¿La cifra 3 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 3 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 3 es impar"
            },
            {
              "pregunta": "Entonces, ¿903 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "903 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 190,
          "numero": 47,
          "cifras": 2,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 47 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 47 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Contar cuántas curvas tiene el número al escribirlo",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Fijarse si el número es par o impar",
                "Multiplicar la primera cifra por la última y restarle 1"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 47: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 47 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Contar cuántas cifras tiene en total el número",
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 47, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 47?",
              "opciones": [
                "7",
                "1",
                "4",
                "3"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 47.",
              "resultado": "Última cifra de 47: 7"
            },
            {
              "pregunta": "¿La cifra 7 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 7 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 7 es impar"
            },
            {
              "pregunta": "Entonces, ¿47 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "47 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 191,
          "numero": 61032,
          "cifras": 5,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 61032 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 61032 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Ver si al leerlo al revés termina en 0",
                "Fijarse si el número es par o impar",
                "Mirar si la primera cifra es un número primo",
                "Contar cuántas curvas tiene el número al escribirlo"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 61032: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 61032 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Contar cuántas cifras tiene en total el número",
                "Sumar todas sus cifras y ver si da más de 5"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 61032, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 61032?",
              "opciones": [
                "1",
                "2",
                "4",
                "0"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 61032.",
              "resultado": "Última cifra de 61032: 2"
            },
            {
              "pregunta": "¿La cifra 2 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 2 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 2 es par"
            },
            {
              "pregunta": "Entonces, ¿61032 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "61032 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 192,
          "numero": 671,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 671 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 671 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Multiplicar la primera cifra por la última y restarle 1",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Fijarse si el número es par o impar",
                "Comprobar si el número tiene exactamente dos cifras iguales"
              ],
              "correcta": 2,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 671: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 671 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 671, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 671?",
              "opciones": [
                "5",
                "3",
                "2",
                "1"
              ],
              "correcta": 3,
              "ayuda": "Mira el dígito situado más a la derecha en 671.",
              "resultado": "Última cifra de 671: 1"
            },
            {
              "pregunta": "¿La cifra 1 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 1 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 1 es impar"
            },
            {
              "pregunta": "Entonces, ¿671 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "671 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 193,
          "numero": 80,
          "cifras": 2,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 80 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 80 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si la primera cifra es un número primo",
                "Ver si al leerlo al revés termina en 0",
                "Contar cuántas curvas tiene el número al escribirlo",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 80: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 80 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Contar cuántas cifras tiene en total el número",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 80, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 80?",
              "opciones": [
                "6",
                "5",
                "0",
                "8"
              ],
              "correcta": 2,
              "ayuda": "Mira el dígito situado más a la derecha en 80.",
              "resultado": "Última cifra de 80: 0"
            },
            {
              "pregunta": "¿La cifra 0 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 0 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 0 es par"
            },
            {
              "pregunta": "Entonces, ¿80 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "80 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 194,
          "numero": 9942,
          "cifras": 4,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 9942 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 9942 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si la primera cifra es un número primo",
                "Fijarse si el número es par o impar",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Contar cuántas curvas tiene el número al escribirlo"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 9942: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 9942 es par, ¿qué hay que hacer?",
              "opciones": [
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras",
                "Fijarse solo en la primera cifra de la izquierda"
              ],
              "correcta": 1,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 9942, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 9942?",
              "opciones": [
                "2",
                "5",
                "7",
                "6"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 9942.",
              "resultado": "Última cifra de 9942: 2"
            },
            {
              "pregunta": "¿La cifra 2 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 2 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 2 es par"
            },
            {
              "pregunta": "Entonces, ¿9942 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "9942 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 195,
          "numero": 59,
          "cifras": 2,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 59 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 59 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Fijarse si el número es par o impar",
                "Mirar si la primera cifra es un número primo",
                "Contar cuántas curvas tiene el número al escribirlo"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 59: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 59 es par, ¿qué hay que hacer?",
              "opciones": [
                "Contar cuántas cifras tiene en total el número",
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse en la última cifra",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 2,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 59, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 59?",
              "opciones": [
                "6",
                "3",
                "5",
                "9"
              ],
              "correcta": 3,
              "ayuda": "Mira el dígito situado más a la derecha en 59.",
              "resultado": "Última cifra de 59: 9"
            },
            {
              "pregunta": "¿La cifra 9 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 9 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 9 es impar"
            },
            {
              "pregunta": "Entonces, ¿59 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "59 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 196,
          "numero": 568,
          "cifras": 3,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 568 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 568 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Mirar si la primera cifra es un número primo",
                "Fijarse si el número es par o impar",
                "Multiplicar la primera cifra por la última y restarle 1",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10"
              ],
              "correcta": 1,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 568: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 568 es par, ¿qué hay que hacer?",
              "opciones": [
                "Contar cuántas cifras tiene en total el número",
                "Fijarse en la última cifra",
                "Fijarse solo en la primera cifra de la izquierda",
                "Tener en cuenta todas las cifras"
              ],
              "correcta": 1,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 568, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 568?",
              "opciones": [
                "6",
                "8",
                "7",
                "2"
              ],
              "correcta": 1,
              "ayuda": "Mira el dígito situado más a la derecha en 568.",
              "resultado": "Última cifra de 568: 8"
            },
            {
              "pregunta": "¿La cifra 8 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 8 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 8 es par"
            },
            {
              "pregunta": "Entonces, ¿568 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "568 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 197,
          "numero": 563,
          "cifras": 3,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 563 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 563 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10",
                "Contar cuántas curvas tiene el número al escribirlo",
                "Multiplicar la primera cifra por la última y restarle 1"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 563: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 563 es par, ¿qué hay que hacer?",
              "opciones": [
                "Fijarse en la última cifra",
                "Contar cuántas cifras tiene en total el número",
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5"
              ],
              "correcta": 0,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 563, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 563?",
              "opciones": [
                "8",
                "5",
                "3",
                "2"
              ],
              "correcta": 2,
              "ayuda": "Mira el dígito situado más a la derecha en 563.",
              "resultado": "Última cifra de 563: 3"
            },
            {
              "pregunta": "¿La cifra 3 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 3 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 3 es impar"
            },
            {
              "pregunta": "Entonces, ¿563 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "563 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 198,
          "numero": 94708,
          "cifras": 5,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 94708 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 94708 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Mirar si la primera cifra es un número primo",
                "Ver si al leerlo al revés termina en 0",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 94708: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 94708 es par, ¿qué hay que hacer?",
              "opciones": [
                "Contar cuántas cifras tiene en total el número",
                "Tener en cuenta todas las cifras",
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 94708, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 94708?",
              "opciones": [
                "8",
                "2",
                "0",
                "9"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 94708.",
              "resultado": "Última cifra de 94708: 8"
            },
            {
              "pregunta": "¿La cifra 8 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 8 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 8 es par"
            },
            {
              "pregunta": "Entonces, ¿94708 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "94708 sí es múltiplo de 2"
            }
          ]
        },
        {
          "id": 199,
          "numero": 3,
          "cifras": 1,
          "es_par": false,
          "multiplo_de_2": false,
          "enunciado": "Comprueba si 3 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 3 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Ver si al leerlo al revés termina en 0",
                "Mirar si la primera cifra es un número primo",
                "Fijarse si el número es par o impar"
              ],
              "correcta": 3,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 3: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 3 es par, ¿qué hay que hacer?",
              "opciones": [
                "Sumar todas sus cifras y ver si da más de 5",
                "Tener en cuenta todas las cifras",
                "Fijarse solo en la primera cifra de la izquierda",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Al tener una sola cifra, el número a comprobar es 3"
            },
            {
              "pregunta": "¿El número 3 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 1,
              "ayuda": "Busca si 3 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "El número 3 es impar"
            },
            {
              "pregunta": "Entonces, ¿3 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "3 no es múltiplo de 2"
            }
          ]
        },
        {
          "id": 200,
          "numero": 55484,
          "cifras": 5,
          "es_par": true,
          "multiplo_de_2": true,
          "enunciado": "Comprueba si 55484 es múltiplo de 2",
          "pasos": [
            {
              "pregunta": "Para saber si 55484 es múltiplo de 2, ¿qué criterio debes aplicar?",
              "opciones": [
                "Fijarse si el número es par o impar",
                "Comprobar si el número tiene exactamente dos cifras iguales",
                "Contar cuántas curvas tiene el número al escribirlo",
                "Sumar todas sus cifras y ver si el resultado es mayor que 10"
              ],
              "correcta": 0,
              "ayuda": "Descarta las reglas inventadas; para comprobar si un número es múltiplo de 2 debes fijarte en si es par o impar.",
              "resultado": "Criterio elegido para 55484: comprobar si es par o impar"
            },
            {
              "pregunta": "Para identificar si 55484 es par, ¿qué hay que hacer?",
              "opciones": [
                "Tener en cuenta todas las cifras",
                "Contar cuántas cifras tiene en total el número",
                "Sumar todas sus cifras y ver si da más de 5",
                "Fijarse en la última cifra"
              ],
              "correcta": 3,
              "ayuda": "Solo importa la última cifra (la de las unidades); no hace falta tener en cuenta todas las cifras.",
              "resultado": "Para 55484, nos fijamos en su última cifra"
            },
            {
              "pregunta": "¿Cuál es la última cifra de 55484?",
              "opciones": [
                "4",
                "0",
                "2",
                "8"
              ],
              "correcta": 0,
              "ayuda": "Mira el dígito situado más a la derecha en 55484.",
              "resultado": "Última cifra de 55484: 4"
            },
            {
              "pregunta": "¿La cifra 4 es un número par?",
              "opciones": [
                "Sí, es par",
                "No, es impar"
              ],
              "correcta": 0,
              "ayuda": "Busca si 4 aparece en la tabla del 2 (0, 2, 4, 6, 8...).",
              "resultado": "La cifra 4 es par"
            },
            {
              "pregunta": "Entonces, ¿55484 es múltiplo de 2?",
              "opciones": [
                "Sí, es múltiplo de 2",
                "No, no es múltiplo de 2"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: si es par, sí es múltiplo de 2; si es impar, no es múltiplo de 2.",
              "resultado": "55484 sí es múltiplo de 2"
            }
          ]
        }
      ]
    }
  ]
};
