function ref(tema, pagina) {
  return {
    libro: "Baldor 4ta edición",
    tema,
    pagina_aproximada: pagina
  };
}

function makeQuestion({
  id,
  materia = "Álgebra",
  tema,
  subtema,
  dificultad,
  habilidad,
  pregunta,
  opciones,
  correcta,
  explicacion,
  referencia
}) {
  return { id, materia, tema, subtema, dificultad, habilidad, pregunta, opciones, correcta, explicacion, referencia };
}

function shuffleOptions(correcta, distractores) {
  return [correcta, ...distractores].slice(0, 4).sort(() => Math.random() - 0.5);
}

function genLinearEquations() {
  const rows = [];
  const cases = [
    [2, 5, 17],
    [3, -4, 11],
    [4, 7, 31],
    [5, -6, 19],
    [6, 8, 44],
    [7, -3, 25],
    [8, 5, 53],
    [9, -7, 29],
    [10, 4, 64],
    [11, -5, 39],
    [12, 9, 81],
    [13, -8, 44]
  ];

  cases.forEach(([a, b, rhs], index) => {
    const value = (rhs - b) / a;
    const correcta = `x = ${value}`;
    rows.push(
      makeQuestion({
        id: `gen-ecu-lineal-${index + 1}`,
        tema: "Ecuación de primer grado",
        subtema: "Lineales",
        dificultad: index < 4 ? "Básico" : index < 9 ? "Intermedio" : "Avanzado",
        habilidad: "Despeje de ecuaciones",
        pregunta: `Resuelve: ${a}x ${b >= 0 ? "+" : "-"} ${Math.abs(b)} = ${rhs}.`,
        opciones: shuffleOptions(correcta, [`x = ${value + 1}`, `x = ${value - 1}`, `x = ${a + value}`]),
        correcta,
        explicacion: `Pasamos el término independiente al otro lado: ${a}x = ${rhs} ${b >= 0 ? "-" : "+"} ${Math.abs(b)}. Queda ${a}x = ${rhs - b}. Dividimos entre ${a} y obtenemos x = ${value}.`,
        referencia: ref("Ecuación de primer grado: lineales", "236-243")
      })
    );
  });

  return rows;
}

function genQuadraticsFactor() {
  const rows = [];
  const pairs = [
    [2, 3],
    [4, -1],
    [5, 2],
    [6, -2],
    [7, 1],
    [8, -3],
    [9, 4],
    [10, -5],
    [3, -6],
    [11, 2],
    [12, -4],
    [5, -7]
  ];

  pairs.forEach(([r1, r2], index) => {
    const b = -(r1 + r2);
    const c = r1 * r2;
    const signB = b >= 0 ? "+" : "-";
    const signC = c >= 0 ? "+" : "-";
    const correcta = `x = ${r1} y x = ${r2}`;
    rows.push(
      makeQuestion({
        id: `gen-2g-factor-${index + 1}`,
        tema: "Ecuación de segundo grado",
        subtema: "Por factorización",
        dificultad: index < 4 ? "Intermedio" : "Avanzado",
        habilidad: "Factorización",
        pregunta: `Resuelve: x^2 ${signB} ${Math.abs(b)}x ${signC} ${Math.abs(c)} = 0.`,
        opciones: shuffleOptions(correcta, [
          `x = ${-r1} y x = ${-r2}`,
          `x = ${r1 + 1} y x = ${r2 - 1}`,
          `x = ${r1} y x = ${-r2}`
        ]),
        correcta,
        explicacion: `Buscamos dos números que sumen ${-b} y multipliquen ${c}. La factorización es (x ${r1 >= 0 ? "-" : "+"} ${Math.abs(r1)})(x ${r2 >= 0 ? "-" : "+"} ${Math.abs(r2)}) = 0. Igualando cada factor a cero se obtiene ${correcta}.`,
        referencia: ref("Ecuación de segundo grado por factorización", "446-452")
      })
    );
  });

  return rows;
}

