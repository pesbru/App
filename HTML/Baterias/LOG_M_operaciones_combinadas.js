// Batería de ejercicios de Operaciones Combinadas (PEP8)
// Algoritmo estricto de 2 pasos por operación: (1) Selección + (2) Cálculo
window.DATOS_BATERIAS = {
  "baterias": [
    {
      "id": "Secuencia_01",
      "titulo": "PEP8-Operaciones combinadas",
      "ejercicios": [
        {
          "id": 1,
          "enunciado": "Calcula 27 + 3 x 2",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La suma: 27 + 3",
                "De izquierda a derecha siempre",
                "La multiplicación: 3 x 2",
                "La resta: 2 - 27"
              ],
              "correcta": 2,
              "ayuda": "Recuerda la jerarquía: primero paréntesis, luego multiplicaciones y divisiones, y al final sumas y restas. Debes empezar por 3 x 2.",
              "resultado": "Cálculo parcial: 3 x 2 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 3 x 2?",
              "opciones": [
                "6",
                "4",
                "9",
                "16"
              ],
              "correcta": 0,
              "ayuda": "Calcula con cuidado 3 x 2.",
              "resultado": "27 + 6"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La suma: 6 + 3",
                "No se puede seguir",
                "Multiplicar por 2",
                "La suma: 27 + 6"
              ],
              "correcta": 3,
              "ayuda": "Solo queda una operación por realizar: 27 + 6.",
              "resultado": "Cálculo parcial: 27 + 6 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 27 + 6?",
              "opciones": [
                "43",
                "33",
                "34",
                "32"
              ],
              "correcta": 1,
              "ayuda": "Realiza la operación final: 27 + 6.",
              "resultado": "27 + 3 x 2 = 33"
            }
          ]
        },
        {
          "id": 2,
          "enunciado": "Calcula (11 + 4) : 3 + 11",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La suma: 3 + 11",
                "La división: 4 : 3",
                "Cualquiera en cualquier orden",
                "El paréntesis: (11 + 4)"
              ],
              "correcta": 3,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre multiplicaciones, divisiones, sumas y restas.",
              "resultado": "Cálculo parcial: (11 + 4) ="
            },
            {
              "pregunta": "¿Cuál es el resultado de (11 + 4)?",
              "opciones": [
                "16",
                "15",
                "44",
                "7"
              ],
              "correcta": 1,
              "ayuda": "Resuelve la operación del interior del paréntesis: 11 + 4.",
              "resultado": "15 : 3 + 11"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No se puede seguir",
                "La suma: 3 + 11",
                "La división: 15 : 3",
                "La resta: 15 - 11"
              ],
              "correcta": 2,
              "ayuda": "Recuerda: primero paréntesis, luego multiplicaciones y divisiones, y después sumas y restas. ",
              "resultado": "Cálculo parcial: 15 : 3 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 15 : 3?",
              "opciones": [
                "4",
                "5",
                "6",
                "12"
              ],
              "correcta": 1,
              "ayuda": "Calcula paso a paso 15 : 3.",
              "resultado": "5 + 11"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La suma: 5 + 11",
                "La suma: 5 + 3",
                "La multiplicación: 5 x 11",
                "El ejercicio ya ha terminado"
              ],
              "correcta": 0,
              "ayuda": "Ya solo queda una operación por hacer: 5 + 11.",
              "resultado": "Cálculo parcial: 5 + 11 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 5 + 11?",
              "opciones": [
                "6",
                "16",
                "17",
                "55"
              ],
              "correcta": 1,
              "ayuda": "Realiza la operación final: 5 + 11.",
              "resultado": "(11 + 4) : 3 + 11 = 16"
            }
          ]
        },
        {
          "id": 3,
          "enunciado": "Calcula 8 : 4 x 3",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La suma: 8 + 3",
                "Cualquiera en cualquier orden",
                "La multiplicación: 4 x 3",
                "La división: 8 : 4"
              ],
              "correcta": 3,
              "ayuda": "Cuando solo hay multiplicaciones y divisiones sin paréntesis, se resuelven siempre de izquierda a derecha.",
              "resultado": "Cálculo parcial: 8 : 4 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 8 : 4?",
              "opciones": [
                "32",
                "3",
                "2",
                "1"
              ],
              "correcta": 2,
              "ayuda": "Divide 8 entre 4.",
              "resultado": "2 x 3"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La multiplicación: 2 x 3",
                "La multiplicación: 8 x 3",
                "No se puede seguir",
                "La división: 2 : 3"
              ],
              "correcta": 0,
              "ayuda": "Solo queda resolver 2 x 3.",
              "resultado": "Cálculo parcial: 2 x 3 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 2 x 3?",
              "opciones": [
                "8",
                "6",
                "5",
                "16"
              ],
              "correcta": 1,
              "ayuda": "Multiplica 2 x 3.",
              "resultado": "8 : 4 x 3 = 6"
            }
          ]
        },
        {
          "id": 4,
          "enunciado": "Calcula 52 - (5 + 4) x 3",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La resta: 52 - 5",
                "Cualquiera en cualquier orden",
                "El paréntesis: (5 + 4)",
                "La multiplicación: 4 x 3"
              ],
              "correcta": 2,
              "ayuda": "Los paréntesis siempre se resuelven en primer lugar, antes que restas o multiplicaciones.",
              "resultado": "Cálculo parcial: (5 + 4) ="
            },
            {
              "pregunta": "¿Cuál es el resultado de (5 + 4)?",
              "opciones": [
                "8",
                "19",
                "9",
                "20"
              ],
              "correcta": 2,
              "ayuda": "Suma 5 + 4.",
              "resultado": "52 - 9 x 3"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La multiplicación: 9 x 3",
                "No se puede seguir",
                "La resta: 9 - 52",
                "La resta: 52 - 9"
              ],
              "correcta": 0,
              "ayuda": "Primero paréntesis, luego multiplicaciones y divisiones, y al final sumas y restas.",
              "resultado": "Cálculo parcial: 9 x 3 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 9 x 3?",
              "opciones": [
                "36",
                "27",
                "12",
                "37"
              ],
              "correcta": 1,
              "ayuda": "Multiplica 9 x 3.",
              "resultado": "52 - 27"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La resta: 52 - 27",
                "La resta: 27 - 52",
                "La suma: 52 + 27",
                "No se puede seguir"
              ],
              "correcta": 0,
              "ayuda": "Solo queda una resta: 52 - 27. Recuerda que a 27 no le puedes restar 52 porque es mayor.",
              "resultado": "Cálculo parcial: 52 - 27 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 52 - 27?",
              "opciones": [
                "26",
                "35",
                "25",
                "27"
              ],
              "correcta": 2,
              "ayuda": "Resta 52 - 27.",
              "resultado": "52 - (5 + 4) x 3 = 25"
            }
          ]
        },
        {
          "id": 5,
          "enunciado": "Calcula 29 + 4 x 4",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La suma: 29 + 4",
                "La multiplicación: 4 x 4",
                "La resta: 4 - 29",
                "De izquierda a derecha siempre"
              ],
              "correcta": 1,
              "ayuda": "Recuerda la jerarquía: primero paréntesis, luego multiplicaciones y divisiones, y al final sumas y restas. Debes empezar por 4 x 4.",
              "resultado": "Cálculo parcial: 4 x 4 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 4 x 4?",
              "opciones": [
                "8",
                "6",
                "16",
                "12"
              ],
              "correcta": 2,
              "ayuda": "Calcula con cuidado 4 x 4.",
              "resultado": "29 + 16"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "Multiplicar por 4",
                "La suma: 16 + 4",
                "No se puede seguir",
                "La suma: 29 + 16"
              ],
              "correcta": 3,
              "ayuda": "Solo queda una operación por realizar: 29 + 16.",
              "resultado": "Cálculo parcial: 29 + 16 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 29 + 16?",
              "opciones": [
                "13",
                "464",
                "45",
                "55"
              ],
              "correcta": 2,
              "ayuda": "Realiza la operación final: 29 + 16.",
              "resultado": "29 + 4 x 4 = 45"
            }
          ]
        },
        {
          "id": 6,
          "enunciado": "Calcula (7 + 6) x 6 - 25",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "Cualquiera en cualquier orden",
                "La multiplicación: 6 x 6",
                "La resta: 6 - 25",
                "El paréntesis: (7 + 6)"
              ],
              "correcta": 3,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre multiplicaciones, divisiones, sumas y restas.",
              "resultado": "Cálculo parcial: (7 + 6) ="
            },
            {
              "pregunta": "¿Cuál es el resultado de (7 + 6)?",
              "opciones": [
                "13",
                "12",
                "1",
                "14"
              ],
              "correcta": 0,
              "ayuda": "Resuelve la operación del interior del paréntesis: 7 + 6.",
              "resultado": "13 x 6 - 25"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La resta: 13 - 25",
                "La multiplicación: 13 x 6",
                "La resta: 6 - 25",
                "No se puede seguir"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: primero paréntesis, luego multiplicaciones y divisiones, y después sumas y restas. Además, ¿puedes restar a 6 un número más grande (25)? No.",
              "resultado": "Cálculo parcial: 13 x 6 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 13 x 6?",
              "opciones": [
                "91",
                "72",
                "78",
                "88"
              ],
              "correcta": 2,
              "ayuda": "Calcula paso a paso 13 x 6.",
              "resultado": "78 - 25"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La multiplicación: 78 x 25",
                "La resta: 25 - 78",
                "El ejercicio ya ha terminado",
                "La resta: 78 - 25"
              ],
              "correcta": 3,
              "ayuda": "Ya solo queda una operación por hacer: 78 - 25.",
              "resultado": "Cálculo parcial: 78 - 25 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 78 - 25?",
              "opciones": [
                "54",
                "63",
                "53",
                "55"
              ],
              "correcta": 2,
              "ayuda": "Realiza la operación final: 78 - 25.",
              "resultado": "(7 + 6) x 6 - 25 = 53"
            }
          ]
        },
        {
          "id": 7,
          "enunciado": "Calcula 18 : 3 x 3",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La división: 18 : 3",
                "La suma: 18 + 3",
                "La multiplicación: 3 x 3",
                "Cualquiera en cualquier orden"
              ],
              "correcta": 0,
              "ayuda": "Cuando solo hay multiplicaciones y divisiones sin paréntesis, se resuelven siempre de izquierda a derecha.",
              "resultado": "Cálculo parcial: 18 : 3 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 18 : 3?",
              "opciones": [
                "5",
                "6",
                "7",
                "8"
              ],
              "correcta": 1,
              "ayuda": "Divide 18 entre 3.",
              "resultado": "6 x 3"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La división: 6 : 3",
                "La multiplicación: 18 x 3",
                "No se puede seguir",
                "La multiplicación: 6 x 3"
              ],
              "correcta": 3,
              "ayuda": "Solo queda resolver 6 x 3.",
              "resultado": "Cálculo parcial: 6 x 3 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 6 x 3?",
              "opciones": [
                "15",
                "8",
                "18",
                "24"
              ],
              "correcta": 2,
              "ayuda": "Multiplica 6 x 3.",
              "resultado": "18 : 3 x 3 = 18"
            }
          ]
        },
        {
          "id": 8,
          "enunciado": "Calcula 32 - (2 + 4) x 2",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "El paréntesis: (2 + 4)",
                "La multiplicación: 4 x 2",
                "Cualquiera en cualquier orden",
                "La resta: 32 - 2"
              ],
              "correcta": 0,
              "ayuda": "Los paréntesis siempre se resuelven en primer lugar, antes que restas o multiplicaciones.",
              "resultado": "Cálculo parcial: (2 + 4) ="
            },
            {
              "pregunta": "¿Cuál es el resultado de (2 + 4)?",
              "opciones": [
                "2",
                "7",
                "6",
                "8"
              ],
              "correcta": 2,
              "ayuda": "Suma 2 + 4.",
              "resultado": "32 - 6 x 2"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No se puede seguir",
                "La resta: 6 - 32",
                "La multiplicación: 6 x 2",
                "La resta: 32 - 6"
              ],
              "correcta": 2,
              "ayuda": "Primero paréntesis, luego multiplicaciones y divisiones, y al final sumas y restas.",
              "resultado": "Cálculo parcial: 6 x 2 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 6 x 2?",
              "opciones": [
                "22",
                "2",
                "8",
                "12"
              ],
              "correcta": 3,
              "ayuda": "Multiplica 6 x 2.",
              "resultado": "32 - 12"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La suma: 32 + 12",
                "La resta: 12 - 32",
                "No se puede seguir",
                "La resta: 32 - 12"
              ],
              "correcta": 3,
              "ayuda": "Solo queda una resta: 32 - 12. Recuerda que a 12 no le puedes restar 32 porque es mayor.",
              "resultado": "Cálculo parcial: 32 - 12 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 32 - 12?",
              "opciones": [
                "19",
                "20",
                "22",
                "30"
              ],
              "correcta": 1,
              "ayuda": "Resta 32 - 12.",
              "resultado": "32 - (2 + 4) x 2 = 20"
            }
          ]
        },
        {
          "id": 9,
          "enunciado": "Calcula 9 + 32 : 4",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "De izquierda a derecha siempre",
                "La división: 32 : 4",
                "La suma: 9 + 32",
                "La resta: 4 - 9"
              ],
              "correcta": 1,
              "ayuda": "Recuerda la jerarquía: primero paréntesis, luego multiplicaciones y divisiones, y al final sumas y restas. Debes empezar por 32 : 4.",
              "resultado": "Cálculo parcial: 32 : 4 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 32 : 4?",
              "opciones": [
                "28",
                "8",
                "9",
                "7"
              ],
              "correcta": 1,
              "ayuda": "Calcula con cuidado 32 : 4. Busca qué número multiplicado por 4 da 32.",
              "resultado": "9 + 8"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La suma: 8 + 32",
                "No se puede seguir",
                "Multiplicar por 4",
                "La suma: 9 + 8"
              ],
              "correcta": 3,
              "ayuda": "Solo queda una operación por realizar: 9 + 8.",
              "resultado": "Cálculo parcial: 9 + 8 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 9 + 8?",
              "opciones": [
                "1",
                "72",
                "16",
                "17"
              ],
              "correcta": 3,
              "ayuda": "Realiza la operación final: 9 + 8.",
              "resultado": "9 + 32 : 4 = 17"
            }
          ]
        },
        {
          "id": 10,
          "enunciado": "Calcula (7 - 5) x 5 + 12",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "El paréntesis: (7 - 5)",
                "La suma: 5 + 12",
                "La multiplicación: 5 x 5",
                "Cualquiera en cualquier orden"
              ],
              "correcta": 0,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre multiplicaciones, divisiones, sumas y restas.",
              "resultado": "Cálculo parcial: (7 - 5) ="
            },
            {
              "pregunta": "¿Cuál es el resultado de (7 - 5)?",
              "opciones": [
                "12",
                "2",
                "3",
                "1"
              ],
              "correcta": 1,
              "ayuda": "Resuelve la operación del interior del paréntesis: 7 - 5.",
              "resultado": "2 x 5 + 12"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La resta: 2 - 12",
                "La suma: 5 + 12",
                "No se puede seguir",
                "La multiplicación: 2 x 5"
              ],
              "correcta": 3,
              "ayuda": "Recuerda: primero paréntesis, luego multiplicaciones y divisiones, y después sumas y restas. ",
              "resultado": "Cálculo parcial: 2 x 5 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 2 x 5?",
              "opciones": [
                "10",
                "7",
                "12",
                "5"
              ],
              "correcta": 0,
              "ayuda": "Calcula paso a paso 2 x 5.",
              "resultado": "10 + 12"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La multiplicación: 10 x 12",
                "El ejercicio ya ha terminado",
                "La suma: 10 + 12",
                "La suma: 10 + 5"
              ],
              "correcta": 2,
              "ayuda": "Ya solo queda una operación por hacer: 10 + 12.",
              "resultado": "Cálculo parcial: 10 + 12 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 10 + 12?",
              "opciones": [
                "21",
                "22",
                "32",
                "120"
              ],
              "correcta": 1,
              "ayuda": "Realiza la operación final: 10 + 12.",
              "resultado": "(7 - 5) x 5 + 12 = 22"
            }
          ]
        },
        {
          "id": 11,
          "enunciado": "Calcula 35 : 5 x 6",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La suma: 35 + 6",
                "La división: 35 : 5",
                "La multiplicación: 5 x 6",
                "Cualquiera en cualquier orden"
              ],
              "correcta": 1,
              "ayuda": "Cuando solo hay multiplicaciones y divisiones sin paréntesis, se resuelven siempre de izquierda a derecha.",
              "resultado": "Cálculo parcial: 35 : 5 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 35 : 5?",
              "opciones": [
                "6",
                "7",
                "175",
                "30"
              ],
              "correcta": 1,
              "ayuda": "Divide 35 entre 5.",
              "resultado": "7 x 6"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No se puede seguir",
                "La multiplicación: 7 x 6",
                "La división: 7 : 6",
                "La multiplicación: 35 x 6"
              ],
              "correcta": 1,
              "ayuda": "Solo queda resolver 7 x 6.",
              "resultado": "Cálculo parcial: 7 x 6 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 7 x 6?",
              "opciones": [
                "52",
                "42",
                "13",
                "36"
              ],
              "correcta": 1,
              "ayuda": "Multiplica 7 x 6.",
              "resultado": "35 : 5 x 6 = 42"
            }
          ]
        },
        {
          "id": 12,
          "enunciado": "Calcula 45 - (6 + 4) x 3",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La multiplicación: 4 x 3",
                "La resta: 45 - 6",
                "Cualquiera en cualquier orden",
                "El paréntesis: (6 + 4)"
              ],
              "correcta": 3,
              "ayuda": "Los paréntesis siempre se resuelven en primer lugar, antes que restas o multiplicaciones.",
              "resultado": "Cálculo parcial: (6 + 4) ="
            },
            {
              "pregunta": "¿Cuál es el resultado de (6 + 4)?",
              "opciones": [
                "10",
                "24",
                "20",
                "2"
              ],
              "correcta": 0,
              "ayuda": "Suma 6 + 4.",
              "resultado": "45 - 10 x 3"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La resta: 10 - 45",
                "La resta: 45 - 10",
                "No se puede seguir",
                "La multiplicación: 10 x 3"
              ],
              "correcta": 3,
              "ayuda": "Primero paréntesis, luego multiplicaciones y divisiones, y al final sumas y restas.",
              "resultado": "Cálculo parcial: 10 x 3 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 10 x 3?",
              "opciones": [
                "30",
                "27",
                "20",
                "13"
              ],
              "correcta": 0,
              "ayuda": "Multiplica 10 x 3.",
              "resultado": "45 - 30"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No se puede seguir",
                "La resta: 30 - 45",
                "La resta: 45 - 30",
                "La suma: 45 + 30"
              ],
              "correcta": 2,
              "ayuda": "Solo queda una resta: 45 - 30. Recuerda que a 30 no le puedes restar 45 porque es mayor.",
              "resultado": "Cálculo parcial: 45 - 30 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 45 - 30?",
              "opciones": [
                "15",
                "75",
                "14",
                "16"
              ],
              "correcta": 0,
              "ayuda": "Resta 45 - 30.",
              "resultado": "45 - (6 + 4) x 3 = 15"
            }
          ]
        },
        {
          "id": 13,
          "enunciado": "Calcula 4 + 6 x 2",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "De izquierda a derecha siempre",
                "La suma: 4 + 6",
                "La multiplicación: 6 x 2",
                "La resta: 2 - 4"
              ],
              "correcta": 2,
              "ayuda": "Recuerda la jerarquía: primero paréntesis, luego multiplicaciones y divisiones, y al final sumas y restas. Debes empezar por 6 x 2.",
              "resultado": "Cálculo parcial: 6 x 2 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 6 x 2?",
              "opciones": [
                "22",
                "10",
                "12",
                "2"
              ],
              "correcta": 2,
              "ayuda": "Calcula con cuidado 6 x 2.",
              "resultado": "4 + 12"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "Multiplicar por 2",
                "La suma: 4 + 12",
                "No se puede seguir",
                "La suma: 12 + 6"
              ],
              "correcta": 1,
              "ayuda": "Solo queda una operación por realizar: 4 + 12.",
              "resultado": "Cálculo parcial: 4 + 12 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 4 + 12?",
              "opciones": [
                "16",
                "17",
                "8",
                "26"
              ],
              "correcta": 0,
              "ayuda": "Realiza la operación final: 4 + 12.",
              "resultado": "4 + 6 x 2 = 16"
            }
          ]
        },
        {
          "id": 14,
          "enunciado": "Calcula (3 + 5) : 2 + 10",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "Cualquiera en cualquier orden",
                "La suma: 2 + 10",
                "La división: 5 : 2",
                "El paréntesis: (3 + 5)"
              ],
              "correcta": 3,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre multiplicaciones, divisiones, sumas y restas.",
              "resultado": "Cálculo parcial: (3 + 5) ="
            },
            {
              "pregunta": "¿Cuál es el resultado de (3 + 5)?",
              "opciones": [
                "2",
                "15",
                "8",
                "9"
              ],
              "correcta": 2,
              "ayuda": "Resuelve la operación del interior del paréntesis: 3 + 5.",
              "resultado": "8 : 2 + 10"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La división: 8 : 2",
                "La resta: 8 - 10",
                "No se puede seguir",
                "La suma: 2 + 10"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: primero paréntesis, luego multiplicaciones y divisiones, y después sumas y restas. ",
              "resultado": "Cálculo parcial: 8 : 2 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 8 : 2?",
              "opciones": [
                "16",
                "4",
                "3",
                "5"
              ],
              "correcta": 1,
              "ayuda": "Calcula paso a paso 8 : 2.",
              "resultado": "4 + 10"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "El ejercicio ya ha terminado",
                "La suma: 4 + 2",
                "La suma: 4 + 10",
                "La multiplicación: 4 x 10"
              ],
              "correcta": 2,
              "ayuda": "Ya solo queda una operación por hacer: 4 + 10.",
              "resultado": "Cálculo parcial: 4 + 10 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 4 + 10?",
              "opciones": [
                "13",
                "14",
                "6",
                "15"
              ],
              "correcta": 1,
              "ayuda": "Realiza la operación final: 4 + 10.",
              "resultado": "(3 + 5) : 2 + 10 = 14"
            }
          ]
        },
        {
          "id": 15,
          "enunciado": "Calcula 14 : 2 x 3",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La división: 14 : 2",
                "Cualquiera en cualquier orden",
                "La multiplicación: 2 x 3",
                "La suma: 14 + 3"
              ],
              "correcta": 0,
              "ayuda": "Cuando solo hay multiplicaciones y divisiones sin paréntesis, se resuelven siempre de izquierda a derecha.",
              "resultado": "Cálculo parcial: 14 : 2 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 14 : 2?",
              "opciones": [
                "12",
                "7",
                "28",
                "8"
              ],
              "correcta": 1,
              "ayuda": "Divide 14 entre 2.",
              "resultado": "7 x 3"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La multiplicación: 14 x 3",
                "La división: 7 : 3",
                "La multiplicación: 7 x 3",
                "No se puede seguir"
              ],
              "correcta": 2,
              "ayuda": "Solo queda resolver 7 x 3.",
              "resultado": "Cálculo parcial: 7 x 3 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 7 x 3?",
              "opciones": [
                "28",
                "11",
                "21",
                "18"
              ],
              "correcta": 2,
              "ayuda": "Multiplica 7 x 3.",
              "resultado": "14 : 2 x 3 = 21"
            }
          ]
        },
        {
          "id": 16,
          "enunciado": "Calcula 38 - (5 + 6) x 2",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La multiplicación: 6 x 2",
                "El paréntesis: (5 + 6)",
                "Cualquiera en cualquier orden",
                "La resta: 38 - 5"
              ],
              "correcta": 1,
              "ayuda": "Los paréntesis siempre se resuelven en primer lugar, antes que restas o multiplicaciones.",
              "resultado": "Cálculo parcial: (5 + 6) ="
            },
            {
              "pregunta": "¿Cuál es el resultado de (5 + 6)?",
              "opciones": [
                "11",
                "10",
                "30",
                "12"
              ],
              "correcta": 0,
              "ayuda": "Suma 5 + 6.",
              "resultado": "38 - 11 x 2"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La multiplicación: 11 x 2",
                "La resta: 38 - 11",
                "No se puede seguir",
                "La resta: 11 - 38"
              ],
              "correcta": 0,
              "ayuda": "Primero paréntesis, luego multiplicaciones y divisiones, y al final sumas y restas.",
              "resultado": "Cálculo parcial: 11 x 2 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 11 x 2?",
              "opciones": [
                "20",
                "13",
                "33",
                "22"
              ],
              "correcta": 3,
              "ayuda": "Multiplica 11 x 2.",
              "resultado": "38 - 22"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La resta: 22 - 38",
                "La resta: 38 - 22",
                "No se puede seguir",
                "La suma: 38 + 22"
              ],
              "correcta": 1,
              "ayuda": "Solo queda una resta: 38 - 22. Recuerda que a 22 no le puedes restar 38 porque es mayor.",
              "resultado": "Cálculo parcial: 38 - 22 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 38 - 22?",
              "opciones": [
                "15",
                "16",
                "18",
                "60"
              ],
              "correcta": 1,
              "ayuda": "Resta 38 - 22.",
              "resultado": "38 - (5 + 6) x 2 = 16"
            }
          ]
        },
        {
          "id": 17,
          "enunciado": "Calcula 13 + 8 x 2",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "De izquierda a derecha siempre",
                "La suma: 13 + 8",
                "La multiplicación: 8 x 2",
                "La resta: 2 - 13"
              ],
              "correcta": 2,
              "ayuda": "Recuerda la jerarquía: primero paréntesis, luego multiplicaciones y divisiones, y al final sumas y restas. Debes empezar por 8 x 2.",
              "resultado": "Cálculo parcial: 8 x 2 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 8 x 2?",
              "opciones": [
                "24",
                "6",
                "10",
                "16"
              ],
              "correcta": 3,
              "ayuda": "Calcula con cuidado 8 x 2.",
              "resultado": "13 + 16"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La suma: 16 + 8",
                "La suma: 13 + 16",
                "No se puede seguir",
                "Multiplicar por 2"
              ],
              "correcta": 1,
              "ayuda": "Solo queda una operación por realizar: 13 + 16.",
              "resultado": "Cálculo parcial: 13 + 16 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 13 + 16?",
              "opciones": [
                "28",
                "39",
                "29",
                "30"
              ],
              "correcta": 2,
              "ayuda": "Realiza la operación final: 13 + 16.",
              "resultado": "13 + 8 x 2 = 29"
            }
          ]
        },
        {
          "id": 18,
          "enunciado": "Calcula (3 + 5) x 3 - 3",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La resta: 3 - 3",
                "La multiplicación: 5 x 3",
                "Cualquiera en cualquier orden",
                "El paréntesis: (3 + 5)"
              ],
              "correcta": 3,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre multiplicaciones, divisiones, sumas y restas.",
              "resultado": "Cálculo parcial: (3 + 5) ="
            },
            {
              "pregunta": "¿Cuál es el resultado de (3 + 5)?",
              "opciones": [
                "15",
                "8",
                "7",
                "9"
              ],
              "correcta": 1,
              "ayuda": "Resuelve la operación del interior del paréntesis: 3 + 5.",
              "resultado": "8 x 3 - 3"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No se puede seguir",
                "La multiplicación: 8 x 3",
                "La resta: 3 - 3",
                "La resta: 8 - 3"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: primero paréntesis, luego multiplicaciones y divisiones, y después sumas y restas. ",
              "resultado": "Cálculo parcial: 8 x 3 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 8 x 3?",
              "opciones": [
                "14",
                "24",
                "11",
                "21"
              ],
              "correcta": 1,
              "ayuda": "Calcula paso a paso 8 x 3.",
              "resultado": "24 - 3"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La resta: 3 - 24",
                "La multiplicación: 24 x 3",
                "El ejercicio ya ha terminado",
                "La resta: 24 - 3"
              ],
              "correcta": 3,
              "ayuda": "Ya solo queda una operación por hacer: 24 - 3.",
              "resultado": "Cálculo parcial: 24 - 3 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 24 - 3?",
              "opciones": [
                "23",
                "21",
                "22",
                "31"
              ],
              "correcta": 1,
              "ayuda": "Realiza la operación final: 24 - 3.",
              "resultado": "(3 + 5) x 3 - 3 = 21"
            }
          ]
        },
        {
          "id": 19,
          "enunciado": "Calcula 30 : 6 x 3",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La división: 30 : 6",
                "Cualquiera en cualquier orden",
                "La multiplicación: 6 x 3",
                "La suma: 30 + 3"
              ],
              "correcta": 0,
              "ayuda": "Cuando solo hay multiplicaciones y divisiones sin paréntesis, se resuelven siempre de izquierda a derecha.",
              "resultado": "Cálculo parcial: 30 : 6 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 30 : 6?",
              "opciones": [
                "4",
                "180",
                "5",
                "24"
              ],
              "correcta": 2,
              "ayuda": "Divide 30 entre 6.",
              "resultado": "5 x 3"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La multiplicación: 30 x 3",
                "La división: 5 : 3",
                "No se puede seguir",
                "La multiplicación: 5 x 3"
              ],
              "correcta": 3,
              "ayuda": "Solo queda resolver 5 x 3.",
              "resultado": "Cálculo parcial: 5 x 3 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 5 x 3?",
              "opciones": [
                "20",
                "25",
                "15",
                "5"
              ],
              "correcta": 2,
              "ayuda": "Multiplica 5 x 3.",
              "resultado": "30 : 6 x 3 = 15"
            }
          ]
        },
        {
          "id": 20,
          "enunciado": "Calcula 34 - (3 + 5) x 3",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "Cualquiera en cualquier orden",
                "La multiplicación: 5 x 3",
                "La resta: 34 - 3",
                "El paréntesis: (3 + 5)"
              ],
              "correcta": 3,
              "ayuda": "Los paréntesis siempre se resuelven en primer lugar, antes que restas o multiplicaciones.",
              "resultado": "Cálculo parcial: (3 + 5) ="
            },
            {
              "pregunta": "¿Cuál es el resultado de (3 + 5)?",
              "opciones": [
                "18",
                "7",
                "8",
                "2"
              ],
              "correcta": 2,
              "ayuda": "Suma 3 + 5.",
              "resultado": "34 - 8 x 3"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No se puede seguir",
                "La resta: 34 - 8",
                "La resta: 8 - 34",
                "La multiplicación: 8 x 3"
              ],
              "correcta": 3,
              "ayuda": "Primero paréntesis, luego multiplicaciones y divisiones, y al final sumas y restas.",
              "resultado": "Cálculo parcial: 8 x 3 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 8 x 3?",
              "opciones": [
                "34",
                "21",
                "11",
                "24"
              ],
              "correcta": 3,
              "ayuda": "Multiplica 8 x 3.",
              "resultado": "34 - 24"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La suma: 34 + 24",
                "La resta: 24 - 34",
                "La resta: 34 - 24",
                "No se puede seguir"
              ],
              "correcta": 2,
              "ayuda": "Solo queda una resta: 34 - 24. Recuerda que a 24 no le puedes restar 34 porque es mayor.",
              "resultado": "Cálculo parcial: 34 - 24 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 34 - 24?",
              "opciones": [
                "12",
                "11",
                "10",
                "9"
              ],
              "correcta": 2,
              "ayuda": "Resta 34 - 24.",
              "resultado": "34 - (3 + 5) x 3 = 10"
            }
          ]
        },
        {
          "id": 21,
          "enunciado": "Calcula 8 + 36 : 4",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La resta: 4 - 8",
                "De izquierda a derecha siempre",
                "La suma: 8 + 36",
                "La división: 36 : 4"
              ],
              "correcta": 3,
              "ayuda": "Recuerda la jerarquía: primero paréntesis, luego multiplicaciones y divisiones, y al final sumas y restas. Debes empezar por 36 : 4.",
              "resultado": "Cálculo parcial: 36 : 4 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 36 : 4?",
              "opciones": [
                "144",
                "9",
                "10",
                "8"
              ],
              "correcta": 1,
              "ayuda": "Calcula con cuidado 36 : 4. Busca qué número multiplicado por 4 da 36.",
              "resultado": "8 + 9"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No se puede seguir",
                "La suma: 8 + 9",
                "La suma: 9 + 36",
                "Multiplicar por 4"
              ],
              "correcta": 1,
              "ayuda": "Solo queda una operación por realizar: 8 + 9.",
              "resultado": "Cálculo parcial: 8 + 9 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 8 + 9?",
              "opciones": [
                "1",
                "17",
                "27",
                "72"
              ],
              "correcta": 1,
              "ayuda": "Realiza la operación final: 8 + 9.",
              "resultado": "8 + 36 : 4 = 17"
            }
          ]
        },
        {
          "id": 22,
          "enunciado": "Calcula (7 - 2) x 2 + 21",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La suma: 2 + 21",
                "Cualquiera en cualquier orden",
                "La multiplicación: 2 x 2",
                "El paréntesis: (7 - 2)"
              ],
              "correcta": 3,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre multiplicaciones, divisiones, sumas y restas.",
              "resultado": "Cálculo parcial: (7 - 2) ="
            },
            {
              "pregunta": "¿Cuál es el resultado de (7 - 2)?",
              "opciones": [
                "5",
                "9",
                "6",
                "7"
              ],
              "correcta": 0,
              "ayuda": "Resuelve la operación del interior del paréntesis: 7 - 2.",
              "resultado": "5 x 2 + 21"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No se puede seguir",
                "La resta: 5 - 21",
                "La multiplicación: 5 x 2",
                "La suma: 2 + 21"
              ],
              "correcta": 2,
              "ayuda": "Recuerda: primero paréntesis, luego multiplicaciones y divisiones, y después sumas y restas. ",
              "resultado": "Cálculo parcial: 5 x 2 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 5 x 2?",
              "opciones": [
                "8",
                "10",
                "20",
                "15"
              ],
              "correcta": 1,
              "ayuda": "Calcula paso a paso 5 x 2.",
              "resultado": "10 + 21"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "El ejercicio ya ha terminado",
                "La suma: 10 + 21",
                "La multiplicación: 10 x 21",
                "La suma: 10 + 2"
              ],
              "correcta": 1,
              "ayuda": "Ya solo queda una operación por hacer: 10 + 21.",
              "resultado": "Cálculo parcial: 10 + 21 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 10 + 21?",
              "opciones": [
                "11",
                "210",
                "41",
                "31"
              ],
              "correcta": 3,
              "ayuda": "Realiza la operación final: 10 + 21.",
              "resultado": "(7 - 2) x 2 + 21 = 31"
            }
          ]
        },
        {
          "id": 23,
          "enunciado": "Calcula 12 : 2 x 3",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La suma: 12 + 3",
                "La multiplicación: 2 x 3",
                "Cualquiera en cualquier orden",
                "La división: 12 : 2"
              ],
              "correcta": 3,
              "ayuda": "Cuando solo hay multiplicaciones y divisiones sin paréntesis, se resuelven siempre de izquierda a derecha.",
              "resultado": "Cálculo parcial: 12 : 2 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 12 : 2?",
              "opciones": [
                "7",
                "10",
                "6",
                "8"
              ],
              "correcta": 2,
              "ayuda": "Divide 12 entre 2.",
              "resultado": "6 x 3"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La multiplicación: 12 x 3",
                "La división: 6 : 3",
                "La multiplicación: 6 x 3",
                "No se puede seguir"
              ],
              "correcta": 2,
              "ayuda": "Solo queda resolver 6 x 3.",
              "resultado": "Cálculo parcial: 6 x 3 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 6 x 3?",
              "opciones": [
                "15",
                "9",
                "28",
                "18"
              ],
              "correcta": 3,
              "ayuda": "Multiplica 6 x 3.",
              "resultado": "12 : 2 x 3 = 18"
            }
          ]
        },
        {
          "id": 24,
          "enunciado": "Calcula 44 - (3 + 5) x 3",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "El paréntesis: (3 + 5)",
                "La resta: 44 - 3",
                "Cualquiera en cualquier orden",
                "La multiplicación: 5 x 3"
              ],
              "correcta": 0,
              "ayuda": "Los paréntesis siempre se resuelven en primer lugar, antes que restas o multiplicaciones.",
              "resultado": "Cálculo parcial: (3 + 5) ="
            },
            {
              "pregunta": "¿Cuál es el resultado de (3 + 5)?",
              "opciones": [
                "7",
                "8",
                "2",
                "9"
              ],
              "correcta": 1,
              "ayuda": "Suma 3 + 5.",
              "resultado": "44 - 8 x 3"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No se puede seguir",
                "La multiplicación: 8 x 3",
                "La resta: 44 - 8",
                "La resta: 8 - 44"
              ],
              "correcta": 1,
              "ayuda": "Primero paréntesis, luego multiplicaciones y divisiones, y al final sumas y restas.",
              "resultado": "Cálculo parcial: 8 x 3 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 8 x 3?",
              "opciones": [
                "34",
                "11",
                "32",
                "24"
              ],
              "correcta": 3,
              "ayuda": "Multiplica 8 x 3.",
              "resultado": "44 - 24"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La suma: 44 + 24",
                "La resta: 24 - 44",
                "La resta: 44 - 24",
                "No se puede seguir"
              ],
              "correcta": 2,
              "ayuda": "Solo queda una resta: 44 - 24. Recuerda que a 24 no le puedes restar 44 porque es mayor.",
              "resultado": "Cálculo parcial: 44 - 24 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 44 - 24?",
              "opciones": [
                "22",
                "20",
                "19",
                "68"
              ],
              "correcta": 1,
              "ayuda": "Resta 44 - 24.",
              "resultado": "44 - (3 + 5) x 3 = 20"
            }
          ]
        },
        {
          "id": 25,
          "enunciado": "Calcula 27 + 3 x 5",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La resta: 5 - 27",
                "La multiplicación: 3 x 5",
                "La suma: 27 + 3",
                "De izquierda a derecha siempre"
              ],
              "correcta": 1,
              "ayuda": "Recuerda la jerarquía: primero paréntesis, luego multiplicaciones y divisiones, y al final sumas y restas. Debes empezar por 3 x 5.",
              "resultado": "Cálculo parcial: 3 x 5 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 3 x 5?",
              "opciones": [
                "8",
                "15",
                "5",
                "10"
              ],
              "correcta": 1,
              "ayuda": "Calcula con cuidado 3 x 5.",
              "resultado": "27 + 15"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La suma: 15 + 3",
                "La suma: 27 + 15",
                "No se puede seguir",
                "Multiplicar por 5"
              ],
              "correcta": 1,
              "ayuda": "Solo queda una operación por realizar: 27 + 15.",
              "resultado": "Cálculo parcial: 27 + 15 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 27 + 15?",
              "opciones": [
                "41",
                "52",
                "43",
                "42"
              ],
              "correcta": 3,
              "ayuda": "Realiza la operación final: 27 + 15.",
              "resultado": "27 + 3 x 5 = 42"
            }
          ]
        },
        {
          "id": 26,
          "enunciado": "Calcula (16 + 12) : 4 + 11",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "Cualquiera en cualquier orden",
                "El paréntesis: (16 + 12)",
                "La división: 12 : 4",
                "La suma: 4 + 11"
              ],
              "correcta": 1,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre multiplicaciones, divisiones, sumas y restas.",
              "resultado": "Cálculo parcial: (16 + 12) ="
            },
            {
              "pregunta": "¿Cuál es el resultado de (16 + 12)?",
              "opciones": [
                "28",
                "27",
                "38",
                "29"
              ],
              "correcta": 0,
              "ayuda": "Resuelve la operación del interior del paréntesis: 16 + 12.",
              "resultado": "28 : 4 + 11"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La división: 28 : 4",
                "No se puede seguir",
                "La suma: 4 + 11",
                "La resta: 28 - 11"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: primero paréntesis, luego multiplicaciones y divisiones, y después sumas y restas. ",
              "resultado": "Cálculo parcial: 28 : 4 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 28 : 4?",
              "opciones": [
                "7",
                "24",
                "9",
                "112"
              ],
              "correcta": 0,
              "ayuda": "Calcula paso a paso 28 : 4.",
              "resultado": "7 + 11"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La suma: 7 + 4",
                "La multiplicación: 7 x 11",
                "El ejercicio ya ha terminado",
                "La suma: 7 + 11"
              ],
              "correcta": 3,
              "ayuda": "Ya solo queda una operación por hacer: 7 + 11.",
              "resultado": "Cálculo parcial: 7 + 11 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 7 + 11?",
              "opciones": [
                "28",
                "18",
                "19",
                "77"
              ],
              "correcta": 1,
              "ayuda": "Realiza la operación final: 7 + 11.",
              "resultado": "(16 + 12) : 4 + 11 = 18"
            }
          ]
        },
        {
          "id": 27,
          "enunciado": "Calcula 16 : 2 x 2",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La división: 16 : 2",
                "La suma: 16 + 2",
                "La multiplicación: 2 x 2",
                "Cualquiera en cualquier orden"
              ],
              "correcta": 0,
              "ayuda": "Cuando solo hay multiplicaciones y divisiones sin paréntesis, se resuelven siempre de izquierda a derecha.",
              "resultado": "Cálculo parcial: 16 : 2 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 16 : 2?",
              "opciones": [
                "8",
                "7",
                "14",
                "32"
              ],
              "correcta": 0,
              "ayuda": "Divide 16 entre 2.",
              "resultado": "8 x 2"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La multiplicación: 16 x 2",
                "No se puede seguir",
                "La división: 8 : 2",
                "La multiplicación: 8 x 2"
              ],
              "correcta": 3,
              "ayuda": "Solo queda resolver 8 x 2.",
              "resultado": "Cálculo parcial: 8 x 2 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 8 x 2?",
              "opciones": [
                "14",
                "16",
                "10",
                "24"
              ],
              "correcta": 1,
              "ayuda": "Multiplica 8 x 2.",
              "resultado": "16 : 2 x 2 = 16"
            }
          ]
        },
        {
          "id": 28,
          "enunciado": "Calcula 63 - (2 + 6) x 5",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "El paréntesis: (2 + 6)",
                "Cualquiera en cualquier orden",
                "La multiplicación: 6 x 5",
                "La resta: 63 - 2"
              ],
              "correcta": 0,
              "ayuda": "Los paréntesis siempre se resuelven en primer lugar, antes que restas o multiplicaciones.",
              "resultado": "Cálculo parcial: (2 + 6) ="
            },
            {
              "pregunta": "¿Cuál es el resultado de (2 + 6)?",
              "opciones": [
                "9",
                "4",
                "8",
                "7"
              ],
              "correcta": 2,
              "ayuda": "Suma 2 + 6.",
              "resultado": "63 - 8 x 5"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La resta: 63 - 8",
                "La resta: 8 - 63",
                "No se puede seguir",
                "La multiplicación: 8 x 5"
              ],
              "correcta": 3,
              "ayuda": "Primero paréntesis, luego multiplicaciones y divisiones, y al final sumas y restas.",
              "resultado": "Cálculo parcial: 8 x 5 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 8 x 5?",
              "opciones": [
                "40",
                "13",
                "50",
                "30"
              ],
              "correcta": 0,
              "ayuda": "Multiplica 8 x 5.",
              "resultado": "63 - 40"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La suma: 63 + 40",
                "No se puede seguir",
                "La resta: 63 - 40",
                "La resta: 40 - 63"
              ],
              "correcta": 2,
              "ayuda": "Solo queda una resta: 63 - 40. Recuerda que a 40 no le puedes restar 63 porque es mayor.",
              "resultado": "Cálculo parcial: 63 - 40 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 63 - 40?",
              "opciones": [
                "22",
                "103",
                "23",
                "33"
              ],
              "correcta": 2,
              "ayuda": "Resta 63 - 40.",
              "resultado": "63 - (2 + 6) x 5 = 23"
            }
          ]
        },
        {
          "id": 29,
          "enunciado": "Calcula 25 + 9 x 3",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La resta: 3 - 25",
                "La multiplicación: 9 x 3",
                "De izquierda a derecha siempre",
                "La suma: 25 + 9"
              ],
              "correcta": 1,
              "ayuda": "Recuerda la jerarquía: primero paréntesis, luego multiplicaciones y divisiones, y al final sumas y restas. Debes empezar por 9 x 3.",
              "resultado": "Cálculo parcial: 9 x 3 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 9 x 3?",
              "opciones": [
                "12",
                "37",
                "27",
                "24"
              ],
              "correcta": 2,
              "ayuda": "Calcula con cuidado 9 x 3.",
              "resultado": "25 + 27"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La suma: 27 + 9",
                "No se puede seguir",
                "Multiplicar por 3",
                "La suma: 25 + 27"
              ],
              "correcta": 3,
              "ayuda": "Solo queda una operación por realizar: 25 + 27.",
              "resultado": "Cálculo parcial: 25 + 27 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 25 + 27?",
              "opciones": [
                "53",
                "2",
                "675",
                "52"
              ],
              "correcta": 3,
              "ayuda": "Realiza la operación final: 25 + 27.",
              "resultado": "25 + 9 x 3 = 52"
            }
          ]
        },
        {
          "id": 30,
          "enunciado": "Calcula (7 + 8) x 4 - 35",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La resta: 4 - 35",
                "El paréntesis: (7 + 8)",
                "La multiplicación: 8 x 4",
                "Cualquiera en cualquier orden"
              ],
              "correcta": 1,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre multiplicaciones, divisiones, sumas y restas.",
              "resultado": "Cálculo parcial: (7 + 8) ="
            },
            {
              "pregunta": "¿Cuál es el resultado de (7 + 8)?",
              "opciones": [
                "16",
                "15",
                "56",
                "14"
              ],
              "correcta": 1,
              "ayuda": "Resuelve la operación del interior del paréntesis: 7 + 8.",
              "resultado": "15 x 4 - 35"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La resta: 15 - 35",
                "La multiplicación: 15 x 4",
                "No se puede seguir",
                "La resta: 4 - 35"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: primero paréntesis, luego multiplicaciones y divisiones, y después sumas y restas. Además, ¿puedes restar a 4 un número más grande (35)? No.",
              "resultado": "Cálculo parcial: 15 x 4 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 15 x 4?",
              "opciones": [
                "19",
                "56",
                "75",
                "60"
              ],
              "correcta": 3,
              "ayuda": "Calcula paso a paso 15 x 4.",
              "resultado": "60 - 35"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La resta: 60 - 35",
                "La resta: 35 - 60",
                "El ejercicio ya ha terminado",
                "La multiplicación: 60 x 35"
              ],
              "correcta": 0,
              "ayuda": "Ya solo queda una operación por hacer: 60 - 35.",
              "resultado": "Cálculo parcial: 60 - 35 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 60 - 35?",
              "opciones": [
                "25",
                "95",
                "26",
                "24"
              ],
              "correcta": 0,
              "ayuda": "Realiza la operación final: 60 - 35.",
              "resultado": "(7 + 8) x 4 - 35 = 25"
            }
          ]
        },
        {
          "id": 31,
          "enunciado": "Calcula 12 : 3 x 5",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La división: 12 : 3",
                "Cualquiera en cualquier orden",
                "La multiplicación: 3 x 5",
                "La suma: 12 + 5"
              ],
              "correcta": 0,
              "ayuda": "Cuando solo hay multiplicaciones y divisiones sin paréntesis, se resuelven siempre de izquierda a derecha.",
              "resultado": "Cálculo parcial: 12 : 3 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 12 : 3?",
              "opciones": [
                "5",
                "4",
                "6",
                "36"
              ],
              "correcta": 1,
              "ayuda": "Divide 12 entre 3.",
              "resultado": "4 x 5"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No se puede seguir",
                "La multiplicación: 12 x 5",
                "La división: 4 : 5",
                "La multiplicación: 4 x 5"
              ],
              "correcta": 3,
              "ayuda": "Solo queda resolver 4 x 5.",
              "resultado": "Cálculo parcial: 4 x 5 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 4 x 5?",
              "opciones": [
                "15",
                "20",
                "10",
                "9"
              ],
              "correcta": 1,
              "ayuda": "Multiplica 4 x 5.",
              "resultado": "12 : 3 x 5 = 20"
            }
          ]
        },
        {
          "id": 32,
          "enunciado": "Calcula 60 - (6 + 5) x 5",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La multiplicación: 5 x 5",
                "El paréntesis: (6 + 5)",
                "Cualquiera en cualquier orden",
                "La resta: 60 - 6"
              ],
              "correcta": 1,
              "ayuda": "Los paréntesis siempre se resuelven en primer lugar, antes que restas o multiplicaciones.",
              "resultado": "Cálculo parcial: (6 + 5) ="
            },
            {
              "pregunta": "¿Cuál es el resultado de (6 + 5)?",
              "opciones": [
                "10",
                "30",
                "11",
                "1"
              ],
              "correcta": 2,
              "ayuda": "Suma 6 + 5.",
              "resultado": "60 - 11 x 5"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La resta: 11 - 60",
                "La multiplicación: 11 x 5",
                "No se puede seguir",
                "La resta: 60 - 11"
              ],
              "correcta": 1,
              "ayuda": "Primero paréntesis, luego multiplicaciones y divisiones, y al final sumas y restas.",
              "resultado": "Cálculo parcial: 11 x 5 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 11 x 5?",
              "opciones": [
                "65",
                "55",
                "45",
                "66"
              ],
              "correcta": 1,
              "ayuda": "Multiplica 11 x 5.",
              "resultado": "60 - 55"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La resta: 60 - 55",
                "La suma: 60 + 55",
                "No se puede seguir",
                "La resta: 55 - 60"
              ],
              "correcta": 0,
              "ayuda": "Solo queda una resta: 60 - 55. Recuerda que a 55 no le puedes restar 60 porque es mayor.",
              "resultado": "Cálculo parcial: 60 - 55 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 60 - 55?",
              "opciones": [
                "6",
                "15",
                "4",
                "5"
              ],
              "correcta": 3,
              "ayuda": "Resta 60 - 55.",
              "resultado": "60 - (6 + 5) x 5 = 5"
            }
          ]
        },
        {
          "id": 33,
          "enunciado": "Calcula 10 + 32 : 4",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La resta: 4 - 10",
                "De izquierda a derecha siempre",
                "La división: 32 : 4",
                "La suma: 10 + 32"
              ],
              "correcta": 2,
              "ayuda": "Recuerda la jerarquía: primero paréntesis, luego multiplicaciones y divisiones, y al final sumas y restas. Debes empezar por 32 : 4.",
              "resultado": "Cálculo parcial: 32 : 4 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 32 : 4?",
              "opciones": [
                "8",
                "28",
                "7",
                "128"
              ],
              "correcta": 0,
              "ayuda": "Calcula con cuidado 32 : 4. Busca qué número multiplicado por 4 da 32.",
              "resultado": "10 + 8"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No se puede seguir",
                "La suma: 8 + 32",
                "La suma: 10 + 8",
                "Multiplicar por 4"
              ],
              "correcta": 2,
              "ayuda": "Solo queda una operación por realizar: 10 + 8.",
              "resultado": "Cálculo parcial: 10 + 8 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 10 + 8?",
              "opciones": [
                "2",
                "80",
                "17",
                "18"
              ],
              "correcta": 3,
              "ayuda": "Realiza la operación final: 10 + 8.",
              "resultado": "10 + 32 : 4 = 18"
            }
          ]
        },
        {
          "id": 34,
          "enunciado": "Calcula (10 - 3) x 3 + 22",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La suma: 3 + 22",
                "La multiplicación: 3 x 3",
                "El paréntesis: (10 - 3)",
                "Cualquiera en cualquier orden"
              ],
              "correcta": 2,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre multiplicaciones, divisiones, sumas y restas.",
              "resultado": "Cálculo parcial: (10 - 3) ="
            },
            {
              "pregunta": "¿Cuál es el resultado de (10 - 3)?",
              "opciones": [
                "13",
                "17",
                "8",
                "7"
              ],
              "correcta": 3,
              "ayuda": "Resuelve la operación del interior del paréntesis: 10 - 3.",
              "resultado": "7 x 3 + 22"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La suma: 3 + 22",
                "No se puede seguir",
                "La multiplicación: 7 x 3",
                "La resta: 7 - 22"
              ],
              "correcta": 2,
              "ayuda": "Recuerda: primero paréntesis, luego multiplicaciones y divisiones, y después sumas y restas. ",
              "resultado": "Cálculo parcial: 7 x 3 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 7 x 3?",
              "opciones": [
                "21",
                "11",
                "10",
                "28"
              ],
              "correcta": 0,
              "ayuda": "Calcula paso a paso 7 x 3.",
              "resultado": "21 + 22"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La suma: 21 + 3",
                "La multiplicación: 21 x 22",
                "El ejercicio ya ha terminado",
                "La suma: 21 + 22"
              ],
              "correcta": 3,
              "ayuda": "Ya solo queda una operación por hacer: 21 + 22.",
              "resultado": "Cálculo parcial: 21 + 22 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 21 + 22?",
              "opciones": [
                "44",
                "43",
                "53",
                "1"
              ],
              "correcta": 1,
              "ayuda": "Realiza la operación final: 21 + 22.",
              "resultado": "(10 - 3) x 3 + 22 = 43"
            }
          ]
        },
        {
          "id": 35,
          "enunciado": "Calcula 16 : 2 x 4",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La división: 16 : 2",
                "Cualquiera en cualquier orden",
                "La multiplicación: 2 x 4",
                "La suma: 16 + 4"
              ],
              "correcta": 0,
              "ayuda": "Cuando solo hay multiplicaciones y divisiones sin paréntesis, se resuelven siempre de izquierda a derecha.",
              "resultado": "Cálculo parcial: 16 : 2 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 16 : 2?",
              "opciones": [
                "7",
                "8",
                "9",
                "10"
              ],
              "correcta": 1,
              "ayuda": "Divide 16 entre 2.",
              "resultado": "8 x 4"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La multiplicación: 16 x 4",
                "La multiplicación: 8 x 4",
                "No se puede seguir",
                "La división: 8 : 4"
              ],
              "correcta": 1,
              "ayuda": "Solo queda resolver 8 x 4.",
              "resultado": "Cálculo parcial: 8 x 4 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 8 x 4?",
              "opciones": [
                "12",
                "28",
                "42",
                "32"
              ],
              "correcta": 3,
              "ayuda": "Multiplica 8 x 4.",
              "resultado": "16 : 2 x 4 = 32"
            }
          ]
        },
        {
          "id": 36,
          "enunciado": "Calcula 21 - (2 + 2) x 4",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "El paréntesis: (2 + 2)",
                "Cualquiera en cualquier orden",
                "La resta: 21 - 2",
                "La multiplicación: 2 x 4"
              ],
              "correcta": 0,
              "ayuda": "Los paréntesis siempre se resuelven en primer lugar, antes que restas o multiplicaciones.",
              "resultado": "Cálculo parcial: (2 + 2) ="
            },
            {
              "pregunta": "¿Cuál es el resultado de (2 + 2)?",
              "opciones": [
                "5",
                "3",
                "0",
                "4"
              ],
              "correcta": 3,
              "ayuda": "Suma 2 + 2.",
              "resultado": "21 - 4 x 4"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No se puede seguir",
                "La resta: 4 - 21",
                "La multiplicación: 4 x 4",
                "La resta: 21 - 4"
              ],
              "correcta": 2,
              "ayuda": "Primero paréntesis, luego multiplicaciones y divisiones, y al final sumas y restas.",
              "resultado": "Cálculo parcial: 4 x 4 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 4 x 4?",
              "opciones": [
                "6",
                "8",
                "12",
                "16"
              ],
              "correcta": 3,
              "ayuda": "Multiplica 4 x 4.",
              "resultado": "21 - 16"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La resta: 21 - 16",
                "La suma: 21 + 16",
                "No se puede seguir",
                "La resta: 16 - 21"
              ],
              "correcta": 0,
              "ayuda": "Solo queda una resta: 21 - 16. Recuerda que a 16 no le puedes restar 21 porque es mayor.",
              "resultado": "Cálculo parcial: 21 - 16 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 21 - 16?",
              "opciones": [
                "15",
                "37",
                "4",
                "5"
              ],
              "correcta": 3,
              "ayuda": "Resta 21 - 16.",
              "resultado": "21 - (2 + 2) x 4 = 5"
            }
          ]
        },
        {
          "id": 37,
          "enunciado": "Calcula 15 + 3 x 9",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La multiplicación: 3 x 9",
                "La suma: 15 + 3",
                "De izquierda a derecha siempre",
                "La resta: 9 - 15"
              ],
              "correcta": 0,
              "ayuda": "Recuerda la jerarquía: primero paréntesis, luego multiplicaciones y divisiones, y al final sumas y restas. Debes empezar por 3 x 9.",
              "resultado": "Cálculo parcial: 3 x 9 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 3 x 9?",
              "opciones": [
                "12",
                "30",
                "37",
                "27"
              ],
              "correcta": 3,
              "ayuda": "Calcula con cuidado 3 x 9.",
              "resultado": "15 + 27"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La suma: 15 + 27",
                "No se puede seguir",
                "Multiplicar por 9",
                "La suma: 27 + 3"
              ],
              "correcta": 0,
              "ayuda": "Solo queda una operación por realizar: 15 + 27.",
              "resultado": "Cálculo parcial: 15 + 27 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 15 + 27?",
              "opciones": [
                "42",
                "43",
                "52",
                "41"
              ],
              "correcta": 0,
              "ayuda": "Realiza la operación final: 15 + 27.",
              "resultado": "15 + 3 x 9 = 42"
            }
          ]
        },
        {
          "id": 38,
          "enunciado": "Calcula (6 + 2) : 4 + 4",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La suma: 4 + 4",
                "El paréntesis: (6 + 2)",
                "La división: 2 : 4",
                "Cualquiera en cualquier orden"
              ],
              "correcta": 1,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre multiplicaciones, divisiones, sumas y restas.",
              "resultado": "Cálculo parcial: (6 + 2) ="
            },
            {
              "pregunta": "¿Cuál es el resultado de (6 + 2)?",
              "opciones": [
                "12",
                "7",
                "8",
                "4"
              ],
              "correcta": 2,
              "ayuda": "Resuelve la operación del interior del paréntesis: 6 + 2.",
              "resultado": "8 : 4 + 4"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La suma: 4 + 4",
                "La resta: 8 - 4",
                "No se puede seguir",
                "La división: 8 : 4"
              ],
              "correcta": 3,
              "ayuda": "Recuerda: primero paréntesis, luego multiplicaciones y divisiones, y después sumas y restas. ",
              "resultado": "Cálculo parcial: 8 : 4 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 8 : 4?",
              "opciones": [
                "32",
                "4",
                "2",
                "1"
              ],
              "correcta": 2,
              "ayuda": "Calcula paso a paso 8 : 4.",
              "resultado": "2 + 4"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La multiplicación: 2 x 4",
                "El ejercicio ya ha terminado",
                "La suma: 2 + 4",
                "La suma: 2 + 4"
              ],
              "correcta": 2,
              "ayuda": "Ya solo queda una operación por hacer: 2 + 4.",
              "resultado": "Cálculo parcial: 2 + 4 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 2 + 4?",
              "opciones": [
                "16",
                "7",
                "6",
                "2"
              ],
              "correcta": 2,
              "ayuda": "Realiza la operación final: 2 + 4.",
              "resultado": "(6 + 2) : 4 + 4 = 6"
            }
          ]
        },
        {
          "id": 39,
          "enunciado": "Calcula 30 : 6 x 4",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La multiplicación: 6 x 4",
                "La suma: 30 + 4",
                "Cualquiera en cualquier orden",
                "La división: 30 : 6"
              ],
              "correcta": 3,
              "ayuda": "Cuando solo hay multiplicaciones y divisiones sin paréntesis, se resuelven siempre de izquierda a derecha.",
              "resultado": "Cálculo parcial: 30 : 6 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 30 : 6?",
              "opciones": [
                "5",
                "24",
                "7",
                "6"
              ],
              "correcta": 0,
              "ayuda": "Divide 30 entre 6.",
              "resultado": "5 x 4"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La multiplicación: 5 x 4",
                "La división: 5 : 4",
                "No se puede seguir",
                "La multiplicación: 30 x 4"
              ],
              "correcta": 0,
              "ayuda": "Solo queda resolver 5 x 4.",
              "resultado": "Cálculo parcial: 5 x 4 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 5 x 4?",
              "opciones": [
                "20",
                "30",
                "16",
                "10"
              ],
              "correcta": 0,
              "ayuda": "Multiplica 5 x 4.",
              "resultado": "30 : 6 x 4 = 20"
            }
          ]
        },
        {
          "id": 40,
          "enunciado": "Calcula 33 - (2 + 2) x 3",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "El paréntesis: (2 + 2)",
                "La multiplicación: 2 x 3",
                "Cualquiera en cualquier orden",
                "La resta: 33 - 2"
              ],
              "correcta": 0,
              "ayuda": "Los paréntesis siempre se resuelven en primer lugar, antes que restas o multiplicaciones.",
              "resultado": "Cálculo parcial: (2 + 2) ="
            },
            {
              "pregunta": "¿Cuál es el resultado de (2 + 2)?",
              "opciones": [
                "14",
                "0",
                "4",
                "3"
              ],
              "correcta": 2,
              "ayuda": "Suma 2 + 2.",
              "resultado": "33 - 4 x 3"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La multiplicación: 4 x 3",
                "La resta: 33 - 4",
                "La resta: 4 - 33",
                "No se puede seguir"
              ],
              "correcta": 0,
              "ayuda": "Primero paréntesis, luego multiplicaciones y divisiones, y al final sumas y restas.",
              "resultado": "Cálculo parcial: 4 x 3 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 4 x 3?",
              "opciones": [
                "16",
                "22",
                "12",
                "7"
              ],
              "correcta": 2,
              "ayuda": "Multiplica 4 x 3.",
              "resultado": "33 - 12"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La suma: 33 + 12",
                "La resta: 33 - 12",
                "No se puede seguir",
                "La resta: 12 - 33"
              ],
              "correcta": 1,
              "ayuda": "Solo queda una resta: 33 - 12. Recuerda que a 12 no le puedes restar 33 porque es mayor.",
              "resultado": "Cálculo parcial: 33 - 12 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 33 - 12?",
              "opciones": [
                "20",
                "21",
                "23",
                "45"
              ],
              "correcta": 1,
              "ayuda": "Resta 33 - 12.",
              "resultado": "33 - (2 + 2) x 3 = 21"
            }
          ]
        },
        {
          "id": 41,
          "enunciado": "Calcula 25 + 4 x 3",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La suma: 25 + 4",
                "La resta: 3 - 25",
                "De izquierda a derecha siempre",
                "La multiplicación: 4 x 3"
              ],
              "correcta": 3,
              "ayuda": "Recuerda la jerarquía: primero paréntesis, luego multiplicaciones y divisiones, y al final sumas y restas. Debes empezar por 4 x 3.",
              "resultado": "Cálculo parcial: 4 x 3 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 4 x 3?",
              "opciones": [
                "22",
                "16",
                "12",
                "2"
              ],
              "correcta": 2,
              "ayuda": "Calcula con cuidado 4 x 3.",
              "resultado": "25 + 12"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No se puede seguir",
                "La suma: 12 + 4",
                "Multiplicar por 3",
                "La suma: 25 + 12"
              ],
              "correcta": 3,
              "ayuda": "Solo queda una operación por realizar: 25 + 12.",
              "resultado": "Cálculo parcial: 25 + 12 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 25 + 12?",
              "opciones": [
                "38",
                "300",
                "13",
                "37"
              ],
              "correcta": 3,
              "ayuda": "Realiza la operación final: 25 + 12.",
              "resultado": "25 + 4 x 3 = 37"
            }
          ]
        },
        {
          "id": 42,
          "enunciado": "Calcula (6 + 3) x 5 - 35",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "Cualquiera en cualquier orden",
                "El paréntesis: (6 + 3)",
                "La resta: 5 - 35",
                "La multiplicación: 3 x 5"
              ],
              "correcta": 1,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre multiplicaciones, divisiones, sumas y restas.",
              "resultado": "Cálculo parcial: (6 + 3) ="
            },
            {
              "pregunta": "¿Cuál es el resultado de (6 + 3)?",
              "opciones": [
                "9",
                "8",
                "3",
                "18"
              ],
              "correcta": 0,
              "ayuda": "Resuelve la operación del interior del paréntesis: 6 + 3.",
              "resultado": "9 x 5 - 35"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La resta: 5 - 35",
                "La multiplicación: 9 x 5",
                "No se puede seguir",
                "La resta: 9 - 35"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: primero paréntesis, luego multiplicaciones y divisiones, y después sumas y restas. Además, ¿puedes restar a 5 un número más grande (35)? No.",
              "resultado": "Cálculo parcial: 9 x 5 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 9 x 5?",
              "opciones": [
                "14",
                "40",
                "45",
                "35"
              ],
              "correcta": 2,
              "ayuda": "Calcula paso a paso 9 x 5.",
              "resultado": "45 - 35"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "El ejercicio ya ha terminado",
                "La resta: 35 - 45",
                "La multiplicación: 45 x 35",
                "La resta: 45 - 35"
              ],
              "correcta": 3,
              "ayuda": "Ya solo queda una operación por hacer: 45 - 35.",
              "resultado": "Cálculo parcial: 45 - 35 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 45 - 35?",
              "opciones": [
                "9",
                "80",
                "11",
                "10"
              ],
              "correcta": 3,
              "ayuda": "Realiza la operación final: 45 - 35.",
              "resultado": "(6 + 3) x 5 - 35 = 10"
            }
          ]
        },
        {
          "id": 43,
          "enunciado": "Calcula 10 : 2 x 2",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La multiplicación: 2 x 2",
                "La suma: 10 + 2",
                "La división: 10 : 2",
                "Cualquiera en cualquier orden"
              ],
              "correcta": 2,
              "ayuda": "Cuando solo hay multiplicaciones y divisiones sin paréntesis, se resuelven siempre de izquierda a derecha.",
              "resultado": "Cálculo parcial: 10 : 2 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 10 : 2?",
              "opciones": [
                "6",
                "8",
                "4",
                "5"
              ],
              "correcta": 3,
              "ayuda": "Divide 10 entre 2.",
              "resultado": "5 x 2"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La multiplicación: 10 x 2",
                "No se puede seguir",
                "La división: 5 : 2",
                "La multiplicación: 5 x 2"
              ],
              "correcta": 3,
              "ayuda": "Solo queda resolver 5 x 2.",
              "resultado": "Cálculo parcial: 5 x 2 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 5 x 2?",
              "opciones": [
                "7",
                "10",
                "20",
                "15"
              ],
              "correcta": 1,
              "ayuda": "Multiplica 5 x 2.",
              "resultado": "10 : 2 x 2 = 10"
            }
          ]
        },
        {
          "id": 44,
          "enunciado": "Calcula 41 - (3 + 2) x 4",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "Cualquiera en cualquier orden",
                "La resta: 41 - 3",
                "El paréntesis: (3 + 2)",
                "La multiplicación: 2 x 4"
              ],
              "correcta": 2,
              "ayuda": "Los paréntesis siempre se resuelven en primer lugar, antes que restas o multiplicaciones.",
              "resultado": "Cálculo parcial: (3 + 2) ="
            },
            {
              "pregunta": "¿Cuál es el resultado de (3 + 2)?",
              "opciones": [
                "1",
                "5",
                "6",
                "15"
              ],
              "correcta": 1,
              "ayuda": "Suma 3 + 2.",
              "resultado": "41 - 5 x 4"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La multiplicación: 5 x 4",
                "La resta: 41 - 5",
                "No se puede seguir",
                "La resta: 5 - 41"
              ],
              "correcta": 0,
              "ayuda": "Primero paréntesis, luego multiplicaciones y divisiones, y al final sumas y restas.",
              "resultado": "Cálculo parcial: 5 x 4 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 5 x 4?",
              "opciones": [
                "10",
                "20",
                "9",
                "25"
              ],
              "correcta": 1,
              "ayuda": "Multiplica 5 x 4.",
              "resultado": "41 - 20"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La resta: 20 - 41",
                "La suma: 41 + 20",
                "No se puede seguir",
                "La resta: 41 - 20"
              ],
              "correcta": 3,
              "ayuda": "Solo queda una resta: 41 - 20. Recuerda que a 20 no le puedes restar 41 porque es mayor.",
              "resultado": "Cálculo parcial: 41 - 20 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 41 - 20?",
              "opciones": [
                "61",
                "31",
                "23",
                "21"
              ],
              "correcta": 3,
              "ayuda": "Resta 41 - 20.",
              "resultado": "41 - (3 + 2) x 4 = 21"
            }
          ]
        },
        {
          "id": 45,
          "enunciado": "Calcula 27 + 42 : 7",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La suma: 27 + 42",
                "La división: 42 : 7",
                "De izquierda a derecha siempre",
                "La resta: 7 - 27"
              ],
              "correcta": 1,
              "ayuda": "Recuerda la jerarquía: primero paréntesis, luego multiplicaciones y divisiones, y al final sumas y restas. Debes empezar por 42 : 7.",
              "resultado": "Cálculo parcial: 42 : 7 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 42 : 7?",
              "opciones": [
                "6",
                "8",
                "294",
                "7"
              ],
              "correcta": 0,
              "ayuda": "Calcula con cuidado 42 : 7. Busca qué número multiplicado por 7 da 42.",
              "resultado": "27 + 6"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La suma: 27 + 6",
                "No se puede seguir",
                "La suma: 6 + 42",
                "Multiplicar por 7"
              ],
              "correcta": 0,
              "ayuda": "Solo queda una operación por realizar: 27 + 6.",
              "resultado": "Cálculo parcial: 27 + 6 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 27 + 6?",
              "opciones": [
                "33",
                "162",
                "21",
                "32"
              ],
              "correcta": 0,
              "ayuda": "Realiza la operación final: 27 + 6.",
              "resultado": "27 + 42 : 7 = 33"
            }
          ]
        },
        {
          "id": 46,
          "enunciado": "Calcula (11 - 4) x 7 + 22",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "El paréntesis: (11 - 4)",
                "La multiplicación: 4 x 7",
                "La suma: 7 + 22",
                "Cualquiera en cualquier orden"
              ],
              "correcta": 0,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre multiplicaciones, divisiones, sumas y restas.",
              "resultado": "Cálculo parcial: (11 - 4) ="
            },
            {
              "pregunta": "¿Cuál es el resultado de (11 - 4)?",
              "opciones": [
                "15",
                "17",
                "7",
                "9"
              ],
              "correcta": 2,
              "ayuda": "Resuelve la operación del interior del paréntesis: 11 - 4.",
              "resultado": "7 x 7 + 22"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No se puede seguir",
                "La resta: 7 - 22",
                "La multiplicación: 7 x 7",
                "La suma: 7 + 22"
              ],
              "correcta": 2,
              "ayuda": "Recuerda: primero paréntesis, luego multiplicaciones y divisiones, y después sumas y restas. ",
              "resultado": "Cálculo parcial: 7 x 7 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 7 x 7?",
              "opciones": [
                "42",
                "56",
                "39",
                "49"
              ],
              "correcta": 3,
              "ayuda": "Calcula paso a paso 7 x 7.",
              "resultado": "49 + 22"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "El ejercicio ya ha terminado",
                "La multiplicación: 49 x 22",
                "La suma: 49 + 22",
                "La resta: 22 - 49"
              ],
              "correcta": 2,
              "ayuda": "Ya solo queda una operación por hacer: 49 + 22.",
              "resultado": "Cálculo parcial: 49 + 22 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 49 + 22?",
              "opciones": [
                "81",
                "71",
                "1078",
                "70"
              ],
              "correcta": 1,
              "ayuda": "Realiza la operación final: 49 + 22.",
              "resultado": "(11 - 4) x 7 + 22 = 71"
            }
          ]
        },
        {
          "id": 47,
          "enunciado": "Calcula 10 : 5 x 5",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La suma: 10 + 5",
                "Cualquiera en cualquier orden",
                "La multiplicación: 5 x 5",
                "La división: 10 : 5"
              ],
              "correcta": 3,
              "ayuda": "Cuando solo hay multiplicaciones y divisiones sin paréntesis, se resuelven siempre de izquierda a derecha.",
              "resultado": "Cálculo parcial: 10 : 5 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 10 : 5?",
              "opciones": [
                "2",
                "3",
                "1",
                "4"
              ],
              "correcta": 0,
              "ayuda": "Divide 10 entre 5.",
              "resultado": "2 x 5"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No se puede seguir",
                "La multiplicación: 10 x 5",
                "La división: 2 : 5",
                "La multiplicación: 2 x 5"
              ],
              "correcta": 3,
              "ayuda": "Solo queda resolver 2 x 5.",
              "resultado": "Cálculo parcial: 2 x 5 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 2 x 5?",
              "opciones": [
                "7",
                "10",
                "5",
                "0"
              ],
              "correcta": 1,
              "ayuda": "Multiplica 2 x 5.",
              "resultado": "10 : 5 x 5 = 10"
            }
          ]
        },
        {
          "id": 48,
          "enunciado": "Calcula 60 - (3 + 5) x 5",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "Cualquiera en cualquier orden",
                "La multiplicación: 5 x 5",
                "La resta: 60 - 3",
                "El paréntesis: (3 + 5)"
              ],
              "correcta": 3,
              "ayuda": "Los paréntesis siempre se resuelven en primer lugar, antes que restas o multiplicaciones.",
              "resultado": "Cálculo parcial: (3 + 5) ="
            },
            {
              "pregunta": "¿Cuál es el resultado de (3 + 5)?",
              "opciones": [
                "2",
                "8",
                "15",
                "18"
              ],
              "correcta": 1,
              "ayuda": "Suma 3 + 5.",
              "resultado": "60 - 8 x 5"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La multiplicación: 8 x 5",
                "La resta: 8 - 60",
                "No se puede seguir",
                "La resta: 60 - 8"
              ],
              "correcta": 0,
              "ayuda": "Primero paréntesis, luego multiplicaciones y divisiones, y al final sumas y restas.",
              "resultado": "Cálculo parcial: 8 x 5 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 8 x 5?",
              "opciones": [
                "48",
                "40",
                "50",
                "35"
              ],
              "correcta": 1,
              "ayuda": "Multiplica 8 x 5.",
              "resultado": "60 - 40"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No se puede seguir",
                "La resta: 60 - 40",
                "La suma: 60 + 40",
                "La resta: 40 - 60"
              ],
              "correcta": 1,
              "ayuda": "Solo queda una resta: 60 - 40. Recuerda que a 40 no le puedes restar 60 porque es mayor.",
              "resultado": "Cálculo parcial: 60 - 40 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 60 - 40?",
              "opciones": [
                "100",
                "21",
                "20",
                "30"
              ],
              "correcta": 2,
              "ayuda": "Resta 60 - 40.",
              "resultado": "60 - (3 + 5) x 5 = 20"
            }
          ]
        },
        {
          "id": 49,
          "enunciado": "Calcula 6 + 4 x 9",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La multiplicación: 4 x 9",
                "Cualquiera en cualquier orden",
                "La suma: 6 + 4",
                "De izquierda a derecha siempre"
              ],
              "correcta": 0,
              "ayuda": "Recuerda la jerarquía: primero paréntesis, luego multiplicaciones y divisiones, y al final sumas y restas. Debes empezar por 4 x 9.",
              "resultado": "Cálculo parcial: 4 x 9 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 4 x 9?",
              "opciones": [
                "27",
                "36",
                "26",
                "13"
              ],
              "correcta": 1,
              "ayuda": "Calcula con cuidado 4 x 9.",
              "resultado": "6 + 36"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No se puede seguir",
                "La suma: 36 + 4",
                "Multiplicar por 9",
                "La suma: 6 + 36"
              ],
              "correcta": 3,
              "ayuda": "Solo queda una operación por realizar: 6 + 36.",
              "resultado": "Cálculo parcial: 6 + 36 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 6 + 36?",
              "opciones": [
                "30",
                "43",
                "216",
                "42"
              ],
              "correcta": 3,
              "ayuda": "Realiza la operación final: 6 + 36.",
              "resultado": "6 + 4 x 9 = 42"
            }
          ]
        },
        {
          "id": 50,
          "enunciado": "Calcula (38 + 2) : 5 + 9",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "El paréntesis: (38 + 2)",
                "La división: 2 : 5",
                "Cualquiera en cualquier orden",
                "La suma: 5 + 9"
              ],
              "correcta": 0,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre multiplicaciones, divisiones, sumas y restas.",
              "resultado": "Cálculo parcial: (38 + 2) ="
            },
            {
              "pregunta": "¿Cuál es el resultado de (38 + 2)?",
              "opciones": [
                "36",
                "40",
                "76",
                "41"
              ],
              "correcta": 1,
              "ayuda": "Resuelve la operación del interior del paréntesis: 38 + 2.",
              "resultado": "40 : 5 + 9"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La resta: 40 - 9",
                "No se puede seguir",
                "La división: 40 : 5",
                "La suma: 5 + 9"
              ],
              "correcta": 2,
              "ayuda": "Recuerda: primero paréntesis, luego multiplicaciones y divisiones, y después sumas y restas. ",
              "resultado": "Cálculo parcial: 40 : 5 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 40 : 5?",
              "opciones": [
                "7",
                "8",
                "35",
                "200"
              ],
              "correcta": 1,
              "ayuda": "Calcula paso a paso 40 : 5.",
              "resultado": "8 + 9"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La suma: 8 + 9",
                "El ejercicio ya ha terminado",
                "La suma: 8 + 5",
                "La multiplicación: 8 x 9"
              ],
              "correcta": 0,
              "ayuda": "Ya solo queda una operación por hacer: 8 + 9.",
              "resultado": "Cálculo parcial: 8 + 9 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 8 + 9?",
              "opciones": [
                "16",
                "17",
                "72",
                "18"
              ],
              "correcta": 1,
              "ayuda": "Realiza la operación final: 8 + 9.",
              "resultado": "(38 + 2) : 5 + 9 = 17"
            }
          ]
        },
        {
          "id": 51,
          "enunciado": "Calcula 42 : 6 x 5",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La suma: 42 + 5",
                "La división: 42 : 6",
                "La multiplicación: 6 x 5",
                "Cualquiera en cualquier orden"
              ],
              "correcta": 1,
              "ayuda": "Cuando solo hay multiplicaciones y divisiones sin paréntesis, se resuelven siempre de izquierda a derecha.",
              "resultado": "Cálculo parcial: 42 : 6 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 42 : 6?",
              "opciones": [
                "6",
                "7",
                "9",
                "252"
              ],
              "correcta": 1,
              "ayuda": "Divide 42 entre 6.",
              "resultado": "7 x 5"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La multiplicación: 42 x 5",
                "La multiplicación: 7 x 5",
                "No se puede seguir",
                "La división: 7 : 5"
              ],
              "correcta": 1,
              "ayuda": "Solo queda resolver 7 x 5.",
              "resultado": "Cálculo parcial: 7 x 5 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 7 x 5?",
              "opciones": [
                "35",
                "42",
                "30",
                "12"
              ],
              "correcta": 0,
              "ayuda": "Multiplica 7 x 5.",
              "resultado": "42 : 6 x 5 = 35"
            }
          ]
        },
        {
          "id": 52,
          "enunciado": "Calcula 48 - (5 + 6) x 4",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "Cualquiera en cualquier orden",
                "El paréntesis: (5 + 6)",
                "La resta: 48 - 5",
                "La multiplicación: 6 x 4"
              ],
              "correcta": 1,
              "ayuda": "Los paréntesis siempre se resuelven en primer lugar, antes que restas o multiplicaciones.",
              "resultado": "Cálculo parcial: (5 + 6) ="
            },
            {
              "pregunta": "¿Cuál es el resultado de (5 + 6)?",
              "opciones": [
                "11",
                "30",
                "21",
                "1"
              ],
              "correcta": 0,
              "ayuda": "Suma 5 + 6.",
              "resultado": "48 - 11 x 4"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La resta: 11 - 48",
                "No se puede seguir",
                "La resta: 48 - 11",
                "La multiplicación: 11 x 4"
              ],
              "correcta": 3,
              "ayuda": "Primero paréntesis, luego multiplicaciones y divisiones, y al final sumas y restas.",
              "resultado": "Cálculo parcial: 11 x 4 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 11 x 4?",
              "opciones": [
                "54",
                "44",
                "15",
                "40"
              ],
              "correcta": 1,
              "ayuda": "Multiplica 11 x 4.",
              "resultado": "48 - 44"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No se puede seguir",
                "La suma: 48 + 44",
                "La resta: 48 - 44",
                "La resta: 44 - 48"
              ],
              "correcta": 2,
              "ayuda": "Solo queda una resta: 48 - 44. Recuerda que a 44 no le puedes restar 48 porque es mayor.",
              "resultado": "Cálculo parcial: 48 - 44 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 48 - 44?",
              "opciones": [
                "4",
                "6",
                "14",
                "3"
              ],
              "correcta": 0,
              "ayuda": "Resta 48 - 44.",
              "resultado": "48 - (5 + 6) x 4 = 4"
            }
          ]
        },
        {
          "id": 53,
          "enunciado": "Calcula 23 + 5 x 9",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La multiplicación: 5 x 9",
                "La suma: 23 + 5",
                "De izquierda a derecha siempre",
                "La resta: 9 - 23"
              ],
              "correcta": 0,
              "ayuda": "Recuerda la jerarquía: primero paréntesis, luego multiplicaciones y divisiones, y al final sumas y restas. Debes empezar por 5 x 9.",
              "resultado": "Cálculo parcial: 5 x 9 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 5 x 9?",
              "opciones": [
                "35",
                "50",
                "45",
                "14"
              ],
              "correcta": 2,
              "ayuda": "Calcula con cuidado 5 x 9.",
              "resultado": "23 + 45"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La suma: 23 + 45",
                "No se puede seguir",
                "La suma: 45 + 5",
                "Multiplicar por 9"
              ],
              "correcta": 0,
              "ayuda": "Solo queda una operación por realizar: 23 + 45.",
              "resultado": "Cálculo parcial: 23 + 45 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 23 + 45?",
              "opciones": [
                "67",
                "69",
                "68",
                "1035"
              ],
              "correcta": 2,
              "ayuda": "Realiza la operación final: 23 + 45.",
              "resultado": "23 + 5 x 9 = 68"
            }
          ]
        },
        {
          "id": 54,
          "enunciado": "Calcula (7 + 9) x 4 - 38",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La multiplicación: 9 x 4",
                "Cualquiera en cualquier orden",
                "La resta: 4 - 38",
                "El paréntesis: (7 + 9)"
              ],
              "correcta": 3,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre multiplicaciones, divisiones, sumas y restas.",
              "resultado": "Cálculo parcial: (7 + 9) ="
            },
            {
              "pregunta": "¿Cuál es el resultado de (7 + 9)?",
              "opciones": [
                "15",
                "63",
                "26",
                "16"
              ],
              "correcta": 3,
              "ayuda": "Resuelve la operación del interior del paréntesis: 7 + 9.",
              "resultado": "16 x 4 - 38"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La resta: 4 - 38",
                "No se puede seguir",
                "La multiplicación: 16 x 4",
                "La resta: 16 - 38"
              ],
              "correcta": 2,
              "ayuda": "Recuerda: primero paréntesis, luego multiplicaciones y divisiones, y después sumas y restas. Además, ¿puedes restar a 4 un número más grande (38)? No.",
              "resultado": "Cálculo parcial: 16 x 4 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 16 x 4?",
              "opciones": [
                "64",
                "74",
                "80",
                "60"
              ],
              "correcta": 0,
              "ayuda": "Calcula paso a paso 16 x 4.",
              "resultado": "64 - 38"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "El ejercicio ya ha terminado",
                "La resta: 64 - 38",
                "La multiplicación: 64 x 38",
                "La resta: 38 - 64"
              ],
              "correcta": 1,
              "ayuda": "Ya solo queda una operación por hacer: 64 - 38.",
              "resultado": "Cálculo parcial: 64 - 38 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 64 - 38?",
              "opciones": [
                "26",
                "27",
                "36",
                "28"
              ],
              "correcta": 0,
              "ayuda": "Realiza la operación final: 64 - 38.",
              "resultado": "(7 + 9) x 4 - 38 = 26"
            }
          ]
        },
        {
          "id": 55,
          "enunciado": "Calcula 9 : 3 x 2",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La suma: 9 + 2",
                "La división: 9 : 3",
                "La multiplicación: 3 x 2",
                "Cualquiera en cualquier orden"
              ],
              "correcta": 1,
              "ayuda": "Cuando solo hay multiplicaciones y divisiones sin paréntesis, se resuelven siempre de izquierda a derecha.",
              "resultado": "Cálculo parcial: 9 : 3 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 9 : 3?",
              "opciones": [
                "5",
                "2",
                "3",
                "4"
              ],
              "correcta": 2,
              "ayuda": "Divide 9 entre 3.",
              "resultado": "3 x 2"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No se puede seguir",
                "La multiplicación: 9 x 2",
                "La multiplicación: 3 x 2",
                "La división: 3 : 2"
              ],
              "correcta": 2,
              "ayuda": "Solo queda resolver 3 x 2.",
              "resultado": "Cálculo parcial: 3 x 2 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 3 x 2?",
              "opciones": [
                "16",
                "6",
                "9",
                "5"
              ],
              "correcta": 1,
              "ayuda": "Multiplica 3 x 2.",
              "resultado": "9 : 3 x 2 = 6"
            }
          ]
        },
        {
          "id": 56,
          "enunciado": "Calcula 46 - (3 + 5) x 5",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La multiplicación: 5 x 5",
                "Cualquiera en cualquier orden",
                "La resta: 46 - 3",
                "El paréntesis: (3 + 5)"
              ],
              "correcta": 3,
              "ayuda": "Los paréntesis siempre se resuelven en primer lugar, antes que restas o multiplicaciones.",
              "resultado": "Cálculo parcial: (3 + 5) ="
            },
            {
              "pregunta": "¿Cuál es el resultado de (3 + 5)?",
              "opciones": [
                "8",
                "15",
                "2",
                "9"
              ],
              "correcta": 0,
              "ayuda": "Suma 3 + 5.",
              "resultado": "46 - 8 x 5"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No se puede seguir",
                "La resta: 46 - 8",
                "La multiplicación: 8 x 5",
                "La resta: 8 - 46"
              ],
              "correcta": 2,
              "ayuda": "Primero paréntesis, luego multiplicaciones y divisiones, y al final sumas y restas.",
              "resultado": "Cálculo parcial: 8 x 5 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 8 x 5?",
              "opciones": [
                "30",
                "40",
                "48",
                "50"
              ],
              "correcta": 1,
              "ayuda": "Multiplica 8 x 5.",
              "resultado": "46 - 40"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La suma: 46 + 40",
                "La resta: 46 - 40",
                "La resta: 40 - 46",
                "No se puede seguir"
              ],
              "correcta": 1,
              "ayuda": "Solo queda una resta: 46 - 40. Recuerda que a 40 no le puedes restar 46 porque es mayor.",
              "resultado": "Cálculo parcial: 46 - 40 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 46 - 40?",
              "opciones": [
                "6",
                "5",
                "86",
                "7"
              ],
              "correcta": 0,
              "ayuda": "Resta 46 - 40.",
              "resultado": "46 - (3 + 5) x 5 = 6"
            }
          ]
        },
        {
          "id": 57,
          "enunciado": "Calcula 28 + 15 : 5",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La suma: 28 + 15",
                "De izquierda a derecha siempre",
                "La división: 15 : 5",
                "La resta: 5 - 28"
              ],
              "correcta": 2,
              "ayuda": "Recuerda la jerarquía: primero paréntesis, luego multiplicaciones y divisiones, y al final sumas y restas. Debes empezar por 15 : 5.",
              "resultado": "Cálculo parcial: 15 : 5 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 15 : 5?",
              "opciones": [
                "4",
                "2",
                "10",
                "3"
              ],
              "correcta": 3,
              "ayuda": "Calcula con cuidado 15 : 5. Busca qué número multiplicado por 5 da 15.",
              "resultado": "28 + 3"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "Multiplicar por 5",
                "No se puede seguir",
                "La suma: 28 + 3",
                "La suma: 3 + 15"
              ],
              "correcta": 2,
              "ayuda": "Solo queda una operación por realizar: 28 + 3.",
              "resultado": "Cálculo parcial: 28 + 3 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 28 + 3?",
              "opciones": [
                "30",
                "41",
                "31",
                "84"
              ],
              "correcta": 2,
              "ayuda": "Realiza la operación final: 28 + 3.",
              "resultado": "28 + 15 : 5 = 31"
            }
          ]
        },
        {
          "id": 58,
          "enunciado": "Calcula (8 - 4) x 6 + 16",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La suma: 6 + 16",
                "El paréntesis: (8 - 4)",
                "La multiplicación: 4 x 6",
                "Cualquiera en cualquier orden"
              ],
              "correcta": 1,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre multiplicaciones, divisiones, sumas y restas.",
              "resultado": "Cálculo parcial: (8 - 4) ="
            },
            {
              "pregunta": "¿Cuál es el resultado de (8 - 4)?",
              "opciones": [
                "4",
                "12",
                "3",
                "14"
              ],
              "correcta": 0,
              "ayuda": "Resuelve la operación del interior del paréntesis: 8 - 4.",
              "resultado": "4 x 6 + 16"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La multiplicación: 4 x 6",
                "La resta: 4 - 16",
                "La suma: 6 + 16",
                "No se puede seguir"
              ],
              "correcta": 0,
              "ayuda": "Recuerda: primero paréntesis, luego multiplicaciones y divisiones, y después sumas y restas. ",
              "resultado": "Cálculo parcial: 4 x 6 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 4 x 6?",
              "opciones": [
                "14",
                "34",
                "10",
                "24"
              ],
              "correcta": 3,
              "ayuda": "Calcula paso a paso 4 x 6.",
              "resultado": "24 + 16"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La suma: 24 + 16",
                "La resta: 16 - 24",
                "La multiplicación: 24 x 16",
                "El ejercicio ya ha terminado"
              ],
              "correcta": 0,
              "ayuda": "Ya solo queda una operación por hacer: 24 + 16.",
              "resultado": "Cálculo parcial: 24 + 16 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 24 + 16?",
              "opciones": [
                "8",
                "40",
                "50",
                "39"
              ],
              "correcta": 1,
              "ayuda": "Realiza la operación final: 24 + 16.",
              "resultado": "(8 - 4) x 6 + 16 = 40"
            }
          ]
        },
        {
          "id": 59,
          "enunciado": "Calcula 8 : 4 x 2",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La división: 8 : 4",
                "La multiplicación: 4 x 2",
                "La suma: 8 + 2",
                "Cualquiera en cualquier orden"
              ],
              "correcta": 0,
              "ayuda": "Cuando solo hay multiplicaciones y divisiones sin paréntesis, se resuelven siempre de izquierda a derecha.",
              "resultado": "Cálculo parcial: 8 : 4 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 8 : 4?",
              "opciones": [
                "32",
                "2",
                "1",
                "4"
              ],
              "correcta": 1,
              "ayuda": "Divide 8 entre 4.",
              "resultado": "2 x 2"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La multiplicación: 8 x 2",
                "La multiplicación: 2 x 2",
                "La división: 2 : 2",
                "No se puede seguir"
              ],
              "correcta": 1,
              "ayuda": "Solo queda resolver 2 x 2.",
              "resultado": "Cálculo parcial: 2 x 2 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 2 x 2?",
              "opciones": [
                "14",
                "2",
                "6",
                "4"
              ],
              "correcta": 3,
              "ayuda": "Multiplica 2 x 2.",
              "resultado": "8 : 4 x 2 = 4"
            }
          ]
        },
        {
          "id": 60,
          "enunciado": "Calcula 48 - (2 + 5) x 4",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "Cualquiera en cualquier orden",
                "La multiplicación: 5 x 4",
                "El paréntesis: (2 + 5)",
                "La resta: 48 - 2"
              ],
              "correcta": 2,
              "ayuda": "Los paréntesis siempre se resuelven en primer lugar, antes que restas o multiplicaciones.",
              "resultado": "Cálculo parcial: (2 + 5) ="
            },
            {
              "pregunta": "¿Cuál es el resultado de (2 + 5)?",
              "opciones": [
                "3",
                "8",
                "7",
                "6"
              ],
              "correcta": 2,
              "ayuda": "Suma 2 + 5.",
              "resultado": "48 - 7 x 4"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No se puede seguir",
                "La multiplicación: 7 x 4",
                "La resta: 48 - 7",
                "La resta: 7 - 48"
              ],
              "correcta": 1,
              "ayuda": "Primero paréntesis, luego multiplicaciones y divisiones, y al final sumas y restas.",
              "resultado": "Cálculo parcial: 7 x 4 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 7 x 4?",
              "opciones": [
                "35",
                "28",
                "18",
                "11"
              ],
              "correcta": 1,
              "ayuda": "Multiplica 7 x 4.",
              "resultado": "48 - 28"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La resta: 28 - 48",
                "No se puede seguir",
                "La suma: 48 + 28",
                "La resta: 48 - 28"
              ],
              "correcta": 3,
              "ayuda": "Solo queda una resta: 48 - 28. Recuerda que a 28 no le puedes restar 48 porque es mayor.",
              "resultado": "Cálculo parcial: 48 - 28 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 48 - 28?",
              "opciones": [
                "22",
                "20",
                "76",
                "19"
              ],
              "correcta": 1,
              "ayuda": "Resta 48 - 28.",
              "resultado": "48 - (2 + 5) x 4 = 20"
            }
          ]
        },
        {
          "id": 61,
          "enunciado": "Calcula 19 + 2 x 4",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La suma: 19 + 2",
                "La multiplicación: 2 x 4",
                "La resta: 4 - 19",
                "De izquierda a derecha siempre"
              ],
              "correcta": 1,
              "ayuda": "Recuerda la jerarquía: primero paréntesis, luego multiplicaciones y divisiones, y al final sumas y restas. Debes empezar por 2 x 4.",
              "resultado": "Cálculo parcial: 2 x 4 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 2 x 4?",
              "opciones": [
                "4",
                "8",
                "6",
                "18"
              ],
              "correcta": 1,
              "ayuda": "Calcula con cuidado 2 x 4.",
              "resultado": "19 + 8"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La suma: 8 + 2",
                "No se puede seguir",
                "La suma: 19 + 8",
                "Multiplicar por 4"
              ],
              "correcta": 2,
              "ayuda": "Solo queda una operación por realizar: 19 + 8.",
              "resultado": "Cálculo parcial: 19 + 8 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 19 + 8?",
              "opciones": [
                "28",
                "26",
                "152",
                "27"
              ],
              "correcta": 3,
              "ayuda": "Realiza la operación final: 19 + 8.",
              "resultado": "19 + 2 x 4 = 27"
            }
          ]
        },
        {
          "id": 62,
          "enunciado": "Calcula (4 + 24) : 4 + 20",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "Cualquiera en cualquier orden",
                "El paréntesis: (4 + 24)",
                "La división: 24 : 4",
                "La suma: 4 + 20"
              ],
              "correcta": 1,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre multiplicaciones, divisiones, sumas y restas.",
              "resultado": "Cálculo parcial: (4 + 24) ="
            },
            {
              "pregunta": "¿Cuál es el resultado de (4 + 24)?",
              "opciones": [
                "96",
                "27",
                "28",
                "29"
              ],
              "correcta": 2,
              "ayuda": "Resuelve la operación del interior del paréntesis: 4 + 24.",
              "resultado": "28 : 4 + 20"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No se puede seguir",
                "La división: 28 : 4",
                "La resta: 28 - 20",
                "La suma: 4 + 20"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: primero paréntesis, luego multiplicaciones y divisiones, y después sumas y restas. ",
              "resultado": "Cálculo parcial: 28 : 4 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 28 : 4?",
              "opciones": [
                "8",
                "6",
                "7",
                "112"
              ],
              "correcta": 2,
              "ayuda": "Calcula paso a paso 28 : 4.",
              "resultado": "7 + 20"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La suma: 7 + 20",
                "La suma: 7 + 4",
                "El ejercicio ya ha terminado",
                "La multiplicación: 7 x 20"
              ],
              "correcta": 0,
              "ayuda": "Ya solo queda una operación por hacer: 7 + 20.",
              "resultado": "Cálculo parcial: 7 + 20 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 7 + 20?",
              "opciones": [
                "140",
                "13",
                "27",
                "37"
              ],
              "correcta": 2,
              "ayuda": "Realiza la operación final: 7 + 20.",
              "resultado": "(4 + 24) : 4 + 20 = 27"
            }
          ]
        },
        {
          "id": 63,
          "enunciado": "Calcula 25 : 5 x 6",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La multiplicación: 5 x 6",
                "La suma: 25 + 6",
                "La división: 25 : 5",
                "Cualquiera en cualquier orden"
              ],
              "correcta": 2,
              "ayuda": "Cuando solo hay multiplicaciones y divisiones sin paréntesis, se resuelven siempre de izquierda a derecha.",
              "resultado": "Cálculo parcial: 25 : 5 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 25 : 5?",
              "opciones": [
                "4",
                "5",
                "7",
                "125"
              ],
              "correcta": 1,
              "ayuda": "Divide 25 entre 5.",
              "resultado": "5 x 6"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La división: 5 : 6",
                "La multiplicación: 25 x 6",
                "La multiplicación: 5 x 6",
                "No se puede seguir"
              ],
              "correcta": 2,
              "ayuda": "Solo queda resolver 5 x 6.",
              "resultado": "Cálculo parcial: 5 x 6 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 5 x 6?",
              "opciones": [
                "20",
                "30",
                "24",
                "35"
              ],
              "correcta": 1,
              "ayuda": "Multiplica 5 x 6.",
              "resultado": "25 : 5 x 6 = 30"
            }
          ]
        },
        {
          "id": 64,
          "enunciado": "Calcula 54 - (6 + 4) x 3",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La resta: 54 - 6",
                "El paréntesis: (6 + 4)",
                "Cualquiera en cualquier orden",
                "La multiplicación: 4 x 3"
              ],
              "correcta": 1,
              "ayuda": "Los paréntesis siempre se resuelven en primer lugar, antes que restas o multiplicaciones.",
              "resultado": "Cálculo parcial: (6 + 4) ="
            },
            {
              "pregunta": "¿Cuál es el resultado de (6 + 4)?",
              "opciones": [
                "20",
                "10",
                "11",
                "2"
              ],
              "correcta": 1,
              "ayuda": "Suma 6 + 4.",
              "resultado": "54 - 10 x 3"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La resta: 54 - 10",
                "La resta: 10 - 54",
                "No se puede seguir",
                "La multiplicación: 10 x 3"
              ],
              "correcta": 3,
              "ayuda": "Primero paréntesis, luego multiplicaciones y divisiones, y al final sumas y restas.",
              "resultado": "Cálculo parcial: 10 x 3 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 10 x 3?",
              "opciones": [
                "13",
                "30",
                "20",
                "27"
              ],
              "correcta": 1,
              "ayuda": "Multiplica 10 x 3.",
              "resultado": "54 - 30"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No se puede seguir",
                "La suma: 54 + 30",
                "La resta: 30 - 54",
                "La resta: 54 - 30"
              ],
              "correcta": 3,
              "ayuda": "Solo queda una resta: 54 - 30. Recuerda que a 30 no le puedes restar 54 porque es mayor.",
              "resultado": "Cálculo parcial: 54 - 30 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 54 - 30?",
              "opciones": [
                "24",
                "26",
                "84",
                "34"
              ],
              "correcta": 0,
              "ayuda": "Resta 54 - 30.",
              "resultado": "54 - (6 + 4) x 3 = 24"
            }
          ]
        },
        {
          "id": 65,
          "enunciado": "Calcula 18 + 2 x 4",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La multiplicación: 2 x 4",
                "La resta: 4 - 18",
                "La suma: 18 + 2",
                "De izquierda a derecha siempre"
              ],
              "correcta": 0,
              "ayuda": "Recuerda la jerarquía: primero paréntesis, luego multiplicaciones y divisiones, y al final sumas y restas. Debes empezar por 2 x 4.",
              "resultado": "Cálculo parcial: 2 x 4 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 2 x 4?",
              "opciones": [
                "10",
                "4",
                "8",
                "18"
              ],
              "correcta": 2,
              "ayuda": "Calcula con cuidado 2 x 4.",
              "resultado": "18 + 8"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "Multiplicar por 4",
                "La suma: 18 + 8",
                "La suma: 8 + 2",
                "No se puede seguir"
              ],
              "correcta": 1,
              "ayuda": "Solo queda una operación por realizar: 18 + 8.",
              "resultado": "Cálculo parcial: 18 + 8 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 18 + 8?",
              "opciones": [
                "10",
                "25",
                "27",
                "26"
              ],
              "correcta": 3,
              "ayuda": "Realiza la operación final: 18 + 8.",
              "resultado": "18 + 2 x 4 = 26"
            }
          ]
        },
        {
          "id": 66,
          "enunciado": "Calcula (5 + 5) x 3 - 6",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "Cualquiera en cualquier orden",
                "La resta: 3 - 6",
                "La multiplicación: 5 x 3",
                "El paréntesis: (5 + 5)"
              ],
              "correcta": 3,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre multiplicaciones, divisiones, sumas y restas.",
              "resultado": "Cálculo parcial: (5 + 5) ="
            },
            {
              "pregunta": "¿Cuál es el resultado de (5 + 5)?",
              "opciones": [
                "9",
                "11",
                "10",
                "0"
              ],
              "correcta": 2,
              "ayuda": "Resuelve la operación del interior del paréntesis: 5 + 5.",
              "resultado": "10 x 3 - 6"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No se puede seguir",
                "La resta: 10 - 6",
                "La multiplicación: 10 x 3",
                "La resta: 3 - 6"
              ],
              "correcta": 2,
              "ayuda": "Recuerda: primero paréntesis, luego multiplicaciones y divisiones, y después sumas y restas. Además, ¿puedes restar a 3 un número más grande (6)? No.",
              "resultado": "Cálculo parcial: 10 x 3 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 10 x 3?",
              "opciones": [
                "20",
                "27",
                "40",
                "30"
              ],
              "correcta": 3,
              "ayuda": "Calcula paso a paso 10 x 3.",
              "resultado": "30 - 6"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La resta: 30 - 6",
                "La resta: 6 - 30",
                "El ejercicio ya ha terminado",
                "La multiplicación: 30 x 6"
              ],
              "correcta": 0,
              "ayuda": "Ya solo queda una operación por hacer: 30 - 6.",
              "resultado": "Cálculo parcial: 30 - 6 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 30 - 6?",
              "opciones": [
                "23",
                "25",
                "24",
                "34"
              ],
              "correcta": 2,
              "ayuda": "Realiza la operación final: 30 - 6.",
              "resultado": "(5 + 5) x 3 - 6 = 24"
            }
          ]
        },
        {
          "id": 67,
          "enunciado": "Calcula (3 + 7) x 4 - 14",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "El paréntesis: (3 + 7)",
                "Cualquiera en cualquier orden",
                "La multiplicación: 7 x 4",
                "La resta: 4 - 14"
              ],
              "correcta": 0,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre cualquier otra operación.",
              "resultado": "Cálculo parcial: (3 + 7) ="
            },
            {
              "pregunta": "¿Cuál es el resultado de (3 + 7)?",
              "opciones": [
                "22",
                "6",
                "11",
                "10"
              ],
              "correcta": 3,
              "ayuda": "Suma 3 + 7.",
              "resultado": "10 x 4 - 14"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La resta: 4 - 14",
                "La multiplicación: 10 x 4",
                "No se puede seguir",
                "La resta: 10 - 14"
              ],
              "correcta": 1,
              "ayuda": "Primero paréntesis, luego multiplicaciones y divisiones, y al final sumas y restas. Además, ¿puedes restar a 4 un número más grande (14)?",
              "resultado": "Cálculo parcial: 10 x 4 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 10 x 4?",
              "opciones": [
                "14",
                "40",
                "400",
                "30"
              ],
              "correcta": 1,
              "ayuda": "Multiplica 10 x 4 (unidad seguida de ceros: añade un cero al 4).",
              "resultado": "40 - 14"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La resta: 40 - 14",
                "La resta: 14 - 40",
                "El ejercicio ya ha terminado",
                "La suma: 40 + 14"
              ],
              "correcta": 0,
              "ayuda": "Solo queda una operación por realizar: 40 - 14. Recuerda que a 14 no le puedes restar 40.",
              "resultado": "Cálculo parcial: 40 - 14 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 40 - 14?",
              "opciones": [
                "26",
                "16",
                "28",
                "36"
              ],
              "correcta": 0,
              "ayuda": "Calcula con cuidado 40 - 14.",
              "resultado": "(3 + 7) x 4 - 14 = 26"
            }
          ]
        },
        {
          "id": 68,
          "enunciado": "Calcula (28 + 2) : 5 + 18",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La división: 2 : 5",
                "El paréntesis: (28 + 2)",
                "Cualquiera en cualquier orden",
                "La suma: 5 + 18"
              ],
              "correcta": 1,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre multiplicaciones, divisiones, sumas y restas.",
              "resultado": "Cálculo parcial: (28 + 2) ="
            },
            {
              "pregunta": "¿Cuál es el resultado de (28 + 2)?",
              "opciones": [
                "26",
                "30",
                "56",
                "31"
              ],
              "correcta": 1,
              "ayuda": "Resuelve la operación del interior del paréntesis: 28 + 2.",
              "resultado": "30 : 5 + 18"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No se puede seguir",
                "La resta: 30 - 18",
                "La suma: 5 + 18",
                "La división: 30 : 5"
              ],
              "correcta": 3,
              "ayuda": "Recuerda: primero paréntesis, luego multiplicaciones y divisiones, y después sumas y restas. ",
              "resultado": "Cálculo parcial: 30 : 5 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 30 : 5?",
              "opciones": [
                "6",
                "150",
                "8",
                "5"
              ],
              "correcta": 0,
              "ayuda": "Calcula paso a paso 30 : 5.",
              "resultado": "6 + 18"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La suma: 6 + 5",
                "La suma: 6 + 18",
                "La multiplicación: 6 x 18",
                "El ejercicio ya ha terminado"
              ],
              "correcta": 1,
              "ayuda": "Ya solo queda una operación por hacer: 6 + 18.",
              "resultado": "Cálculo parcial: 6 + 18 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 6 + 18?",
              "opciones": [
                "23",
                "12",
                "24",
                "25"
              ],
              "correcta": 2,
              "ayuda": "Realiza la operación final: 6 + 18.",
              "resultado": "(28 + 2) : 5 + 18 = 24"
            }
          ]
        },
        {
          "id": 69,
          "enunciado": "Calcula 20 + 6 x (6 - 3)",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La suma: 20 + 6",
                "El paréntesis: (6 - 3)",
                "La multiplicación: 6 x 6",
                "Cualquiera en cualquier orden"
              ],
              "correcta": 1,
              "ayuda": "Los paréntesis siempre se resuelven antes que cualquier otra operación.",
              "resultado": "Cálculo parcial: (6 - 3) ="
            },
            {
              "pregunta": "¿Cuál es el resultado de (6 - 3)?",
              "opciones": [
                "5",
                "4",
                "9",
                "3"
              ],
              "correcta": 3,
              "ayuda": "Resta 6 - 3.",
              "resultado": "20 + 6 x 3"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No se puede seguir",
                "La multiplicación: 6 x 3",
                "La suma: 6 + 3",
                "La suma: 20 + 6"
              ],
              "correcta": 1,
              "ayuda": "La multiplicación tiene prioridad sobre la suma.",
              "resultado": "Cálculo parcial: 6 x 3 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 6 x 3?",
              "opciones": [
                "24",
                "9",
                "18",
                "8"
              ],
              "correcta": 2,
              "ayuda": "Multiplica 6 x 3.",
              "resultado": "20 + 18"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La suma: 20 + 18",
                "La resta: 18 - 20",
                "La multiplicación: 20 x 18",
                "No se puede seguir"
              ],
              "correcta": 0,
              "ayuda": "Ya solo queda realizar la suma final: 20 + 18.",
              "resultado": "Cálculo parcial: 20 + 18 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 20 + 18?",
              "opciones": [
                "38",
                "37",
                "39",
                "48"
              ],
              "correcta": 0,
              "ayuda": "Suma 20 + 18.",
              "resultado": "20 + 6 x (6 - 3) = 38"
            }
          ]
        },
        {
          "id": 70,
          "enunciado": "Calcula (15 - 7) x 7 + 24",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "Cualquiera en cualquier orden",
                "La multiplicación: 7 x 7",
                "La suma: 7 + 24",
                "El paréntesis: (15 - 7)"
              ],
              "correcta": 3,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre multiplicaciones, divisiones, sumas y restas.",
              "resultado": "Cálculo parcial: (15 - 7) ="
            },
            {
              "pregunta": "¿Cuál es el resultado de (15 - 7)?",
              "opciones": [
                "22",
                "7",
                "18",
                "8"
              ],
              "correcta": 3,
              "ayuda": "Resuelve la operación del interior del paréntesis: 15 - 7.",
              "resultado": "8 x 7 + 24"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La resta: 8 - 24",
                "La multiplicación: 8 x 7",
                "No se puede seguir",
                "La suma: 7 + 24"
              ],
              "correcta": 1,
              "ayuda": "Recuerda: primero paréntesis, luego multiplicaciones y divisiones, y después sumas y restas. ",
              "resultado": "Cálculo parcial: 8 x 7 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 8 x 7?",
              "opciones": [
                "66",
                "15",
                "46",
                "56"
              ],
              "correcta": 3,
              "ayuda": "Calcula paso a paso 8 x 7.",
              "resultado": "56 + 24"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "El ejercicio ya ha terminado",
                "La suma: 56 + 24",
                "La multiplicación: 56 x 24",
                "La resta: 24 - 56"
              ],
              "correcta": 1,
              "ayuda": "Ya solo queda una operación por hacer: 56 + 24.",
              "resultado": "Cálculo parcial: 56 + 24 ="
            },
            {
              "pregunta": "¿Cuál es el resultado de 56 + 24?",
              "opciones": [
                "80",
                "1344",
                "79",
                "32"
              ],
              "correcta": 0,
              "ayuda": "Realiza la operación final: 56 + 24.",
              "resultado": "(15 - 7) x 7 + 24 = 80"
            }
          ]
        }
      ]
    }
  ]
};
