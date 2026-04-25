import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Lightbulb,
  MousePointerClick,
  PlayCircle,
  Sparkles,
  Target,
} from 'lucide-react';

const walkthroughSteps = [
  {
    id: 'open-canva-code',
    title: 'Open Canva Code',
    objective: 'Start in Canva and launch the Canva Code panel.',
    teacherAction: 'Click the Code button on the left toolbar to open the coding side panel.',
    studentImpact: 'Students can interact with custom activities instead of static slides.',
    hotspotLabel: 'Code',
    successText: 'Canva Code panel opened. Great start!',
    coachTip: 'Model this as “turning a design into an experience.”',
  },
  {
    id: 'insert-template',
    title: 'Choose an activity starter',
    objective: 'Pick a starter that matches your learning target.',
    teacherAction: 'Click Activity Starters and choose Quiz Grid.',
    studentImpact: 'A structured interaction helps students focus on the skill you are teaching.',
    hotspotLabel: 'Activity Starters',
    successText: 'Starter template inserted.',
    coachTip: 'Choose low-friction templates first so teachers can focus on pedagogy.',
  },
  {
    id: 'edit-prompt',
    title: 'Write the learning prompt',
    objective: 'Turn your objective into a student-friendly challenge.',
    teacherAction: 'Click Prompt Box and enter your lesson question.',
    studentImpact: 'A clear prompt frames what success looks like for students.',
    hotspotLabel: 'Prompt Box',
    successText: 'Prompt updated with a standards-aligned challenge.',
    coachTip: 'Use a single verb in the prompt (compare, classify, justify, explain).',
  },
  {
    id: 'add-feedback',
    title: 'Configure feedback logic',
    objective: 'Add instant feedback for correct and incorrect responses.',
    teacherAction: 'Click Feedback Rules and set a positive hint + retry hint.',
    studentImpact: 'Students get just-in-time support without waiting for teacher grading.',
    hotspotLabel: 'Feedback Rules',
    successText: 'Feedback logic configured.',
    coachTip: 'Keep hints short and actionable so students quickly revise.',
  },
  {
    id: 'preview-publish',
    title: 'Preview and publish',
    objective: 'Test student flow and publish the interactive activity.',
    teacherAction: 'Click Preview, run one sample response, then click Publish.',
    studentImpact: 'Learners receive a polished, interactive task they can complete independently.',
    hotspotLabel: 'Preview / Publish',
    successText: 'Activity is live and classroom-ready.',
    coachTip: 'Always test one intentional wrong answer to verify feedback behavior.',
  },
];