function genPerfectSquareTrinomials() {
  const rows = [];
  const cases = [
    [1, 2], [2, 3], [3, 4], [4, 5], [5, 1], [6, 2], [2, 7], [3, 8], [4, 6], [5, 3]
  ];

  cases.forEach(([a, b], index) => {
    const correcta = `(${a}x + ${b})^2`;
    rows.push(
      makeQuestion({
        id: `gen-fac-tcp-${index + 1}`,
        tema: "Factorización",
        subtema: "Trinomio cuadrado perfecto",
        dificultad: index < 4 ? "Intermedio" : "Avanzado",
        habilidad: "Factorización",
        pregunta: `Factoriza: ${a * a}x^2 + ${2 * a * b}x + ${b * b}.`,
        opciones: shuffleOptions(correcta, [
          `(${a}x - ${b})^2`,
          `(${a * a}x + ${b})^2`,
          `(${a}x + ${b})(x + ${b})`
        ]),
        correcta,
        explicacion: `Sacamos raíces cuadradas al primero y al último término: ${a}x y ${b}. El término medio es el doble producto 2(${a}x)(${b}) = ${2 * a * b}x. Por eso el trinomio factoriza como ${correcta}.`,
        referencia: ref("Trinomio cuadrado perfecto", "150-158")
      })
    );
  });

  return rows;
}

function genNotableProducts() {
  const rows = [];
  const squareCases = [
    [1, 2], [2, 5], [3, 4], [4, 3], [5, 2], [6, 1], [2, -3], [3, -5]
  ];
  squareCases.forEach(([a, b], index) => {
    const middle = 2 * a * b;
    const correcta = `${a * a}x^2 ${middle >= 0 ? "+" : "-"} ${Math.abs(middle)}x + ${b * b}`;
    rows.push(
      makeQuestion({
        id: `gen-pn-cuadrado-${index + 1}`,
        tema: "Productos notables",
        subtema: "Binomio al cuadrado",
        dificultad: index < 4 ? "Intermedio" : "Avanzado",
        habilidad: "Productos notables",
        pregunta: `Desarrolla: (${a}x ${b >= 0 ? "+" : "-"} ${Math.abs(b)})^2.`,
        opciones: shuffleOptions(correcta, [
          `${a * a}x^2 + ${Math.abs(middle)}x + ${b * b}`,
          `${a * a}x^2 - ${Math.abs(middle)}x - ${b * b}`,
          `${a}x^2 ${middle >= 0 ? "+" : "-"} ${Math.abs(middle)}x + ${b * b}`
        ]),
        correcta,
        explicacion: `Usamos (m ± n)^2 = m^2 ± 2mn + n^2. Aqui m = ${a}x y n = ${Math.abs(b)}.`,
        referencia: ref("Productos notables: binomio al cuadrado", "92-104")
      })
    );
  });

  const conjCases = [
    [2, 3], [3, 4], [4, 5], [5, 2], [6, 1], [7, 3], [8, 2], [9, 4]
  ];
  conjCases.forEach(([a, b], index) => {
    const correcta = `${a * a}x^2 - ${b * b}`;
    rows.push(
      makeQuestion({
        id: `gen-pn-conj-${index + 1}`,
        tema: "Productos notables",
        subtema: "Binomios conjugados",
        dificultad: "Intermedio",
        habilidad: "Productos notables",
        pregunta: `Multiplica: (${a}x + ${b})(${a}x - ${b}).`,
        opciones: shuffleOptions(correcta, [
          `${a * a}x^2 + ${b * b}`,
          `${a * a}x^2 - ${2 * a * b}x - ${b * b}`,
          `${a}x^2 - ${b * b}`
        ]),
        correcta,
        explicacion: `Aplicamos (m + n)(m - n) = m^2 - n^2. Aqui m = ${a}x y n = ${b}.`,
        referencia: ref("Productos notables: suma por diferencia", "104-112")
      })
    );
  });

  const cubeCases = [
    [1, 2], [2, 1], [3, 2], [2, 3], [4, 1], [1, 4]
  ];
  cubeCases.forEach(([a, b], index) => {
    const correcta = `${a ** 3}x^3 + ${3 * a * a * b}x^2 + ${3 * a * b * b}x + ${b ** 3}`;
    rows.push(
      makeQuestion({
        id: `gen-pn-cubo-${index + 1}`,
        tema: "Productos notables",
        subtema: "Binomio al cubo",
        dificultad: "Avanzado",
        habilidad: "Productos notables",
        pregunta: `Desarrolla: (${a}x + ${b})^3.`,
        opciones: shuffleOptions(correcta, [
          `${a ** 3}x^3 + ${3 * a * a * b}x^2 + ${b ** 3}`,
          `${a ** 3}x^3 - ${3 * a * a * b}x^2 + ${3 * a * b * b}x + ${b ** 3}`,
          `${a ** 3}x^3 + ${3 * a * b * b}x + ${b ** 3}`
        ]),
        correcta,
        explicacion: `Usamos (m + n)^3 = m^3 + 3m^2n + 3mn^2 + n^3.`,
        referencia: ref("Productos notables: binomio al cubo", "112-122")
      })
    );
  });

  return rows;
}

