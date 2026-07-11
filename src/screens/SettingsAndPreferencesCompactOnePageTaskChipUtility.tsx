// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Settings and Preferences - Compact One Page Task Chip Utility
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { BadgeHelp, Bell, CheckCircle2, CircleUserRound, LayoutDashboard, ListTodo, Pencil, Plus, Rows2, Settings, Trash2 } from "lucide-react";


export type SettingsAndPreferencesCompactOnePageTaskChipUtilityActionId = "new-filter-1" | "edit-2" | "delete-3" | "edit-4" | "delete-5" | "edit-6" | "delete-7" | "clear-cache-8" | "reset-to-defaults-9" | "save-preferences-10" | "operations-1" | "editor-2" | "settings-3" | "export-json-4" | "clear-cache-5" | "logs-6";

export interface SettingsAndPreferencesCompactOnePageTaskChipUtilityProps {
  actions?: Partial<Record<SettingsAndPreferencesCompactOnePageTaskChipUtilityActionId, () => void>>;

}

export function SettingsAndPreferencesCompactOnePageTaskChipUtility({ actions }: SettingsAndPreferencesCompactOnePageTaskChipUtilityProps) {
  return (
    <>
      {/* Shared Component: TopNavBar */}
      <nav className="fixed top-0 left-0 w-full z-50 flex items-center h-12 px-margin gap-xl bg-surface border-b border-outline-variant flat no shadows">
      <div className="flex-1">
      <span className="font-headline-md text-headline-md font-bold text-primary">TaskChip Utility</span>
      </div>
      <div className="flex items-center gap-md">
      <CircleUserRound className="cursor-pointer hover:bg-surface-container-low transition-colors text-on-surface-variant p-xs rounded" aria-hidden={true} focusable="false" />
      <Bell className="cursor-pointer hover:bg-surface-container-low transition-colors text-on-surface-variant p-xs rounded" aria-hidden={true} focusable="false" />
      </div>
      </nav>
      {/* Shared Component: SideNavBar */}
      <aside className="fixed left-0 top-12 h-[calc(100vh-48px-32px)] w-[240px] flex flex-col py-md px-sm gap-xs bg-surface-container-low border-r border-outline-variant flat no shadows z-40 overflow-y-auto">
      <div className="px-sm mb-lg">
      <h2 className="font-headline-lg text-headline-lg text-primary">Operations Console</h2>
      <p className="font-mono-sm text-mono-sm text-on-surface-variant mt-xs">v1.0.4</p>
      </div>
      <a className="flex items-center gap-md px-sm py-[8px] text-on-surface-variant hover:bg-surface-container-highest transition-colors duration-150 ease-in-out rounded" href="#" data-action-id="operations-1" onClick={(event) => { event.preventDefault(); actions?.["operations-1"]?.(); }}>
      <ListTodo className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Operations</span>
      </a>
      <a className="flex items-center gap-md px-sm py-[8px] text-on-surface-variant hover:bg-surface-container-highest transition-colors duration-150 ease-in-out rounded" href="#" data-action-id="editor-2" onClick={(event) => { event.preventDefault(); actions?.["editor-2"]?.(); }}>
      <Pencil className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Editor</span>
      </a>
      {/* Active Tab */}
      <a className="flex items-center gap-md px-sm py-[8px] bg-secondary-container text-on-secondary-container rounded-lg transition-colors duration-150 ease-in-out" href="#" data-action-id="settings-3" onClick={(event) => { event.preventDefault(); actions?.["settings-3"]?.(); }}>
      <Settings  style={{fontVariationSettings: "'FILL' 1"}} className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Settings</span>
      </a>
      </aside>
      {/* Main Content Area */}
      <main className="ml-[240px] mt-[48px] h-[calc(100vh-48px-32px)] overflow-y-auto w-[calc(100%-240px)] bg-surface-bright relative">
      <div className="max-w-[1440px] mx-auto p-xl relative pb-[100px]">
      {/* Page Header */}
      <header className="mb-xl border-b border-outline-variant pb-md flex justify-between items-end">
      <div>
      <h1 className="font-headline-lg text-headline-lg text-on-surface mb-xs">Settings and Preferences</h1>
      <p className="text-on-surface-variant">Configuration for workflow defaults and system operations.</p>
      </div>
      {/* Inline Feedback Area */}
      <div className="hidden items-center gap-sm px-md py-sm bg-surface-container-low border border-primary-container rounded text-primary-container font-label-md text-label-md" id="save-feedback">
      <CheckCircle2 className="text-[16px]" aria-hidden={true} focusable="false" />
                          Preferences saved successfully.
                      </div>
      </header>
      {/* Grid Layout for Settings Bento Box style */}
      <div className="grid grid-cols-12 gap-gutter">
      {/* Workflow Defaults Panel */}
      <section className="col-span-12 md:col-span-6 bg-surface border border-outline-variant rounded p-lg flex flex-col gap-lg shadow-sm hover:shadow-md transition-shadow">
      <h3 className="font-headline-md text-headline-md text-on-surface border-b border-outline-variant pb-xs">Workflow Defaults</h3>
      {/* Default View Toggle */}
      <div>
      <label className="block font-label-md text-label-md text-on-surface mb-sm">Default View</label>
      <div className="flex gap-md">
      <label className="flex-1 cursor-pointer">
      <input defaultChecked={true} className="peer sr-only" name="view" type="radio" defaultValue="list" />
      <div className="h-10 border border-outline-variant rounded flex items-center justify-center gap-sm peer-checked:bg-secondary-container peer-checked:border-primary peer-checked:text-on-secondary-container text-on-surface-variant transition-colors hover:bg-surface-container-low">
      <BadgeHelp className="text-[18px]" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">List View</span>
      </div>
      </label>
      <label className="flex-1 cursor-pointer">
      <input className="peer sr-only" name="view" type="radio" defaultValue="board" />
      <div className="h-10 border border-outline-variant rounded flex items-center justify-center gap-sm peer-checked:bg-secondary-container peer-checked:border-primary peer-checked:text-on-secondary-container text-on-surface-variant transition-colors hover:bg-surface-container-low">
      <LayoutDashboard className="text-[18px]" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Board View</span>
      </div>
      </label>
      </div>
      </div>
      {/* Density Control */}
      <div>
      <label className="block font-label-md text-label-md text-on-surface mb-sm">Data Density</label>
      <div className="flex gap-md">
      <label className="flex-1 cursor-pointer">
      <input defaultChecked={true} className="peer sr-only" name="density" type="radio" defaultValue="compact" />
      <div className="h-10 border border-outline-variant rounded flex items-center justify-center gap-sm peer-checked:bg-secondary-container peer-checked:border-primary peer-checked:text-on-secondary-container text-on-surface-variant transition-colors hover:bg-surface-container-low">
      <Rows2 className="text-[18px]" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Compact (32px)</span>
      </div>
      </label>
      <label className="flex-1 cursor-pointer">
      <input className="peer sr-only" name="density" type="radio" defaultValue="relaxed" />
      <div className="h-10 border border-outline-variant rounded flex items-center justify-center gap-sm peer-checked:bg-secondary-container peer-checked:border-primary peer-checked:text-on-secondary-container text-on-surface-variant transition-colors hover:bg-surface-container-low">
      <BadgeHelp className="text-[18px]" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Relaxed (48px)</span>
      </div>
      </label>
      </div>
      </div>
      </section>
      {/* Export Preferences Panel */}
      <section className="col-span-12 md:col-span-6 bg-surface border border-outline-variant rounded p-lg flex flex-col gap-lg shadow-sm hover:shadow-md transition-shadow">
      <h3 className="font-headline-md text-headline-md text-on-surface border-b border-outline-variant pb-xs">Export Preferences</h3>
      <div className="flex flex-col gap-md">
      <div>
      <label className="block font-label-md text-label-md text-on-surface mb-xs" htmlFor="export-format">Default Format</label>
      <select className="w-full h-8 border border-outline-variant rounded px-sm font-body-md text-body-md bg-surface-bright focus:border-primary focus:ring-1 focus:ring-primary outline-none" id="export-format">
      <option value="json">JSON Schema (.json)</option>
      <option value="csv">Comma Separated (.csv)</option>
      <option value="xlsx">Excel Workbook (.xlsx)</option>
      </select>
      </div>
      <div>
      <label className="block font-label-md text-label-md text-on-surface mb-xs" htmlFor="export-delimiter">CSV Delimiter</label>
      <input className="w-24 h-8 border border-outline-variant rounded px-sm font-mono-sm text-mono-sm bg-surface-bright focus:border-primary focus:ring-1 focus:ring-primary outline-none text-center" id="export-delimiter" type="text" defaultValue="," />
      </div>
      <div className="mt-xs">
      <label className="flex items-center gap-sm cursor-pointer group">
      <input defaultChecked={true} className="w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary focus:ring-offset-0 bg-surface-bright" type="checkbox" />
      <span className="font-body-md text-body-md text-on-surface group-hover:text-primary transition-colors">Include operation metadata headers</span>
      </label>
      </div>
      </div>
      </section>
      {/* Saved Filters Table Panel */}
      <section className="col-span-12 bg-surface border border-outline-variant rounded p-lg flex flex-col shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-center border-b border-outline-variant pb-xs mb-sm">
      <h3 className="font-headline-md text-headline-md text-on-surface">Saved Filters</h3>
      <button className="font-label-md text-label-md text-primary hover:text-primary-container flex items-center gap-xs" type="button" data-action-id="new-filter-1" onClick={actions?.["new-filter-1"]}>
      <Plus className="text-[16px]" aria-hidden={true} focusable="false" /> New Filter
                              </button>
      </div>
      {/* Dense Data Table */}
      <div className="border border-outline-variant rounded overflow-hidden">
      <div className="grid grid-cols-12 bg-surface-container-low h-8 items-center px-sm border-b border-outline-variant font-label-md text-label-md text-on-surface-variant">
      <div className="col-span-4">Filter Name</div>
      <div className="col-span-6">Query Definition</div>
      <div className="col-span-2 text-right">Actions</div>
      </div>
      {/* Rows */}
      <div className="grid grid-cols-12 zebra-row h-8 items-center px-sm border-b border-outline-variant font-mono-sm text-mono-sm text-on-surface hover:bg-surface-container-highest transition-colors cursor-default">
      <div className="col-span-4 font-body-sm">High Priority Pending</div>
      <div className="col-span-6 text-on-surface-variant truncate">status="pending" AND priority&gt;80</div>
      <div className="col-span-2 text-right flex justify-end gap-sm">
      <button className="text-outline hover:text-primary transition-colors" title="Edit" type="button" data-action-id="edit-2" onClick={actions?.["edit-2"]}><Pencil className="text-[16px]" aria-hidden={true} focusable="false" /></button>
      <button className="text-outline hover:text-error transition-colors" title="Delete" type="button" data-action-id="delete-3" onClick={actions?.["delete-3"]}><Trash2 className="text-[16px]" aria-hidden={true} focusable="false" /></button>
      </div>
      </div>
      <div className="grid grid-cols-12 zebra-row h-8 items-center px-sm border-b border-outline-variant font-mono-sm text-mono-sm text-on-surface hover:bg-surface-container-highest transition-colors cursor-default">
      <div className="col-span-4 font-body-sm">My Active Tasks</div>
      <div className="col-span-6 text-on-surface-variant truncate">assignee="@me" AND status!="completed"</div>
      <div className="col-span-2 text-right flex justify-end gap-sm">
      <button className="text-outline hover:text-primary transition-colors" title="Edit" type="button" data-action-id="edit-4" onClick={actions?.["edit-4"]}><Pencil className="text-[16px]" aria-hidden={true} focusable="false" /></button>
      <button className="text-outline hover:text-error transition-colors" title="Delete" type="button" data-action-id="delete-5" onClick={actions?.["delete-5"]}><Trash2 className="text-[16px]" aria-hidden={true} focusable="false" /></button>
      </div>
      </div>
      <div className="grid grid-cols-12 zebra-row h-8 items-center px-sm font-mono-sm text-mono-sm text-on-surface hover:bg-surface-container-highest transition-colors cursor-default">
      <div className="col-span-4 font-body-sm">Stale Records (&gt;30d)</div>
      <div className="col-span-6 text-on-surface-variant truncate">updated_at &lt; "now-30d"</div>
      <div className="col-span-2 text-right flex justify-end gap-sm">
      <button className="text-outline hover:text-primary transition-colors" title="Edit" type="button" data-action-id="edit-6" onClick={actions?.["edit-6"]}><Pencil className="text-[16px]" aria-hidden={true} focusable="false" /></button>
      <button className="text-outline hover:text-error transition-colors" title="Delete" type="button" data-action-id="delete-7" onClick={actions?.["delete-7"]}><Trash2 className="text-[16px]" aria-hidden={true} focusable="false" /></button>
      </div>
      </div>
      </div>
      </section>
      {/* Advanced / System Panel */}
      <section className="col-span-12 bg-surface border border-outline-variant rounded p-lg flex flex-col gap-sm shadow-sm hover:shadow-md transition-shadow">
      <h3 className="font-headline-md text-headline-md text-on-surface border-b border-outline-variant pb-xs mb-xs">System Administration</h3>
      <div className="flex items-center justify-between">
      <div>
      <p className="font-body-md text-body-md text-on-surface font-bold">Clear Local Cache</p>
      <p className="font-body-sm text-body-sm text-on-surface-variant">Removes all locally stored UI state and temporary offline records. Does not affect server data.</p>
      </div>
      <button className="h-8 px-lg rounded border border-error text-error font-label-md text-label-md hover:bg-error-container hover:text-on-error-container transition-colors focus:ring-2 focus:ring-error focus:ring-offset-1 outline-none" type="button" data-action-id="clear-cache-8" onClick={actions?.["clear-cache-8"]}>
                                  Clear Cache
                              </button>
      </div>
      </section>
      </div>
      {/* Sticky Action Bar */}
      <div className="fixed bottom-[32px] left-[240px] w-[calc(100%-240px)] bg-surface border-t border-outline-variant p-md flex justify-end gap-md shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-30">
      <button className="h-8 px-lg rounded border border-primary text-primary bg-surface-bright font-label-md text-label-md hover:bg-surface-container-low transition-colors outline-none focus:ring-2 focus:ring-primary focus:ring-offset-1" type="button" data-action-id="reset-to-defaults-9" onClick={actions?.["reset-to-defaults-9"]}>
                          Reset to Defaults
                      </button>
      <button className="h-8 px-xl rounded bg-primary-container text-on-primary font-label-md text-label-md hover:opacity-90 transition-opacity outline-none focus:ring-2 focus:ring-primary-container focus:ring-offset-1" type="button" data-action-id="save-preferences-10" onClick={actions?.["save-preferences-10"]}>
                          Save Preferences
                      </button>
      </div>
      </div>
      </main>
      {/* Shared Component: Footer */}
      <footer className="fixed bottom-0 left-0 w-full h-8 flex justify-between items-center px-margin z-50 bg-surface-container-lowest border-t border-outline-variant flat no shadows cursor-default">
      <span className="font-mono-sm text-mono-sm text-secondary">System Health: Operational</span>
      <div className="flex gap-md font-mono-sm text-mono-sm">
      <a className="text-on-surface-variant hover:text-primary transition-colors" href="#" data-action-id="export-json-4" onClick={(event) => { event.preventDefault(); actions?.["export-json-4"]?.(); }}>Export JSON</a>
      <a className="text-on-surface-variant hover:text-primary transition-colors" href="#" data-action-id="clear-cache-5" onClick={(event) => { event.preventDefault(); actions?.["clear-cache-5"]?.(); }}>Clear Cache</a>
      <a className="text-on-surface-variant hover:text-primary transition-colors" href="#" data-action-id="logs-6" onClick={(event) => { event.preventDefault(); actions?.["logs-6"]?.(); }}>Logs</a>
      </div>
      </footer>
    </>
  );
}
