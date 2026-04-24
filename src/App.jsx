import { useEffect, useMemo, useState } from "react";
import {
  BarChart3,
  BookOpen,
  CheckCircle2,
  Clock,
  History,
  Lock,
  Moon,
  LogOut,
  RotateCcw,
  Sparkles,
  Sun,
  Target,
  Trophy,
  User,
  Volume2,
  XCircle
} from "lucide-react";
import { dificultades, materias, questions, topicCatalog } from "./data/questions";
import { aggregateHistory, analyzeAnswers, formatTime, getScoreLabel, shuffle } from "./utils/analysis";
import {
  clearHistory,
  loadCurrentUser,
  loadHistory,
  loadSettings,
  loginUser,
  logoutUser,
  registerUser,
  saveSession,
  saveSettings
} from "./utils/storage";

const modeConfig = {
  libre: { label: "Práctica sin tiempo", description: "Feedback inmediato y explicación al fallar.", timed: false },
  tiempo: { label: "Práctica con tiempo", description: "Cronómetro, cantidad configurable y revisión final.", timed: true },
  examen: { label: "Simulador de examen", description: "20 preguntas, 60 minutos, sin respuestas hasta el final.", timed: true }
};

function App() {
  const savedSettings = loadSettings();
  const savedUser = loadCurrentUser();
  const [currentUser, setCurrentUser] = useState(savedUser);
  const [screen, setScreen] = useState("inicio");
  const [dark, setDark] = useState(savedSettings.dark ?? false);
  const [sound, setSound] = useState(savedSettings.sound ?? true);
  const [materia, setMateria] = useState("Aritmética");
  const [tema, setTema] = useState("Todos");
  const [subtema, setSubtema] = useState("Todos");
  const [topicSearch, setTopicSearch] = useState("");
  const [mode, setMode] = useState("libre");
  const [difficulty, setDifficulty] = useState("Todos");
  const [count, setCount] = useState(10);
  const [history, setHistory] = useState(loadHistory(savedUser));
  const [session, setSession] = useState(null);
  const [results, setResults] = useState(null);
  const [selectionNote, setSelectionNote] = useState("");

  useEffect(() => {
    setHistory(loadHistory(currentUser));
  }, [currentUser]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    saveSettings({ dark, sound });
  }, [dark, sound]);

  const availableTopics = useMemo(() => {
    return ["Todos", ...(topicCatalog[materia] || [])];
  }, [materia]);

  const availableSubtopics = useMemo(() => {
    const search = topicSearch.trim().toLowerCase();
    const subtopics = questions
      .filter((q) => q.materia === materia)
      .filter((q) => tema === "Todos" || q.tema === tema)
      .filter((q) => {
        const name = q.subtema || q.referencia.tema;
        return !search || name.toLowerCase().includes(search) || q.tema.toLowerCase().includes(search);
      })
      .reduce((acc, q) => {
        const name = q.subtema || q.referencia.tema;
        acc[name] = (acc[name] || 0) + 1;
        return acc;
      }, {});
    return [
      { name: "Todos", count: Object.values(subtopics).reduce((sum, value) => sum + value, 0) },
      ...Object.entries(subtopics).map(([name, count]) => ({ name, count }))
    ];
  }, [materia, tema, topicSearch]);

  const stats = useMemo(() => aggregateHistory(history), [history]);

  function buildQuestionSet(customTopics = null, customSubtopics = null) {
    const targetSize = mode === "examen" ? 20 : Number(count);
    const bySubtopic = (question) => `${question.materia} / ${question.tema} / ${question.subtema || question.referencia.tema}`;
    const byTopic = (question) => `${question.materia} / ${question.tema}`;

    const strictPool = questions.filter((q) => {
      if (customSubtopics?.length) return customSubtopics.includes(bySubtopic(q));
      if (customTopics?.length) return customTopics.includes(byTopic(q));
      if (q.materia !== materia) return false;
      if (tema !== "Todos" && q.tema !== tema) return false;
      if (subtema !== "Todos" && (q.subtema || q.referencia.tema) !== subtema) return false;
      if (difficulty !== "Todos" && q.dificultad !== difficulty) return false;
      return true;
    });

    const broadPool = questions.filter((q) => {
      if (customSubtopics?.length) {
        return (
          q.materia === materia &&
          customSubtopics.some((name) => name.includes(`${q.materia} / ${q.tema} /`)) &&
          (difficulty === "Todos" || q.dificultad === difficulty)
        );
      }
      if (customTopics?.length) {
        return customTopics.includes(byTopic(q)) && (difficulty === "Todos" || q.dificultad === difficulty);
      }
      if (q.materia !== materia) return false;
      if (tema !== "Todos" && q.tema !== tema) return false;
      if (difficulty !== "Todos" && q.dificultad !== difficulty) return false;
      return true;
    });

    const finalPool = [];
    const used = new Set();

    for (const item of shuffle(strictPool)) {
      if (!used.has(item.id)) {
        finalPool.push(item);
        used.add(item.id);
      }
    }

    for (const item of shuffle(broadPool)) {
      if (finalPool.length >= targetSize) break;
      if (!used.has(item.id)) {
        finalPool.push(item);
        used.add(item.id);
      }
    }

    return finalPool.slice(0, targetSize);
  }

  function startSession(customTopics = null, customSubtopics = null) {
    const sessionQuestions = buildQuestionSet(customTopics, customSubtopics);
    const requested = mode === "examen" ? 20 : Number(count);
    setSelectionNote(
      sessionQuestions.length < requested
        ? `Este filtro tiene ${sessionQuestions.length} ejercicios disponibles por ahora. Estoy respetando el tema seleccionado sin mezclarlo con otros.`
        : ""
    );
    const limit = mode === "examen" ? 3600 : mode === "tiempo" ? Math.max(180, Number(count) * 180) : null;
    setSession({
      id: crypto.randomUUID(),
      mode,
      questions: sessionQuestions,
      current: 0,
      answers: [],
      selected: null,
      showExplanation: false,
      startedAt: Date.now(),
      elapsedSeconds: 0,
      limit
    });
    setResults(null);
    setScreen("practica");
  }

  function selectAnswer(option) {
    if (!session || session.selected) return;
    const question = session.questions[session.current];
    const isCorrect = option === question.correcta;
    const answer = { question, selected: option, isCorrect, answeredAt: Date.now() };
    const immediate = session.mode !== "examen";
    setSession((prev) => ({
      ...prev,
      selected: option,
      answers: [...prev.answers, answer],
      showExplanation: false
    }));
    playTone(isCorrect);
    if (session.mode === "examen") setTimeout(() => nextQuestion([...session.answers, answer]), 160);
  }

  function nextQuestion(forcedAnswers = null) {
    const answers = forcedAnswers || session.answers;
    if (session.current >= session.questions.length - 1) {
      finishSession(answers);
      return;
    }
    setSession((prev) => ({
      ...prev,
      current: prev.current + 1,
      selected: null,
      showExplanation: false
    }));
  }

  function finishSession(answers = session.answers) {
    const elapsedSeconds = Math.round((Date.now() - session.startedAt) / 1000);
    const analysis = analyzeAnswers(answers);
    const saved = {
      id: session.id,
      user: currentUser,
      mode: session.mode,
      date: new Date().toISOString(),
      elapsedSeconds,
      answers,
      analysis
    };
    const nextHistory = saveSession(currentUser, saved);
    setHistory(nextHistory);
    setResults(saved);
    setSession(null);
    setScreen("resultados");
  }

  function practiceMistakes() {
    const analysisSource = results?.analysis || stats;
    const subtopics = (analysisSource.weakSubtopics || []).map((subtopic) => subtopic.name);
    const topics = (analysisSource.weakTopics || []).map((topic) => topic.name);
    setMode("libre");
    startSession(topics, subtopics);
  }

  function playTone(success) {
    if (!sound) return;
    try {
      const audio = new AudioContext();
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      oscillator.frequency.value = success ? 740 : 220;
      gain.gain.value = 0.035;
      oscillator.connect(gain);
      gain.connect(audio.destination);
      oscillator.start();
      oscillator.stop(audio.currentTime + 0.08);
    } catch {
      // Audio is optional and may be blocked by the browser.
    }
  }

  useEffect(() => {
    if (!session) return;
    const timer = setInterval(() => {
      setSession((prev) => {
        if (!prev) return prev;
        const elapsedSeconds = Math.round((Date.now() - prev.startedAt) / 1000);
        if (prev.limit && elapsedSeconds >= prev.limit) {
          setTimeout(() => finishSession(prev.answers), 0);
        }
        return { ...prev, elapsedSeconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [session?.id]);

  return (
    <div className="min-h-screen text-slate-950 transition-colors dark:text-slate-100">
      {!currentUser ? (
        <AuthGate
          onLogin={(username) => {
            setCurrentUser(username);
            setScreen("inicio");
          }}
        />
      ) : (
        <>
      <Header
        screen={screen}
        setScreen={setScreen}
        dark={dark}
        setDark={setDark}
        sound={sound}
        setSound={setSound}
        currentUser={currentUser}
        onLogout={() => {
          logoutUser();
          setCurrentUser("");
          setSession(null);
          setResults(null);
        }}
      />
      <main className="mx-auto w-full max-w-7xl px-4 pb-12 pt-6 sm:px-6">
        {screen === "inicio" && (
          <Home
            materia={materia}
            setMateria={(value) => {
              setMateria(value);
              setTema("Todos");
              setSubtema("Todos");
              setTopicSearch("");
            }}
            tema={tema}
            setTema={(value) => {
              setTema(value);
              setSubtema("Todos");
            }}
            subtema={subtema}
            setSubtema={setSubtema}
            topicSearch={topicSearch}
            setTopicSearch={setTopicSearch}
            availableTopics={availableTopics}
            availableSubtopics={availableSubtopics}
            mode={mode}
            setMode={setMode}
            difficulty={difficulty}
            setDifficulty={setDifficulty}
            count={count}
            setCount={setCount}
            startSession={startSession}
            stats={stats}
          />
        )}
        {screen === "practica" && session && (
          <Practice
            session={session}
            selectAnswer={selectAnswer}
            nextQuestion={nextQuestion}
            finishSession={finishSession}
            showExplanation={() => setSession((prev) => ({ ...prev, showExplanation: true }))}
            selectionNote={selectionNote}
          />
        )}
        {screen === "resultados" && results && <Results session={results} practiceMistakes={practiceMistakes} />}
        {screen === "historial" && (
          <HistoryView
            history={history}
            clear={() => {
              clearHistory(currentUser);
              setHistory([]);
            }}
          />
        )}
        {screen === "estadisticas" && <StatsView stats={stats} practiceMistakes={practiceMistakes} />}
      </main>
        </>
      )}
    </div>
  );
}

function Header({ screen, setScreen, dark, setDark, sound, setSound, currentUser, onLogout }) {
  const nav = [
    ["inicio", BookOpen, "Inicio"],
    ["historial", History, "Historial"],
    ["estadisticas", BarChart3, "Estadísticas"]
  ];

  return (
    <header className="sticky top-0 z-20 border-b border-white/60 bg-white/70 backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-950/72">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <button onClick={() => setScreen("inicio")} className="flex items-center gap-3 text-left">
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 text-white shadow-soft">
            <Sparkles size={20} />
          </div>
          <div>
            <p className="text-base font-bold leading-tight">Baldor Trainer</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Álgebra y Aritmética</p>
          </div>
        </button>
        <nav className="hidden items-center rounded-xl border border-white/60 bg-white/70 p-1 shadow-soft dark:border-slate-800 dark:bg-slate-900/80 md:flex">
          {nav.map(([id, Icon, label]) => (
            <button
              key={id}
              onClick={() => setScreen(id)}
              className={`flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium ${
                screen === id ? "bg-slate-900 text-white shadow-sm dark:bg-white dark:text-slate-950" : "text-slate-600 dark:text-slate-300"
              }`}
            >
              <Icon size={16} />
              {label}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 rounded-xl border border-white/60 bg-white/70 px-3 py-2 text-sm font-semibold shadow-soft dark:border-slate-800 dark:bg-slate-900/80 sm:flex">
            <User size={16} />
            {currentUser}
          </div>
          <IconButton label="Sonidos" active={sound} onClick={() => setSound(!sound)} icon={<Volume2 size={18} />} />
          <IconButton label="Modo oscuro" active={dark} onClick={() => setDark(!dark)} icon={dark ? <Sun size={18} /> : <Moon size={18} />} />
          <IconButton label="Cerrar sesión" active={false} onClick={onLogout} icon={<LogOut size={18} />} />
        </div>
      </div>
      <nav className="grid grid-cols-3 border-t border-slate-200 dark:border-slate-800 md:hidden">
        {nav.map(([id, Icon, label]) => (
          <button
            key={id}
            onClick={() => setScreen(id)}
            className={`flex items-center justify-center gap-2 px-2 py-3 text-xs font-semibold ${
              screen === id ? "text-emerald-700 dark:text-emerald-300" : "text-slate-500"
            }`}
          >
            <Icon size={15} />
            {label}
          </button>
        ))}
      </nav>
    </header>
  );
}

function AuthGate({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState("login");
  const [error, setError] = useState("");

  function submit(event) {
    event.preventDefault();
    const action = mode === "login" ? loginUser : registerUser;
    const result = action(username, password);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setError("");
    onLogin(result.user);
  }

  return (
    <main className="mx-auto grid min-h-screen w-full max-w-5xl place-items-center px-4 py-10">
      <section className="glass-panel grid w-full overflow-hidden lg:grid-cols-[1.1fr_0.9fr]">
        <div className="bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 p-8 text-white">
          <span className="soft-chip !border-white/30 !bg-white/15 !text-white">Reporte personalizado</span>
          <h1 className="mt-4 text-4xl font-black">Entra con tu usuario para guardar tu avance</h1>
          <p className="mt-4 max-w-lg text-white/90">
            Cada usuario conserva su historial, sus errores frecuentes y sus estadísticas para que el reporte de estudio sí sea personal.
          </p>
        </div>
        <form onSubmit={submit} className="p-6 sm:p-8">
          <div className="mb-6 flex gap-2 rounded-2xl border border-white/60 bg-white/60 p-1 shadow-soft dark:border-slate-800 dark:bg-slate-950">
            {["login", "register"].map((tab) => (
              <button
                type="button"
                key={tab}
                onClick={() => {
                  setMode(tab);
                  setError("");
                }}
                className={`flex-1 rounded-xl px-4 py-2 font-bold ${mode === tab ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950" : "text-slate-500"}`}
              >
                {tab === "login" ? "Iniciar sesión" : "Registrarme"}
              </button>
            ))}
          </div>
          <label className="grid gap-2">
            <span className="text-sm font-semibold">Usuario</span>
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-3 dark:border-slate-800 dark:bg-slate-950">
              <User size={18} className="text-slate-400" />
              <input value={username} onChange={(e) => setUsername(e.target.value)} className="w-full bg-transparent outline-none" placeholder="Tu usuario" />
            </div>
          </label>
          <label className="mt-4 grid gap-2">
            <span className="text-sm font-semibold">Contraseña</span>
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-3 dark:border-slate-800 dark:bg-slate-950">
              <Lock size={18} className="text-slate-400" />
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-transparent outline-none" placeholder="Tu contraseña" />
            </div>
          </label>
          {error && <p className="mt-4 rounded-xl bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-700 dark:bg-rose-950 dark:text-rose-200">{error}</p>}
          <button className="mt-6 w-full rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-4 py-3 font-bold text-white shadow-soft">
            {mode === "login" ? "Entrar" : "Crear cuenta"}
          </button>
        </form>
      </section>
    </main>
  );
}

function IconButton({ label, active, onClick, icon }) {
  return (
    <button
      title={label}
      onClick={onClick}
      className={`grid h-10 w-10 place-items-center rounded-lg border ${
        active
          ? "border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-200"
          : "border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
      }`}
    >
      {icon}
    </button>
  );
}

function Home(props) {
  const {
    materia,
    setMateria,
    tema,
    setTema,
    subtema,
    setSubtema,
    topicSearch,
    setTopicSearch,
    availableTopics,
    availableSubtopics,
    mode,
    setMode,
    difficulty,
    setDifficulty,
    count,
    setCount,
    startSession,
    stats
  } = props;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
      <section className="glass-panel overflow-hidden p-5 sm:p-7">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <span className="soft-chip">Entrenamiento intensivo</span>
            <h1 className="mt-3 text-3xl font-black tracking-normal sm:text-5xl">Practica matemáticas con estilo Baldor</h1>
            <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">
              Practica ejercicios equivalentes en estilo clásico, con retroalimentación, análisis de errores y recomendaciones de estudio.
            </p>
          </div>
          <div className="hidden rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-500 px-5 py-4 text-center text-white shadow-soft sm:block">
            <p className="text-2xl font-black">{questions.length}</p>
            <p className="text-xs text-slate-500">preguntas</p>
          </div>
        </div>

        <div className="grid gap-5">
          <ControlGroup title="Materia">
            <SubjectCards value={materia} onChange={setMateria} />
          </ControlGroup>
          <div className="grid gap-4 sm:grid-cols-2">
            <Select label="Tema" value={tema} onChange={setTema} options={availableTopics} />
            <Select label="Dificultad" value={difficulty} onChange={setDifficulty} options={dificultades} />
          </div>
          <TopicSearch
            value={topicSearch}
            onChange={setTopicSearch}
            subtema={subtema}
            setSubtema={setSubtema}
            options={availableSubtopics}
          />
          <ControlGroup title="Modo">
            <div className="grid gap-3 md:grid-cols-3">
              {Object.entries(modeConfig).map(([id, config]) => (
                <button
                  key={id}
                  onClick={() => setMode(id)}
                  className={`rounded-lg border p-4 text-left transition ${
                    mode === id
                      ? "border-emerald-500 bg-emerald-50 ring-4 ring-emerald-200 shadow-soft scale-[1.01] dark:bg-emerald-950/50 dark:ring-emerald-900"
                      : "border-slate-200 bg-slate-50 hover:border-slate-300 hover:shadow-sm active:scale-[0.99] dark:border-slate-800 dark:bg-slate-950"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-bold">{config.label}</p>
                    <span
                      className={`rounded-full px-2 py-1 text-[11px] font-black uppercase ${
                        mode === id
                          ? "bg-emerald-600 text-white"
                          : "bg-slate-200 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                      }`}
                    >
                      {mode === id ? "Activo" : "Elegir"}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{config.description}</p>
                  {id === "tiempo" && <p className="mt-2 text-xs font-bold text-emerald-700 dark:text-emerald-300">3 minutos por ejercicio</p>}
                </button>
              ))}
            </div>
          </ControlGroup>
          {mode !== "examen" && (
            <label className="grid gap-2">
              <span className="text-sm font-semibold">Número de preguntas: {count}</span>
              <input type="range" min="5" max="20" step="1" value={count} onChange={(event) => setCount(event.target.value)} className="accent-emerald-600" />
            </label>
          )}
          <button
            onClick={() => startSession()}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-5 py-3 font-bold text-white shadow-soft transition hover:from-emerald-600 hover:to-cyan-600"
          >
            <Target size={19} />
            Comenzar
          </button>
        </div>
      </section>

      <aside className="grid gap-4">
        <MetricGrid stats={stats} />
        <Panel title="Áreas a reforzar">
          <WeakList items={stats.weakTopics} empty="Aún no hay suficientes datos. Haz una práctica para activar el diagnóstico." />
        </Panel>
        <Panel title="Subtemas débiles">
          <WeakList items={stats.weakSubtopics} empty="Todavía no hay subtemas marcados como débiles." subtopic />
        </Panel>
        <Panel title="Logros">
          <div className="grid gap-2">
            <Achievement unlocked={stats.totalQuestions >= 10} label="Primer bloque de 10 preguntas" />
            <Achievement unlocked={stats.best >= 80} label="Resultado de 80% o más" />
            <Achievement unlocked={stats.sessions >= 3} label="Tres sesiones completadas" />
          </div>
        </Panel>
      </aside>
    </div>
  );
}

function Practice({ session, selectAnswer, nextQuestion, finishSession, showExplanation, selectionNote }) {
  const question = session.questions[session.current];
  const progress = Math.round(((session.current + 1) / session.questions.length) * 100);
  const remaining = session.limit ? Math.max(0, session.limit - session.elapsedSeconds) : null;

  return (
    <section className="mx-auto max-w-4xl">
      <div className="mb-4 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-start">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">{modeConfig[session.mode].label}</p>
          <h2 className="text-2xl font-black leading-tight">Pregunta {session.current + 1} de {session.questions.length}</h2>
        </div>
        <div className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 sm:w-auto sm:justify-self-end dark:border-slate-800 dark:bg-slate-900">
          <Clock size={18} />
          <span className="font-mono font-bold">{formatTime(remaining ?? session.elapsedSeconds)}</span>
        </div>
      </div>
      <div className="mb-5 h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
        <div className="h-full bg-emerald-600 transition-all" style={{ width: `${progress}%` }} />
      </div>
      <div className="glass-panel p-5 sm:p-7">
        {selectionNote && (
          <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
            {selectionNote}
          </div>
        )}
        <div className="mb-4 flex flex-wrap gap-2">
          <Badge>{question.materia}</Badge>
          <Badge>{question.tema}</Badge>
          <Badge>{question.dificultad}</Badge>
        </div>
        <p className="text-xl font-bold leading-relaxed">{question.pregunta}</p>
        <div className="mt-6 grid gap-3">
          {question.opciones.map((option) => {
            const chosen = session.selected === option;
            const isCorrect = option === question.correcta;
            const reveal = session.selected && session.mode !== "examen";
            return (
              <button
                key={option}
                onClick={() => selectAnswer(option)}
                  disabled={Boolean(session.selected)}
                  className={`flex min-h-14 items-center justify-between rounded-lg border px-4 py-3 text-left font-semibold transition ${
                    reveal && isCorrect
                      ? "border-emerald-500 bg-emerald-100 text-emerald-900 ring-2 ring-emerald-200 dark:bg-emerald-950 dark:text-emerald-200"
                      : reveal && chosen && !isCorrect
                        ? "border-rose-500 bg-rose-100 text-rose-900 ring-2 ring-rose-200 dark:bg-rose-950 dark:text-rose-200"
                        : chosen
                          ? "border-slate-400 bg-slate-100 ring-2 ring-slate-200 dark:border-slate-700 dark:bg-slate-900"
                          : "border-slate-200 bg-slate-50 hover:border-emerald-400 hover:bg-emerald-50/40 dark:border-slate-800 dark:bg-slate-950"
                  }`}
                >
                <span>{option}</span>
                {reveal && isCorrect && <CheckCircle2 size={20} />}
                {reveal && chosen && !isCorrect && <XCircle size={20} />}
              </button>
            );
          })}
        </div>
        {session.selected && session.mode !== "examen" && (
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {!session.showExplanation && session.selected !== question.correcta && (
              <button onClick={showExplanation} className="rounded-lg border border-slate-300 px-4 py-2 font-bold dark:border-slate-700">
                Ver explicación
              </button>
            )}
            {session.selected === question.correcta && <p className="font-semibold text-emerald-700 dark:text-emerald-300">Correcto. Buen avance.</p>}
            <button onClick={() => nextQuestion()} className="rounded-lg bg-slate-900 px-4 py-2 font-bold text-white dark:bg-white dark:text-slate-950">
              {session.current === session.questions.length - 1 ? "Finalizar" : "Siguiente"}
            </button>
          </div>
        )}
        {session.selected && session.showExplanation && <Explanation question={question} />}
        {session.mode === "examen" && (
          <button onClick={() => finishSession()} className="mt-6 rounded-lg border border-slate-300 px-4 py-2 font-bold dark:border-slate-700">
            Terminar examen
          </button>
        )}
      </div>
    </section>
  );
}

function Explanation({ question }) {
  return (
    <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-4 dark:border-amber-900 dark:bg-amber-950/40">
      <p className="font-black">Explicación paso a paso</p>
      <p className="mt-2 leading-relaxed text-slate-700 dark:text-slate-200">{question.explicacion}</p>
      <p className="mt-3 text-sm font-semibold text-amber-900 dark:text-amber-200">
        Este ejercicio es del tipo que aparece en Baldor (4ta edición), tema: {question.referencia.tema}, página aproximada: {question.referencia.pagina_aproximada}.
      </p>
    </div>
  );
}

function Results({ session, practiceMistakes }) {
  const { analysis } = session;
  return (
    <section className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
      <div className="glass-panel p-6">
        <Trophy className="mb-3 text-emerald-600" size={34} />
        <h2 className="text-3xl font-black">{analysis.label}</h2>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          Calificación: {analysis.correct}/{analysis.total} · {analysis.percentage}%
        </p>
        <div className="mt-5 grid grid-cols-3 gap-3">
          <SmallMetric label="Aciertos" value={analysis.correct} />
          <SmallMetric label="Errores" value={analysis.wrong} />
          <SmallMetric label="Tiempo" value={formatTime(session.elapsedSeconds)} />
        </div>
        <Panel title="Áreas a reforzar" compact>
          <WeakList items={analysis.weakTopics} empty="No se detectaron temas débiles en esta sesión." />
        </Panel>
        <Panel title="Subtemas a reforzar" compact>
          <WeakList items={analysis.weakSubtopics} empty="No se detectaron subtemas débiles en esta sesión." subtopic />
        </Panel>
        <Panel title="Recomendaciones de estudio" compact>
          <ul className="grid gap-2 text-sm text-slate-600 dark:text-slate-300">
            {analysis.recommendations.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </Panel>
        <button onClick={practiceMistakes} className="mt-4 w-full rounded-lg bg-emerald-600 px-4 py-3 font-bold text-white hover:bg-emerald-700">
          Practicar mis errores
        </button>
      </div>
      <Review answers={session.answers} />
    </section>
  );
}

function Review({ answers }) {
  return (
    <div className="glass-panel p-5">
      <h3 className="mb-4 text-xl font-black">Revisión completa</h3>
      <div className="grid gap-4">
        {answers.map((answer, index) => (
          <div key={`${answer.question.id}-${index}`} className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-bold">{index + 1}. {answer.question.pregunta}</p>
              <Badge>{answer.isCorrect ? "Correcta" : "Incorrecta"}</Badge>
            </div>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Tu respuesta: {answer.selected} · Correcta: {answer.question.correcta}</p>
            <Explanation question={answer.question} />
          </div>
        ))}
      </div>
    </div>
  );
}

function HistoryView({ history, clear }) {
  return (
    <section className="glass-panel p-5">
      <div className="mb-5 flex items-center justify-between gap-3">
        <h2 className="text-2xl font-black">Historial</h2>
        <button onClick={clear} className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 font-semibold dark:border-slate-700">
          <RotateCcw size={16} />
          Limpiar
        </button>
      </div>
      <div className="grid gap-3">
        {history.length === 0 && <p className="text-slate-500">Aún no hay sesiones guardadas.</p>}
        {history.map((session) => (
          <div key={session.id} className="grid gap-3 rounded-lg border border-slate-200 p-4 dark:border-slate-800 md:grid-cols-5 md:items-center">
            <div className="md:col-span-2">
              <p className="font-bold">{modeConfig[session.mode].label}</p>
              <p className="text-sm text-slate-500">{new Date(session.date).toLocaleString()}</p>
            </div>
            <SmallMetric label="Resultado" value={`${session.analysis.percentage}%`} />
            <SmallMetric label="Aciertos" value={`${session.analysis.correct}/${session.analysis.total}`} />
            <SmallMetric label="Tiempo" value={formatTime(session.elapsedSeconds)} />
          </div>
        ))}
      </div>
    </section>
  );
}

function StatsView({ stats, practiceMistakes }) {
  return (
    <section className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <MetricGrid stats={stats} />
        <Panel title="Diagnóstico inteligente">
          <WeakList items={stats.weakTopics} empty="Completa una práctica para generar diagnóstico." />
          <div className="mt-4">
            <p className="mb-2 font-bold">Subtemas débiles</p>
            <WeakList items={stats.weakSubtopics} empty="Sin subtemas débiles detectados." subtopic />
          </div>
          <div className="mt-4">
            <p className="mb-2 font-bold">Habilidades débiles</p>
            <WeakList items={stats.weakSkills} empty="Sin habilidades débiles detectadas." skill />
          </div>
          <button onClick={practiceMistakes} className="mt-4 w-full rounded-lg bg-emerald-600 px-4 py-3 font-bold text-white">
            Practicar mis errores
          </button>
        </Panel>
      </div>
      <Panel title="Rendimiento por tema">
        <div className="grid gap-3">
          {stats.byTopic.length === 0 && <p className="text-slate-500">Sin datos por tema.</p>}
          {stats.byTopic.map((topic) => (
            <div key={topic.name}>
              <div className="mb-1 flex justify-between text-sm font-semibold">
                <span>{topic.name}</span>
                <span>{topic.percentage}%</span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div className="h-full bg-emerald-600" style={{ width: `${topic.percentage}%` }} />
              </div>
            </div>
          ))}
        </div>
      </Panel>
      <Panel title="Rendimiento por subtema">
        <div className="grid gap-3">
          {!stats.bySubtopic?.length && <p className="text-slate-500">Sin datos por subtema.</p>}
          {stats.bySubtopic?.map((subtopic) => (
            <div key={subtopic.name}>
              <div className="mb-1 flex justify-between gap-3 text-sm font-semibold">
                <span>{subtopic.subtema}</span>
                <span>{subtopic.percentage}%</span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div className="h-full bg-emerald-600" style={{ width: `${subtopic.percentage}%` }} />
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </section>
  );
}

function MetricGrid({ stats }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
      <SmallMetric label="Preguntas" value={stats.totalQuestions} />
      <SmallMetric label="Aciertos" value={stats.totalCorrect} />
      <SmallMetric label="Porcentaje" value={`${stats.percentage}%`} />
      <SmallMetric label="Mejor" value={`${stats.best}%`} />
    </div>
  );
}

function SmallMetric({ label, value }) {
  return (
    <div className="rounded-2xl border border-white/60 bg-white/80 p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900/80">
      <p className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-1 text-2xl font-black">{value}</p>
    </div>
  );
}

function ControlGroup({ title, children }) {
  return (
    <div>
      <p className="mb-2 text-sm font-semibold">{title}</p>
      {children}
    </div>
  );
}

function Segmented({ options, value, onChange }) {
  return (
    <div className="grid grid-cols-2 rounded-2xl border border-white/60 bg-white/60 p-1 shadow-soft dark:border-slate-800 dark:bg-slate-950">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onChange(option)}
          className={`rounded-xl px-4 py-2 font-bold ${value === option ? "bg-white shadow-sm dark:bg-slate-800" : "text-slate-500"}`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

function SubjectCards({ value, onChange }) {
  const details = {
    Aritmética: "Fracciones, porcentajes, regla de tres y problemas de ingreso.",
    Álgebra: "Ecuaciones, factorización, sistemas y productos notables."
  };

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {materias.map((subject) => (
        <button
          key={subject}
          onClick={() => onChange(subject)}
          className={`rounded-2xl border p-4 text-left transition ${
            value === subject
              ? "border-emerald-500 bg-emerald-50 ring-2 ring-emerald-200 dark:bg-emerald-950/50 dark:ring-emerald-900"
              : "border-slate-200 bg-slate-50 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950"
          }`}
        >
          <p className="text-lg font-black">{subject}</p>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{details[subject]}</p>
        </button>
      ))}
    </div>
  );
}

function TopicSearch({ value, onChange, subtema, setSubtema, options }) {
  const visible = options.filter((option) => option.name !== "Todos").slice(0, 8);

  return (
    <div className="rounded-2xl border border-white/60 bg-white/60 p-4 shadow-soft dark:border-slate-800 dark:bg-slate-950">
      <label className="grid gap-2">
        <span className="text-sm font-semibold">Buscar subtema</span>
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder='Ejemplo: "productos notables", "binomio al cuadrado", "problemas"'
          className="rounded-xl border border-slate-200 bg-white px-3 py-3 font-semibold outline-none focus:border-emerald-500 dark:border-slate-800 dark:bg-slate-900"
        />
      </label>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          onClick={() => setSubtema("Todos")}
          className={`rounded-xl px-3 py-2 text-sm font-bold ${subtema === "Todos" ? "bg-emerald-600 text-white" : "bg-white text-slate-600 shadow-sm dark:bg-slate-900 dark:text-slate-300"}`}
        >
          Todos
        </button>
        {visible.map((option) => (
          <button
            key={option.name}
            onClick={() => {
              setSubtema(option.name);
              onChange(option.name);
            }}
            className={`rounded-xl px-3 py-2 text-sm font-bold ${subtema === option.name ? "bg-emerald-600 text-white" : "bg-white text-slate-600 shadow-sm dark:bg-slate-900 dark:text-slate-300"}`}
          >
            {option.name} ({option.count})
          </button>
        ))}
      </div>
      {value.trim() && visible.length === 0 && <p className="mt-3 text-sm text-slate-500">No encontré subtemas con esa búsqueda.</p>}
      {subtema !== "Todos" && <p className="mt-3 text-sm font-semibold text-emerald-700 dark:text-emerald-300">Seleccionado: {subtema}</p>}
    </div>
  );
}

function Select({ label, value, onChange, options }) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-semibold">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="rounded-xl border border-slate-200 bg-white px-3 py-3 font-semibold outline-none focus:border-emerald-500 dark:border-slate-800 dark:bg-slate-950"
      >
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}

function Panel({ title, children, compact }) {
  return (
    <section className={`glass-panel ${compact ? "mt-5 p-4" : "p-5"}`}>
      <h3 className="mb-3 text-lg font-black">{title}</h3>
      {children}
    </section>
  );
}

function WeakList({ items, empty, skill, subtopic }) {
  if (!items?.length) return <p className="text-sm text-slate-500">{empty}</p>;
  return (
    <div className="grid gap-2">
      {items.slice(0, 4).map((item) => (
        <div key={item.name} className="flex items-center justify-between gap-3 rounded-xl bg-slate-100/80 px-3 py-2 dark:bg-slate-950">
          <span className="text-sm font-semibold">{skill ? item.name : subtopic ? item.subtema || item.name : item.tema || item.name}</span>
          <span className="text-sm text-rose-600 dark:text-rose-300">{item.wrong} errores</span>
        </div>
      ))}
    </div>
  );
}

function Achievement({ unlocked, label }) {
  return (
    <div className={`flex items-center gap-3 rounded-xl px-3 py-2 ${unlocked ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200" : "bg-slate-100/80 text-slate-500 dark:bg-slate-950"}`}>
      <Trophy size={17} />
      <span className="text-sm font-semibold">{label}</span>
    </div>
  );
}

function Badge({ children }) {
  return <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">{children}</span>;
}

export default App;