function genDifferenceSquares() {
  const rows = [];
  const cases = [
    [3, 2, "m", "n"],
    [4, 5, "a", "b"],
    [6, 1, "x", "y"],
    [7, 3, "p", "q"],
    [8, 2, "r", "s"],
    [5, 4, "u", "v"],
    [9, 7, "c", "d"],
    [10, 3, "m", "t"]
  ];

  cases.forEach(([a, b, x, y], index) => {
    const correcta = `(${a}${x} - ${b}${y})(${a}${x} + ${b}${y})`;
    rows.push(
      makeQuestion({
        id: `gen-fac-dc-${index + 1}`,
        tema: "Factorización",
        subtema: "Diferencia de cuadrados",
        dificultad: index < 4 ? "Intermedio" : "Avanzado",
        habilidad: "Factorización",
        pregunta: `Factoriza: ${a * a}${x}^2 - ${b * b}${y}^2.`,
        opciones: shuffleOptions(correcta, [
          `(${a}${x} + ${b}${y})^2`,
          `(${a}${x} - ${b}${y})^2`,
          `(${a * a}${x} - ${b}${y})(${x} + ${y})`
        ]),
        correcta,
        explicacion: `Es una diferencia de cuadrados: (${a}${x})^2 - (${b}${y})^2. Se factoriza como suma por diferencia.`,
        referencia: ref("Diferencia de cuadrados", "158-166")
      })
    );
  });

  return rows;
}

function genTrinomialsSimple() {
  const rows = [];
  const cases = [
    [5, 6], [7, 10], [9, 20], [-3, -10], [6, 8], [4, -12], [11, 24], [-5, 6], [8, 15], [3, -18], [10, 21], [-7, 12]
  ];

  cases.forEach(([b, c], index) => {
    let f1 = 1;
    let f2 = c;
    for (let i = -Math.abs(c); i <= Math.abs(c); i++) {
      if (i !== 0 && c % i === 0 && i + c / i === b) {
        f1 = i;
        f2 = c / i;
        break;
      }
    }
    const correcta = `(x ${f1 >= 0 ? "+" : "-"} ${Math.abs(f1)})(x ${f2 >= 0 ? "+" : "-"} ${Math.abs(f2)})`;
    rows.push(
      makeQuestion({
        id: `gen-fac-x2bc-${index + 1}`,
        tema: "Factorización",
        subtema: "Trinomio de la forma x^2 + bx + c",
        dificultad: index < 5 ? "Intermedio" : "Avanzado",
        habilidad: "Factorización",
        pregunta: `Factoriza: x^2 ${b >= 0 ? "+" : "-"} ${Math.abs(b)}x ${c >= 0 ? "+" : "-"} ${Math.abs(c)}.`,
        opciones: shuffleOptions(correcta, [
          `(x ${f1 >= 0 ? "-" : "+"} ${Math.abs(f1)})(x ${f2 >= 0 ? "-" : "+"} ${Math.abs(f2)})`,
          `(x + ${Math.abs(b)})(x ${c >= 0 ? "+" : "-"} ${Math.abs(c)})`,
          `(x ${f1 >= 0 ? "+" : "-"} ${Math.abs(f1 + 1)})(x ${f2 >= 0 ? "+" : "-"} ${Math.abs(f2 - 1)})`
        ]),
        correcta,
        explicacion: `Buscamos dos números que al multiplicarse den ${c} y al sumarse den ${b}. Esos números son ${f1} y ${f2}.`,
        referencia: ref("Trinomio de la forma x^2 + bx + c", "166-176")
      })
    );
  });

  return rows;
}

