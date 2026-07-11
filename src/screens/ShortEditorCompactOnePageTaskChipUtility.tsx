// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Short Editor - Compact One Page Task Chip Utility
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { BadgeHelp, Bell, ChevronDown, CircleAlert, CircleUserRound, Eye, ListTodo, Pencil, Save, Search, Settings } from "lucide-react";


export type ShortEditorCompactOnePageTaskChipUtilityActionId = "account-circle-1" | "notifications-2" | "active-3" | "done-4" | "archive-5" | "cancel-6" | "save-record-7" | "operations-1" | "editor-2" | "settings-3" | "export-json-4" | "clear-cache-5" | "logs-6";

export interface ShortEditorCompactOnePageTaskChipUtilityProps {
  actions?: Partial<Record<ShortEditorCompactOnePageTaskChipUtilityActionId, () => void>>;

}

export function ShortEditorCompactOnePageTaskChipUtility({ actions }: ShortEditorCompactOnePageTaskChipUtilityProps) {
  return (
    <>
      {/* TopNavBar (Shared Component) */}
      <nav className="bg-surface fixed top-0 left-0 w-full z-50 flex items-center h-[48px] px-margin gap-xl border-b border-outline-variant flat no shadows">
      {/* Search Bar (on_left) */}
      <div className="flex items-center gap-sm bg-surface-container-low border border-outline-variant rounded h-[32px] px-sm w-[240px] focus-within:ring-2 focus-within:ring-primary-container focus-within:border-transparent transition-colors">
      <Search className="text-[16px] text-on-surface-variant" aria-hidden={true} focusable="false" />
      <input className="bg-transparent border-none outline-none font-body-sm w-full p-0 text-on-surface placeholder:text-on-surface-variant focus:ring-0" placeholder="Search tasks... (Cmd+K)" type="text" />
      </div>
      {/* Brand Logo */}
      <div className="font-headline-md text-headline-md font-bold text-primary flex-1 flex items-center justify-center">
                  TaskChip Utility
              </div>
      {/* Trailing Icon Actions */}
      <div className="flex items-center gap-md">
      <button className="h-8 w-8 flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low transition-colors rounded cursor-pointer active:opacity-80" type="button" aria-label="Account Circle" data-action-id="account-circle-1" onClick={actions?.["account-circle-1"]}>
      <CircleUserRound aria-hidden={true} focusable="false" />
      </button>
      <button className="h-8 w-8 flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low transition-colors rounded cursor-pointer active:opacity-80 relative" type="button" aria-label="Notifications" data-action-id="notifications-2" onClick={actions?.["notifications-2"]}>
      <Bell aria-hidden={true} focusable="false" />
      <span className="absolute top-[6px] right-[6px] w-[6px] h-[6px] bg-error rounded-full"></span>
      </button>
      </div>
      </nav>
      {/* Main Layout Container */}
      <div className="flex flex-1 pt-[48px] pb-[32px]">
      {/* SideNavBar (Shared Component) */}
      <aside className="bg-surface-container-low fixed left-0 top-[48px] h-[calc(100vh-48px-32px)] w-[240px] border-r border-outline-variant flex flex-col py-md px-sm gap-xs flat no shadows overflow-y-auto">
      <div className="mb-sm px-sm">
      <h2 className="font-headline-lg text-[16px] leading-[24px] font-bold text-primary">Operations Console</h2>
      <p className="font-label-sm text-on-surface-variant">v1.0.4</p>
      </div>
      {/* Inactive Tab */}
      <a className="flex items-center gap-sm px-sm py-sm text-on-surface-variant hover:bg-surface-container-highest transition-colors duration-150 ease-in-out rounded" href="#" data-action-id="operations-1" onClick={(event) => { event.preventDefault(); actions?.["operations-1"]?.(); }}>
      <ListTodo className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Operations</span>
      </a>
      {/* Active Tab (Editor) */}
      <a className="flex items-center gap-sm px-sm py-sm bg-secondary-container text-on-secondary-container rounded-lg transition-colors duration-150 ease-in-out hover:bg-surface-container-high" href="#" data-action-id="editor-2" onClick={(event) => { event.preventDefault(); actions?.["editor-2"]?.(); }}>
      <Pencil  style={{fontVariationSettings: "'FILL' 1"}} className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Editor</span>
      </a>
      {/* Inactive Tab */}
      <a className="flex items-center gap-sm px-sm py-sm text-on-surface-variant hover:bg-surface-container-highest transition-colors duration-150 ease-in-out rounded" href="#" data-action-id="settings-3" onClick={(event) => { event.preventDefault(); actions?.["settings-3"]?.(); }}>
      <Settings className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Settings</span>
      </a>
      </aside>
      {/* Main Content Canvas */}
      <main className="ml-[240px] flex-1 overflow-y-auto bg-background p-xl">
      <div className="max-w-[1024px] mx-auto flex flex-col gap-lg">
      {/* Page Header */}
      <header className="flex items-center justify-between border-b border-outline-variant pb-md">
      <div>
      <h1 className="font-headline-lg text-headline-lg text-on-background">Short Editor</h1>
      <p className="font-body-sm text-body-sm text-on-surface-variant mt-xs">Compact One Page Task Chip Utility</p>
      </div>
      <div className="flex items-center gap-xs px-sm py-[4px] bg-surface-variant rounded border border-outline-variant">
      <BadgeHelp className="text-[14px] text-secondary" aria-hidden={true} focusable="false" />
      <span className="font-label-sm text-secondary">Unsaved Changes</span>
      </div>
      </header>
      {/* Editor Grid */}
      <div className="grid grid-cols-12 gap-gutter">
      {/* Form Area (Left) */}
      <div className="col-span-12 lg:col-span-8 bg-surface border border-outline-variant rounded flex flex-col">
      <div className="p-md border-b border-outline-variant bg-surface-bright rounded-t">
      <h3 className="font-label-md text-on-background">Task Details</h3>
      </div>
      <div className="p-md flex flex-col gap-md flex-1">
      {/* Task Title */}
      <div>
      <label className="flex justify-between items-center mb-xs" htmlFor="task-title">
      <span className="font-label-md text-on-surface">Task Title <span className="text-error">*</span></span>
      <span className="font-label-sm text-on-surface-variant">0/60</span>
      </label>
      <input className="w-full h-[32px] px-sm bg-surface border border-error rounded font-body-sm text-on-background focus:outline-none focus:ring-2 focus:ring-primary-container focus:border-transparent transition-shadow" id="task-title" placeholder="e.g., Update database schema" type="text" defaultValue="" />
      <p className="font-label-sm text-error mt-xs flex items-center gap-[2px]">
      <CircleAlert className="text-[12px]" aria-hidden={true} focusable="false" />
                                          Title cannot be empty
                                      </p>
      </div>
      {/* Row: Status & Priority */}
      <div className="grid grid-cols-2 gap-gutter">
      {/* Status */}
      <div>
      <label className="block font-label-md text-on-surface mb-xs">Status</label>
      <div className="flex bg-surface-container-low border border-outline-variant rounded p-[2px]">
      <button className="flex-1 h-[26px] bg-surface shadow-sm rounded font-label-sm text-on-surface flex items-center justify-center" type="button" data-action-id="active-3" onClick={actions?.["active-3"]}>Active</button>
      <button className="flex-1 h-[26px] text-on-surface-variant font-label-sm flex items-center justify-center hover:bg-surface-container-highest rounded transition-colors" type="button" data-action-id="done-4" onClick={actions?.["done-4"]}>Done</button>
      <button className="flex-1 h-[26px] text-on-surface-variant font-label-sm flex items-center justify-center hover:bg-surface-container-highest rounded transition-colors" type="button" data-action-id="archive-5" onClick={actions?.["archive-5"]}>Archive</button>
      </div>
      </div>
      {/* Priority */}
      <div>
      <label className="block font-label-md text-on-surface mb-xs">Priority</label>
      <div className="relative">
      <select className="w-full h-[32px] pl-sm pr-md bg-surface border border-outline-variant rounded font-body-sm text-on-background appearance-none focus:outline-none focus:ring-2 focus:ring-primary-container focus:border-transparent transition-shadow">
      <option>High</option>
      <option>Medium</option>
      <option>Low</option>
      </select>
      <ChevronDown className="absolute right-sm top-1/2 -translate-y-1/2 text-[16px] text-on-surface-variant pointer-events-none" aria-hidden={true} focusable="false" />
      </div>
      </div>
      </div>
      {/* Notes */}
      <div className="flex-1 flex flex-col">
      <label className="block font-label-md text-on-surface mb-xs" htmlFor="task-notes">Notes <span className="font-label-sm text-on-surface-variant font-normal">(Optional)</span></label>
      <textarea className="w-full flex-1 min-h-[120px] p-sm bg-surface border border-outline-variant rounded font-body-sm text-on-background resize-none focus:outline-none focus:ring-2 focus:ring-primary-container focus:border-transparent transition-shadow" id="task-notes" placeholder="Additional context or execution details..."></textarea>
      </div>
      </div>
      {/* Actions Footer */}
      <div className="p-md border-t border-outline-variant bg-surface-bright flex justify-end gap-sm rounded-b">
      <button className="h-[32px] px-md bg-transparent border border-outline-variant text-on-surface-variant font-label-md rounded hover:bg-surface-container-lowest transition-colors" type="button" data-action-id="cancel-6" onClick={actions?.["cancel-6"]}>
                                      Cancel
                                  </button>
      <button className="h-[32px] px-md bg-primary-container text-on-primary-container font-label-md rounded hover:opacity-90 transition-opacity shadow-sm flex items-center gap-xs" type="button" data-action-id="save-record-7" onClick={actions?.["save-record-7"]}>
      <Save className="text-[16px]" aria-hidden={true} focusable="false" />
                                      Save Record
                                  </button>
      </div>
      </div>
      {/* Side Panel (Preview & Meta) */}
      <div className="col-span-12 lg:col-span-4 flex flex-col gap-md">
      {/* Preview Card */}
      <div className="bg-surface border border-outline-variant rounded flex flex-col">
      <div className="p-md border-b border-outline-variant bg-surface-bright rounded-t flex items-center gap-xs">
      <Eye className="text-[16px] text-on-surface-variant" aria-hidden={true} focusable="false" />
      <h3 className="font-label-md text-on-background">Live Preview</h3>
      </div>
      <div className="p-md flex justify-center bg-surface-container-lowest min-h-[120px] items-center">
      {/* Task Chip Component */}
      <div className="bg-surface border border-outline-variant w-[200px] h-[48px] relative rounded shadow-sm hover:shadow-md transition-shadow cursor-default flex items-center overflow-hidden">
      <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-error"></div> {/* Status Bar indicating Error/Required state currently */}
      <div className="pl-[12px] pr-xs py-xs flex flex-col justify-center w-full">
      <div className="font-label-md text-on-surface truncate text-error">Empty Title</div>
      <div className="font-body-sm text-[10px] leading-[12px] text-on-surface-variant mt-[2px] flex justify-between items-center">
      <span>Active</span>
      <span className="flex items-center gap-[2px]"><BadgeHelp className="text-[10px] text-error" aria-hidden={true} focusable="false" /> High</span>
      </div>
      </div>
      </div>
      </div>
      </div>
      {/* Meta Info Bento */}
      <div className="bg-surface-container-low border border-outline-variant rounded p-md flex flex-col gap-sm">
      <h4 className="font-label-sm text-on-surface-variant uppercase tracking-wider">Metadata</h4>
      <div className="flex justify-between items-center border-b border-outline-variant pb-xs">
      <span className="font-body-sm text-on-surface-variant">Created</span>
      <span className="font-mono-sm text-on-surface">--</span>
      </div>
      <div className="flex justify-between items-center border-b border-outline-variant pb-xs">
      <span className="font-body-sm text-on-surface-variant">Author</span>
      <span className="font-mono-sm text-on-surface">Current User</span>
      </div>
      <div className="flex justify-between items-center">
      <span className="font-body-sm text-on-surface-variant">Chip ID</span>
      <span className="font-mono-sm text-on-surface">Pending</span>
      </div>
      </div>
      </div>
      </div>
      </div>
      </main>
      </div>
      {/* Footer (Shared Component) */}
      <footer className="bg-surface-container-lowest fixed bottom-0 left-0 w-full h-[32px] border-t border-outline-variant flex justify-between items-center px-margin z-50 flat no shadows cursor-default">
      <div className="font-label-md text-label-md text-on-background">
                  System Health: Operational
              </div>
      <div className="flex gap-md font-mono-sm text-mono-sm">
      <a className="text-on-surface-variant hover:text-primary transition-colors" href="#" data-action-id="export-json-4" onClick={(event) => { event.preventDefault(); actions?.["export-json-4"]?.(); }}>Export JSON</a>
      <a className="text-on-surface-variant hover:text-primary transition-colors" href="#" data-action-id="clear-cache-5" onClick={(event) => { event.preventDefault(); actions?.["clear-cache-5"]?.(); }}>Clear Cache</a>
      <a className="text-on-surface-variant hover:text-primary transition-colors" href="#" data-action-id="logs-6" onClick={(event) => { event.preventDefault(); actions?.["logs-6"]?.(); }}>Logs</a>
      </div>
      </footer>
    </>
  );
}
