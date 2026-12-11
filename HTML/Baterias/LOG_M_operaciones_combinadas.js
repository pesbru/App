window.DATOS_BATERIAS = {
  "baterias": [
    {
      "id": "ops_combinadas_01",
      "titulo": "Operaciones combinadas (Jerarquía paso a paso)",
      "descripcion": "Resolución guiada de operaciones combinadas con sumas, restas, multiplicaciones, divisiones y paréntesis.",
      "ejercicios": [
        {
          "id": 1,
          "enunciado": "Calcula 8 x 9 + 14 - 8 x 6",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "9 + 14",
                "14 - 8",
                "8 x 9 únicamente",
                "Hay dos operaciones con igual preferencia: 8 x 9 y 8 x 6."
              ],
              "correcta": 3,
              "ayuda": "Recuerda la jerarquía: primero se resuelven las multiplicaciones y divisiones.",
              "resultado": "Primero 8 x 9 y 8 x 6"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "72 y 48",
                "69 y 51",
                "76 y 45",
                "69 y 50"
              ],
              "correcta": 0,
              "ayuda": "Multiplica 8 x 9 por un lado y 8 x 6 por otro.",
              "resultado": "72 + 14 - 48"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "Aunque tienen igual prioridad, haz primero 72 + 14 (de izquierda a derecha, pues a 14 no le puedes quitar 48).",
                "14 - 48",
                "Todas a la vez",
                "No tiene solución"
              ],
              "correcta": 0,
              "ayuda": "Cuando solo quedan sumas y restas, se resuelven de izquierda a derecha.",
              "resultado": "86 - 48"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "38",
                "50",
                "36",
                "37"
              ],
              "correcta": 0,
              "ayuda": "Resta 86 - 48.",
              "resultado": "8 x 9 + 14 - 8 x 6 = 38"
            }
          ]
        },
        {
          "id": 2,
          "enunciado": "Calcula 7 x 3 + 10 - 6 x 4",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "Hay dos operaciones con igual preferencia: 7 x 3 y 6 x 4.",
                "7 x 3 únicamente",
                "3 + 10",
                "10 - 6"
              ],
              "correcta": 0,
              "ayuda": "Recuerda la jerarquía: primero se resuelven las multiplicaciones y divisiones.",
              "resultado": "Primero 7 x 3 y 6 x 4"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "23 y 27",
                "25 y 26",
                "18 y 26",
                "21 y 24"
              ],
              "correcta": 3,
              "ayuda": "Multiplica 7 x 3 por un lado y 6 x 4 por otro.",
              "resultado": "21 + 10 - 24"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No tiene solución",
                "10 - 24",
                "Todas a la vez",
                "Aunque tienen igual prioridad, haz primero 21 + 10 (de izquierda a derecha, pues a 10 no le puedes quitar 24)."
              ],
              "correcta": 3,
              "ayuda": "Cuando solo quedan sumas y restas, se resuelven de izquierda a derecha.",
              "resultado": "31 - 24"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "17",
                "15",
                "10",
                "7"
              ],
              "correcta": 3,
              "ayuda": "Resta 31 - 24.",
              "resultado": "7 x 3 + 10 - 6 x 4 = 7"
            }
          ]
        },
        {
          "id": 3,
          "enunciado": "Calcula 8 x 9 + 10 - 6 x 8",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "9 + 10",
                "Hay dos operaciones con igual preferencia: 8 x 9 y 6 x 8.",
                "10 - 6",
                "8 x 9 únicamente"
              ],
              "correcta": 1,
              "ayuda": "Recuerda la jerarquía: primero se resuelven las multiplicaciones y divisiones.",
              "resultado": "Primero 8 x 9 y 6 x 8"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "76 y 45",
                "76 y 51",
                "70 y 45",
                "72 y 48"
              ],
              "correcta": 3,
              "ayuda": "Multiplica 8 x 9 por un lado y 6 x 8 por otro.",
              "resultado": "72 + 10 - 48"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No tiene solución",
                "Aunque tienen igual prioridad, haz primero 72 + 10 (de izquierda a derecha, pues a 10 no le puedes quitar 48).",
                "Todas a la vez",
                "10 - 48"
              ],
              "correcta": 1,
              "ayuda": "Cuando solo quedan sumas y restas, se resuelven de izquierda a derecha.",
              "resultado": "82 - 48"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "40",
                "36",
                "34",
                "39"
              ],
              "correcta": 2,
              "ayuda": "Resta 82 - 48.",
              "resultado": "8 x 9 + 10 - 6 x 8 = 34"
            }
          ]
        },
        {
          "id": 4,
          "enunciado": "Calcula 6 x 9 + 14 - 5 x 5",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "6 x 9 únicamente",
                "14 - 5",
                "Hay dos operaciones con igual preferencia: 6 x 9 y 5 x 5.",
                "9 + 14"
              ],
              "correcta": 2,
              "ayuda": "Recuerda la jerarquía: primero se resuelven las multiplicaciones y divisiones.",
              "resultado": "Primero 6 x 9 y 5 x 5"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "52 y 29",
                "51 y 22",
                "57 y 29",
                "54 y 25"
              ],
              "correcta": 3,
              "ayuda": "Multiplica 6 x 9 por un lado y 5 x 5 por otro.",
              "resultado": "54 + 14 - 25"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "Todas a la vez",
                "14 - 25",
                "Aunque tienen igual prioridad, haz primero 54 + 14 (de izquierda a derecha, pues a 14 no le puedes quitar 25).",
                "No tiene solución"
              ],
              "correcta": 2,
              "ayuda": "Cuando solo quedan sumas y restas, se resuelven de izquierda a derecha.",
              "resultado": "68 - 25"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "46",
                "51",
                "45",
                "43"
              ],
              "correcta": 3,
              "ayuda": "Resta 68 - 25.",
              "resultado": "6 x 9 + 14 - 5 x 5 = 43"
            }
          ]
        },
        {
          "id": 5,
          "enunciado": "Calcula 6 x 7 + 9 - 8 x 2",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "6 x 7 únicamente",
                "7 + 9",
                "9 - 8",
                "Hay dos operaciones con igual preferencia: 6 x 7 y 8 x 2."
              ],
              "correcta": 3,
              "ayuda": "Recuerda la jerarquía: primero se resuelven las multiplicaciones y divisiones.",
              "resultado": "Primero 6 x 7 y 8 x 2"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "45 y 19",
                "39 y 18",
                "45 y 14",
                "42 y 16"
              ],
              "correcta": 3,
              "ayuda": "Multiplica 6 x 7 por un lado y 8 x 2 por otro.",
              "resultado": "42 + 9 - 16"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "Todas a la vez",
                "Aunque tienen igual prioridad, haz primero 42 + 9 (de izquierda a derecha, pues a 9 no le puedes quitar 16).",
                "No tiene solución",
                "9 - 16"
              ],
              "correcta": 1,
              "ayuda": "Cuando solo quedan sumas y restas, se resuelven de izquierda a derecha.",
              "resultado": "51 - 16"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "37",
                "31",
                "35",
                "47"
              ],
              "correcta": 2,
              "ayuda": "Resta 51 - 16.",
              "resultado": "6 x 7 + 9 - 8 x 2 = 35"
            }
          ]
        },
        {
          "id": 6,
          "enunciado": "Calcula 9 x 3 + 11 - 8 x 3",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "Hay dos operaciones con igual preferencia: 9 x 3 y 8 x 3.",
                "11 - 8",
                "9 x 3 únicamente",
                "3 + 11"
              ],
              "correcta": 0,
              "ayuda": "Recuerda la jerarquía: primero se resuelven las multiplicaciones y divisiones.",
              "resultado": "Primero 9 x 3 y 8 x 3"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "29 y 22",
                "24 y 26",
                "31 y 26",
                "27 y 24"
              ],
              "correcta": 3,
              "ayuda": "Multiplica 9 x 3 por un lado y 8 x 3 por otro.",
              "resultado": "27 + 11 - 24"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No tiene solución",
                "Todas a la vez",
                "Aunque tienen igual prioridad, haz primero 27 + 11 (de izquierda a derecha, pues a 11 no le puedes quitar 24).",
                "11 - 24"
              ],
              "correcta": 2,
              "ayuda": "Cuando solo quedan sumas y restas, se resuelven de izquierda a derecha.",
              "resultado": "38 - 24"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "14",
                "26",
                "18",
                "20"
              ],
              "correcta": 0,
              "ayuda": "Resta 38 - 24.",
              "resultado": "9 x 3 + 11 - 8 x 3 = 14"
            }
          ]
        },
        {
          "id": 7,
          "enunciado": "Calcula 6 x 8 + 8 - 8 x 3",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "8 - 8",
                "6 x 8 únicamente",
                "Hay dos operaciones con igual preferencia: 6 x 8 y 8 x 3.",
                "8 + 8"
              ],
              "correcta": 2,
              "ayuda": "Recuerda la jerarquía: primero se resuelven las multiplicaciones y divisiones.",
              "resultado": "Primero 6 x 8 y 8 x 3"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "45 y 21",
                "45 y 27",
                "48 y 24",
                "50 y 26"
              ],
              "correcta": 2,
              "ayuda": "Multiplica 6 x 8 por un lado y 8 x 3 por otro.",
              "resultado": "48 + 8 - 24"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "Todas a la vez",
                "8 - 24",
                "Aunque tienen igual prioridad, haz primero 48 + 8 (de izquierda a derecha, pues a 8 no le puedes quitar 24).",
                "No tiene solución"
              ],
              "correcta": 2,
              "ayuda": "Cuando solo quedan sumas y restas, se resuelven de izquierda a derecha.",
              "resultado": "56 - 24"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "32",
                "31",
                "44",
                "34"
              ],
              "correcta": 0,
              "ayuda": "Resta 56 - 24.",
              "resultado": "6 x 8 + 8 - 8 x 3 = 32"
            }
          ]
        },
        {
          "id": 8,
          "enunciado": "Calcula 4 x 4 + 11 - 6 x 3",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "4 x 4 únicamente",
                "4 + 11",
                "11 - 6",
                "Hay dos operaciones con igual preferencia: 4 x 4 y 6 x 3."
              ],
              "correcta": 3,
              "ayuda": "Recuerda la jerarquía: primero se resuelven las multiplicaciones y divisiones.",
              "resultado": "Primero 4 x 4 y 6 x 3"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "14 y 15",
                "19 y 22",
                "16 y 18",
                "20 y 21"
              ],
              "correcta": 2,
              "ayuda": "Multiplica 4 x 4 por un lado y 6 x 3 por otro.",
              "resultado": "16 + 11 - 18"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "11 - 18",
                "Aunque tienen igual prioridad, haz primero 16 + 11 (de izquierda a derecha, pues a 11 no le puedes quitar 18).",
                "No tiene solución",
                "Todas a la vez"
              ],
              "correcta": 1,
              "ayuda": "Cuando solo quedan sumas y restas, se resuelven de izquierda a derecha.",
              "resultado": "27 - 18"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "11",
                "19",
                "9",
                "17"
              ],
              "correcta": 2,
              "ayuda": "Resta 27 - 18.",
              "resultado": "4 x 4 + 11 - 6 x 3 = 9"
            }
          ]
        },
        {
          "id": 9,
          "enunciado": "Calcula 4 x 5 + 14 - 6 x 3",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "Hay dos operaciones con igual preferencia: 4 x 5 y 6 x 3.",
                "4 x 5 únicamente",
                "14 - 6",
                "5 + 14"
              ],
              "correcta": 0,
              "ayuda": "Recuerda la jerarquía: primero se resuelven las multiplicaciones y divisiones.",
              "resultado": "Primero 4 x 5 y 6 x 3"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "23 y 22",
                "23 y 20",
                "23 y 15",
                "20 y 18"
              ],
              "correcta": 3,
              "ayuda": "Multiplica 4 x 5 por un lado y 6 x 3 por otro.",
              "resultado": "20 + 14 - 18"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "Aunque tienen igual prioridad, haz primero 20 + 14 (de izquierda a derecha, pues a 14 no le puedes quitar 18).",
                "14 - 18",
                "Todas a la vez",
                "No tiene solución"
              ],
              "correcta": 0,
              "ayuda": "Cuando solo quedan sumas y restas, se resuelven de izquierda a derecha.",
              "resultado": "34 - 18"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "24",
                "26",
                "18",
                "16"
              ],
              "correcta": 3,
              "ayuda": "Resta 34 - 18.",
              "resultado": "4 x 5 + 14 - 6 x 3 = 16"
            }
          ]
        },
        {
          "id": 10,
          "enunciado": "Calcula 4 x 7 + 10 - 5 x 5",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "Hay dos operaciones con igual preferencia: 4 x 7 y 5 x 5.",
                "7 + 10",
                "10 - 5",
                "4 x 7 únicamente"
              ],
              "correcta": 0,
              "ayuda": "Recuerda la jerarquía: primero se resuelven las multiplicaciones y divisiones.",
              "resultado": "Primero 4 x 7 y 5 x 5"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "28 y 25",
                "25 y 28",
                "25 y 23",
                "26 y 22"
              ],
              "correcta": 0,
              "ayuda": "Multiplica 4 x 7 por un lado y 5 x 5 por otro.",
              "resultado": "28 + 10 - 25"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No tiene solución",
                "Aunque tienen igual prioridad, haz primero 28 + 10 (de izquierda a derecha, pues a 10 no le puedes quitar 25).",
                "10 - 25",
                "Todas a la vez"
              ],
              "correcta": 1,
              "ayuda": "Cuando solo quedan sumas y restas, se resuelven de izquierda a derecha.",
              "resultado": "38 - 25"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "12",
                "13",
                "16",
                "18"
              ],
              "correcta": 1,
              "ayuda": "Resta 38 - 25.",
              "resultado": "4 x 7 + 10 - 5 x 5 = 13"
            }
          ]
        },
        {
          "id": 11,
          "enunciado": "Calcula 5 x 6 + 11 - 4 x 7",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "11 - 4",
                "Hay dos operaciones con igual preferencia: 5 x 6 y 4 x 7.",
                "5 x 6 únicamente",
                "6 + 11"
              ],
              "correcta": 1,
              "ayuda": "Recuerda la jerarquía: primero se resuelven las multiplicaciones y divisiones.",
              "resultado": "Primero 5 x 6 y 4 x 7"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "30 y 28",
                "27 y 30",
                "28 y 25",
                "27 y 31"
              ],
              "correcta": 0,
              "ayuda": "Multiplica 5 x 6 por un lado y 4 x 7 por otro.",
              "resultado": "30 + 11 - 28"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "Aunque tienen igual prioridad, haz primero 30 + 11 (de izquierda a derecha, pues a 11 no le puedes quitar 28).",
                "Todas a la vez",
                "11 - 28",
                "No tiene solución"
              ],
              "correcta": 0,
              "ayuda": "Cuando solo quedan sumas y restas, se resuelven de izquierda a derecha.",
              "resultado": "41 - 28"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "25",
                "12",
                "13",
                "11"
              ],
              "correcta": 2,
              "ayuda": "Resta 41 - 28.",
              "resultado": "5 x 6 + 11 - 4 x 7 = 13"
            }
          ]
        },
        {
          "id": 12,
          "enunciado": "Calcula 6 x 8 + 2 - 2 x 2",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "2 - 2",
                "Hay dos operaciones con igual preferencia: 6 x 8 y 2 x 2.",
                "6 x 8 únicamente",
                "8 + 2"
              ],
              "correcta": 1,
              "ayuda": "Recuerda la jerarquía: primero se resuelven las multiplicaciones y divisiones.",
              "resultado": "Primero 6 x 8 y 2 x 2"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "45 y 1",
                "50 y 6",
                "52 y 8",
                "48 y 4"
              ],
              "correcta": 3,
              "ayuda": "Multiplica 6 x 8 por un lado y 2 x 2 por otro.",
              "resultado": "48 + 2 - 4"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No tiene solución",
                "Todas a la vez",
                "2 - 4",
                "Aunque tienen igual prioridad, haz primero 48 + 2 (de izquierda a derecha, pues a 2 no le puedes quitar 4)."
              ],
              "correcta": 3,
              "ayuda": "Cuando solo quedan sumas y restas, se resuelven de izquierda a derecha.",
              "resultado": "50 - 4"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "46",
                "50",
                "47",
                "48"
              ],
              "correcta": 0,
              "ayuda": "Resta 50 - 4.",
              "resultado": "6 x 8 + 2 - 2 x 2 = 46"
            }
          ]
        },
        {
          "id": 13,
          "enunciado": "Calcula 6 x 8 + 6 - 8 x 4",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "Hay dos operaciones con igual preferencia: 6 x 8 y 8 x 4.",
                "8 + 6",
                "6 - 8",
                "6 x 8 únicamente"
              ],
              "correcta": 0,
              "ayuda": "Recuerda la jerarquía: primero se resuelven las multiplicaciones y divisiones.",
              "resultado": "Primero 6 x 8 y 8 x 4"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "48 y 32",
                "50 y 34",
                "45 y 34",
                "51 y 34"
              ],
              "correcta": 0,
              "ayuda": "Multiplica 6 x 8 por un lado y 8 x 4 por otro.",
              "resultado": "48 + 6 - 32"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "Aunque tienen igual prioridad, haz primero 48 + 6 (de izquierda a derecha, pues a 6 no le puedes quitar 32).",
                "Todas a la vez",
                "No tiene solución",
                "6 - 32"
              ],
              "correcta": 0,
              "ayuda": "Cuando solo quedan sumas y restas, se resuelven de izquierda a derecha.",
              "resultado": "54 - 32"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "18",
                "28",
                "22",
                "17"
              ],
              "correcta": 2,
              "ayuda": "Resta 54 - 32.",
              "resultado": "6 x 8 + 6 - 8 x 4 = 22"
            }
          ]
        },
        {
          "id": 14,
          "enunciado": "Calcula 6 x 2 + 8 - 6 x 3",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "6 x 2 únicamente",
                "Hay dos operaciones con igual preferencia: 6 x 2 y 6 x 3.",
                "2 + 8",
                "8 - 6"
              ],
              "correcta": 1,
              "ayuda": "Recuerda la jerarquía: primero se resuelven las multiplicaciones y divisiones.",
              "resultado": "Primero 6 x 2 y 6 x 3"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "15 y 16",
                "10 y 16",
                "16 y 15",
                "12 y 18"
              ],
              "correcta": 3,
              "ayuda": "Multiplica 6 x 2 por un lado y 6 x 3 por otro.",
              "resultado": "12 + 8 - 18"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "Aunque tienen igual prioridad, haz primero 12 + 8 (de izquierda a derecha, pues a 8 no le puedes quitar 18).",
                "No tiene solución",
                "Todas a la vez",
                "8 - 18"
              ],
              "correcta": 0,
              "ayuda": "Cuando solo quedan sumas y restas, se resuelven de izquierda a derecha.",
              "resultado": "20 - 18"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "0",
                "5",
                "4",
                "2"
              ],
              "correcta": 3,
              "ayuda": "Resta 20 - 18.",
              "resultado": "6 x 2 + 8 - 6 x 3 = 2"
            }
          ]
        },
        {
          "id": 15,
          "enunciado": "Calcula 4 x 3 + 15 - 3 x 6",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "Hay dos operaciones con igual preferencia: 4 x 3 y 3 x 6.",
                "3 + 15",
                "15 - 3",
                "4 x 3 únicamente"
              ],
              "correcta": 0,
              "ayuda": "Recuerda la jerarquía: primero se resuelven las multiplicaciones y divisiones.",
              "resultado": "Primero 4 x 3 y 3 x 6"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "14 y 15",
                "9 y 16",
                "14 y 22",
                "12 y 18"
              ],
              "correcta": 3,
              "ayuda": "Multiplica 4 x 3 por un lado y 3 x 6 por otro.",
              "resultado": "12 + 15 - 18"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "Todas a la vez",
                "Aunque tienen igual prioridad, haz primero 12 + 15 (de izquierda a derecha, pues a 15 no le puedes quitar 18).",
                "No tiene solución",
                "15 - 18"
              ],
              "correcta": 1,
              "ayuda": "Cuando solo quedan sumas y restas, se resuelven de izquierda a derecha.",
              "resultado": "27 - 18"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "8",
                "9",
                "15",
                "17"
              ],
              "correcta": 1,
              "ayuda": "Resta 27 - 18.",
              "resultado": "4 x 3 + 15 - 3 x 6 = 9"
            }
          ]
        },
        {
          "id": 16,
          "enunciado": "Calcula 7 x 5 + 7 - 4 x 5",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "7 x 5 únicamente",
                "5 + 7",
                "7 - 4",
                "Hay dos operaciones con igual preferencia: 7 x 5 y 4 x 5."
              ],
              "correcta": 3,
              "ayuda": "Recuerda la jerarquía: primero se resuelven las multiplicaciones y divisiones.",
              "resultado": "Primero 7 x 5 y 4 x 5"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "38 y 18",
                "33 y 18",
                "39 y 22",
                "35 y 20"
              ],
              "correcta": 3,
              "ayuda": "Multiplica 7 x 5 por un lado y 4 x 5 por otro.",
              "resultado": "35 + 7 - 20"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "7 - 20",
                "No tiene solución",
                "Todas a la vez",
                "Aunque tienen igual prioridad, haz primero 35 + 7 (de izquierda a derecha, pues a 7 no le puedes quitar 20)."
              ],
              "correcta": 3,
              "ayuda": "Cuando solo quedan sumas y restas, se resuelven de izquierda a derecha.",
              "resultado": "42 - 20"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "20",
                "22",
                "17",
                "21"
              ],
              "correcta": 1,
              "ayuda": "Resta 42 - 20.",
              "resultado": "7 x 5 + 7 - 4 x 5 = 22"
            }
          ]
        },
        {
          "id": 17,
          "enunciado": "Calcula 8 x 7 + 10 - 4 x 4",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "7 + 10",
                "Hay dos operaciones con igual preferencia: 8 x 7 y 4 x 4.",
                "10 - 4",
                "8 x 7 únicamente"
              ],
              "correcta": 1,
              "ayuda": "Recuerda la jerarquía: primero se resuelven las multiplicaciones y divisiones.",
              "resultado": "Primero 8 x 7 y 4 x 4"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "54 y 18",
                "58 y 18",
                "56 y 16",
                "58 y 20"
              ],
              "correcta": 2,
              "ayuda": "Multiplica 8 x 7 por un lado y 4 x 4 por otro.",
              "resultado": "56 + 10 - 16"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "Aunque tienen igual prioridad, haz primero 56 + 10 (de izquierda a derecha, pues a 10 no le puedes quitar 16).",
                "10 - 16",
                "No tiene solución",
                "Todas a la vez"
              ],
              "correcta": 0,
              "ayuda": "Cuando solo quedan sumas y restas, se resuelven de izquierda a derecha.",
              "resultado": "66 - 16"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "50",
                "49",
                "51",
                "58"
              ],
              "correcta": 0,
              "ayuda": "Resta 66 - 16.",
              "resultado": "8 x 7 + 10 - 4 x 4 = 50"
            }
          ]
        },
        {
          "id": 18,
          "enunciado": "Calcula 2 x 7 + 3 - 4 x 4",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "Hay dos operaciones con igual preferencia: 2 x 7 y 4 x 4.",
                "2 x 7 únicamente",
                "3 - 4",
                "7 + 3"
              ],
              "correcta": 0,
              "ayuda": "Recuerda la jerarquía: primero se resuelven las multiplicaciones y divisiones.",
              "resultado": "Primero 2 x 7 y 4 x 4"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "11 y 18",
                "12 y 14",
                "18 y 20",
                "14 y 16"
              ],
              "correcta": 3,
              "ayuda": "Multiplica 2 x 7 por un lado y 4 x 4 por otro.",
              "resultado": "14 + 3 - 16"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "Todas a la vez",
                "No tiene solución",
                "3 - 16",
                "Aunque tienen igual prioridad, haz primero 14 + 3 (de izquierda a derecha, pues a 3 no le puedes quitar 16)."
              ],
              "correcta": 3,
              "ayuda": "Cuando solo quedan sumas y restas, se resuelven de izquierda a derecha.",
              "resultado": "17 - 16"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "3",
                "6",
                "0",
                "1"
              ],
              "correcta": 3,
              "ayuda": "Resta 17 - 16.",
              "resultado": "2 x 7 + 3 - 4 x 4 = 1"
            }
          ]
        },
        {
          "id": 19,
          "enunciado": "Calcula 6 x 6 + 14 - 7 x 3",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "6 x 6 únicamente",
                "14 - 7",
                "Hay dos operaciones con igual preferencia: 6 x 6 y 7 x 3.",
                "6 + 14"
              ],
              "correcta": 2,
              "ayuda": "Recuerda la jerarquía: primero se resuelven las multiplicaciones y divisiones.",
              "resultado": "Primero 6 x 6 y 7 x 3"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "38 y 23",
                "36 y 21",
                "39 y 24",
                "40 y 25"
              ],
              "correcta": 1,
              "ayuda": "Multiplica 6 x 6 por un lado y 7 x 3 por otro.",
              "resultado": "36 + 14 - 21"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No tiene solución",
                "14 - 21",
                "Todas a la vez",
                "Aunque tienen igual prioridad, haz primero 36 + 14 (de izquierda a derecha, pues a 14 no le puedes quitar 21)."
              ],
              "correcta": 3,
              "ayuda": "Cuando solo quedan sumas y restas, se resuelven de izquierda a derecha.",
              "resultado": "50 - 21"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "37",
                "30",
                "28",
                "29"
              ],
              "correcta": 3,
              "ayuda": "Resta 50 - 21.",
              "resultado": "6 x 6 + 14 - 7 x 3 = 29"
            }
          ]
        },
        {
          "id": 20,
          "enunciado": "Calcula 9 x 4 + 8 - 4 x 4",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "Hay dos operaciones con igual preferencia: 9 x 4 y 4 x 4.",
                "8 - 4",
                "4 + 8",
                "9 x 4 únicamente"
              ],
              "correcta": 0,
              "ayuda": "Recuerda la jerarquía: primero se resuelven las multiplicaciones y divisiones.",
              "resultado": "Primero 9 x 4 y 4 x 4"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "34 y 20",
                "36 y 16",
                "39 y 18",
                "38 y 14"
              ],
              "correcta": 1,
              "ayuda": "Multiplica 9 x 4 por un lado y 4 x 4 por otro.",
              "resultado": "36 + 8 - 16"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "Todas a la vez",
                "Aunque tienen igual prioridad, haz primero 36 + 8 (de izquierda a derecha, pues a 8 no le puedes quitar 16).",
                "8 - 16",
                "No tiene solución"
              ],
              "correcta": 1,
              "ayuda": "Cuando solo quedan sumas y restas, se resuelven de izquierda a derecha.",
              "resultado": "44 - 16"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "33",
                "18",
                "28",
                "29"
              ],
              "correcta": 2,
              "ayuda": "Resta 44 - 16.",
              "resultado": "9 x 4 + 8 - 4 x 4 = 28"
            }
          ]
        },
        {
          "id": 21,
          "enunciado": "Calcula 5 x 8 + 7 - 7 x 4",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "7 - 7",
                "Hay dos operaciones con igual preferencia: 5 x 8 y 7 x 4.",
                "8 + 7",
                "5 x 8 únicamente"
              ],
              "correcta": 1,
              "ayuda": "Recuerda la jerarquía: primero se resuelven las multiplicaciones y divisiones.",
              "resultado": "Primero 5 x 8 y 7 x 4"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "37 y 30",
                "38 y 30",
                "44 y 30",
                "40 y 28"
              ],
              "correcta": 3,
              "ayuda": "Multiplica 5 x 8 por un lado y 7 x 4 por otro.",
              "resultado": "40 + 7 - 28"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "7 - 28",
                "Aunque tienen igual prioridad, haz primero 40 + 7 (de izquierda a derecha, pues a 7 no le puedes quitar 28).",
                "Todas a la vez",
                "No tiene solución"
              ],
              "correcta": 1,
              "ayuda": "Cuando solo quedan sumas y restas, se resuelven de izquierda a derecha.",
              "resultado": "47 - 28"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "19",
                "24",
                "27",
                "16"
              ],
              "correcta": 0,
              "ayuda": "Resta 47 - 28.",
              "resultado": "5 x 8 + 7 - 7 x 4 = 19"
            }
          ]
        },
        {
          "id": 22,
          "enunciado": "Calcula 7 x 2 + 14 - 3 x 8",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "7 x 2 únicamente",
                "2 + 14",
                "14 - 3",
                "Hay dos operaciones con igual preferencia: 7 x 2 y 3 x 8."
              ],
              "correcta": 3,
              "ayuda": "Recuerda la jerarquía: primero se resuelven las multiplicaciones y divisiones.",
              "resultado": "Primero 7 x 2 y 3 x 8"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "11 y 28",
                "12 y 28",
                "14 y 24",
                "18 y 26"
              ],
              "correcta": 2,
              "ayuda": "Multiplica 7 x 2 por un lado y 3 x 8 por otro.",
              "resultado": "14 + 14 - 24"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "Aunque tienen igual prioridad, haz primero 14 + 14 (de izquierda a derecha, pues a 14 no le puedes quitar 24).",
                "14 - 24",
                "Todas a la vez",
                "No tiene solución"
              ],
              "correcta": 0,
              "ayuda": "Cuando solo quedan sumas y restas, se resuelven de izquierda a derecha.",
              "resultado": "28 - 24"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "8",
                "4",
                "9",
                "1"
              ],
              "correcta": 1,
              "ayuda": "Resta 28 - 24.",
              "resultado": "7 x 2 + 14 - 3 x 8 = 4"
            }
          ]
        },
        {
          "id": 23,
          "enunciado": "Calcula 5 x 9 + 12 - 7 x 4",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "5 x 9 únicamente",
                "Hay dos operaciones con igual preferencia: 5 x 9 y 7 x 4.",
                "9 + 12",
                "12 - 7"
              ],
              "correcta": 1,
              "ayuda": "Recuerda la jerarquía: primero se resuelven las multiplicaciones y divisiones.",
              "resultado": "Primero 5 x 9 y 7 x 4"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "45 y 28",
                "47 y 31",
                "49 y 31",
                "47 y 30"
              ],
              "correcta": 0,
              "ayuda": "Multiplica 5 x 9 por un lado y 7 x 4 por otro.",
              "resultado": "45 + 12 - 28"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No tiene solución",
                "Aunque tienen igual prioridad, haz primero 45 + 12 (de izquierda a derecha, pues a 12 no le puedes quitar 28).",
                "Todas a la vez",
                "12 - 28"
              ],
              "correcta": 1,
              "ayuda": "Cuando solo quedan sumas y restas, se resuelven de izquierda a derecha.",
              "resultado": "57 - 28"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "37",
                "28",
                "27",
                "29"
              ],
              "correcta": 3,
              "ayuda": "Resta 57 - 28.",
              "resultado": "5 x 9 + 12 - 7 x 4 = 29"
            }
          ]
        },
        {
          "id": 24,
          "enunciado": "Calcula 6 x 8 + 6 - 3 x 6",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "6 - 3",
                "Hay dos operaciones con igual preferencia: 6 x 8 y 3 x 6.",
                "8 + 6",
                "6 x 8 únicamente"
              ],
              "correcta": 1,
              "ayuda": "Recuerda la jerarquía: primero se resuelven las multiplicaciones y divisiones.",
              "resultado": "Primero 6 x 8 y 3 x 6"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "50 y 21",
                "48 y 18",
                "52 y 22",
                "52 y 15"
              ],
              "correcta": 1,
              "ayuda": "Multiplica 6 x 8 por un lado y 3 x 6 por otro.",
              "resultado": "48 + 6 - 18"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "Aunque tienen igual prioridad, haz primero 48 + 6 (de izquierda a derecha, pues a 6 no le puedes quitar 18).",
                "Todas a la vez",
                "6 - 18",
                "No tiene solución"
              ],
              "correcta": 0,
              "ayuda": "Cuando solo quedan sumas y restas, se resuelven de izquierda a derecha.",
              "resultado": "54 - 18"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "39",
                "31",
                "36",
                "46"
              ],
              "correcta": 2,
              "ayuda": "Resta 54 - 18.",
              "resultado": "6 x 8 + 6 - 3 x 6 = 36"
            }
          ]
        },
        {
          "id": 25,
          "enunciado": "Calcula 5 x 8 + 10 - 8 x 6",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "Hay dos operaciones con igual preferencia: 5 x 8 y 8 x 6.",
                "5 x 8 únicamente",
                "10 - 8",
                "8 + 10"
              ],
              "correcta": 0,
              "ayuda": "Recuerda la jerarquía: primero se resuelven las multiplicaciones y divisiones.",
              "resultado": "Primero 5 x 8 y 8 x 6"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "42 y 51",
                "42 y 50",
                "38 y 52",
                "40 y 48"
              ],
              "correcta": 3,
              "ayuda": "Multiplica 5 x 8 por un lado y 8 x 6 por otro.",
              "resultado": "40 + 10 - 48"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "Aunque tienen igual prioridad, haz primero 40 + 10 (de izquierda a derecha, pues a 10 no le puedes quitar 48).",
                "Todas a la vez",
                "No tiene solución",
                "10 - 48"
              ],
              "correcta": 0,
              "ayuda": "Cuando solo quedan sumas y restas, se resuelven de izquierda a derecha.",
              "resultado": "50 - 48"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "10",
                "2",
                "12",
                "8"
              ],
              "correcta": 1,
              "ayuda": "Resta 50 - 48.",
              "resultado": "5 x 8 + 10 - 8 x 6 = 2"
            }
          ]
        },
        {
          "id": 26,
          "enunciado": "Calcula 12 + 8 x 4 - 16 : 4",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "12 + 8",
                "4 - 16",
                "Hay dos operaciones con igual preferencia: 8 x 4 y 16 : 4.",
                "Solo 8 x 4"
              ],
              "correcta": 2,
              "ayuda": "Multiplicaciones y divisiones tienen la misma prioridad y van antes que sumas y restas.",
              "resultado": "Primero 8 x 4 y 16 : 4"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "30 y 6",
                "28 y 3",
                "32 y 4",
                "30 y 3"
              ],
              "correcta": 2,
              "ayuda": "Calcula 8 x 4 y divide 16 entre 4.",
              "resultado": "12 + 32 - 4"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "Primero 12 - 4",
                "De izquierda a derecha: primero 12 + 32.",
                "Todas a la vez",
                "Primero 32 - 4"
              ],
              "correcta": 1,
              "ayuda": "Al quedar solo suma y resta, opera de izquierda a derecha.",
              "resultado": "44 - 4"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "40",
                "39",
                "52",
                "43"
              ],
              "correcta": 0,
              "ayuda": "Resta 44 - 4.",
              "resultado": "12 + 8 x 4 - 16 : 4 = 40"
            }
          ]
        },
        {
          "id": 27,
          "enunciado": "Calcula 8 + 4 x 3 - 18 : 2",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "3 - 18",
                "Solo 4 x 3",
                "Hay dos operaciones con igual preferencia: 4 x 3 y 18 : 2.",
                "8 + 4"
              ],
              "correcta": 2,
              "ayuda": "Multiplicaciones y divisiones tienen la misma prioridad y van antes que sumas y restas.",
              "resultado": "Primero 4 x 3 y 18 : 2"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "14 y 12",
                "12 y 9",
                "8 y 8",
                "14 y 10"
              ],
              "correcta": 1,
              "ayuda": "Calcula 4 x 3 y divide 18 entre 2.",
              "resultado": "8 + 12 - 9"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "Todas a la vez",
                "Primero 8 - 9",
                "Primero 12 - 9",
                "De izquierda a derecha: primero 8 + 12."
              ],
              "correcta": 3,
              "ayuda": "Al quedar solo suma y resta, opera de izquierda a derecha.",
              "resultado": "20 - 9"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "13",
                "8",
                "11",
                "16"
              ],
              "correcta": 2,
              "ayuda": "Resta 20 - 9.",
              "resultado": "8 + 4 x 3 - 18 : 2 = 11"
            }
          ]
        },
        {
          "id": 28,
          "enunciado": "Calcula 17 + 7 x 5 - 63 : 9",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "17 + 7",
                "Solo 7 x 5",
                "Hay dos operaciones con igual preferencia: 7 x 5 y 63 : 9.",
                "5 - 63"
              ],
              "correcta": 2,
              "ayuda": "Multiplicaciones y divisiones tienen la misma prioridad y van antes que sumas y restas.",
              "resultado": "Primero 7 x 5 y 63 : 9"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "33 y 6",
                "38 y 5",
                "35 y 7",
                "40 y 10"
              ],
              "correcta": 2,
              "ayuda": "Calcula 7 x 5 y divide 63 entre 9.",
              "resultado": "17 + 35 - 7"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "De izquierda a derecha: primero 17 + 35.",
                "Primero 17 - 7",
                "Primero 35 - 7",
                "Todas a la vez"
              ],
              "correcta": 0,
              "ayuda": "Al quedar solo suma y resta, opera de izquierda a derecha.",
              "resultado": "52 - 7"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "46",
                "42",
                "45",
                "50"
              ],
              "correcta": 2,
              "ayuda": "Resta 52 - 7.",
              "resultado": "17 + 7 x 5 - 63 : 9 = 45"
            }
          ]
        },
        {
          "id": 29,
          "enunciado": "Calcula 8 + 7 x 7 - 36 : 6",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "Hay dos operaciones con igual preferencia: 7 x 7 y 36 : 6.",
                "8 + 7",
                "7 - 36",
                "Solo 7 x 7"
              ],
              "correcta": 0,
              "ayuda": "Multiplicaciones y divisiones tienen la misma prioridad y van antes que sumas y restas.",
              "resultado": "Primero 7 x 7 y 36 : 6"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "49 y 6",
                "51 y 8",
                "52 y 9",
                "52 y 7"
              ],
              "correcta": 0,
              "ayuda": "Calcula 7 x 7 y divide 36 entre 6.",
              "resultado": "8 + 49 - 6"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "Primero 49 - 6",
                "Primero 8 - 6",
                "De izquierda a derecha: primero 8 + 49.",
                "Todas a la vez"
              ],
              "correcta": 2,
              "ayuda": "Al quedar solo suma y resta, opera de izquierda a derecha.",
              "resultado": "57 - 6"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "51",
                "52",
                "55",
                "56"
              ],
              "correcta": 0,
              "ayuda": "Resta 57 - 6.",
              "resultado": "8 + 7 x 7 - 36 : 6 = 51"
            }
          ]
        },
        {
          "id": 30,
          "enunciado": "Calcula 12 + 7 x 2 - 81 : 9",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "2 - 81",
                "12 + 7",
                "Hay dos operaciones con igual preferencia: 7 x 2 y 81 : 9.",
                "Solo 7 x 2"
              ],
              "correcta": 2,
              "ayuda": "Multiplicaciones y divisiones tienen la misma prioridad y van antes que sumas y restas.",
              "resultado": "Primero 7 x 2 y 81 : 9"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "14 y 9",
                "10 y 7",
                "16 y 10",
                "19 y 7"
              ],
              "correcta": 0,
              "ayuda": "Calcula 7 x 2 y divide 81 entre 9.",
              "resultado": "12 + 14 - 9"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "De izquierda a derecha: primero 12 + 14.",
                "Primero 12 - 9",
                "Todas a la vez",
                "Primero 14 - 9"
              ],
              "correcta": 0,
              "ayuda": "Al quedar solo suma y resta, opera de izquierda a derecha.",
              "resultado": "26 - 9"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "21",
                "20",
                "17",
                "19"
              ],
              "correcta": 2,
              "ayuda": "Resta 26 - 9.",
              "resultado": "12 + 7 x 2 - 81 : 9 = 17"
            }
          ]
        },
        {
          "id": 31,
          "enunciado": "Calcula 8 + 2 x 2 - 24 : 8",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "8 + 2",
                "Hay dos operaciones con igual preferencia: 2 x 2 y 24 : 8.",
                "Solo 2 x 2",
                "2 - 24"
              ],
              "correcta": 1,
              "ayuda": "Multiplicaciones y divisiones tienen la misma prioridad y van antes que sumas y restas.",
              "resultado": "Primero 2 x 2 y 24 : 8"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "6 y 5",
                "6 y 2",
                "4 y 3",
                "9 y 1"
              ],
              "correcta": 2,
              "ayuda": "Calcula 2 x 2 y divide 24 entre 8.",
              "resultado": "8 + 4 - 3"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "Primero 8 - 3",
                "Primero 4 - 3",
                "De izquierda a derecha: primero 8 + 4.",
                "Todas a la vez"
              ],
              "correcta": 2,
              "ayuda": "Al quedar solo suma y resta, opera de izquierda a derecha.",
              "resultado": "12 - 3"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "12",
                "19",
                "8",
                "9"
              ],
              "correcta": 3,
              "ayuda": "Resta 12 - 3.",
              "resultado": "8 + 2 x 2 - 24 : 8 = 9"
            }
          ]
        },
        {
          "id": 32,
          "enunciado": "Calcula 11 + 6 x 3 - 45 : 9",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "Hay dos operaciones con igual preferencia: 6 x 3 y 45 : 9.",
                "3 - 45",
                "Solo 6 x 3",
                "11 + 6"
              ],
              "correcta": 0,
              "ayuda": "Multiplicaciones y divisiones tienen la misma prioridad y van antes que sumas y restas.",
              "resultado": "Primero 6 x 3 y 45 : 9"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "14 y 7",
                "23 y 7",
                "18 y 5",
                "21 y 8"
              ],
              "correcta": 2,
              "ayuda": "Calcula 6 x 3 y divide 45 entre 9.",
              "resultado": "11 + 18 - 5"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "Primero 11 - 5",
                "Todas a la vez",
                "Primero 18 - 5",
                "De izquierda a derecha: primero 11 + 18."
              ],
              "correcta": 3,
              "ayuda": "Al quedar solo suma y resta, opera de izquierda a derecha.",
              "resultado": "29 - 5"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "34",
                "24",
                "27",
                "21"
              ],
              "correcta": 1,
              "ayuda": "Resta 29 - 5.",
              "resultado": "11 + 6 x 3 - 45 : 9 = 24"
            }
          ]
        },
        {
          "id": 33,
          "enunciado": "Calcula 4 + 4 x 6 - 12 : 4",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "6 - 12",
                "Hay dos operaciones con igual preferencia: 4 x 6 y 12 : 4.",
                "4 + 4",
                "Solo 4 x 6"
              ],
              "correcta": 1,
              "ayuda": "Multiplicaciones y divisiones tienen la misma prioridad y van antes que sumas y restas.",
              "resultado": "Primero 4 x 6 y 12 : 4"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "29 y 2",
                "20 y 1",
                "27 y 5",
                "24 y 3"
              ],
              "correcta": 3,
              "ayuda": "Calcula 4 x 6 y divide 12 entre 4.",
              "resultado": "4 + 24 - 3"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "De izquierda a derecha: primero 4 + 24.",
                "Primero 4 - 3",
                "Primero 24 - 3",
                "Todas a la vez"
              ],
              "correcta": 0,
              "ayuda": "Al quedar solo suma y resta, opera de izquierda a derecha.",
              "resultado": "28 - 3"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "25",
                "33",
                "21",
                "23"
              ],
              "correcta": 0,
              "ayuda": "Resta 28 - 3.",
              "resultado": "4 + 4 x 6 - 12 : 4 = 25"
            }
          ]
        },
        {
          "id": 34,
          "enunciado": "Calcula 12 + 3 x 2 - 15 : 5",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "2 - 15",
                "12 + 3",
                "Solo 3 x 2",
                "Hay dos operaciones con igual preferencia: 3 x 2 y 15 : 5."
              ],
              "correcta": 3,
              "ayuda": "Multiplicaciones y divisiones tienen la misma prioridad y van antes que sumas y restas.",
              "resultado": "Primero 3 x 2 y 15 : 5"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "4 y 5",
                "6 y 3",
                "11 y 1",
                "8 y 5"
              ],
              "correcta": 1,
              "ayuda": "Calcula 3 x 2 y divide 15 entre 5.",
              "resultado": "12 + 6 - 3"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "De izquierda a derecha: primero 12 + 6.",
                "Primero 6 - 3",
                "Primero 12 - 3",
                "Todas a la vez"
              ],
              "correcta": 0,
              "ayuda": "Al quedar solo suma y resta, opera de izquierda a derecha.",
              "resultado": "18 - 3"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "12",
                "5",
                "15",
                "13"
              ],
              "correcta": 2,
              "ayuda": "Resta 18 - 3.",
              "resultado": "12 + 3 x 2 - 15 : 5 = 15"
            }
          ]
        },
        {
          "id": 35,
          "enunciado": "Calcula 19 + 4 x 2 - 20 : 4",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "Solo 4 x 2",
                "2 - 20",
                "19 + 4",
                "Hay dos operaciones con igual preferencia: 4 x 2 y 20 : 4."
              ],
              "correcta": 3,
              "ayuda": "Multiplicaciones y divisiones tienen la misma prioridad y van antes que sumas y restas.",
              "resultado": "Primero 4 x 2 y 20 : 4"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "11 y 7",
                "6 y 8",
                "8 y 5",
                "4 y 4"
              ],
              "correcta": 2,
              "ayuda": "Calcula 4 x 2 y divide 20 entre 4.",
              "resultado": "19 + 8 - 5"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "Todas a la vez",
                "Primero 8 - 5",
                "Primero 19 - 5",
                "De izquierda a derecha: primero 19 + 8."
              ],
              "correcta": 3,
              "ayuda": "Al quedar solo suma y resta, opera de izquierda a derecha.",
              "resultado": "27 - 5"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "22",
                "27",
                "24",
                "26"
              ],
              "correcta": 0,
              "ayuda": "Resta 27 - 5.",
              "resultado": "19 + 4 x 2 - 20 : 4 = 22"
            }
          ]
        },
        {
          "id": 36,
          "enunciado": "Calcula 9 + 6 x 3 - 56 : 7",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "3 - 56",
                "9 + 6",
                "Hay dos operaciones con igual preferencia: 6 x 3 y 56 : 7.",
                "Solo 6 x 3"
              ],
              "correcta": 2,
              "ayuda": "Multiplicaciones y divisiones tienen la misma prioridad y van antes que sumas y restas.",
              "resultado": "Primero 6 x 3 y 56 : 7"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "14 y 9",
                "14 y 7",
                "18 y 8",
                "21 y 6"
              ],
              "correcta": 2,
              "ayuda": "Calcula 6 x 3 y divide 56 entre 7.",
              "resultado": "9 + 18 - 8"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "De izquierda a derecha: primero 9 + 18.",
                "Todas a la vez",
                "Primero 18 - 8",
                "Primero 9 - 8"
              ],
              "correcta": 0,
              "ayuda": "Al quedar solo suma y resta, opera de izquierda a derecha.",
              "resultado": "27 - 8"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "14",
                "19",
                "22",
                "15"
              ],
              "correcta": 1,
              "ayuda": "Resta 27 - 8.",
              "resultado": "9 + 6 x 3 - 56 : 7 = 19"
            }
          ]
        },
        {
          "id": 37,
          "enunciado": "Calcula 19 + 7 x 5 - 49 : 7",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "5 - 49",
                "Hay dos operaciones con igual preferencia: 7 x 5 y 49 : 7.",
                "Solo 7 x 5",
                "19 + 7"
              ],
              "correcta": 1,
              "ayuda": "Multiplicaciones y divisiones tienen la misma prioridad y van antes que sumas y restas.",
              "resultado": "Primero 7 x 5 y 49 : 7"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "37 y 6",
                "33 y 8",
                "35 y 7",
                "31 y 9"
              ],
              "correcta": 2,
              "ayuda": "Calcula 7 x 5 y divide 49 entre 7.",
              "resultado": "19 + 35 - 7"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "Primero 19 - 7",
                "De izquierda a derecha: primero 19 + 35.",
                "Todas a la vez",
                "Primero 35 - 7"
              ],
              "correcta": 1,
              "ayuda": "Al quedar solo suma y resta, opera de izquierda a derecha.",
              "resultado": "54 - 7"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "53",
                "51",
                "47",
                "49"
              ],
              "correcta": 2,
              "ayuda": "Resta 54 - 7.",
              "resultado": "19 + 7 x 5 - 49 : 7 = 47"
            }
          ]
        },
        {
          "id": 38,
          "enunciado": "Calcula 9 + 6 x 6 - 27 : 9",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "6 - 27",
                "Solo 6 x 6",
                "Hay dos operaciones con igual preferencia: 6 x 6 y 27 : 9.",
                "9 + 6"
              ],
              "correcta": 2,
              "ayuda": "Multiplicaciones y divisiones tienen la misma prioridad y van antes que sumas y restas.",
              "resultado": "Primero 6 x 6 y 27 : 9"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "36 y 3",
                "39 y 4",
                "41 y 6",
                "38 y 2"
              ],
              "correcta": 0,
              "ayuda": "Calcula 6 x 6 y divide 27 entre 9.",
              "resultado": "9 + 36 - 3"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "Primero 9 - 3",
                "Primero 36 - 3",
                "De izquierda a derecha: primero 9 + 36.",
                "Todas a la vez"
              ],
              "correcta": 2,
              "ayuda": "Al quedar solo suma y resta, opera de izquierda a derecha.",
              "resultado": "45 - 3"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "46",
                "37",
                "42",
                "44"
              ],
              "correcta": 2,
              "ayuda": "Resta 45 - 3.",
              "resultado": "9 + 6 x 6 - 27 : 9 = 42"
            }
          ]
        },
        {
          "id": 39,
          "enunciado": "Calcula 18 + 8 x 2 - 48 : 8",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "18 + 8",
                "Solo 8 x 2",
                "2 - 48",
                "Hay dos operaciones con igual preferencia: 8 x 2 y 48 : 8."
              ],
              "correcta": 3,
              "ayuda": "Multiplicaciones y divisiones tienen la misma prioridad y van antes que sumas y restas.",
              "resultado": "Primero 8 x 2 y 48 : 8"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "21 y 8",
                "16 y 6",
                "19 y 7",
                "18 y 8"
              ],
              "correcta": 1,
              "ayuda": "Calcula 8 x 2 y divide 48 entre 8.",
              "resultado": "18 + 16 - 6"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "Todas a la vez",
                "Primero 18 - 6",
                "De izquierda a derecha: primero 18 + 16.",
                "Primero 16 - 6"
              ],
              "correcta": 2,
              "ayuda": "Al quedar solo suma y resta, opera de izquierda a derecha.",
              "resultado": "34 - 6"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "36",
                "26",
                "34",
                "28"
              ],
              "correcta": 3,
              "ayuda": "Resta 34 - 6.",
              "resultado": "18 + 8 x 2 - 48 : 8 = 28"
            }
          ]
        },
        {
          "id": 40,
          "enunciado": "Calcula 9 + 8 x 2 - 40 : 5",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "9 + 8",
                "Hay dos operaciones con igual preferencia: 8 x 2 y 40 : 5.",
                "Solo 8 x 2",
                "2 - 40"
              ],
              "correcta": 1,
              "ayuda": "Multiplicaciones y divisiones tienen la misma prioridad y van antes que sumas y restas.",
              "resultado": "Primero 8 x 2 y 40 : 5"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "14 y 11",
                "21 y 10",
                "21 y 9",
                "16 y 8"
              ],
              "correcta": 3,
              "ayuda": "Calcula 8 x 2 y divide 40 entre 5.",
              "resultado": "9 + 16 - 8"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "De izquierda a derecha: primero 9 + 16.",
                "Primero 16 - 8",
                "Todas a la vez",
                "Primero 9 - 8"
              ],
              "correcta": 0,
              "ayuda": "Al quedar solo suma y resta, opera de izquierda a derecha.",
              "resultado": "25 - 8"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "13",
                "17",
                "15",
                "20"
              ],
              "correcta": 1,
              "ayuda": "Resta 25 - 8.",
              "resultado": "9 + 8 x 2 - 40 : 5 = 17"
            }
          ]
        },
        {
          "id": 41,
          "enunciado": "Calcula 13 + 3 x 8 - 32 : 8",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "13 + 3",
                "Solo 3 x 8",
                "8 - 32",
                "Hay dos operaciones con igual preferencia: 3 x 8 y 32 : 8."
              ],
              "correcta": 3,
              "ayuda": "Multiplicaciones y divisiones tienen la misma prioridad y van antes que sumas y restas.",
              "resultado": "Primero 3 x 8 y 32 : 8"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "20 y 7",
                "29 y 7",
                "24 y 4",
                "26 y 2"
              ],
              "correcta": 2,
              "ayuda": "Calcula 3 x 8 y divide 32 entre 8.",
              "resultado": "13 + 24 - 4"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "Primero 13 - 4",
                "Todas a la vez",
                "Primero 24 - 4",
                "De izquierda a derecha: primero 13 + 24."
              ],
              "correcta": 3,
              "ayuda": "Al quedar solo suma y resta, opera de izquierda a derecha.",
              "resultado": "37 - 4"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "41",
                "33",
                "43",
                "38"
              ],
              "correcta": 1,
              "ayuda": "Resta 37 - 4.",
              "resultado": "13 + 3 x 8 - 32 : 8 = 33"
            }
          ]
        },
        {
          "id": 42,
          "enunciado": "Calcula 20 + 3 x 2 - 64 : 8",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "20 + 3",
                "2 - 64",
                "Solo 3 x 2",
                "Hay dos operaciones con igual preferencia: 3 x 2 y 64 : 8."
              ],
              "correcta": 3,
              "ayuda": "Multiplicaciones y divisiones tienen la misma prioridad y van antes que sumas y restas.",
              "resultado": "Primero 3 x 2 y 64 : 8"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "8 y 6",
                "4 y 11",
                "6 y 8",
                "11 y 10"
              ],
              "correcta": 2,
              "ayuda": "Calcula 3 x 2 y divide 64 entre 8.",
              "resultado": "20 + 6 - 8"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "Primero 6 - 8",
                "Primero 20 - 8",
                "De izquierda a derecha: primero 20 + 6.",
                "Todas a la vez"
              ],
              "correcta": 2,
              "ayuda": "Al quedar solo suma y resta, opera de izquierda a derecha.",
              "resultado": "26 - 8"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "28",
                "20",
                "14",
                "18"
              ],
              "correcta": 3,
              "ayuda": "Resta 26 - 8.",
              "resultado": "20 + 3 x 2 - 64 : 8 = 18"
            }
          ]
        },
        {
          "id": 43,
          "enunciado": "Calcula 15 + 2 x 6 - 9 : 3",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "Solo 2 x 6",
                "6 - 9",
                "Hay dos operaciones con igual preferencia: 2 x 6 y 9 : 3.",
                "15 + 2"
              ],
              "correcta": 2,
              "ayuda": "Multiplicaciones y divisiones tienen la misma prioridad y van antes que sumas y restas.",
              "resultado": "Primero 2 x 6 y 9 : 3"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "17 y 4",
                "17 y 1",
                "8 y 5",
                "12 y 3"
              ],
              "correcta": 3,
              "ayuda": "Calcula 2 x 6 y divide 9 entre 3.",
              "resultado": "15 + 12 - 3"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "Todas a la vez",
                "De izquierda a derecha: primero 15 + 12.",
                "Primero 12 - 3",
                "Primero 15 - 3"
              ],
              "correcta": 1,
              "ayuda": "Al quedar solo suma y resta, opera de izquierda a derecha.",
              "resultado": "27 - 3"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "19",
                "32",
                "24",
                "36"
              ],
              "correcta": 2,
              "ayuda": "Resta 27 - 3.",
              "resultado": "15 + 2 x 6 - 9 : 3 = 24"
            }
          ]
        },
        {
          "id": 44,
          "enunciado": "Calcula 18 + 7 x 5 - 9 : 3",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "18 + 7",
                "Hay dos operaciones con igual preferencia: 7 x 5 y 9 : 3.",
                "Solo 7 x 5",
                "5 - 9"
              ],
              "correcta": 1,
              "ayuda": "Multiplicaciones y divisiones tienen la misma prioridad y van antes que sumas y restas.",
              "resultado": "Primero 7 x 5 y 9 : 3"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "37 y 6",
                "35 y 3",
                "33 y 1",
                "31 y 4"
              ],
              "correcta": 1,
              "ayuda": "Calcula 7 x 5 y divide 9 entre 3.",
              "resultado": "18 + 35 - 3"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "Primero 18 - 3",
                "Todas a la vez",
                "Primero 35 - 3",
                "De izquierda a derecha: primero 18 + 35."
              ],
              "correcta": 3,
              "ayuda": "Al quedar solo suma y resta, opera de izquierda a derecha.",
              "resultado": "53 - 3"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "50",
                "45",
                "46",
                "58"
              ],
              "correcta": 0,
              "ayuda": "Resta 53 - 3.",
              "resultado": "18 + 7 x 5 - 9 : 3 = 50"
            }
          ]
        },
        {
          "id": 45,
          "enunciado": "Calcula 17 + 2 x 5 - 18 : 9",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "17 + 2",
                "Solo 2 x 5",
                "5 - 18",
                "Hay dos operaciones con igual preferencia: 2 x 5 y 18 : 9."
              ],
              "correcta": 3,
              "ayuda": "Multiplicaciones y divisiones tienen la misma prioridad y van antes que sumas y restas.",
              "resultado": "Primero 2 x 5 y 18 : 9"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "12 y 5",
                "15 y 1",
                "13 y 1",
                "10 y 2"
              ],
              "correcta": 3,
              "ayuda": "Calcula 2 x 5 y divide 18 entre 9.",
              "resultado": "17 + 10 - 2"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "De izquierda a derecha: primero 17 + 10.",
                "Primero 17 - 2",
                "Primero 10 - 2",
                "Todas a la vez"
              ],
              "correcta": 0,
              "ayuda": "Al quedar solo suma y resta, opera de izquierda a derecha.",
              "resultado": "27 - 2"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "25",
                "33",
                "29",
                "23"
              ],
              "correcta": 0,
              "ayuda": "Resta 27 - 2.",
              "resultado": "17 + 2 x 5 - 18 : 9 = 25"
            }
          ]
        },
        {
          "id": 46,
          "enunciado": "Calcula 11 + 4 x 8 - 24 : 3",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "Hay dos operaciones con igual preferencia: 4 x 8 y 24 : 3.",
                "8 - 24",
                "Solo 4 x 8",
                "11 + 4"
              ],
              "correcta": 0,
              "ayuda": "Multiplicaciones y divisiones tienen la misma prioridad y van antes que sumas y restas.",
              "resultado": "Primero 4 x 8 y 24 : 3"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "37 y 11",
                "32 y 8",
                "34 y 7",
                "34 y 10"
              ],
              "correcta": 1,
              "ayuda": "Calcula 4 x 8 y divide 24 entre 3.",
              "resultado": "11 + 32 - 8"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "De izquierda a derecha: primero 11 + 32.",
                "Todas a la vez",
                "Primero 32 - 8",
                "Primero 11 - 8"
              ],
              "correcta": 0,
              "ayuda": "Al quedar solo suma y resta, opera de izquierda a derecha.",
              "resultado": "43 - 8"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "33",
                "37",
                "38",
                "35"
              ],
              "correcta": 3,
              "ayuda": "Resta 43 - 8.",
              "resultado": "11 + 4 x 8 - 24 : 3 = 35"
            }
          ]
        },
        {
          "id": 47,
          "enunciado": "Calcula 10 + 7 x 8 - 36 : 9",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "10 + 7",
                "8 - 36",
                "Hay dos operaciones con igual preferencia: 7 x 8 y 36 : 9.",
                "Solo 7 x 8"
              ],
              "correcta": 2,
              "ayuda": "Multiplicaciones y divisiones tienen la misma prioridad y van antes que sumas y restas.",
              "resultado": "Primero 7 x 8 y 36 : 9"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "52 y 7",
                "56 y 4",
                "54 y 2",
                "58 y 5"
              ],
              "correcta": 1,
              "ayuda": "Calcula 7 x 8 y divide 36 entre 9.",
              "resultado": "10 + 56 - 4"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "Todas a la vez",
                "Primero 56 - 4",
                "De izquierda a derecha: primero 10 + 56.",
                "Primero 10 - 4"
              ],
              "correcta": 2,
              "ayuda": "Al quedar solo suma y resta, opera de izquierda a derecha.",
              "resultado": "66 - 4"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "67",
                "61",
                "63",
                "62"
              ],
              "correcta": 3,
              "ayuda": "Resta 66 - 4.",
              "resultado": "10 + 7 x 8 - 36 : 9 = 62"
            }
          ]
        },
        {
          "id": 48,
          "enunciado": "Calcula 16 + 7 x 2 - 56 : 7",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "16 + 7",
                "2 - 56",
                "Solo 7 x 2",
                "Hay dos operaciones con igual preferencia: 7 x 2 y 56 : 7."
              ],
              "correcta": 3,
              "ayuda": "Multiplicaciones y divisiones tienen la misma prioridad y van antes que sumas y restas.",
              "resultado": "Primero 7 x 2 y 56 : 7"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "16 y 6",
                "14 y 8",
                "19 y 10",
                "16 y 10"
              ],
              "correcta": 1,
              "ayuda": "Calcula 7 x 2 y divide 56 entre 7.",
              "resultado": "16 + 14 - 8"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "De izquierda a derecha: primero 16 + 14.",
                "Primero 16 - 8",
                "Todas a la vez",
                "Primero 14 - 8"
              ],
              "correcta": 0,
              "ayuda": "Al quedar solo suma y resta, opera de izquierda a derecha.",
              "resultado": "30 - 8"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "22",
                "26",
                "12",
                "24"
              ],
              "correcta": 0,
              "ayuda": "Resta 30 - 8.",
              "resultado": "16 + 7 x 2 - 56 : 7 = 22"
            }
          ]
        },
        {
          "id": 49,
          "enunciado": "Calcula 5 + 2 x 8 - 56 : 7",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "5 + 2",
                "Hay dos operaciones con igual preferencia: 2 x 8 y 56 : 7.",
                "8 - 56",
                "Solo 2 x 8"
              ],
              "correcta": 1,
              "ayuda": "Multiplicaciones y divisiones tienen la misma prioridad y van antes que sumas y restas.",
              "resultado": "Primero 2 x 8 y 56 : 7"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "16 y 8",
                "18 y 6",
                "14 y 7",
                "12 y 6"
              ],
              "correcta": 0,
              "ayuda": "Calcula 2 x 8 y divide 56 entre 7.",
              "resultado": "5 + 16 - 8"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "Primero 16 - 8",
                "Todas a la vez",
                "De izquierda a derecha: primero 5 + 16.",
                "Primero 5 - 8"
              ],
              "correcta": 2,
              "ayuda": "Al quedar solo suma y resta, opera de izquierda a derecha.",
              "resultado": "21 - 8"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "18",
                "13",
                "17",
                "8"
              ],
              "correcta": 1,
              "ayuda": "Resta 21 - 8.",
              "resultado": "5 + 2 x 8 - 56 : 7 = 13"
            }
          ]
        },
        {
          "id": 50,
          "enunciado": "Calcula 7 + 8 x 5 - 15 : 5",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "5 - 15",
                "Solo 8 x 5",
                "Hay dos operaciones con igual preferencia: 8 x 5 y 15 : 5.",
                "7 + 8"
              ],
              "correcta": 2,
              "ayuda": "Multiplicaciones y divisiones tienen la misma prioridad y van antes que sumas y restas.",
              "resultado": "Primero 8 x 5 y 15 : 5"
            },
            {
              "pregunta": "Los resultados de las operaciones parciales son:",
              "opciones": [
                "40 y 3",
                "43 y 6",
                "36 y 2",
                "45 y 5"
              ],
              "correcta": 0,
              "ayuda": "Calcula 8 x 5 y divide 15 entre 5.",
              "resultado": "7 + 40 - 3"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "Primero 40 - 3",
                "Todas a la vez",
                "De izquierda a derecha: primero 7 + 40.",
                "Primero 7 - 3"
              ],
              "correcta": 2,
              "ayuda": "Al quedar solo suma y resta, opera de izquierda a derecha.",
              "resultado": "47 - 3"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "34",
                "56",
                "41",
                "44"
              ],
              "correcta": 3,
              "ayuda": "Resta 47 - 3.",
              "resultado": "7 + 8 x 5 - 15 : 5 = 44"
            }
          ]
        },
        {
          "id": 51,
          "enunciado": "Calcula (6 + 4) x 6 - 28",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "Cualquiera en cualquier orden",
                "La resta: 6 - 28",
                "El paréntesis: (6 + 4)",
                "La multiplicación: 4 x 6"
              ],
              "correcta": 2,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre cualquier otra operación.",
              "resultado": "Primero (6 + 4)"
            },
            {
              "pregunta": "¿Cuál es el resultado del paréntesis?",
              "opciones": [
                "14",
                "11",
                "20",
                "10"
              ],
              "correcta": 3,
              "ayuda": "Suma 6 + 4.",
              "resultado": "10 x 6 - 28"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No se puede seguir",
                "La multiplicación: 10 x 6",
                "La resta: 10 - 28",
                "La resta: 6 - 28"
              ],
              "correcta": 1,
              "ayuda": "La multiplicación se realiza antes que la resta.",
              "resultado": "60 - 28"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "40",
                "28",
                "32",
                "33"
              ],
              "correcta": 2,
              "ayuda": "Calcula 60 - 28.",
              "resultado": "(6 + 4) x 6 - 28 = 32"
            }
          ]
        },
        {
          "id": 52,
          "enunciado": "Calcula (4 + 5) x 4 - 13",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La resta: 4 - 13",
                "El paréntesis: (4 + 5)",
                "La multiplicación: 5 x 4",
                "Cualquiera en cualquier orden"
              ],
              "correcta": 1,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre cualquier otra operación.",
              "resultado": "Primero (4 + 5)"
            },
            {
              "pregunta": "¿Cuál es el resultado del paréntesis?",
              "opciones": [
                "9",
                "6",
                "11",
                "10"
              ],
              "correcta": 0,
              "ayuda": "Suma 4 + 5.",
              "resultado": "9 x 4 - 13"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No se puede seguir",
                "La resta: 9 - 13",
                "La multiplicación: 9 x 4",
                "La resta: 4 - 13"
              ],
              "correcta": 2,
              "ayuda": "La multiplicación se realiza antes que la resta.",
              "resultado": "36 - 13"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "27",
                "18",
                "23",
                "28"
              ],
              "correcta": 2,
              "ayuda": "Calcula 36 - 13.",
              "resultado": "(4 + 5) x 4 - 13 = 23"
            }
          ]
        },
        {
          "id": 53,
          "enunciado": "Calcula (5 + 7) x 4 - 8",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La resta: 4 - 8",
                "La multiplicación: 7 x 4",
                "El paréntesis: (5 + 7)",
                "Cualquiera en cualquier orden"
              ],
              "correcta": 2,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre cualquier otra operación.",
              "resultado": "Primero (5 + 7)"
            },
            {
              "pregunta": "¿Cuál es el resultado del paréntesis?",
              "opciones": [
                "7",
                "15",
                "12",
                "22"
              ],
              "correcta": 2,
              "ayuda": "Suma 5 + 7.",
              "resultado": "12 x 4 - 8"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La multiplicación: 12 x 4",
                "No se puede seguir",
                "La resta: 4 - 8",
                "La resta: 12 - 8"
              ],
              "correcta": 0,
              "ayuda": "La multiplicación se realiza antes que la resta.",
              "resultado": "48 - 8"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "40",
                "38",
                "37",
                "43"
              ],
              "correcta": 0,
              "ayuda": "Calcula 48 - 8.",
              "resultado": "(5 + 7) x 4 - 8 = 40"
            }
          ]
        },
        {
          "id": 54,
          "enunciado": "Calcula (9 + 7) x 3 - 15",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La multiplicación: 7 x 3",
                "Cualquiera en cualquier orden",
                "El paréntesis: (9 + 7)",
                "La resta: 3 - 15"
              ],
              "correcta": 2,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre cualquier otra operación.",
              "resultado": "Primero (9 + 7)"
            },
            {
              "pregunta": "¿Cuál es el resultado del paréntesis?",
              "opciones": [
                "11",
                "16",
                "21",
                "28"
              ],
              "correcta": 1,
              "ayuda": "Suma 9 + 7.",
              "resultado": "16 x 3 - 15"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La multiplicación: 16 x 3",
                "La resta: 16 - 15",
                "No se puede seguir",
                "La resta: 3 - 15"
              ],
              "correcta": 0,
              "ayuda": "La multiplicación se realiza antes que la resta.",
              "resultado": "48 - 15"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "33",
                "43",
                "45",
                "30"
              ],
              "correcta": 0,
              "ayuda": "Calcula 48 - 15.",
              "resultado": "(9 + 7) x 3 - 15 = 33"
            }
          ]
        },
        {
          "id": 55,
          "enunciado": "Calcula (6 + 4) x 4 - 32",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La resta: 4 - 32",
                "La multiplicación: 4 x 4",
                "Cualquiera en cualquier orden",
                "El paréntesis: (6 + 4)"
              ],
              "correcta": 3,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre cualquier otra operación.",
              "resultado": "Primero (6 + 4)"
            },
            {
              "pregunta": "¿Cuál es el resultado del paréntesis?",
              "opciones": [
                "8",
                "5",
                "10",
                "7"
              ],
              "correcta": 2,
              "ayuda": "Suma 6 + 4.",
              "resultado": "10 x 4 - 32"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La multiplicación: 10 x 4",
                "No se puede seguir",
                "La resta: 10 - 32",
                "La resta: 4 - 32"
              ],
              "correcta": 0,
              "ayuda": "La multiplicación se realiza antes que la resta.",
              "resultado": "40 - 32"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "14",
                "6",
                "8",
                "4"
              ],
              "correcta": 2,
              "ayuda": "Calcula 40 - 32.",
              "resultado": "(6 + 4) x 4 - 32 = 8"
            }
          ]
        },
        {
          "id": 56,
          "enunciado": "Calcula (8 + 3) x 3 - 23",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "El paréntesis: (8 + 3)",
                "La multiplicación: 3 x 3",
                "Cualquiera en cualquier orden",
                "La resta: 3 - 23"
              ],
              "correcta": 0,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre cualquier otra operación.",
              "resultado": "Primero (8 + 3)"
            },
            {
              "pregunta": "¿Cuál es el resultado del paréntesis?",
              "opciones": [
                "11",
                "1",
                "10",
                "8"
              ],
              "correcta": 0,
              "ayuda": "Suma 8 + 3.",
              "resultado": "11 x 3 - 23"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La multiplicación: 11 x 3",
                "No se puede seguir",
                "La resta: 11 - 23",
                "La resta: 3 - 23"
              ],
              "correcta": 0,
              "ayuda": "La multiplicación se realiza antes que la resta.",
              "resultado": "33 - 23"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "20",
                "11",
                "10",
                "13"
              ],
              "correcta": 2,
              "ayuda": "Calcula 33 - 23.",
              "resultado": "(8 + 3) x 3 - 23 = 10"
            }
          ]
        },
        {
          "id": 57,
          "enunciado": "Calcula (2 + 7) x 7 - 39",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La multiplicación: 7 x 7",
                "La resta: 7 - 39",
                "Cualquiera en cualquier orden",
                "El paréntesis: (2 + 7)"
              ],
              "correcta": 3,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre cualquier otra operación.",
              "resultado": "Primero (2 + 7)"
            },
            {
              "pregunta": "¿Cuál es el resultado del paréntesis?",
              "opciones": [
                "9",
                "10",
                "14",
                "15"
              ],
              "correcta": 0,
              "ayuda": "Suma 2 + 7.",
              "resultado": "9 x 7 - 39"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La resta: 7 - 39",
                "La resta: 9 - 39",
                "La multiplicación: 9 x 7",
                "No se puede seguir"
              ],
              "correcta": 2,
              "ayuda": "La multiplicación se realiza antes que la resta.",
              "resultado": "63 - 39"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "25",
                "24",
                "27",
                "32"
              ],
              "correcta": 1,
              "ayuda": "Calcula 63 - 39.",
              "resultado": "(2 + 7) x 7 - 39 = 24"
            }
          ]
        },
        {
          "id": 58,
          "enunciado": "Calcula (8 + 9) x 7 - 9",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "Cualquiera en cualquier orden",
                "El paréntesis: (8 + 9)",
                "La resta: 7 - 9",
                "La multiplicación: 9 x 7"
              ],
              "correcta": 1,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre cualquier otra operación.",
              "resultado": "Primero (8 + 9)"
            },
            {
              "pregunta": "¿Cuál es el resultado del paréntesis?",
              "opciones": [
                "22",
                "27",
                "19",
                "17"
              ],
              "correcta": 3,
              "ayuda": "Suma 8 + 9.",
              "resultado": "17 x 7 - 9"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No se puede seguir",
                "La multiplicación: 17 x 7",
                "La resta: 17 - 9",
                "La resta: 7 - 9"
              ],
              "correcta": 1,
              "ayuda": "La multiplicación se realiza antes que la resta.",
              "resultado": "119 - 9"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "111",
                "115",
                "110",
                "107"
              ],
              "correcta": 2,
              "ayuda": "Calcula 119 - 9.",
              "resultado": "(8 + 9) x 7 - 9 = 110"
            }
          ]
        },
        {
          "id": 59,
          "enunciado": "Calcula (9 + 2) x 2 - 4",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "Cualquiera en cualquier orden",
                "La multiplicación: 2 x 2",
                "La resta: 2 - 4",
                "El paréntesis: (9 + 2)"
              ],
              "correcta": 3,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre cualquier otra operación.",
              "resultado": "Primero (9 + 2)"
            },
            {
              "pregunta": "¿Cuál es el resultado del paréntesis?",
              "opciones": [
                "23",
                "11",
                "19",
                "12"
              ],
              "correcta": 1,
              "ayuda": "Suma 9 + 2.",
              "resultado": "11 x 2 - 4"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La resta: 2 - 4",
                "No se puede seguir",
                "La multiplicación: 11 x 2",
                "La resta: 11 - 4"
              ],
              "correcta": 2,
              "ayuda": "La multiplicación se realiza antes que la resta.",
              "resultado": "22 - 4"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "16",
                "19",
                "28",
                "18"
              ],
              "correcta": 3,
              "ayuda": "Calcula 22 - 4.",
              "resultado": "(9 + 2) x 2 - 4 = 18"
            }
          ]
        },
        {
          "id": 60,
          "enunciado": "Calcula (5 + 3) x 5 - 27",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "El paréntesis: (5 + 3)",
                "La resta: 5 - 27",
                "La multiplicación: 3 x 5",
                "Cualquiera en cualquier orden"
              ],
              "correcta": 0,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre cualquier otra operación.",
              "resultado": "Primero (5 + 3)"
            },
            {
              "pregunta": "¿Cuál es el resultado del paréntesis?",
              "opciones": [
                "16",
                "8",
                "7",
                "6"
              ],
              "correcta": 1,
              "ayuda": "Suma 5 + 3.",
              "resultado": "8 x 5 - 27"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No se puede seguir",
                "La resta: 8 - 27",
                "La multiplicación: 8 x 5",
                "La resta: 5 - 27"
              ],
              "correcta": 2,
              "ayuda": "La multiplicación se realiza antes que la resta.",
              "resultado": "40 - 27"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "13",
                "15",
                "8",
                "9"
              ],
              "correcta": 0,
              "ayuda": "Calcula 40 - 27.",
              "resultado": "(5 + 3) x 5 - 27 = 13"
            }
          ]
        },
        {
          "id": 61,
          "enunciado": "Calcula (6 + 8) x 5 - 61",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "El paréntesis: (6 + 8)",
                "Cualquiera en cualquier orden",
                "La resta: 5 - 61",
                "La multiplicación: 8 x 5"
              ],
              "correcta": 0,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre cualquier otra operación.",
              "resultado": "Primero (6 + 8)"
            },
            {
              "pregunta": "¿Cuál es el resultado del paréntesis?",
              "opciones": [
                "14",
                "20",
                "19",
                "9"
              ],
              "correcta": 0,
              "ayuda": "Suma 6 + 8.",
              "resultado": "14 x 5 - 61"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La resta: 14 - 61",
                "La resta: 5 - 61",
                "La multiplicación: 14 x 5",
                "No se puede seguir"
              ],
              "correcta": 2,
              "ayuda": "La multiplicación se realiza antes que la resta.",
              "resultado": "70 - 61"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "17",
                "10",
                "21",
                "9"
              ],
              "correcta": 3,
              "ayuda": "Calcula 70 - 61.",
              "resultado": "(6 + 8) x 5 - 61 = 9"
            }
          ]
        },
        {
          "id": 62,
          "enunciado": "Calcula (8 + 3) x 2 - 11",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La resta: 2 - 11",
                "El paréntesis: (8 + 3)",
                "Cualquiera en cualquier orden",
                "La multiplicación: 3 x 2"
              ],
              "correcta": 1,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre cualquier otra operación.",
              "resultado": "Primero (8 + 3)"
            },
            {
              "pregunta": "¿Cuál es el resultado del paréntesis?",
              "opciones": [
                "21",
                "7",
                "11",
                "14"
              ],
              "correcta": 2,
              "ayuda": "Suma 8 + 3.",
              "resultado": "11 x 2 - 11"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La resta: 2 - 11",
                "No se puede seguir",
                "La multiplicación: 11 x 2",
                "La resta: 11 - 11"
              ],
              "correcta": 2,
              "ayuda": "La multiplicación se realiza antes que la resta.",
              "resultado": "22 - 11"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "16",
                "11",
                "9",
                "1"
              ],
              "correcta": 1,
              "ayuda": "Calcula 22 - 11.",
              "resultado": "(8 + 3) x 2 - 11 = 11"
            }
          ]
        },
        {
          "id": 63,
          "enunciado": "Calcula (9 + 6) x 5 - 69",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La resta: 5 - 69",
                "El paréntesis: (9 + 6)",
                "Cualquiera en cualquier orden",
                "La multiplicación: 6 x 5"
              ],
              "correcta": 1,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre cualquier otra operación.",
              "resultado": "Primero (9 + 6)"
            },
            {
              "pregunta": "¿Cuál es el resultado del paréntesis?",
              "opciones": [
                "23",
                "13",
                "15",
                "16"
              ],
              "correcta": 2,
              "ayuda": "Suma 9 + 6.",
              "resultado": "15 x 5 - 69"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La multiplicación: 15 x 5",
                "La resta: 15 - 69",
                "No se puede seguir",
                "La resta: 5 - 69"
              ],
              "correcta": 0,
              "ayuda": "La multiplicación se realiza antes que la resta.",
              "resultado": "75 - 69"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "14",
                "6",
                "7",
                "9"
              ],
              "correcta": 1,
              "ayuda": "Calcula 75 - 69.",
              "resultado": "(9 + 6) x 5 - 69 = 6"
            }
          ]
        },
        {
          "id": 64,
          "enunciado": "Calcula (3 + 2) x 2 - 8",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "El paréntesis: (3 + 2)",
                "La resta: 2 - 8",
                "Cualquiera en cualquier orden",
                "La multiplicación: 2 x 2"
              ],
              "correcta": 0,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre cualquier otra operación.",
              "resultado": "Primero (3 + 2)"
            },
            {
              "pregunta": "¿Cuál es el resultado del paréntesis?",
              "opciones": [
                "10",
                "7",
                "5",
                "1"
              ],
              "correcta": 2,
              "ayuda": "Suma 3 + 2.",
              "resultado": "5 x 2 - 8"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La resta: 5 - 8",
                "No se puede seguir",
                "La resta: 2 - 8",
                "La multiplicación: 5 x 2"
              ],
              "correcta": 3,
              "ayuda": "La multiplicación se realiza antes que la resta.",
              "resultado": "10 - 8"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "2",
                "6",
                "10",
                "4"
              ],
              "correcta": 0,
              "ayuda": "Calcula 10 - 8.",
              "resultado": "(3 + 2) x 2 - 8 = 2"
            }
          ]
        },
        {
          "id": 65,
          "enunciado": "Calcula (7 + 9) x 2 - 9",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "El paréntesis: (7 + 9)",
                "Cualquiera en cualquier orden",
                "La resta: 2 - 9",
                "La multiplicación: 9 x 2"
              ],
              "correcta": 0,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre cualquier otra operación.",
              "resultado": "Primero (7 + 9)"
            },
            {
              "pregunta": "¿Cuál es el resultado del paréntesis?",
              "opciones": [
                "16",
                "22",
                "19",
                "18"
              ],
              "correcta": 0,
              "ayuda": "Suma 7 + 9.",
              "resultado": "16 x 2 - 9"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No se puede seguir",
                "La resta: 16 - 9",
                "La multiplicación: 16 x 2",
                "La resta: 2 - 9"
              ],
              "correcta": 2,
              "ayuda": "La multiplicación se realiza antes que la resta.",
              "resultado": "32 - 9"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "20",
                "22",
                "23",
                "24"
              ],
              "correcta": 2,
              "ayuda": "Calcula 32 - 9.",
              "resultado": "(7 + 9) x 2 - 9 = 23"
            }
          ]
        },
        {
          "id": 66,
          "enunciado": "Calcula (4 + 2) x 3 - 11",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "El paréntesis: (4 + 2)",
                "Cualquiera en cualquier orden",
                "La multiplicación: 2 x 3",
                "La resta: 3 - 11"
              ],
              "correcta": 0,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre cualquier otra operación.",
              "resultado": "Primero (4 + 2)"
            },
            {
              "pregunta": "¿Cuál es el resultado del paréntesis?",
              "opciones": [
                "6",
                "4",
                "16",
                "11"
              ],
              "correcta": 0,
              "ayuda": "Suma 4 + 2.",
              "resultado": "6 x 3 - 11"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La multiplicación: 6 x 3",
                "La resta: 6 - 11",
                "La resta: 3 - 11",
                "No se puede seguir"
              ],
              "correcta": 0,
              "ayuda": "La multiplicación se realiza antes que la resta.",
              "resultado": "18 - 11"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "7",
                "15",
                "4",
                "9"
              ],
              "correcta": 0,
              "ayuda": "Calcula 18 - 11.",
              "resultado": "(4 + 2) x 3 - 11 = 7"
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
              "resultado": "Primero (3 + 7)"
            },
            {
              "pregunta": "¿Cuál es el resultado del paréntesis?",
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
              "ayuda": "La multiplicación se realiza antes que la resta.",
              "resultado": "40 - 14"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "26",
                "16",
                "28",
                "36"
              ],
              "correcta": 0,
              "ayuda": "Calcula 40 - 14.",
              "resultado": "(3 + 7) x 4 - 14 = 26"
            }
          ]
        },
        {
          "id": 68,
          "enunciado": "Calcula (4 + 5) x 6 - 35",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La resta: 6 - 35",
                "El paréntesis: (4 + 5)",
                "Cualquiera en cualquier orden",
                "La multiplicación: 5 x 6"
              ],
              "correcta": 1,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre cualquier otra operación.",
              "resultado": "Primero (4 + 5)"
            },
            {
              "pregunta": "¿Cuál es el resultado del paréntesis?",
              "opciones": [
                "6",
                "19",
                "9",
                "11"
              ],
              "correcta": 2,
              "ayuda": "Suma 4 + 5.",
              "resultado": "9 x 6 - 35"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No se puede seguir",
                "La resta: 9 - 35",
                "La resta: 6 - 35",
                "La multiplicación: 9 x 6"
              ],
              "correcta": 3,
              "ayuda": "La multiplicación se realiza antes que la resta.",
              "resultado": "54 - 35"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "19",
                "29",
                "14",
                "22"
              ],
              "correcta": 0,
              "ayuda": "Calcula 54 - 35.",
              "resultado": "(4 + 5) x 6 - 35 = 19"
            }
          ]
        },
        {
          "id": 69,
          "enunciado": "Calcula (6 + 9) x 2 - 24",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La multiplicación: 9 x 2",
                "Cualquiera en cualquier orden",
                "La resta: 2 - 24",
                "El paréntesis: (6 + 9)"
              ],
              "correcta": 3,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre cualquier otra operación.",
              "resultado": "Primero (6 + 9)"
            },
            {
              "pregunta": "¿Cuál es el resultado del paréntesis?",
              "opciones": [
                "15",
                "13",
                "18",
                "14"
              ],
              "correcta": 0,
              "ayuda": "Suma 6 + 9.",
              "resultado": "15 x 2 - 24"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No se puede seguir",
                "La resta: 15 - 24",
                "La resta: 2 - 24",
                "La multiplicación: 15 x 2"
              ],
              "correcta": 3,
              "ayuda": "La multiplicación se realiza antes que la resta.",
              "resultado": "30 - 24"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "1",
                "8",
                "7",
                "6"
              ],
              "correcta": 3,
              "ayuda": "Calcula 30 - 24.",
              "resultado": "(6 + 9) x 2 - 24 = 6"
            }
          ]
        },
        {
          "id": 70,
          "enunciado": "Calcula (7 + 9) x 3 - 19",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "Cualquiera en cualquier orden",
                "La resta: 3 - 19",
                "El paréntesis: (7 + 9)",
                "La multiplicación: 9 x 3"
              ],
              "correcta": 2,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre cualquier otra operación.",
              "resultado": "Primero (7 + 9)"
            },
            {
              "pregunta": "¿Cuál es el resultado del paréntesis?",
              "opciones": [
                "18",
                "28",
                "16",
                "11"
              ],
              "correcta": 2,
              "ayuda": "Suma 7 + 9.",
              "resultado": "16 x 3 - 19"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La resta: 3 - 19",
                "La multiplicación: 16 x 3",
                "No se puede seguir",
                "La resta: 16 - 19"
              ],
              "correcta": 1,
              "ayuda": "La multiplicación se realiza antes que la resta.",
              "resultado": "48 - 19"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "29",
                "25",
                "30",
                "37"
              ],
              "correcta": 0,
              "ayuda": "Calcula 48 - 19.",
              "resultado": "(7 + 9) x 3 - 19 = 29"
            }
          ]
        },
        {
          "id": 71,
          "enunciado": "Calcula (4 + 2) x 6 - 11",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La resta: 6 - 11",
                "El paréntesis: (4 + 2)",
                "La multiplicación: 2 x 6",
                "Cualquiera en cualquier orden"
              ],
              "correcta": 1,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre cualquier otra operación.",
              "resultado": "Primero (4 + 2)"
            },
            {
              "pregunta": "¿Cuál es el resultado del paréntesis?",
              "opciones": [
                "12",
                "4",
                "2",
                "6"
              ],
              "correcta": 3,
              "ayuda": "Suma 4 + 2.",
              "resultado": "6 x 6 - 11"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La resta: 6 - 11",
                "La resta: 6 - 11",
                "No se puede seguir",
                "La multiplicación: 6 x 6"
              ],
              "correcta": 3,
              "ayuda": "La multiplicación se realiza antes que la resta.",
              "resultado": "36 - 11"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "25",
                "37",
                "33",
                "30"
              ],
              "correcta": 0,
              "ayuda": "Calcula 36 - 11.",
              "resultado": "(4 + 2) x 6 - 11 = 25"
            }
          ]
        },
        {
          "id": 72,
          "enunciado": "Calcula (2 + 3) x 6 - 19",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "Cualquiera en cualquier orden",
                "La resta: 6 - 19",
                "La multiplicación: 3 x 6",
                "El paréntesis: (2 + 3)"
              ],
              "correcta": 3,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre cualquier otra operación.",
              "resultado": "Primero (2 + 3)"
            },
            {
              "pregunta": "¿Cuál es el resultado del paréntesis?",
              "opciones": [
                "4",
                "7",
                "5",
                "0"
              ],
              "correcta": 2,
              "ayuda": "Suma 2 + 3.",
              "resultado": "5 x 6 - 19"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La multiplicación: 5 x 6",
                "La resta: 6 - 19",
                "No se puede seguir",
                "La resta: 5 - 19"
              ],
              "correcta": 0,
              "ayuda": "La multiplicación se realiza antes que la resta.",
              "resultado": "30 - 19"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "10",
                "21",
                "7",
                "11"
              ],
              "correcta": 3,
              "ayuda": "Calcula 30 - 19.",
              "resultado": "(2 + 3) x 6 - 19 = 11"
            }
          ]
        },
        {
          "id": 73,
          "enunciado": "Calcula (8 + 5) x 7 - 63",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La multiplicación: 5 x 7",
                "Cualquiera en cualquier orden",
                "El paréntesis: (8 + 5)",
                "La resta: 7 - 63"
              ],
              "correcta": 2,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre cualquier otra operación.",
              "resultado": "Primero (8 + 5)"
            },
            {
              "pregunta": "¿Cuál es el resultado del paréntesis?",
              "opciones": [
                "19",
                "13",
                "3",
                "18"
              ],
              "correcta": 1,
              "ayuda": "Suma 8 + 5.",
              "resultado": "13 x 7 - 63"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La resta: 13 - 63",
                "No se puede seguir",
                "La multiplicación: 13 x 7",
                "La resta: 7 - 63"
              ],
              "correcta": 2,
              "ayuda": "La multiplicación se realiza antes que la resta.",
              "resultado": "91 - 63"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "31",
                "27",
                "25",
                "28"
              ],
              "correcta": 3,
              "ayuda": "Calcula 91 - 63.",
              "resultado": "(8 + 5) x 7 - 63 = 28"
            }
          ]
        },
        {
          "id": 74,
          "enunciado": "Calcula (2 + 2) x 3 - 5",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La multiplicación: 2 x 3",
                "El paréntesis: (2 + 2)",
                "Cualquiera en cualquier orden",
                "La resta: 3 - 5"
              ],
              "correcta": 1,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre cualquier otra operación.",
              "resultado": "Primero (2 + 2)"
            },
            {
              "pregunta": "¿Cuál es el resultado del paréntesis?",
              "opciones": [
                "8",
                "10",
                "12",
                "4"
              ],
              "correcta": 3,
              "ayuda": "Suma 2 + 2.",
              "resultado": "4 x 3 - 5"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "No se puede seguir",
                "La resta: 3 - 5",
                "La multiplicación: 4 x 3",
                "La resta: 4 - 5"
              ],
              "correcta": 2,
              "ayuda": "La multiplicación se realiza antes que la resta.",
              "resultado": "12 - 5"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "9",
                "5",
                "3",
                "7"
              ],
              "correcta": 3,
              "ayuda": "Calcula 12 - 5.",
              "resultado": "(2 + 2) x 3 - 5 = 7"
            }
          ]
        },
        {
          "id": 75,
          "enunciado": "Calcula (2 + 3) x 3 - 8",
          "pasos": [
            {
              "pregunta": "¿Qué operación harás en primer lugar?",
              "opciones": [
                "La resta: 3 - 8",
                "Cualquiera en cualquier orden",
                "El paréntesis: (2 + 3)",
                "La multiplicación: 3 x 3"
              ],
              "correcta": 2,
              "ayuda": "Los paréntesis siempre tienen prioridad sobre cualquier otra operación.",
              "resultado": "Primero (2 + 3)"
            },
            {
              "pregunta": "¿Cuál es el resultado del paréntesis?",
              "opciones": [
                "6",
                "2",
                "17",
                "5"
              ],
              "correcta": 3,
              "ayuda": "Suma 2 + 3.",
              "resultado": "5 x 3 - 8"
            },
            {
              "pregunta": "¿Qué operación harás ahora?",
              "opciones": [
                "La resta: 5 - 8",
                "La multiplicación: 5 x 3",
                "No se puede seguir",
                "La resta: 3 - 8"
              ],
              "correcta": 1,
              "ayuda": "La multiplicación se realiza antes que la resta.",
              "resultado": "15 - 8"
            },
            {
              "pregunta": "¿Cuál es el resultado final?",
              "opciones": [
                "3",
                "7",
                "19",
                "15"
              ],
              "correcta": 1,
              "ayuda": "Calcula 15 - 8.",
              "resultado": "(2 + 3) x 3 - 8 = 7"
            }
          ]
        }
      ]
    }
  ]
};