function genFracAlg() {
  const rows = [];
  const cases = [
    [2, 3, "x"], [4, 5, "a"], [3, 7, "m"], [5, 2, "y"], [6, 1, "p"], [7, 4, "t"], [8, 3, "z"], [9, 2, "b"]
  ];
  cases.forEach(([n1, n2, literal], index) => {
    const correcta = `${n1 + n2}/${literal}`;
    rows.push(
      makeQuestion({
        id: `gen-frac-suma-${index + 1}`,
        tema: "Fracciones algebraicas",
        subtema: "Suma",
        dificultad: "Intermedio",
        habilidad: "Manejo de fracciones",
        pregunta: `Simplifica: ${n1}/${literal} + ${n2}/${literal}.`,
        opciones: shuffleOptions(correcta, [`${n1 * n2}/${literal}`, `${n1 + n2}${literal}`, `${Math.abs(n1 - n2)}/${literal}`]),
        correcta,
        explicacion: `Los denominadores son iguales, así que sumamos numeradores: ${n1} + ${n2} = ${n1 + n2}.`,
        referencia: ref("Fracciones algebraicas: suma", "193-202")
      })
    );
  });
  return rows;
}

function genFracAlgOperations() {
  const rows = [];
  const multCases = [
    [2, 9, 3, "x", "y"], [3, 8, 4, "a", "b"], [5, 6, 2, "m", "n"], [7, 10, 5, "p", "q"],
    [4, 15, 3, "r", "s"], [6, 14, 7, "t", "u"], [8, 12, 4, "c", "d"], [9, 18, 6, "z", "w"]
  ];
  multCases.forEach(([n1, n2, d, l1, l2], index) => {
    const simple = n2 / d;
    const correcta = `${simple}${l1}/${l2}`;
    rows.push(
      makeQuestion({
        id: `gen-frac-mult-${index + 1}`,
        tema: "Fracciones algebraicas",
        subtema: "Multiplicación",
        dificultad: "Intermedio",
        habilidad: "Manejo de fracciones",
        pregunta: `Multiplica: (${n1}${l1}/${d}${l2})(${n2}/${n1}).`,
        opciones: shuffleOptions(correcta, [`${n2}${l1}/${d}${l2}`, `${simple}${l2}/${l1}`, `${n1}${l1}/${l2}`]),
        correcta,
        explicacion: `Multiplicamos numeradores y denominadores y simplificamos los factores comunes. El resultado queda ${correcta}.`,
        referencia: ref("Fracciones algebraicas: multiplicación", "203-210")
      })
    );
  });

  const divCases = [
    [4, 2, "a", "b"], [6, 3, "x", "y"], [8, 4, "m", "n"], [10, 5, "p", "q"],
    [12, 6, "r", "s"], [14, 7, "c", "d"], [16, 8, "u", "v"], [18, 9, "z", "w"]
  ];
  divCases.forEach(([n1, n2, l1, l2], index) => {
    const correcta = `${n1 / n2}${l1}`;
    rows.push(
      makeQuestion({
        id: `gen-frac-div-${index + 1}`,
        tema: "Fracciones algebraicas",
        subtema: "División",
        dificultad: "Avanzado",
        habilidad: "Manejo de fracciones",
        pregunta: `Divide: (${n1}${l1}/${l2}) ÷ (${n2}/${l2}).`,
        opciones: shuffleOptions(correcta, [`${n1 / n2}${l1}/${l2}`, `${n2 / n1}${l1}`, `${n1}${l1}`]),
        correcta,
        explicacion: `Dividir entre una fracción es multiplicar por su recíproco. Luego simplificamos y obtenemos ${correcta}.`,
        referencia: ref("Fracciones algebraicas: división", "203-210")
      })
    );
  });
  return rows;
}

