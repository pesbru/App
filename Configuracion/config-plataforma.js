// --- 1) CONFIGURACIÓN DE LAS CUATRO VARIABLES DE RUTA BASE ---
const CONFIG_RUTAS = {
    Ruta1: "https://pesbru.github.io/App/",
    Ruta2: "", // Libre para uso futuro (Ej: "Lectura/")
    Ruta3: "", // Libre para uso futuro (Ej: "HTML COMPLEJO/")
    Ruta4: ""  // Libre para uso futuro
};

// --- 2) ESTRUCTURA DEL MENÚ (HASTA 3 NIVELES) ---
// Nota: Si un elemento usa una ruta base, pon el nombre de la variable en 'rutaBase' (ej: "Ruta1").
// Si el enlace es relativo normal o externo, deja 'rutaBase' vacío o no lo pongas.
const MENU_DATA = [

// LECTURA

   {titulo: "Lectura",
       submenus: [
           {titulo: "Lectura de texto",
                     url: "Lectura/Velocidad_Lectura.html", 
                    rutaBase: "Ruta1"
           },

           {titulo: "Lectura de palabras",
                     url: "Lectura/Palabras_Sueltas.html", 
                    rutaBase: "Ruta1"
           },

           {titulo: "Comprensión",
                     url: "Lectura/Comprension.html", 
                    rutaBase: "Ruta1"
           },

       ]           


   },


//MATES

{
    titulo: "Matemáticas",
    submenus: [
        {
            titulo: "Fracciones",
            url: "Matematicas/Fracciones.html", 
            rutaBase: "Ruta1"
        },
        {
            titulo: "Operacions y problemas",
            url: "HTML/Test_Ayuda.html?config=M_Problemas&rutaConfig=Grupos_Baterias", 
            rutaBase: "Ruta1"
        },
        {
            titulo: "Cuestiones lógicas",
            url: "HTML/Logica.html?config=https://pesbru.github.io/App/HTML/Grupos_Baterias/LOG_M_ Operaciones", 
            rutaBase: "Ruta1"
        },
        {
            titulo: "Identificar cifras",
            // CORREGIDO: Apunta al ejecutable correcto, le pasa la lista de Mates y le dice dónde está el grupo
            url: "HTML/Test_Ayuda.html?config=M_Matematicas&rutaConfig=Grupos_Baterias", 
            rutaBase: "Ruta1"
        },
        {
            titulo: "Unidad seguida de ceros",
            // CORREGIDO: Apunta al ejecutable correcto, le pasa la lista de Mates y le dice dónde está el grupo
            url: "HTML/Test_Ayuda.html?config=M_U000&rutaConfig=Grupos_Baterias", 
            rutaBase: "Ruta1"
        },
        {
            titulo: "La hora",
            url: "HTML/T_Imagenes.html?config=IM_Hora&rutaConfig=Grupos_Baterias", 
            rutaBase: "Ruta1"
        },
        {
            titulo: "Múltiplos y divisores",
            url: "HTML/Clasifica.html?config=CL_M_Multiplos&rutaConfig=Grupos_Baterias", 
            rutaBase: "Ruta1"
        },
        {
            titulo: "Geometría",
            url: "HTML/T_Imagenes.html?config=M_Geometria&rutaConfig=Grupos_Baterias", 
            rutaBase: "Ruta1"
        },
        {
            titulo: "Redondeo",
            url: "Matematicas/XX.html", // CORREGIDO: "Matematicas" con ortografía uniforme
            rutaBase: "Ruta1"
        },
        {
            titulo: "Ordenar números",
            url: "HTML/Ordenar.html?config=Ord_M_ Numeros&rutaConfig=Grupos_Baterias", 
            rutaBase: "Ruta1"
        }
    ]
},

//LENGUA ESPAÑOLA

{
    titulo: "Lengua Española",
    submenus: [
        {
            titulo: "Adjetivos",
            url: "HTML/Test_Ayuda.html?config=L_Adjetivos&rutaConfig=Grupos_Baterias", 
            rutaBase: "Ruta1"
        },
        {
            titulo: "Fonemas Confusos (test)",
            url: "HTML/Test_Ayuda.html?config=L_FonemasConfusos&rutaConfig=Grupos_Baterias", 
            rutaBase: "Ruta1"
        },        
        {
            titulo: "Fonemas Confusos (clasifica)",
            url: "HTML/Clasifica.html?config=CL_L_FonemasConfusos&rutaConfig=Grupos_Baterias", 
            rutaBase: "Ruta1"
        },
        {
            titulo: "Análisis morfológico",
            url: "HTML/Test_Ayuda.html?config=L_AnalisisMorfologico&rutaConfig=Grupos_Baterias", 
            rutaBase: "Ruta1"
        },
        {
            titulo: "Clasifica: análisis morfológico",
            url: "HTML/Clasifica.html?config=CL_L_AnalisisMorfologico&rutaConfig=Grupos_Baterias", 
            rutaBase: "Ruta1"
        },
        {
            titulo: "Test: verbos",
            url: "HTML/Test_Ayuda.html?config=L_Verbos&rutaConfig=Grupos_Baterias", 
            rutaBase: "Ruta1"
        }
    ]
},



//INGLÉS

{
    titulo: "Inglés",
    submenus: [
        {
            titulo: "Partículas: On, In, At",
            url: "HTML/Test_Ayuda.html?config=I_Ingles&rutaConfig=Grupos_Baterias", 
            rutaBase: "Ruta1"
        },
        {
            titulo: "Clasifica: Partículas",
            url: "HTML/Clasifica.html?config=CL_I_Ingles&rutaConfig=Grupos_Baterias", 
            rutaBase: "Ruta1"
        },
        {
            titulo: "La hora",
            url: "HTML/T_Imagenes.html?config=IM_I_Hora&rutaConfig=Grupos_Baterias", 
            rutaBase: "Ruta1"
        },
        {
            titulo: "Vocabulario",
            url: "HTML/T_Imagenes.html?config=IM_I_Vocabulario&rutaConfig=Grupos_Baterias", 
            rutaBase: "Ruta1"
        },
        {
            titulo: "Verbos irregulares",
            url: "HTML/Ordenar.html?config=Ord_I_ Verbos&rutaConfig=Grupos_Baterias", 
            rutaBase: "Ruta1"
        },
        {
            titulo: "Listados",
            url: "HTML/Creador_Hojas.html?config=Grupos_Baterias/IM_I_Vocabulario.js", 
            rutaBase: "Ruta1"
        },
        {
            titulo: "Video",
            url: "https://www.youtube.com/watch?v=u9RjmPK7PGE", 
            rutaBase: "Ruta2"
        }
    ]
},



//FRANCÉS

{
    titulo: "Francés",
    submenus: [
        {
            titulo: "La hora",
            url: "HTML/T_Imagenes.html?config=IM_F_Hora&rutaConfig=Grupos_Baterias", 
            rutaBase: "Ruta1"
        },
        {
            titulo: "Vocabulario con imagen",
            url: "HTML/T_Imagenes.html?config=IM_F_Vocabulario&rutaConfig=Grupos_Baterias", 
            rutaBase: "Ruta1"
        },
        {
            titulo: "Test Texto",
            url: "HTML/Test_Ayuda.html?config=FR_Vocabulario&rutaConfig=Grupos_Baterias", 
            rutaBase: "Ruta1"
        },
        {
            titulo: "Listados",
            url: "HTML/Creador_Hojas.html?config=Grupos_Baterias/IM_F_Vocabulario.js", 
            rutaBase: "Ruta1"
        },
        {
            titulo: "Clasifica: Verbos",
            url: "HTML/Clasifica.html?config=CL_Fr_Conjugacion_Verbos&rutaConfig=Grupos_Baterias", 
            rutaBase: "Ruta1"
        }
    ]
},


  // Ciencias

   {titulo: "Ciencias",
       submenus: [
           {titulo: "PEP-8: Demografía y población",
            url: "HTML/Test_Ayuda.html?config=CC_DemografiaPoblacion&rutaConfig=Grupos_Baterias", 
            rutaBase: "Ruta1"
           }
       ]           
   },


  // Religión

   {titulo: "Religión",
       submenus: [
           {titulo: "PEP-8: Los Sacramentos",
            url: "HTML/Test_Ayuda.html?config=REL_PEP8&rutaConfig=Grupos_Baterias", 
            rutaBase: "Ruta1"
           }
       ]           
   },   
    
    
    
    
    
    
    //CONVERSIÓN DE IMÁGENES

{
    titulo: "Conversión de imágenes",
    url: "HTML/Conversor_PNG200.html",
    rutaBase: "Ruta1"

}





];



