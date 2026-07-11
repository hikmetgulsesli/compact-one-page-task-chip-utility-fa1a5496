// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Short Operations - Compact One Page Task Chip Utility
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { BadgeHelp, Bell, ChevronDown, CircleUserRound, ExternalLink, ListFilter, ListTodo, Pencil, Plus, Search, Settings } from "lucide-react";


export type ShortOperationsCompactOnePageTaskChipUtilityActionId = "notifications-1" | "account-circle-2" | "create-task-3" | "status-active-4" | "priority-high-5" | "filter-list-6" | "edit-7" | "edit-8" | "edit-9" | "edit-10" | "open-in-new-11" | "send-12" | "operations-1" | "editor-2" | "settings-3" | "export-json-4" | "clear-cache-5" | "logs-6";

export interface ShortOperationsCompactOnePageTaskChipUtilityProps {
  actions?: Partial<Record<ShortOperationsCompactOnePageTaskChipUtilityActionId, () => void>>;

}

export function ShortOperationsCompactOnePageTaskChipUtility({ actions }: ShortOperationsCompactOnePageTaskChipUtilityProps) {
  return (
    <>
      {/* TopNavBar */}
      <nav className="fixed top-0 left-0 w-full z-50 flex items-center h-12 px-margin gap-xl bg-surface border-b border-outline-variant flat no shadows">
      <div className="font-headline-md text-headline-md font-bold text-primary">TaskChip Utility</div>
      <div className="flex items-center gap-xs bg-surface-container h-8 px-sm rounded border border-outline-variant focus-within:border-primary-container transition-colors w-[280px]">
      <Search className="text-on-surface-variant text-[18px]" aria-hidden={true} focusable="false" />
      <input className="bg-transparent border-none p-0 focus:ring-0 text-body-sm font-body-sm text-on-surface w-full placeholder:text-outline" placeholder="Search tasks... (Cmd+K)" type="text" />
      </div>
      <div className="flex-1"></div>
      <div className="flex items-center gap-xs">
      <button className="w-8 h-8 flex items-center justify-center rounded hover:bg-surface-container-highest transition-colors cursor-pointer text-on-surface-variant" type="button" aria-label="Notifications" data-action-id="notifications-1" onClick={actions?.["notifications-1"]}>
      <Bell className="text-[20px]" aria-hidden={true} focusable="false" />
      </button>
      <button className="w-8 h-8 flex items-center justify-center rounded hover:bg-surface-container-highest transition-colors cursor-pointer text-on-surface-variant" type="button" aria-label="Account Circle" data-action-id="account-circle-2" onClick={actions?.["account-circle-2"]}>
      <CircleUserRound className="text-[20px]" aria-hidden={true} focusable="false" />
      </button>
      </div>
      </nav>
      {/* SideNavBar */}
      <aside className="fixed left-0 top-12 h-[calc(100vh-3rem)] w-[240px] flex flex-col py-md px-sm gap-xs bg-surface-container-low border-r border-outline-variant flat no shadows z-40">
      <div className="px-sm mb-md">
      <h2 className="font-headline-lg text-headline-lg text-primary truncate">Operations Console</h2>
      <div className="font-label-md text-label-md text-on-surface-variant mt-xs">v1.0.4</div>
      </div>
      {/* Active Nav Item */}
      <a className="bg-secondary-container text-on-secondary-container rounded-lg p-sm flex items-center gap-sm transition-colors duration-150 ease-in-out" href="#" data-action-id="operations-1" onClick={(event) => { event.preventDefault(); actions?.["operations-1"]?.(); }}>
      <ListTodo className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Operations</span>
      </a>
      {/* Inactive Nav Items */}
      <a className="text-on-surface-variant hover:bg-surface-container-highest rounded-lg p-sm flex items-center gap-sm transition-colors duration-150 ease-in-out" href="#" data-action-id="editor-2" onClick={(event) => { event.preventDefault(); actions?.["editor-2"]?.(); }}>
      <Pencil className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Editor</span>
      </a>
      <a className="text-on-surface-variant hover:bg-surface-container-highest rounded-lg p-sm flex items-center gap-sm transition-colors duration-150 ease-in-out" href="#" data-action-id="settings-3" onClick={(event) => { event.preventDefault(); actions?.["settings-3"]?.(); }}>
      <Settings className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Settings</span>
      </a>
      </aside>
      {/* Main Canvas */}
      <main className="ml-[240px] mt-[48px] h-[calc(100vh-48px-32px)] overflow-y-auto bg-surface-container-lowest relative pb-lg">
      <div className="max-w-[1440px] mx-auto w-full p-margin flex flex-col gap-lg h-full">
      {/* Page Header */}
      <header className="flex justify-between items-center shrink-0">
      <div>
      <h1 className="font-headline-md text-headline-md text-on-surface">Live Operations Stream</h1>
      <p className="font-body-sm text-body-sm text-on-surface-variant mt-xs">Managing real-time processing queues and active handlers.</p>
      </div>
      <button className="h-[32px] px-md bg-primary-container text-on-primary font-label-md text-label-md rounded flex items-center gap-xs hover:bg-primary transition-colors focus:ring-2 focus:ring-primary-fixed focus:outline-none" type="button" data-action-id="create-task-3" onClick={actions?.["create-task-3"]}>
      <Plus className="text-[18px]" aria-hidden={true} focusable="false" />
                          Create Task
                      </button>
      </header>
      {/* Metrics Bento Row */}
      <div className="grid grid-cols-12 gap-gutter shrink-0">
      <div className="col-span-4 bg-surface border border-outline-variant rounded p-sm flex flex-col justify-between h-[80px]">
      <div className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Active Processors</div>
      <div className="flex items-end justify-between">
      <span className="font-headline-lg text-headline-lg text-on-surface">1,492</span>
      <span className="font-label-md text-label-md text-primary">+12%</span>
      </div>
      </div>
      <div className="col-span-4 bg-surface border border-outline-variant rounded p-sm flex flex-col justify-between h-[80px]">
      <div className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Completed (24h)</div>
      <div className="flex items-end justify-between">
      <span className="font-headline-lg text-headline-lg text-on-surface">8,044</span>
      <span className="font-label-md text-label-md text-surface-tint">Stable</span>
      </div>
      </div>
      <div className="col-span-4 bg-surface border border-outline-variant rounded p-sm flex flex-col justify-between h-[80px]">
      <div className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Archived / Stale</div>
      <div className="flex items-end justify-between">
      <span className="font-headline-lg text-headline-lg text-on-surface">342</span>
      <span className="font-label-md text-label-md text-error">-5%</span>
      </div>
      </div>
      </div>
      {/* Workspace Grid */}
      <div className="grid grid-cols-12 gap-gutter flex-1 min-h-0">
      {/* Left Column: Task List */}
      <div className="col-span-8 flex flex-col h-full bg-surface border border-outline-variant rounded">
      {/* Filter Bar */}
      <div className="h-[40px] border-b border-outline-variant px-sm flex items-center gap-sm bg-surface-container-lowest shrink-0">
      <span className="font-label-sm text-label-sm text-on-surface-variant mr-xs">FILTERS:</span>
      <button className="px-sm py-xs bg-surface-container-highest border border-outline-variant rounded font-label-sm text-label-sm text-on-surface flex items-center gap-xs" type="button" data-action-id="status-active-4" onClick={actions?.["status-active-4"]}>
                                  Status: Active <ChevronDown className="text-[14px]" aria-hidden={true} focusable="false" />
      </button>
      <button className="px-sm py-xs bg-transparent border border-transparent hover:bg-surface-container-low rounded font-label-sm text-label-sm text-on-surface-variant flex items-center gap-xs" type="button" data-action-id="priority-high-5" onClick={actions?.["priority-high-5"]}>
                                  Priority: High <ChevronDown className="text-[14px]" aria-hidden={true} focusable="false" />
      </button>
      <div className="flex-1"></div>
      <button className="text-on-surface-variant hover:text-primary transition-colors" type="button" aria-label="Filter List" data-action-id="filter-list-6" onClick={actions?.["filter-list-6"]}>
      <ListFilter className="text-[18px]" aria-hidden={true} focusable="false" />
      </button>
      </div>
      {/* Dense List */}
      <div className="flex-1 overflow-y-auto p-base flex flex-col gap-[2px]">
      {/* Task Chip Item 1 (Selected) */}
      <div className="relative bg-surface-container border border-primary-container rounded flex items-center h-[36px] px-sm cursor-pointer hover:bg-surface-container-high transition-colors group">
      <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-tertiary-container rounded-l"></div>
      <div className="flex-1 flex items-center gap-md ml-xs">
      <span className="font-mono-sm text-mono-sm text-on-surface-variant w-[80px]">TSK-0921</span>
      <span className="font-body-sm text-body-sm text-on-surface truncate font-medium">Re-index primary Elasticsearch cluster shards</span>
      </div>
      <div className="flex items-center gap-md opacity-100">
      <span className="font-mono-sm text-mono-sm text-on-surface-variant">10:42 AM</span>
      <button className="text-primary hover:text-primary-container flex items-center" type="button" aria-label="Edit" data-action-id="edit-7" onClick={actions?.["edit-7"]}>
      <Pencil className="text-[16px]" aria-hidden={true} focusable="false" />
      </button>
      </div>
      </div>
      {/* Task Chip Item 2 */}
      <div className="relative bg-surface border border-outline-variant rounded flex items-center h-[36px] px-sm cursor-pointer hover:bg-surface-container-low transition-colors group">
      <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-surface-tint rounded-l"></div>
      <div className="flex-1 flex items-center gap-md ml-xs">
      <span className="font-mono-sm text-mono-sm text-on-surface-variant w-[80px]">TSK-0920</span>
      <span className="font-body-sm text-body-sm text-on-surface truncate">Update localization strings for v2.1 release</span>
      </div>
      <div className="flex items-center gap-md opacity-0 group-hover:opacity-100 transition-opacity">
      <span className="font-mono-sm text-mono-sm text-on-surface-variant">09:15 AM</span>
      <button className="text-primary hover:text-primary-container flex items-center" type="button" aria-label="Edit" data-action-id="edit-8" onClick={actions?.["edit-8"]}>
      <Pencil className="text-[16px]" aria-hidden={true} focusable="false" />
      </button>
      </div>
      </div>
      {/* Task Chip Item 3 */}
      <div className="relative bg-surface border border-outline-variant rounded flex items-center h-[36px] px-sm cursor-pointer hover:bg-surface-container-low transition-colors group">
      <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-error rounded-l"></div>
      <div className="flex-1 flex items-center gap-md ml-xs">
      <span className="font-mono-sm text-mono-sm text-on-surface-variant w-[80px]">TSK-0919</span>
      <span className="font-body-sm text-body-sm text-on-surface truncate">Resolve dependency conflict in auth module</span>
      </div>
      <div className="flex items-center gap-md opacity-0 group-hover:opacity-100 transition-opacity">
      <span className="font-mono-sm text-mono-sm text-on-surface-variant">Yesterday</span>
      <button className="text-primary hover:text-primary-container flex items-center" type="button" aria-label="Edit" data-action-id="edit-9" onClick={actions?.["edit-9"]}>
      <Pencil className="text-[16px]" aria-hidden={true} focusable="false" />
      </button>
      </div>
      </div>
      {/* Task Chip Item 4 */}
      <div className="relative bg-surface border border-outline-variant rounded flex items-center h-[36px] px-sm cursor-pointer hover:bg-surface-container-low transition-colors group opacity-70">
      <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-outline-variant rounded-l"></div>
      <div className="flex-1 flex items-center gap-md ml-xs">
      <span className="font-mono-sm text-mono-sm text-on-surface-variant w-[80px]">TSK-0918</span>
      <span className="font-body-sm text-body-sm text-on-surface truncate line-through">Draft Q3 preliminary architecture review</span>
      </div>
      <div className="flex items-center gap-md opacity-0 group-hover:opacity-100 transition-opacity">
      <span className="font-mono-sm text-mono-sm text-on-surface-variant">Yesterday</span>
      <button className="text-primary hover:text-primary-container flex items-center" type="button" aria-label="Edit" data-action-id="edit-10" onClick={actions?.["edit-10"]}>
      <Pencil className="text-[16px]" aria-hidden={true} focusable="false" />
      </button>
      </div>
      </div>
      </div>
      </div>
      {/* Right Column: Preview Panel */}
      <div className="col-span-4 h-full bg-surface-container-lowest border border-outline-variant rounded flex flex-col">
      <div className="p-sm border-b border-outline-variant shrink-0 bg-surface">
      <div className="flex justify-between items-start">
      <div>
      <span className="font-mono-sm text-mono-sm text-on-surface-variant">TSK-0921</span>
      <h3 className="font-headline-md text-headline-md text-on-surface leading-tight mt-xs">Re-index primary Elasticsearch cluster shards</h3>
      </div>
      <button className="w-6 h-6 flex items-center justify-center rounded hover:bg-surface-container-high text-on-surface-variant" type="button" aria-label="Open In New" data-action-id="open-in-new-11" onClick={actions?.["open-in-new-11"]}>
      <ExternalLink className="text-[18px]" aria-hidden={true} focusable="false" />
      </button>
      </div>
      <div className="mt-sm flex gap-xs">
      <span className="px-sm py-[2px] rounded-full bg-tertiary-container text-on-tertiary font-label-sm text-label-sm">Critical</span>
      <span className="px-sm py-[2px] rounded-full border border-outline-variant text-on-surface-variant font-label-sm text-label-sm">Infra</span>
      </div>
      </div>
      <div className="p-sm flex-1 overflow-y-auto">
      <h4 className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-sm">Activity Events</h4>
      <div className="relative pl-sm border-l border-outline-variant ml-xs space-y-md">
      {/* Event 1 */}
      <div className="relative">
      <div className="absolute -left-[13px] top-1 w-2 h-2 rounded-full bg-surface-tint ring-2 ring-surface"></div>
      <div className="font-mono-sm text-mono-sm text-on-surface-variant">10:42 AM - System</div>
      <div className="font-body-sm text-body-sm text-on-surface mt-[2px] bg-surface-container p-xs rounded border border-outline-variant">Automated cluster rebalance initiated. Target shards: 42.</div>
      </div>
      {/* Event 2 */}
      <div className="relative">
      <div className="absolute -left-[13px] top-1 w-2 h-2 rounded-full bg-outline ring-2 ring-surface"></div>
      <div className="font-mono-sm text-mono-sm text-on-surface-variant">09:10 AM - j.doe</div>
      <div className="font-body-sm text-body-sm text-on-surface mt-[2px]">Status changed to <span className="font-medium">Active</span>.</div>
      </div>
      {/* Event 3 */}
      <div className="relative">
      <div className="absolute -left-[13px] top-1 w-2 h-2 rounded-full bg-outline ring-2 ring-surface"></div>
      <div className="font-mono-sm text-mono-sm text-on-surface-variant">09:05 AM - j.doe</div>
      <div className="font-body-sm text-body-sm text-on-surface mt-[2px]">Task created and assigned to Infra Team. Priority set to Critical.</div>
      </div>
      </div>
      </div>
      <div className="p-xs border-t border-outline-variant shrink-0 bg-surface flex gap-xs">
      <input className="flex-1 bg-surface-container-low border border-outline-variant rounded px-sm py-xs font-body-sm text-body-sm focus:ring-1 focus:ring-primary-container outline-none" placeholder="Add quick note..." type="text" />
      <button className="bg-surface-container-highest hover:bg-outline-variant border border-outline-variant rounded px-sm flex items-center justify-center text-on-surface transition-colors" type="button" aria-label="Send" data-action-id="send-12" onClick={actions?.["send-12"]}>
      <BadgeHelp className="text-[16px]" aria-hidden={true} focusable="false" />
      </button>
      </div>
      </div>
      </div>
      </div>
      </main>
      {/* Footer */}
      <footer className="fixed bottom-0 left-0 w-full h-8 flex justify-between items-center px-margin z-50 bg-surface-container-lowest border-t border-outline-variant flat no shadows">
      <div className="font-label-md text-label-md text-secondary">System Health: Operational</div>
      <div className="flex gap-md">
      <a className="font-mono-sm text-mono-sm text-on-surface-variant hover:text-primary transition-colors cursor-default" href="#" data-action-id="export-json-4" onClick={(event) => { event.preventDefault(); actions?.["export-json-4"]?.(); }}>Export JSON</a>
      <a className="font-mono-sm text-mono-sm text-on-surface-variant hover:text-primary transition-colors cursor-default" href="#" data-action-id="clear-cache-5" onClick={(event) => { event.preventDefault(); actions?.["clear-cache-5"]?.(); }}>Clear Cache</a>
      <a className="font-mono-sm text-mono-sm text-on-surface-variant hover:text-primary transition-colors cursor-default" href="#" data-action-id="logs-6" onClick={(event) => { event.preventDefault(); actions?.["logs-6"]?.(); }}>Logs</a>
      </div>
      </footer>
    </>
  );
}