function genExpressions() {
  const rows = [];
  const monoCases = [
    [-7, "a^3b"], [5, "x^2y"], [-9, "m^4"], [12, "p^2q^3"], [4, "t^5"], [-11, "c^2d"], [8, "r^3s"], [-6, "z^2"]
  ];
  monoCases.forEach(([coef, literal], index) => {
    rows.push(
      makeQuestion({
        id: `gen-exp-mono-${index + 1}`,
        tema: "Expresiones algebraicas",
        subtema: "Monomios",
        dificultad: "Básico",
        habilidad: "Comprensión de problemas",
        pregunta: `¿Cuál es el coeficiente del monomio ${coef}${literal}?`,
        opciones: shuffleOptions(`${coef}`, [`${Math.abs(coef)}`, `${literal}`, `${coef + 1}`]),
        correcta: `${coef}`,
        explicacion: `El coeficiente es la parte numérica con su signo. En ${coef}${literal}, el coeficiente es ${coef}.`,
        referencia: ref("Monomios", "63-70")
      })
    );
  });

  const polyCases = [
    [4, 2], [5, 3], [6, 1], [7, 4], [8, 2], [9, 5], [3, 1], [10, 6]
  ];
  polyCases.forEach(([deg, low], index) => {
    rows.push(
      makeQuestion({
        id: `gen-exp-poly-${index + 1}`,
        tema: "Expresiones algebraicas",
        subtema: "Polinomios",
        dificultad: "Básico",
        habilidad: "Comprensión de problemas",
        pregunta: `¿Cuál es el grado del polinomio 5x^${deg} - 3x^${low} + 7?`,
        opciones: shuffleOptions(`${deg}`, [`${low}`, "7", `${deg + 1}`]),
        correcta: `${deg}`,
        explicacion: `El grado de un polinomio es el mayor exponente de la variable. Aquí el mayor exponente es ${deg}.`,
        referencia: ref("Polinomios", "70-78")
      })
    );
  });
  return rows;
}

