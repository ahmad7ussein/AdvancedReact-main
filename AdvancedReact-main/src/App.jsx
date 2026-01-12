import { useState } from "react";
import Sidebar from "./ui/Sidebar.jsx";
import "./styles.css";

import MiniRouterDemo from "./challenges/C01_MiniRouter/demo.jsx";
import VirtualizedListDemo from "./challenges/C02_VirtualizedList/demo.jsx";
import AdvancedFormDemo from "./challenges/C03_AdvancedFormHook/demo.jsx";
import StateMachineDemo from "./challenges/C04_StateMachineUI/demo.jsx";
import UseDebounceDemo from "./challenges/C05_useDebounceHook/demo.jsx";
import UseEventListenerDemo from "./challenges/C06_useEventListenerHook/demo.jsx";
import PreventStaleClosureDemo from "./challenges/C07_PreventStaleClosure/demo.jsx";
import SuspenseLikeDemo from "./challenges/C08_SuspenseLikeLoader/demo.jsx";
import OptimisticDemo from "./challenges/C09_OptimisticRollback/demo.jsx";
import ToastDemo from "./challenges/C10_ToastSystem/demo.jsx";
import UndoRedoDemo from "./challenges/C11_UndoRedo/demo.jsx";
import TrelloDemo from "./challenges/C12_TrelloBoard/demo.jsx";
import CodeSplittingDemo from "./challenges/C13_CodeSplittingLazy/demo.jsx";
import ErrorBoundaryDemo from "./challenges/C14_ErrorBoundary/demo.jsx";
import RenderPropsDemo from "./challenges/C15_RenderProps/demo.jsx";
import HeadlessDropdownDemo from "./challenges/C16_HeadlessDropdown/demo.jsx";
import AccessibleModalDemo from "./challenges/C17_AccessibleModal/demo.jsx";
import UseInViewDemo from "./challenges/C18_useInView/demo.jsx";
import InfiniteScrollDemo from "./challenges/C19_InfiniteScrollCursor/demo.jsx";
import DataLayerDemo from "./challenges/C20_DataLayerReducerMiddleware/demo.jsx";
import MemoizationDemo from "./challenges/C21_ComplexMemoizationDashboard/demo.jsx";
import MiniReactQueryDemo from "./challenges/C22_MiniReactQuery/demo.jsx";
import WebSocketChatDemo from "./challenges/C23_WebSocketChat/demo.jsx";
import FeatureFlagsDemo from "./challenges/C24_FeatureFlags/demo.jsx";
import PerfProfilingDemo from "./challenges/C25_PerfProfiling/demo.jsx";

const challenges = [
  { id: 1, title: "Mini Router", Component: MiniRouterDemo },
  { id: 2, title: "Virtualized List", Component: VirtualizedListDemo },
  { id: 3, title: "Advanced Form Hook", Component: AdvancedFormDemo },
  { id: 4, title: "State Machine UI", Component: StateMachineDemo },
  { id: 5, title: "useDebounce Hook", Component: UseDebounceDemo },
  { id: 6, title: "useEventListener Hook", Component: UseEventListenerDemo },
  { id: 7, title: "Prevent Stale Closure", Component: PreventStaleClosureDemo },
  { id: 8, title: "Suspense-like Loader", Component: SuspenseLikeDemo },
  { id: 9, title: "Optimistic Updates", Component: OptimisticDemo },
  { id: 10, title: "Toast System", Component: ToastDemo },
  { id: 11, title: "Undo / Redo", Component: UndoRedoDemo },
  { id: 12, title: "Trello Mini Board", Component: TrelloDemo },
  { id: 13, title: "Code Splitting", Component: CodeSplittingDemo },
  { id: 14, title: "Error Boundary", Component: ErrorBoundaryDemo },
  { id: 15, title: "Render Props", Component: RenderPropsDemo },
  { id: 16, title: "Headless Dropdown", Component: HeadlessDropdownDemo },
  { id: 17, title: "Accessible Modal", Component: AccessibleModalDemo },
  { id: 18, title: "useInView Hook", Component: UseInViewDemo },
  { id: 19, title: "Infinite Scroll", Component: InfiniteScrollDemo },
  { id: 20, title: "Data Layer Store", Component: DataLayerDemo },
  { id: 21, title: "Complex Memoization", Component: MemoizationDemo },
  { id: 22, title: "Mini React Query", Component: MiniReactQueryDemo },
  { id: 23, title: "WebSocket Chat", Component: WebSocketChatDemo },
  { id: 24, title: "Feature Flags", Component: FeatureFlagsDemo },
  { id: 25, title: "Performance Profiling", Component: PerfProfilingDemo }
];

export default function App() {
  const [activeId, setActiveId] = useState(1);
  const active = challenges.find(c => c.id === activeId) || challenges[0];
  const ActiveDemo = active.Component;

  return (
    <div className="app">
      <Sidebar
        items={challenges}
        activeId={activeId}
        onSelect={setActiveId}
      />
      <main className="content">
        <ActiveDemo />
      </main>
    </div>
  );
}