function ProgressPills({ currentStep }) {
  return (
    <div className="flex flex-wrap gap-2">
      {walkthroughSteps.map((step, index) => {
        const isDone = index < currentStep;
        const isCurrent = index === currentStep;
        return (
          <div
            key={step.id}
            className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
              isCurrent
                ? 'border-sky-400 bg-sky-500/20 text-sky-200'
                : isDone
                ? 'border-emerald-400/60 bg-emerald-500/10 text-emerald-200'
                : 'border-slate-600 bg-slate-800 text-slate-300'
            }`}
          >
            {isDone ? '✓' : index + 1} {step.title}
          </div>
        );
      })}
    </div>
  );
}

function CanvaSimulation({ step, isStepComplete, onHotspotClick }) {
  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-900/80 p-4 shadow-xl">
      <div className="mb-3 flex items-center justify-between border-b border-slate-700 pb-3">
        <div className="flex items-center gap-2 text-sm text-slate-300">
          <Sparkles className="h-4 w-4 text-fuchsia-300" />
          Canva Simulation Workspace
        </div>
        <div className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">Teacher View</div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[140px_1fr_240px]">
        <div className="rounded-xl bg-slate-800 p-3">
          <p className="mb-3 text-xs uppercase tracking-wide text-slate-400">Toolbar</p>
          {['Design', 'Elements', 'Text', 'Code', 'Apps'].map((item) => (
            <button
              key={item}
              className={`mb-2 w-full rounded-lg px-3 py-2 text-left text-sm transition ${
                step.hotspotLabel === item ? 'bg-sky-600/30 text-sky-100' : 'bg-slate-700 text-slate-200'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="rounded-xl bg-white p-4 text-slate-900">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-semibold">Interactive Activity Canvas</h3>
            <span className="rounded bg-slate-100 px-2 py-1 text-xs">Student-Facing</span>
          </div>
          <div className="relative min-h-[240px] rounded-lg border-2 border-dashed border-slate-300 bg-slate-50 p-4">
            <p className="text-sm text-slate-700">Click the highlighted control to complete this walkthrough step.</p>
            <button
              onClick={onHotspotClick}
              className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white shadow hover:bg-sky-500"
            >
              <MousePointerClick className="h-4 w-4" />
              {step.hotspotLabel}
            </button>
          </div>
        </div>

        <div className="rounded-xl bg-slate-800 p-3">
          <p className="mb-3 text-xs uppercase tracking-wide text-slate-400">Coach Sidebar</p>
          <div className="space-y-3 text-sm">
            <div className="rounded-lg bg-slate-700 p-3 text-slate-200">
              <p className="mb-1 font-medium text-slate-100">Current task</p>
              <p>{step.teacherAction}</p>
            </div>
            <div className="rounded-lg bg-slate-700 p-3 text-slate-200">
              <p className="mb-1 font-medium text-slate-100">Status</p>
              <p>{isStepComplete ? step.successText : 'Waiting for your click in simulation.'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function WrappedApp() {
  const [currentStep, setCurrentStep] = useState(0);
  const [completed, setCompleted] = useState({});

  const step = walkthroughSteps[currentStep];
  const isStepComplete = Boolean(completed[step.id]);
  const completionPercent = useMemo(
    () => Math.round((Object.keys(completed).length / walkthroughSteps.length) * 100),
    [completed],
  );

  const completeCurrentStep = () => {
    setCompleted((prev) => ({ ...prev, [step.id]: true }));
  };

  const goNext = () => {
    if (currentStep < walkthroughSteps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const goPrev = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900 p-6 text-white">
      <div className="mx-auto max-w-7xl space-y-6">
        <header className="rounded-2xl border border-slate-700 bg-slate-900/70 p-6">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <div className="rounded-lg bg-fuchsia-500/20 p-2">
              <Code2 className="h-6 w-6 text-fuchsia-300" />
            </div>
            <h1 className="text-2xl font-bold">HowDoU Teacher Trainer: Canva Code Simulation</h1>
          </div>
          <p className="max-w-4xl text-slate-300">
            Train teachers through a clickable walkthrough that simulates building an interactive Canva Code activity for students.
            Each step blends platform moves with instructional purpose.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-300">
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-800 px-3 py-1">
              <Target className="h-4 w-4 text-sky-300" /> Completion: {completionPercent}%
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-800 px-3 py-1">
              <PlayCircle className="h-4 w-4 text-emerald-300" /> {currentStep + 1} / {walkthroughSteps.length} steps
            </div>
          </div>
          <div className="mt-4">
            <ProgressPills currentStep={currentStep} />
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <CanvaSimulation step={step} isStepComplete={isStepComplete} onHotspotClick={completeCurrentStep} />

          <aside className="space-y-4 rounded-2xl border border-slate-700 bg-slate-900/70 p-5">
            <h2 className="text-lg font-semibold">Step Coach</h2>

            <div className="rounded-xl border border-slate-700 bg-slate-800 p-4">
              <p className="mb-1 text-xs uppercase tracking-wide text-slate-400">Objective</p>
              <p className="font-medium text-slate-100">{step.objective}</p>
            </div>

            <div className="rounded-xl border border-slate-700 bg-slate-800 p-4">
              <p className="mb-1 text-xs uppercase tracking-wide text-slate-400">Teacher move</p>
              <p className="text-slate-200">{step.teacherAction}</p>
            </div>

            <div className="rounded-xl border border-slate-700 bg-slate-800 p-4">
              <p className="mb-1 flex items-center gap-2 text-xs uppercase tracking-wide text-slate-400">
                <Lightbulb className="h-3.5 w-3.5 text-amber-300" /> Why this matters for students
              </p>
              <p className="text-slate-200">{step.studentImpact}</p>
            </div>

            <div className="rounded-xl border border-emerald-600/30 bg-emerald-600/10 p-4 text-sm text-emerald-100">
              <p className="mb-1 font-medium">Coach tip</p>
              <p>{step.coachTip}</p>
            </div>

            {isStepComplete && (
              <div className="inline-flex w-full items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-200">
                <CheckCircle2 className="h-4 w-4" /> {step.successText}
              </div>
            )}

            <div className="flex items-center justify-between gap-3 pt-2">
              <button
                onClick={goPrev}
                disabled={currentStep === 0}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-sm disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" /> Previous
              </button>

              <button
                onClick={goNext}
                disabled={currentStep === walkthroughSteps.length - 1 || !isStepComplete}
                className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-3 py-2 text-sm font-medium text-white hover:bg-sky-500 disabled:opacity-40"
              >
                Next <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