function genBasicOperations() {
  const rows = [];
  const addCases = [
    [4, 5, 3, -1, -2, 6], [6, 2, 7, -3, 4, 5], [8, 1, 5, 2, -7, 9], [3, 9, 4, -5, 6, -2],
    [7, 4, 2, -2, -3, 1], [5, 6, 1, 3, 8, -4], [9, 2, 3, -4, 7, 6], [2, 8, 5, 1, -9, 7]
  ];
  addCases.forEach(([a1, a2, b1, b2, c1, c2], index) => {
    const q2 = a1 + a2;
    const q1 = b1 + b2;
    const q0 = c1 + c2;
    const correcta = `${q2}x^2 ${q1 >= 0 ? "+" : "-"} ${Math.abs(q1)}x ${q0 >= 0 ? "+" : "-"} ${Math.abs(q0)}`;
    rows.push(
      makeQuestion({
        id: `gen-op-suma-${index + 1}`,
        tema: "Operaciones básicas",
        subtema: "Suma",
        dificultad: "Básico",
        habilidad: "Operaciones básicas",
        pregunta: `Simplifica: (${a1}x^2 ${b1 >= 0 ? "+" : "-"} ${Math.abs(b1)}x ${c1 >= 0 ? "+" : "-"} ${Math.abs(c1)}) + (${a2}x^2 ${b2 >= 0 ? "+" : "-"} ${Math.abs(b2)}x ${c2 >= 0 ? "+" : "-"} ${Math.abs(c2)}).`,
        opciones: shuffleOptions(correcta, [
          `${q2}x^2 ${Math.abs(q1)}x ${q0 >= 0 ? "+" : "-"} ${Math.abs(q0)}`,
          `${q2 + 1}x^2 ${q1 >= 0 ? "+" : "-"} ${Math.abs(q1)}x ${q0 >= 0 ? "+" : "-"} ${Math.abs(q0)}`,
          `${q2}x^2 ${q1 >= 0 ? "-" : "+"} ${Math.abs(q1)}x ${q0 >= 0 ? "+" : "-"} ${Math.abs(q0)}`
        ]),
        correcta,
        explicacion: `Se suman términos semejantes en x^2, x y términos independientes. El resultado es ${correcta}.`,
        referencia: ref("Operaciones básicas: suma", "79-86")
      })
    );
  });
  return rows;
}

function genFirstDegreeFractional() {
  const rows = [];
  const cases = [
    [2, 1, 4], [3, 2, 7], [4, -1, 5], [5, 3, 13], [6, -2, 4], [7, 1, 8], [8, -3, 1], [9, 2, 11]
  ];
  cases.forEach(([den, constant, rhs], index) => {
    const value = (rhs - constant) * den;
    const correcta = `x = ${value}`;
    rows.push(
      makeQuestion({
        id: `gen-ecu-fracc-${index + 1}`,
        tema: "Ecuación de primer grado",
        subtema: "Fraccionarias",
        dificultad: index < 4 ? "Intermedio" : "Avanzado",
        habilidad: "Despeje de ecuaciones",
        pregunta: `Resuelve: x/${den} ${constant >= 0 ? "+" : "-"} ${Math.abs(constant)} = ${rhs}.`,
        opciones: shuffleOptions(correcta, [`x = ${value + den}`, `x = ${value - den}`, `x = ${rhs * den}`]),
        correcta,
        explicacion: `Aislamos x/${den}: x/${den} = ${rhs} ${constant >= 0 ? "-" : "+"} ${Math.abs(constant)}. Multiplicamos por ${den} y obtenemos x = ${value}.`,
        referencia: ref("Ecuación de primer grado: fraccionarias", "243-250")
      })
    );
  });
  return rows;
}

function genEquationGeneral() {
  const rows = [];
  const cases = [
    [1, 2, -3, "(-2 ± √16)/2"], [1, -3, -4, "(3 ± √25)/2"], [1, 4, -5, "(-4 ± √36)/2"], [1, -5, 6, "(5 ± √1)/2"],
    [2, 3, -2, "(-3 ± √25)/4"], [3, -2, -1, "(2 ± √16)/6"], [2, -7, 3, "(7 ± √25)/4"], [4, 4, -3, "(-4 ± √64)/8"]
  ];
  cases.forEach(([a, b, c, correcta], index) => {
    rows.push(
      makeQuestion({
        id: `gen-2g-general-${index + 1}`,
        tema: "Ecuación de segundo grado",
        subtema: "Por ecuación general",
        dificultad: "Avanzado",
        habilidad: "Despeje de ecuaciones",
        pregunta: `Usa la fórmula general en: ${a}x^2 ${b >= 0 ? "+" : "-"} ${Math.abs(b)}x ${c >= 0 ? "+" : "-"} ${Math.abs(c)} = 0.`,
        opciones: shuffleOptions(correcta, [
          `(${Math.abs(b)} ± √${b * b - 4 * a * c})/${2 * a}`,
          `(${b} ± √${b * b + 4 * a * c})/${2 * a}`,
          `(${-b} ± √${Math.abs(b * b - 4 * a * c) + 4})/${2 * a}`
        ]),
        correcta,
        explicacion: `Identificamos a = ${a}, b = ${b} y c = ${c}. Sustituyendo en la fórmula general se obtiene ${correcta}.`,
        referencia: ref("Ecuación de segundo grado por ecuación general", "452-460")
      })
    );
  });
  return rows;
}

