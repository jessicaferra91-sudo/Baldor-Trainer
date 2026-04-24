import { generatedQuestions } from "./generatedQuestions";

export const baseQuestions = [
  {
    id: "ari-fra-001",
    materia: "Aritmética",
    tema: "Fracciones",
    dificultad: "Básico",
    habilidad: "Manejo de fracciones",
    pregunta: "Simplifica la fracción 84/126.",
    opciones: ["2/3", "3/2", "14/21", "42/63"],
    correcta: "2/3",
    explicacion:
      "Buscamos el máximo común divisor de 84 y 126. Ambos son divisibles entre 42. Dividimos numerador y denominador: 84 ÷ 42 = 2 y 126 ÷ 42 = 3. Por tanto, 84/126 = 2/3.",
    referencia: { libro: "Baldor 4ta edición", tema: "Fracciones", pagina_aproximada: "35-48" }
  },
  {
    id: "ari-fra-002",
    materia: "Aritmética",
    tema: "Fracciones",
    dificultad: "Intermedio",
    habilidad: "Manejo de fracciones",
    pregunta: "Calcula 3/4 + 5/6 - 1/3.",
    opciones: ["5/4", "7/6", "11/12", "17/12"],
    correcta: "5/4",
    explicacion:
      "Tomamos el mínimo común múltiplo de 4, 6 y 3, que es 12. Convertimos: 3/4 = 9/12, 5/6 = 10/12 y 1/3 = 4/12. Entonces 9/12 + 10/12 - 4/12 = 15/12 = 5/4.",
    referencia: { libro: "Baldor 4ta edición", tema: "Fracciones", pagina_aproximada: "49-63" }
  },
  {
    id: "ari-fra-003",
    materia: "Aritmética",
    tema: "Fracciones",
    dificultad: "Avanzado",
    habilidad: "Manejo de fracciones",
    pregunta: "Un depósito se llena 2/5 con una llave y 1/3 con otra. ¿Qué parte falta para llenarlo?",
    opciones: ["4/15", "11/15", "2/15", "8/15"],
    correcta: "4/15",
    explicacion:
      "Sumamos lo llenado: 2/5 + 1/3. El común denominador es 15, así que 2/5 = 6/15 y 1/3 = 5/15. Total llenado: 11/15. Falta 1 - 11/15 = 4/15.",
    referencia: { libro: "Baldor 4ta edición", tema: "Problemas con fracciones", pagina_aproximada: "64-78" }
  },
  {
    id: "ari-por-001",
    materia: "Aritmética",
    tema: "Porcentajes",
    dificultad: "Básico",
    habilidad: "Operaciones básicas",
    pregunta: "¿Cuál es el 18% de 250?",
    opciones: ["45", "40", "48", "42"],
    correcta: "45",
    explicacion:
      "Convertimos el porcentaje en fracción decimal: 18% = 18/100 = 0.18. Multiplicamos 250 × 0.18 = 45. Así, el 18% de 250 es 45.",
    referencia: { libro: "Baldor 4ta edición", tema: "Porcentajes", pagina_aproximada: "142-154" }
  },
  {
    id: "ari-por-002",
    materia: "Aritmética",
    tema: "Porcentajes",
    dificultad: "Intermedio",
    habilidad: "Comprensión de problemas",
    pregunta: "Un artículo de $800 se rebaja 15%. ¿Cuál es su precio final?",
    opciones: ["$680", "$720", "$760", "$650"],
    correcta: "$680",
    explicacion:
      "Primero hallamos la rebaja: 15% de 800 = 0.15 × 800 = 120. Restamos al precio original: 800 - 120 = 680. El precio final es $680.",
    referencia: { libro: "Baldor 4ta edición", tema: "Porcentajes aplicados", pagina_aproximada: "155-166" }
  },
  {
    id: "ari-r3-001",
    materia: "Aritmética",
    tema: "Regla de tres",
    dificultad: "Básico",
    habilidad: "Comprensión de problemas",
    pregunta: "Si 5 cuadernos cuestan $90, ¿cuánto cuestan 8 cuadernos al mismo precio?",
    opciones: ["$144", "$135", "$150", "$120"],
    correcta: "$144",
    explicacion:
      "Es proporción directa: más cuadernos cuestan más. Precio unitario: 90 ÷ 5 = 18. Para 8 cuadernos: 8 × 18 = 144.",
    referencia: { libro: "Baldor 4ta edición", tema: "Regla de tres simple directa", pagina_aproximada: "173-184" }
  },
  {
    id: "ari-r3-002",
    materia: "Aritmética",
    tema: "Regla de tres",
    dificultad: "Intermedio",
    habilidad: "Comprensión de problemas",
    pregunta: "6 obreros terminan una obra en 10 días. ¿Cuántos días tardan 15 obreros al mismo ritmo?",
    opciones: ["4 días", "6 días", "5 días", "3 días"],
    correcta: "4 días",
    explicacion:
      "Es proporción inversa: más obreros tardan menos días. El trabajo total equivale a 6 × 10 = 60 jornal-días. Con 15 obreros: 60 ÷ 15 = 4 días.",
    referencia: { libro: "Baldor 4ta edición", tema: "Regla de tres inversa", pagina_aproximada: "185-194" }
  },
  {
    id: "ari-pro-001",
    materia: "Aritmética",
    tema: "Problemas",
    dificultad: "Intermedio",
    habilidad: "Comprensión de problemas",
    pregunta: "La suma de dos números es 96 y uno excede al otro en 18. ¿Cuál es el mayor?",
    opciones: ["57", "39", "48", "60"],
    correcta: "57",
    explicacion:
      "Sea x el número menor. El mayor es x + 18. Planteamos x + (x + 18) = 96. Entonces 2x + 18 = 96, 2x = 78 y x = 39. El mayor es 39 + 18 = 57.",
    referencia: { libro: "Baldor 4ta edición", tema: "Problemas aritméticos", pagina_aproximada: "210-228" }
  },
  {
    id: "alg-ecu-001",
    materia: "Álgebra",
    tema: "Ecuaciones",
    dificultad: "Básico",
    habilidad: "Despeje de ecuaciones",
    pregunta: "Resuelve: 3x - 7 = 20.",
    opciones: ["x = 9", "x = 13/3", "x = 7", "x = 11"],
    correcta: "x = 9",
    explicacion:
      "Sumamos 7 en ambos miembros: 3x = 27. Dividimos entre 3: x = 9. La comprobación es 3(9) - 7 = 27 - 7 = 20.",
    referencia: { libro: "Baldor 4ta edición", tema: "Ecuaciones de primer grado", pagina_aproximada: "130-148" }
  },
  {
    id: "alg-ecu-002",
    materia: "Álgebra",
    tema: "Ecuaciones",
    dificultad: "Intermedio",
    habilidad: "Despeje de ecuaciones",
    pregunta: "Resuelve: 5(x - 2) = 2x + 16.",
    opciones: ["x = 26/3", "x = 6", "x = 8", "x = 10"],
    correcta: "x = 26/3",
    explicacion:
      "Desarrollamos: 5x - 10 = 2x + 16. Pasamos términos semejantes: 5x - 2x = 16 + 10. Entonces 3x = 26 y x = 26/3.",
    referencia: { libro: "Baldor 4ta edición", tema: "Ecuaciones con paréntesis", pagina_aproximada: "149-162" }
  },
  {
    id: "alg-sis-001",
    materia: "Álgebra",
    tema: "Sistemas",
    dificultad: "Intermedio",
    habilidad: "Despeje de ecuaciones",
    pregunta: "Resuelve el sistema: x + y = 11, x - y = 3.",
    opciones: ["x = 7, y = 4", "x = 4, y = 7", "x = 8, y = 3", "x = 6, y = 5"],
    correcta: "x = 7, y = 4",
    explicacion:
      "Sumamos ambas ecuaciones: (x + y) + (x - y) = 11 + 3. Se elimina y y queda 2x = 14, por tanto x = 7. Sustituimos en x + y = 11: 7 + y = 11, luego y = 4.",
    referencia: { libro: "Baldor 4ta edición", tema: "Sistemas de ecuaciones", pagina_aproximada: "230-252" }
  },
  {
    id: "alg-pn-001",
    materia: "Álgebra",
    tema: "Productos notables",
    dificultad: "Básico",
    habilidad: "Productos notables",
    pregunta: "Desarrolla: (x + 5)^2.",
    opciones: ["x^2 + 10x + 25", "x^2 + 25", "x^2 + 5x + 25", "x^2 - 10x + 25"],
    correcta: "x^2 + 10x + 25",
    explicacion:
      "Usamos el cuadrado de un binomio: (a + b)^2 = a^2 + 2ab + b^2. Aquí a = x y b = 5. Entonces x^2 + 2(x)(5) + 25 = x^2 + 10x + 25.",
    referencia: { libro: "Baldor 4ta edición", tema: "Cuadrado de un binomio", pagina_aproximada: "92-104" }
  },
  {
    id: "alg-pn-002",
    materia: "Álgebra",
    tema: "Productos notables",
    dificultad: "Intermedio",
    habilidad: "Productos notables",
    pregunta: "Desarrolla: (2a - 3b)(2a + 3b).",
    opciones: ["4a^2 - 9b^2", "4a^2 + 9b^2", "2a^2 - 3b^2", "4a^2 - 12ab - 9b^2"],
    correcta: "4a^2 - 9b^2",
    explicacion:
      "Es producto de suma por diferencia: (m - n)(m + n) = m^2 - n^2. Con m = 2a y n = 3b, resulta (2a)^2 - (3b)^2 = 4a^2 - 9b^2.",
    referencia: { libro: "Baldor 4ta edición", tema: "Suma por diferencia", pagina_aproximada: "105-112" }
  },
  {
    id: "alg-fac-001",
    materia: "Álgebra",
    tema: "Factorización",
    dificultad: "Básico",
    habilidad: "Factorización",
    pregunta: "Factoriza: 6x^2 + 9x.",
    opciones: ["3x(2x + 3)", "6x(x + 9)", "3(2x^2 + 9x)", "x(6x + 3)"],
    correcta: "3x(2x + 3)",
    explicacion:
      "Buscamos el factor común de 6x^2 y 9x. El máximo factor común es 3x. Dividimos: 6x^2 ÷ 3x = 2x y 9x ÷ 3x = 3. Entonces queda 3x(2x + 3).",
    referencia: { libro: "Baldor 4ta edición", tema: "Factor común", pagina_aproximada: "168-178" }
  },
  {
    id: "alg-fac-002",
    materia: "Álgebra",
    tema: "Factorización",
    dificultad: "Intermedio",
    habilidad: "Factorización",
    pregunta: "Factoriza: x^2 + 7x + 12.",
    opciones: ["(x + 3)(x + 4)", "(x + 2)(x + 6)", "(x - 3)(x - 4)", "(x + 1)(x + 12)"],
    correcta: "(x + 3)(x + 4)",
    explicacion:
      "Buscamos dos números que multiplicados den 12 y sumados den 7. Esos números son 3 y 4. Por tanto x^2 + 7x + 12 = (x + 3)(x + 4).",
    referencia: { libro: "Baldor 4ta edición", tema: "Trinomio de la forma x^2 + bx + c", pagina_aproximada: "179-191" }
  },
  {
    id: "alg-fac-003",
    materia: "Álgebra",
    tema: "Factorización",
    dificultad: "Avanzado",
    habilidad: "Factorización",
    pregunta: "Factoriza: 9m^2 - 25n^2.",
    opciones: ["(3m - 5n)(3m + 5n)", "(9m - 5n)(m + 5n)", "(3m - 25n)(3m + n)", "(9m + 25n)(m - n)"],
    correcta: "(3m - 5n)(3m + 5n)",
    explicacion:
      "Reconocemos diferencia de cuadrados: 9m^2 = (3m)^2 y 25n^2 = (5n)^2. Aplicamos a^2 - b^2 = (a - b)(a + b). Resultado: (3m - 5n)(3m + 5n).",
    referencia: { libro: "Baldor 4ta edición", tema: "Diferencia de cuadrados", pagina_aproximada: "192-198" }
  },
  {
    id: "alg-cn-001",
    materia: "Álgebra",
    tema: "Cocientes notables",
    dificultad: "Intermedio",
    habilidad: "Cocientes notables",
    pregunta: "Simplifica: (x^2 - 16)/(x - 4), con x diferente de 4.",
    opciones: ["x + 4", "x - 4", "x^2 + 4", "4x"],
    correcta: "x + 4",
    explicacion:
      "El numerador es diferencia de cuadrados: x^2 - 16 = (x - 4)(x + 4). Al dividir por x - 4, se cancela ese factor porque x no vale 4. Queda x + 4.",
    referencia: { libro: "Baldor 4ta edición", tema: "Cocientes notables", pagina_aproximada: "116-126" }
  },
  {
    id: "alg-cn-002",
    materia: "Álgebra",
    tema: "Cocientes notables",
    dificultad: "Avanzado",
    habilidad: "Cocientes notables",
    pregunta: "Simplifica: (a^3 - b^3)/(a - b), con a diferente de b.",
    opciones: ["a^2 + ab + b^2", "a^2 - ab + b^2", "a^2 + b^2", "a + b"],
    correcta: "a^2 + ab + b^2",
    explicacion:
      "Usamos la fórmula de diferencia de cubos: a^3 - b^3 = (a - b)(a^2 + ab + b^2). Al dividir entre a - b se obtiene a^2 + ab + b^2.",
    referencia: { libro: "Baldor 4ta edición", tema: "Cociente de diferencia de cubos", pagina_aproximada: "126-134" }
  },
  {
    id: "alg-fra-001",
    materia: "Álgebra",
    tema: "Fracciones algebraicas",
    dificultad: "Avanzado",
    habilidad: "Manejo de fracciones",
    pregunta: "Simplifica: (x^2 + 5x + 6)/(x + 2), con x diferente de -2.",
    opciones: ["x + 3", "x + 2", "x^2 + 3", "x - 3"],
    correcta: "x + 3",
    explicacion:
      "Factorizamos el numerador: x^2 + 5x + 6 = (x + 2)(x + 3), porque 2 y 3 multiplican 6 y suman 5. Cancelamos x + 2 con el denominador. Queda x + 3.",
    referencia: { libro: "Baldor 4ta edición", tema: "Fracciones algebraicas", pagina_aproximada: "260-276" }
  },
  {
    id: "ari-pro-002",
    materia: "Aritmética",
    tema: "Problemas",
    dificultad: "Avanzado",
    habilidad: "Comprensión de problemas",
    pregunta: "Un comerciante compra 36 metros de tela por $1,260. Si vende cada metro a $42, ¿cuál es su ganancia total?",
    opciones: ["$252", "$216", "$300", "$180"],
    correcta: "$252",
    explicacion:
      "Primero hallamos el ingreso por venta: 36 × 42 = 1512. El costo fue 1260. La ganancia es ingreso menos costo: 1512 - 1260 = 252.",
    referencia: { libro: "Baldor 4ta edición", tema: "Problemas aritméticos", pagina_aproximada: "210-228" }
  },
  {
    id: "ari-por-003",
    materia: "Aritmética",
    tema: "Porcentajes",
    dificultad: "Avanzado",
    habilidad: "Comprensión de problemas",
    pregunta: "Después de aumentar 20%, un precio queda en $540. ¿Cuál era el precio original?",
    opciones: ["$450", "$432", "$480", "$500"],
    correcta: "$450",
    explicacion:
      "Si el precio original aumenta 20%, el nuevo precio representa 120% del original. Planteamos 1.20x = 540. Dividimos: x = 540 ÷ 1.20 = 450.",
    referencia: { libro: "Baldor 4ta edición", tema: "Porcentajes aplicados", pagina_aproximada: "155-166" }
  },
  {
    id: "ari-fra-004",
    materia: "Aritmética",
    tema: "Fracciones",
    dificultad: "Intermedio",
    habilidad: "Manejo de fracciones",
    pregunta: "Calcula (7/8) ÷ (14/15).",
    opciones: ["15/16", "7/15", "16/15", "49/120"],
    correcta: "15/16",
    explicacion:
      "Para dividir fracciones multiplicamos por el recíproco: (7/8) ÷ (14/15) = (7/8)(15/14). Simplificamos 7 con 14 y queda (1/8)(15/2) = 15/16.",
    referencia: { libro: "Baldor 4ta edición", tema: "División de fracciones", pagina_aproximada: "55-63" }
  },
  {
    id: "alg-ecu-003",
    materia: "Álgebra",
    tema: "Ecuaciones",
    dificultad: "Avanzado",
    habilidad: "Despeje de ecuaciones",
    pregunta: "Resuelve: (x + 3)/4 + (x + 1)/2 = 5.",
    opciones: ["x = 7", "x = 5", "x = 6", "x = 9"],
    correcta: "x = 5",
    explicacion:
      "El común denominador es 4. Multiplicamos toda la ecuación por 4: x + 3 + 2(x + 1) = 20. Desarrollamos: x + 3 + 2x + 2 = 20, entonces 3x + 5 = 20. Restamos 5: 3x = 15. Dividimos entre 3: x = 5.",
    referencia: { libro: "Baldor 4ta edición", tema: "Ecuaciones con fracciones", pagina_aproximada: "163-176" }
  },
  {
    id: "alg-sis-002",
    materia: "Álgebra",
    tema: "Sistemas",
    dificultad: "Avanzado",
    habilidad: "Despeje de ecuaciones",
    pregunta: "Resuelve el sistema: 2x + y = 13, x + 2y = 11.",
    opciones: ["x = 5, y = 3", "x = 3, y = 5", "x = 4, y = 4", "x = 6, y = 1"],
    correcta: "x = 5, y = 3",
    explicacion:
      "Multiplicamos la segunda ecuación por 2: 2x + 4y = 22. Restamos la primera ecuación: (2x + 4y) - (2x + y) = 22 - 13. Queda 3y = 9, luego y = 3. Sustituimos en 2x + y = 13: 2x + 3 = 13, 2x = 10, x = 5.",
    referencia: { libro: "Baldor 4ta edición", tema: "Sistemas de ecuaciones", pagina_aproximada: "230-252" }
  },
  {
    id: "alg-pn-003",
    materia: "Álgebra",
    tema: "Productos notables",
    subtema: "Binomio al cuadrado",
    dificultad: "Intermedio",
    habilidad: "Productos notables",
    pregunta: "Desarrolla: (3x - 2)^2.",
    opciones: ["9x^2 - 12x + 4", "9x^2 - 4", "3x^2 - 12x + 4", "9x^2 + 12x + 4"],
    correcta: "9x^2 - 12x + 4",
    explicacion:
      "Usamos (a - b)^2 = a^2 - 2ab + b^2. Aquí a = 3x y b = 2. Entonces (3x)^2 - 2(3x)(2) + 2^2 = 9x^2 - 12x + 4.",
    referencia: { libro: "Baldor 4ta edición", tema: "Cuadrado de un binomio", pagina_aproximada: "92-104" }
  },
  {
    id: "alg-pn-004",
    materia: "Álgebra",
    tema: "Productos notables",
    subtema: "Binomios conjugados",
    dificultad: "Intermedio",
    habilidad: "Productos notables",
    pregunta: "Multiplica: (5y + 4)(5y - 4).",
    opciones: ["25y^2 - 16", "25y^2 + 16", "10y^2 - 16", "25y^2 - 40y - 16"],
    correcta: "25y^2 - 16",
    explicacion:
      "Son binomios conjugados: (a + b)(a - b) = a^2 - b^2. Con a = 5y y b = 4, queda (5y)^2 - 4^2 = 25y^2 - 16.",
    referencia: { libro: "Baldor 4ta edición", tema: "Suma por diferencia", pagina_aproximada: "105-112" }
  },
  {
    id: "alg-pn-005",
    materia: "Álgebra",
    tema: "Productos notables",
    subtema: "Binomio al cubo",
    dificultad: "Avanzado",
    habilidad: "Productos notables",
    pregunta: "Desarrolla: (x + 2)^3.",
    opciones: ["x^3 + 6x^2 + 12x + 8", "x^3 + 8", "x^3 + 4x^2 + 8x + 8", "x^3 + 6x + 8"],
    correcta: "x^3 + 6x^2 + 12x + 8",
    explicacion:
      "Aplicamos (a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3. Con a = x y b = 2: x^3 + 3x^2(2) + 3x(4) + 8 = x^3 + 6x^2 + 12x + 8.",
    referencia: { libro: "Baldor 4ta edición", tema: "Cubo de un binomio", pagina_aproximada: "113-122" }
  },
  {
    id: "ari-pro-003",
    materia: "Aritmética",
    tema: "Problemas",
    subtema: "Problemas de rapidez",
    dificultad: "Intermedio",
    habilidad: "Comprensión de problemas",
    pregunta: "Un técnico instala 12 conexiones en 3 horas. Al mismo ritmo, ¿cuántas conexiones instala en 8 horas?",
    opciones: ["32", "28", "36", "24"],
    correcta: "32",
    explicacion:
      "Primero hallamos la razón por hora: 12 ÷ 3 = 4 conexiones por hora. En 8 horas instala 4 × 8 = 32 conexiones.",
    referencia: { libro: "Baldor 4ta edición", tema: "Problemas de proporcionalidad", pagina_aproximada: "210-228" }
  },
  {
    id: "ari-pro-004",
    materia: "Aritmética",
    tema: "Problemas",
    subtema: "Problemas de trabajo",
    dificultad: "Avanzado",
    habilidad: "Comprensión de problemas",
    pregunta: "Una cuadrilla repara 18 postes en 6 días. ¿Cuántos días necesita para reparar 30 postes al mismo ritmo?",
    opciones: ["10 días", "8 días", "12 días", "9 días"],
    correcta: "10 días",
    explicacion:
      "Calculamos postes por día: 18 ÷ 6 = 3. Para 30 postes, dividimos 30 ÷ 3 = 10 días.",
    referencia: { libro: "Baldor 4ta edición", tema: "Problemas de regla de tres", pagina_aproximada: "185-194" }
  },
  {
    id: "ari-pro-005",
    materia: "Aritmética",
    tema: "Problemas",
    subtema: "Problemas con porcentajes",
    dificultad: "Intermedio",
    habilidad: "Comprensión de problemas",
    pregunta: "En una prueba de 80 reactivos, Ana contestó correctamente el 75%. ¿Cuántos reactivos correctos tuvo?",
    opciones: ["60", "55", "64", "75"],
    correcta: "60",
    explicacion:
      "Convertimos 75% a 0.75 y multiplicamos por el total: 80 × 0.75 = 60. Ana tuvo 60 reactivos correctos.",
    referencia: { libro: "Baldor 4ta edición", tema: "Porcentajes aplicados", pagina_aproximada: "155-166" }
  },
  {
    id: "ari-pro-006",
    materia: "Aritmética",
    tema: "Problemas",
    subtema: "Problemas de costos",
    dificultad: "Intermedio",
    habilidad: "Operaciones básicas",
    pregunta: "Un paquete de 6 focos cuesta $174. ¿Cuánto cuestan 14 focos al mismo precio unitario?",
    opciones: ["$406", "$392", "$420", "$348"],
    correcta: "$406",
    explicacion:
      "Precio de un foco: 174 ÷ 6 = 29. Para 14 focos: 14 × 29 = 406. El costo total es $406.",
    referencia: { libro: "Baldor 4ta edición", tema: "Problemas aritméticos", pagina_aproximada: "210-228" }
  },
  {
    id: "ari-pro-007",
    materia: "Aritmética",
    tema: "Problemas",
    subtema: "Problemas de edades",
    dificultad: "Avanzado",
    habilidad: "Comprensión de problemas",
    pregunta: "La edad de Luis es el triple de la de Mario. Si entre ambos suman 48 años, ¿qué edad tiene Luis?",
    opciones: ["36", "12", "32", "24"],
    correcta: "36",
    explicacion:
      "Sea x la edad de Mario. Luis tiene 3x. Sumamos: x + 3x = 48. Entonces 4x = 48 y x = 12. Luis tiene 3(12) = 36 años.",
    referencia: { libro: "Baldor 4ta edición", tema: "Problemas con ecuaciones", pagina_aproximada: "210-228" }
  },
  {
    id: "ari-pro-008",
    materia: "Aritmética",
    tema: "Problemas",
    subtema: "Problemas de reparto",
    dificultad: "Avanzado",
    habilidad: "Comprensión de problemas",
    pregunta: "Se reparte una cantidad en razón 2:3 entre dos personas. Si la cantidad total es $750, ¿cuánto recibe la segunda persona?",
    opciones: ["$450", "$300", "$500", "$250"],
    correcta: "$450",
    explicacion:
      "La razón total es 2 + 3 = 5 partes. Cada parte vale 750 ÷ 5 = 150. La segunda persona recibe 3 partes: 3 × 150 = 450.",
    referencia: { libro: "Baldor 4ta edición", tema: "Problemas de reparto proporcional", pagina_aproximada: "229-236" }
  },
  {
    id: "ari-pro-009",
    materia: "Aritmética",
    tema: "Problemas",
    subtema: "Problemas de interés simple",
    dificultad: "Avanzado",
    habilidad: "Comprensión de problemas",
    pregunta: "¿Qué interés simple produce un capital de $2400 al 5% anual durante 3 años?",
    opciones: ["$360", "$300", "$240", "$420"],
    correcta: "$360",
    explicacion:
      "Usamos I = C por r por t. Entonces I = 2400 × 0.05 × 3 = 360. El interés simple producido es $360.",
    referencia: { libro: "Baldor 4ta edición", tema: "Interés simple", pagina_aproximada: "237-246" }
  },
  {
    id: "alg-ecu-004",
    materia: "Álgebra",
    tema: "Ecuaciones",
    subtema: "Problemas con ecuaciones",
    dificultad: "Intermedio",
    habilidad: "Despeje de ecuaciones",
    pregunta: "La suma de dos números consecutivos es 41. ¿Cuál es el mayor?",
    opciones: ["21", "20", "22", "19"],
    correcta: "21",
    explicacion:
      "Sea x el menor y x + 1 el mayor. Planteamos x + (x + 1) = 41. Entonces 2x + 1 = 41, 2x = 40 y x = 20. El mayor es 21.",
    referencia: { libro: "Baldor 4ta edición", tema: "Problemas con ecuaciones de primer grado", pagina_aproximada: "177-190" }
  },
  {
    id: "alg-ecu-005",
    materia: "Álgebra",
    tema: "Ecuaciones",
    subtema: "Problemas con edades",
    dificultad: "Avanzado",
    habilidad: "Comprensión de problemas",
    pregunta: "Dentro de 4 años, la edad de Elena será el doble de la que tenía hace 6 años. ¿Qué edad tiene hoy?",
    opciones: ["16", "14", "20", "18"],
    correcta: "16",
    explicacion:
      "Sea x la edad actual. Dentro de 4 años tendrá x + 4. Hace 6 años tenía x - 6. Planteamos x + 4 = 2(x - 6). Entonces x + 4 = 2x - 12. Restando x: 4 = x - 12. Sumamos 12: x = 16.",
    referencia: { libro: "Baldor 4ta edición", tema: "Problemas con edades", pagina_aproximada: "177-190" }
  },
  {
    id: "alg-sis-003",
    materia: "Álgebra",
    tema: "Sistemas",
    subtema: "Problemas con sistemas",
    dificultad: "Avanzado",
    habilidad: "Comprensión de problemas",
    pregunta: "En una papelería, 2 lápices y 3 plumas cuestan $29, y 3 lápices y 2 plumas cuestan $31. ¿Cuánto cuesta una pluma?",
    opciones: ["$5", "$6", "$7", "$4"],
    correcta: "$5",
    explicacion:
      "Sea x el precio del lápiz y y el de la pluma. Planteamos 2x + 3y = 29 y 3x + 2y = 31. Multiplicamos la primera por 3: 6x + 9y = 87. La segunda por 2: 6x + 4y = 62. Restamos: 5y = 25. Entonces y = 5.",
    referencia: { libro: "Baldor 4ta edición", tema: "Problemas con sistemas", pagina_aproximada: "253-266" }
  },
  {
    id: "alg-exp-001",
    materia: "Álgebra",
    tema: "Expresiones algebraicas",
    subtema: "Monomios",
    dificultad: "Básico",
    habilidad: "Operaciones básicas",
    pregunta: "¿Cuál es el coeficiente del monomio -7a^3b?",
    opciones: ["-7", "7", "a^3", "b"],
    correcta: "-7",
    explicacion:
      "El coeficiente de un monomio es la parte numérica con su signo. En -7a^3b, el coeficiente es -7.",
    referencia: { libro: "Baldor 4ta edición", tema: "Monomios", pagina_aproximada: "63-70" }
  },
  {
    id: "alg-exp-002",
    materia: "Álgebra",
    tema: "Expresiones algebraicas",
    subtema: "Polinomios",
    dificultad: "Básico",
    habilidad: "Comprensión de problemas",
    pregunta: "¿Cuál es el grado del polinomio 5x^4 - 3x^2 + 7?",
    opciones: ["4", "2", "7", "5"],
    correcta: "4",
    explicacion:
      "El grado de un polinomio es el mayor exponente de la variable. Aquí el exponente mayor es 4.",
    referencia: { libro: "Baldor 4ta edición", tema: "Polinomios", pagina_aproximada: "70-78" }
  },
  {
    id: "alg-op-001",
    materia: "Álgebra",
    tema: "Operaciones básicas",
    subtema: "Suma",
    dificultad: "Básico",
    habilidad: "Operaciones básicas",
    pregunta: "Simplifica: (4x^2 + 3x - 2) + (5x^2 - x + 6).",
    opciones: ["9x^2 + 2x + 4", "9x^2 - 2x + 4", "x^2 + 2x + 8", "9x^4 + 2x + 4"],
    correcta: "9x^2 + 2x + 4",
    explicacion:
      "Sumamos términos semejantes: 4x^2 + 5x^2 = 9x^2, 3x - x = 2x y -2 + 6 = 4.",
    referencia: { libro: "Baldor 4ta edición", tema: "Operaciones con polinomios", pagina_aproximada: "79-92" }
  },
  {
    id: "alg-op-002",
    materia: "Álgebra",
    tema: "Operaciones básicas",
    subtema: "Resta",
    dificultad: "Intermedio",
    habilidad: "Operaciones básicas",
    pregunta: "Simplifica: (7a^2 - 5a + 1) - (3a^2 + 2a - 4).",
    opciones: ["4a^2 - 7a + 5", "10a^2 - 3a - 3", "4a^2 + 7a - 5", "4a^2 - 3a + 5"],
    correcta: "4a^2 - 7a + 5",
    explicacion:
      "Cambiamos los signos del segundo polinomio y sumamos términos semejantes. Queda 4a^2 - 7a + 5.",
    referencia: { libro: "Baldor 4ta edición", tema: "Operaciones con polinomios", pagina_aproximada: "79-92" }
  },
  {
    id: "alg-op-003",
    materia: "Álgebra",
    tema: "Operaciones básicas",
    subtema: "Multiplicación",
    dificultad: "Intermedio",
    habilidad: "Operaciones básicas",
    pregunta: "Multiplica: x(3x^2 - 2x + 5).",
    opciones: ["3x^3 - 2x^2 + 5x", "3x^2 - 2x + 5", "x^3 - 2x^2 + 5x", "3x^3 + 2x^2 + 5x"],
    correcta: "3x^3 - 2x^2 + 5x",
    explicacion:
      "Distribuimos x en cada término: x·3x^2 = 3x^3, x·(-2x) = -2x^2 y x·5 = 5x.",
    referencia: { libro: "Baldor 4ta edición", tema: "Multiplicación de polinomios", pagina_aproximada: "92-102" }
  },
  {
    id: "alg-op-004",
    materia: "Álgebra",
    tema: "Operaciones básicas",
    subtema: "División",
    dificultad: "Intermedio",
    habilidad: "Operaciones básicas",
    pregunta: "Divide: (6x^3 - 9x^2 + 3x) / 3x.",
    opciones: ["2x^2 - 3x + 1", "2x^2 - 6x + 1", "3x^2 - 3x + 1", "2x^3 - 3x^2 + 1"],
    correcta: "2x^2 - 3x + 1",
    explicacion:
      "Dividimos término a término entre 3x: 6x^3/3x = 2x^2, -9x^2/3x = -3x y 3x/3x = 1.",
    referencia: { libro: "Baldor 4ta edición", tema: "División de polinomios", pagina_aproximada: "102-112" }
  },
  {
    id: "alg-2g-001",
    materia: "Álgebra",
    tema: "Ecuación de segundo grado",
    subtema: "Por factorización",
    dificultad: "Intermedio",
    habilidad: "Factorización",
    pregunta: "Resuelve: x^2 - 5x - 24 = 0.",
    opciones: ["x = 8 y x = -3", "x = 6 y x = -4", "x = 3 y x = -8", "x = 4 y x = -6"],
    correcta: "x = 8 y x = -3",
    explicacion:
      "Factorizamos: (x - 8)(x + 3) = 0. Igualamos cada factor a cero y obtenemos x = 8 y x = -3.",
    referencia: { libro: "Baldor 4ta edición", tema: "Ecuación de segundo grado por factorización", pagina_aproximada: "446-452" }
  },
  {
    id: "alg-2g-002",
    materia: "Álgebra",
    tema: "Ecuación de segundo grado",
    subtema: "Por ecuación general",
    dificultad: "Avanzado",
    habilidad: "Despeje de ecuaciones",
    pregunta: "Usa la fórmula general en: x^2 + x - 1 = 0.",
    opciones: ["x = (-1 ± √5)/2", "x = (1 ± √5)/2", "x = (-1 ± √3)/2", "x = (1 ± √3)/2"],
    correcta: "x = (-1 ± √5)/2",
    explicacion:
      "En la fórmula general, a = 1, b = 1 y c = -1. Sustituyendo, resulta x = (-1 ± √5)/2.",
    referencia: { libro: "Baldor 4ta edición", tema: "Ecuación de segundo grado por ecuación general", pagina_aproximada: "452-460" }
  },
  {
    id: "alg-sis-004",
    materia: "Álgebra",
    tema: "Ecuaciones simultáneas",
    subtema: "Sustitución",
    dificultad: "Intermedio",
    habilidad: "Despeje de ecuaciones",
    pregunta: "Resuelve por sustitución: x + y = 1 y 2x + y = 3.",
    opciones: ["x = 2, y = -1", "x = 1, y = 2", "x = -1, y = 2", "x = 2, y = 1"],
    correcta: "x = 2, y = -1",
    explicacion:
      "De la primera ecuación, y = 1 - x. Sustituimos en la segunda: 2x + 1 - x = 3. Así x = 2 y luego y = -1.",
    referencia: { libro: "Baldor 4ta edición", tema: "Ecuaciones simultáneas: sustitución", pagina_aproximada: "319-328" }
  },
  {
    id: "alg-sis-005",
    materia: "Álgebra",
    tema: "Ecuaciones simultáneas",
    subtema: "Eliminación por suma y resta",
    dificultad: "Avanzado",
    habilidad: "Despeje de ecuaciones",
    pregunta: "Resuelve: 3x - 4y = 10 y 5x + 3y = 7.",
    opciones: ["x = 2, y = -1", "x = -2, y = 1", "x = 1, y = 2", "x = 2, y = 1"],
    correcta: "x = 2, y = -1",
    explicacion:
      "Multiplicamos la primera por 3 y la segunda por 4: 9x - 12y = 30 y 20x + 12y = 28. Sumando: 29x = 58 y x = 2. Sustituimos y hallamos y = -1.",
    referencia: { libro: "Baldor 4ta edición", tema: "Ecuaciones simultáneas: eliminación", pagina_aproximada: "328-338" }
  },
  {
    id: "alg-sis-006",
    materia: "Álgebra",
    tema: "Ecuaciones simultáneas",
    subtema: "Determinantes",
    dificultad: "Avanzado",
    habilidad: "Comprensión de problemas",
    pregunta: "En 3x + 4y = 6 y 9x + 4y = -6, ¿cuál es el valor de x?",
    opciones: ["-2", "2", "3", "-3"],
    correcta: "-2",
    explicacion:
      "Restamos ambas ecuaciones para eliminar y: 6x = -12. Entonces x = -2.",
    referencia: { libro: "Baldor 4ta edición", tema: "Ecuaciones simultáneas: determinantes", pagina_aproximada: "338-348" }
  },
  {
    id: "alg-pro-001",
    materia: "Álgebra",
    tema: "Problemas planteados con palabras",
    subtema: "Con ecuación de primer grado",
    dificultad: "Intermedio",
    habilidad: "Comprensión de problemas",
    pregunta: "La suma de tres números pares consecutivos es 54. ¿Cuál es el menor?",
    opciones: ["16", "18", "20", "14"],
    correcta: "16",
    explicacion:
      "Sea x el menor. Los otros son x + 2 y x + 4. Entonces x + x + 2 + x + 4 = 54. Resulta 3x + 6 = 54 y x = 16.",
    referencia: { libro: "Baldor 4ta edición", tema: "Problemas con ecuación de primer grado", pagina_aproximada: "246-260" }
  },
  {
    id: "alg-pro-002",
    materia: "Álgebra",
    tema: "Problemas planteados con palabras",
    subtema: "Con ecuaciones simultáneas",
    dificultad: "Avanzado",
    habilidad: "Comprensión de problemas",
    pregunta: "Si 1/4 de un número más 1/3 de otro es 9, y 5/6 del primero menos 1/2 del segundo es 1, ¿cuál es el primer número?",
    opciones: ["12", "18", "9", "15"],
    correcta: "12",
    explicacion:
      "Planteamos x/4 + y/3 = 9 y 5x/6 - y/2 = 1. Quitando fracciones: 3x + 4y = 108 y 5x - 3y = 6. Eliminando se obtiene x = 12.",
    referencia: { libro: "Baldor 4ta edición", tema: "Problemas con ecuaciones simultáneas", pagina_aproximada: "356-370" }
  },
  {
    id: "alg-fra-pro-001",
    materia: "Álgebra",
    tema: "Fracciones algebraicas",
    subtema: "Problemas con fracciones algebraicas",
    dificultad: "Avanzado",
    habilidad: "Comprensión de problemas",
    pregunta: "Simplifica la expresión: (x^2 - 9)/(x^2 + 2x - 3) ÷ (x^2 - 5x - 24)/(x^2 - 10x + 9).",
    opciones: ["(x - 3)/(x + 3)", "(x + 3)/(x - 3)", "(x - 1)/(x + 3)", "(x - 3)/(x - 1)"],
    correcta: "(x - 3)/(x + 3)",
    explicacion:
      "Factorizamos todo: x^2 - 9 = (x + 3)(x - 3), x^2 + 2x - 3 = (x + 3)(x - 1), x^2 - 5x - 24 = (x - 8)(x + 3), x^2 - 10x + 9 = (x - 9)(x - 1). Dividir es multiplicar por el recíproco. Simplificando factores comunes queda (x - 3)/(x + 3).",
    referencia: { libro: "Baldor 4ta edición", tema: "Problemas con fracciones algebraicas", pagina_aproximada: "210-220" }
  },
  {
    id: "alg-ecu-pro-001",
    materia: "Álgebra",
    tema: "Ecuación de primer grado",
    subtema: "Problemas con ecuaciones de primer grado",
    dificultad: "Intermedio",
    habilidad: "Comprensión de problemas",
    pregunta: "La suma de dos números es 48. El cuádruplo del menor es igual al doble del mayor. ¿Cuál es el número menor?",
    opciones: ["16", "24", "18", "12"],
    correcta: "16",
    explicacion:
      "Sea x el menor. Entonces el mayor es 48 - x. Planteamos 4x = 2(48 - x). Desarrollando: 4x = 96 - 2x, luego 6x = 96 y x = 16.",
    referencia: { libro: "Baldor 4ta edición", tema: "Problemas con ecuación de primer grado", pagina_aproximada: "246-260" }
  },
  {
    id: "alg-2g-pro-001",
    materia: "Álgebra",
    tema: "Ecuación de segundo grado",
    subtema: "Problemas con ecuaciones de segundo grado",
    dificultad: "Avanzado",
    habilidad: "Comprensión de problemas",
    pregunta: "Resuelve: 7/(x + 2) + 5/(x - 4) = 6.",
    opciones: ["x = 5 y x = -1", "x = 4 y x = -2", "x = 3 y x = -5", "x = 1 y x = -5"],
    correcta: "x = 5 y x = -1",
    explicacion:
      "Multiplicamos por el MCM (x + 2)(x - 4): 7(x - 4) + 5(x + 2) = 6(x + 2)(x - 4). Se obtiene 12x - 18 = 6x^2 - 12x - 48. Pasando todo a un lado: 6x^2 - 24x - 30 = 0. Factorizamos: 6(x - 5)(x + 1) = 0. Luego x = 5 o x = -1.",
    referencia: { libro: "Baldor 4ta edición", tema: "Problemas con ecuaciones de segundo grado", pagina_aproximada: "460-468" }
  },
  {
    id: "alg-sis-pro-001",
    materia: "Álgebra",
    tema: "Ecuaciones simultáneas",
    subtema: "Problemas con ecuaciones simultáneas",
    dificultad: "Avanzado",
    habilidad: "Comprensión de problemas",
    pregunta: "Si 10 paquetes de maíz y 7 de chícharos cuestan $18.50, y 7 de maíz y 9 de chícharos cuestan $15.00, ¿cuál es el precio de un paquete de maíz?",
    opciones: ["$1.50", "$0.50", "$2.00", "$1.25"],
    correcta: "$1.50",
    explicacion:
      "Planteamos 10m + 7c = 18.50 y 7m + 9c = 15.00. Multiplicamos la primera por -7 y la segunda por 10: -70m - 49c = -129.50 y 70m + 90c = 150.00. Sumamos: 41c = 20.50, así c = 0.50. Sustituyendo en 10m + 7(0.50) = 18.50, queda 10m = 15 y m = 1.50.",
    referencia: { libro: "Baldor 4ta edición", tema: "Problemas con ecuaciones simultáneas", pagina_aproximada: "356-370" }
  }
];

export const questions = [...baseQuestions, ...generatedQuestions];

export const materias = ["Aritmética", "Álgebra"];
export const dificultades = ["Todos", "Básico", "Intermedio", "Avanzado"];
export const topicCatalog = {
  Aritmética: ["Fracciones", "Porcentajes", "Regla de tres", "Problemas"],
  "Álgebra": [
    "Expresiones algebraicas",
    "Operaciones básicas",
    "Productos notables",
    "Factorización",
    "Fracciones algebraicas",
    "Ecuación de primer grado",
    "Ecuación de segundo grado",
    "Ecuaciones simultáneas",
    "Problemas planteados con palabras"
  ]
};
