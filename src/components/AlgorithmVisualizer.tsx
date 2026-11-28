import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, RotateCcw, Sparkles, Cpu, Layers, BarChart2, Info } from 'lucide-react';
import { soundEffects } from '../utils/audio';

interface AlgorithmVisualizerProps {
  darkMode: boolean;
}

type AlgorithmType = 'quicksort' | 'bubblesort' | 'mergesort';

export const AlgorithmVisualizer: React.FC<AlgorithmVisualizerProps> = ({ darkMode }) => {
  const [array, setArray] = useState<number[]>([]);
  const [arraySize, setArraySize] = useState<number>(18);
  const [speed, setSpeed] = useState<number>(80);
  const [algorithm, setAlgorithm] = useState<AlgorithmType>('quicksort');
  const [isSorting, setIsSorting] = useState<boolean>(false);
  const [activeIndices, setActiveIndices] = useState<number[]>([]);
  const [comparedIndices, setComparedIndices] = useState<number[]>([]);
  const [sortedIndices, setSortedIndices] = useState<number[]>([]);
  const [stepCount, setStepCount] = useState<number>(0);
  const [statusMessage, setStatusMessage] = useState<string>('Ready to visualize execution.');

  const isSortingRef = useRef(isSorting);
  isSortingRef.current = isSorting;

  // Generate random array
  const generateRandomArray = (size = arraySize) => {
    const newArr: number[] = [];
    for (let i = 0; i < size; i++) {
      newArr.push(Math.floor(Math.random() * 85) + 15);
    }
    setArray(newArr);
    setActiveIndices([]);
    setComparedIndices([]);
    setSortedIndices([]);
    setStepCount(0);
    setStatusMessage('Generated new unsorted array.');
  };

  useEffect(() => {
    generateRandomArray();
  }, [arraySize]);

  // Sleep helper
  const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

  // Bubble Sort implementation with step visualization
  const runBubbleSort = async () => {
    const arr = [...array];
    const n = arr.length;
    let steps = 0;

    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        if (!isSortingRef.current) return;
        setComparedIndices([j, j + 1]);
        setStatusMessage(`Comparing index ${j} (${arr[j]}) and ${j + 1} (${arr[j + 1]})`);
        
        soundEffects.playTerminalBeep();
        await sleep(120 - speed);
        steps++;
        setStepCount(steps);

        if (arr[j] > arr[j + 1]) {
          const temp = arr[j];
          arr[j] = arr[j + 1];
          arr[j + 1] = temp;
          setActiveIndices([j, j + 1]);
          setArray([...arr]);
          await sleep(120 - speed);
        }
      }
      setSortedIndices((prev) => [...prev, n - 1 - i]);
    }
    setSortedIndices(Array.from({ length: n }, (_, k) => k));
    setComparedIndices([]);
    setActiveIndices([]);
    setIsSorting(false);
    setStatusMessage('Bubble Sort complete! Array fully sorted.');
    soundEffects.playSuccess();
  };

  // QuickSort implementation
  const runQuickSort = async () => {
    const arr = [...array];
    let steps = 0;

    const partition = async (low: number, high: number): Promise<number> => {
      const pivot = arr[high];
      setActiveIndices([high]);
      setStatusMessage(`Pivot chosen: ${pivot} at index ${high}`);
      let i = low - 1;

      for (let j = low; j < high; j++) {
        if (!isSortingRef.current) return i + 1;
        setComparedIndices([j, high]);
        await sleep(120 - speed);
        steps++;
        setStepCount(steps);

        if (arr[j] < pivot) {
          i++;
          const temp = arr[i];
          arr[i] = arr[j];
          arr[j] = temp;
          setArray([...arr]);
          soundEffects.playTerminalBeep();
          await sleep(120 - speed);
        }
      }
      const temp = arr[i + 1];
      arr[i + 1] = arr[high];
      arr[high] = temp;
      setArray([...arr]);
      return i + 1;
    };

    const quickSortHelper = async (low: number, high: number) => {
      if (low < high) {
        if (!isSortingRef.current) return;
        const pi = await partition(low, high);
        setSortedIndices((prev) => [...prev, pi]);
        await quickSortHelper(low, pi - 1);
        await quickSortHelper(pi + 1, high);
      } else if (low === high) {
        setSortedIndices((prev) => [...prev, low]);
      }
    };

    await quickSortHelper(0, arr.length - 1);
    setSortedIndices(Array.from({ length: arr.length }, (_, k) => k));
    setComparedIndices([]);
    setActiveIndices([]);
    setIsSorting(false);
    setStatusMessage('QuickSort complete! O(N log N) average execution achieved.');
    soundEffects.playSuccess();
  };

  const startSort = () => {
    if (isSorting) return;
    setIsSorting(true);
    isSortingRef.current = true;
    setSortedIndices([]);
    soundEffects.playClick();

    if (algorithm === 'bubblesort') {
      runBubbleSort();
    } else if (algorithm === 'quicksort') {
      runQuickSort();
    } else {
      runBubbleSort();
    }
  };

  const stopSort = () => {
    setIsSorting(false);
    isSortingRef.current = false;
    soundEffects.playClick();
    setStatusMessage('Execution paused.');
  };

  const algorithmSpecs: Record<AlgorithmType, { time: string; space: string; best: string }> = {
    quicksort: { time: 'O(N log N)', space: 'O(log N)', best: 'O(N log N)' },
    bubblesort: { time: 'O(N²)', space: 'O(1)', best: 'O(N)' },
    mergesort: { time: 'O(N log N)', space: 'O(N)', best: 'O(N log N)' }
  };

  return (
    <section id="visualizer" className="py-20 relative w-full max-w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto space-y-3 mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
            <Cpu className="w-3.5 h-3.5" />
            <span>Interactive Computer Science Lab</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Algorithm Execution Playground
          </h2>
          <p className={`text-base ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Explore dynamic array operations, step execution, and Big-O complexity in real time.
          </p>
        </motion.div>

        {/* Visualizer Container */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          className={`p-6 sm:p-8 rounded-3xl border transition-all ${
            darkMode
              ? 'bg-slate-900/90 border-slate-800 text-white shadow-2xl shadow-black/40'
              : 'bg-white border-slate-200 text-slate-800 shadow-lg'
          }`}
        >
          
          {/* Top Control Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-200 dark:border-slate-800">
            
            {/* Algorithm Select */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-slate-400">Algorithm:</span>
              <div className="flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
                <button
                  onClick={() => {
                    setAlgorithm('quicksort');
                    soundEffects.playClick();
                  }}
                  disabled={isSorting}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-mono transition-all ${
                    algorithm === 'quicksort'
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  QuickSort
                </button>
                <button
                  onClick={() => {
                    setAlgorithm('bubblesort');
                    soundEffects.playClick();
                  }}
                  disabled={isSorting}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-mono transition-all ${
                    algorithm === 'bubblesort'
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  BubbleSort
                </button>
              </div>
            </div>

            {/* Array Size & Speed Controls */}
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-slate-400">Size:</span>
                <input
                  type="range"
                  min="10"
                  max="30"
                  value={arraySize}
                  onChange={(e) => setArraySize(Number(e.target.value))}
                  disabled={isSorting}
                  className="w-24 accent-indigo-500"
                />
                <span className="text-xs font-mono font-bold w-5">{arraySize}</span>
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={generateRandomArray}
                  disabled={isSorting}
                  className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                  title="Randomize Array"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>

                {isSorting ? (
                  <button
                    onClick={stopSort}
                    className="px-4 py-2 rounded-xl bg-amber-500 text-white text-xs font-bold font-mono flex items-center gap-2 hover:bg-amber-600 transition-colors shadow-md"
                  >
                    <Pause className="w-4 h-4" />
                    <span>Pause</span>
                  </button>
                ) : (
                  <button
                    onClick={startSort}
                    className="px-5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold font-mono flex items-center gap-2 hover:bg-indigo-500 transition-colors shadow-md"
                  >
                    <Play className="w-4 h-4" />
                    <span>Sort Array</span>
                  </button>
                )}
              </div>
            </div>

          </div>

          {/* Canvas Array Bar Visualization */}
          <div className="h-64 sm:h-72 w-full bg-slate-950 rounded-2xl p-6 relative flex items-end justify-center gap-1.5 sm:gap-2 overflow-hidden border border-slate-800">
            {array.map((val, idx) => {
              const isCompared = comparedIndices.includes(idx);
              const isActive = activeIndices.includes(idx);
              const isSorted = sortedIndices.includes(idx);

              let barColor = 'bg-slate-700';
              if (isSorted) barColor = 'bg-emerald-500';
              else if (isActive) barColor = 'bg-cyan-400';
              else if (isCompared) barColor = 'bg-amber-400';

              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                  <motion.div
                    layout
                    className={`w-full rounded-t-lg transition-all ${barColor}`}
                    style={{ height: `${val}%` }}
                  />
                  <span className="text-[10px] font-mono text-slate-400 hidden sm:block">
                    {val}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Execution Telemetry & Complexity Stats */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 flex items-center gap-3">
              <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-500 font-mono text-xs font-bold">
                O(N)
              </div>
              <div>
                <div className="text-xs font-mono text-slate-400">Time Complexity</div>
                <div className="text-sm font-bold font-mono text-indigo-600 dark:text-cyan-400">
                  {algorithmSpecs[algorithm].time}
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 flex items-center gap-3">
              <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 font-mono text-xs font-bold">
                O(1)
              </div>
              <div>
                <div className="text-xs font-mono text-slate-400">Space Complexity</div>
                <div className="text-sm font-bold font-mono text-indigo-600 dark:text-cyan-400">
                  {algorithmSpecs[algorithm].space}
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 flex items-center gap-3">
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500 font-mono text-xs font-bold">
                #{stepCount}
              </div>
              <div>
                <div className="text-xs font-mono text-slate-400">Execution Steps</div>
                <div className="text-xs font-mono text-slate-600 dark:text-slate-300 truncate max-w-[180px]">
                  {statusMessage}
                </div>
              </div>
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
};