function genSystemsMethods() {
  const rows = [];
  const cases = [
    [1, 1, 5, 2, 1, 8, 3, 2],
    [2, 1, 11, 3, -1, 9, 4, 3],
    [3, 2, 18, 5, 1, 23, 4, 3],
    [4, -1, 5, 2, 3, 19, 2, 3],
    [5, 2, 24, 3, 4, 26, 4, 2],
    [2, 5, 23, 4, -1, 9, 4, 3],
    [6, 1, 31, 3, 2, 19, 4, 7],
    [7, -2, 8, 5, 3, 29, 2, 3]
  ];
  cases.forEach(([a1, b1, c1, a2, b2, c2, x, y], index) => {
    rows.push(
      makeQuestion({
        id: `gen-sis-${index + 1}`,
        tema: "Ecuaciones simultáneas",
        subtema: index % 3 === 0 ? "Sustitución" : index % 3 === 1 ? "Eliminación por suma y resta" : "Determinantes",
        dificultad: index < 4 ? "Intermedio" : "Avanzado",
        habilidad: "Despeje de ecuaciones",
        pregunta: `Resuelve: ${a1}x ${b1 >= 0 ? "+" : "-"} ${Math.abs(b1)}y = ${c1}, ${a2}x ${b2 >= 0 ? "+" : "-"} ${Math.abs(b2)}y = ${c2}.`,
        opciones: shuffleOptions(`x = ${x}, y = ${y}`, [`x = ${y}, y = ${x}`, `x = ${-x}, y = ${y}`, `x = ${x}, y = ${-y}`]),
        correcta: `x = ${x}, y = ${y}`,
        explicacion: `Al resolver el sistema por el método indicado, se obtiene la pareja ordenada x = ${x}, y = ${y}.`,
        referencia: ref("Ecuaciones simultáneas", "319-348")
      })
    );
  });
  return rows;
}

function genCubesFactorization() {
  const rows = [];
  const cases = [
    [2, 5, "x"], [3, 4, "m"], [4, 3, "a"], [5, 2, "p"], [6, 1, "t"], [2, 7, "y"], [3, 6, "z"], [4, 5, "r"]
  ];
  cases.forEach(([a, b, literal], index) => {
    const correcta = `(${a}${literal} + ${b})(${a * a}${literal}^2 - ${a * b}${literal} + ${b * b})`;
    rows.push(
      makeQuestion({
        id: `gen-fac-cubos-${index + 1}`,
        tema: "Factorización",
        subtema: "Suma y diferencia de cubos",
        dificultad: "Avanzado",
        habilidad: "Factorización",
        pregunta: `Factoriza: ${a ** 3}${literal}^3 + ${b ** 3}.`,
        opciones: shuffleOptions(correcta, [
          `(${a}${literal} - ${b})(${a * a}${literal}^2 + ${a * b}${literal} + ${b * b})`,
          `(${a}${literal} + ${b})^3`,
          `(${a ** 2}${literal}^2 + ${b})( ${literal} + 1 )`
        ]),
        correcta,
        explicacion: `Aplicamos la fórmula de suma de cubos: u^3 + v^3 = (u + v)(u^2 - uv + v^2).`,
        referencia: ref("Suma y diferencia de cubos", "176-186")
      })
    );
  });
  return rows;
}

function genSystemsWordProblems() {
  const rows = [];
  const cases = [
    [10, 7, 18.5, 7, 9, 15, 1.5, 0.5, "maíz", "chícharos"],
    [4, 3, 23, 3, 5, 24, 3, 1.5, "cuadernos", "plumas"],
    [6, 2, 34, 3, 4, 29, 4, 5, "lapices", "marcadores"],
    [5, 8, 37, 4, 6, 28, 3.5, 2.5, "boletos", "fichas"]
  ];

  cases.forEach(([a1, b1, c1, a2, b2, c2, x, y, item1, item2], index) => {
    const correcta = `$${x.toFixed(2)}`;
    rows.push(
      makeQuestion({
        id: `gen-pro-sis-${index + 1}`,
        tema: "Problemas planteados con palabras",
        subtema: "Con ecuaciones simultáneas",
        dificultad: "Avanzado",
        habilidad: "Comprensión de problemas",
        pregunta: `Si ${a1} paquetes de ${item1} y ${b1} de ${item2} cuestan $${c1.toFixed(2)}, mientras que ${a2} de ${item1} y ${b2} de ${item2} cuestan $${c2.toFixed(2)}, ¿cuál es el precio de un paquete de ${item1}?`,
        opciones: shuffleOptions(correcta, [`$${(x + 1).toFixed(2)}`, `$${(y).toFixed(2)}`, `$${(x - 1).toFixed(2)}`]),
        correcta,
        explicacion: `Planteamos un sistema con los precios de ${item1} y ${item2}. Al resolverlo por eliminación o sustitución, el valor del paquete de ${item1} es $${x.toFixed(2)}.`,
        referencia: ref("Problemas con ecuaciones simultáneas", "356-370")
      })
    );
  });
  return rows;
}

function genFirstDegreeWordProblems() {
  const rows = [];
  const cases = [
    [48, 4, 2, 16],
    [60, 3, 2, 24],
    [72, 5, 3, 27],
    [54, 2, 1, 18],
    [90, 4, 1, 18],
    [66, 3, 1, 16.5]
  ];
  cases.forEach(([sum, kSmall, kBig, small], index) => {
    const big = sum - small;
    const correcta = `${small}`;
    rows.push(
      makeQuestion({
        id: `gen-pro-1g-${index + 1}`,
        tema: "Problemas planteados con palabras",
        subtema: "Con ecuación de primer grado",
        dificultad: index < 3 ? "Intermedio" : "Avanzado",
        habilidad: "Comprensión de problemas",
        pregunta: `La suma de dos números es ${sum}. El ${kSmall === 2 ? "doble" : kSmall === 3 ? "triple" : kSmall === 4 ? "cuádruplo" : "quíntuplo"} del menor es igual al ${kBig === 2 ? "doble" : kBig === 3 ? "triple" : "cuádruplo"} del mayor. ¿Cuál es el menor?`,
        opciones: shuffleOptions(correcta, [`${big}`, `${small + 2}`, `${Math.max(1, small - 2)}`]),
        correcta,
        explicacion: `Sea x el número menor. El mayor es ${sum} - x. Planteamos ${kSmall}x = ${kBig}(${sum} - x) y resolvemos. Se obtiene x = ${small}.`,
        referencia: ref("Problemas con ecuación de primer grado", "246-260")
      })
    );
  });
  return rows;
}

export const generatedQuestions = [
  ...genExpressions(),
  ...genBasicOperations(),
  ...genLinearEquations(),
  ...genFirstDegreeFractional(),
  ...genQuadraticsFactor(),
  ...genEquationGeneral(),
  ...genSystemsMethods(),
  ...genNotableProducts(),
  ...genPerfectSquareTrinomials(),
  ...genDifferenceSquares(),
  ...genCubesFactorization(),
  ...genTrinomialsSimple(),
  ...genFracAlg(),
  ...genFracAlgOperations(),
  ...genSystemsWordProblems(),
  ...genFirstDegreeWordProblems()
];
