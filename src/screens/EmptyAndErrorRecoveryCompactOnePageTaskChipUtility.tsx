// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Empty and Error Recovery - Compact One Page Task Chip Utility
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { BadgeCheck, CloudOff, Inbox, Plus, RefreshCw, X } from "lucide-react";


export type EmptyAndErrorRecoveryCompactOnePageTaskChipUtilityActionId = "close-1" | "close-2" | "create-new-task-3" | "report-issue-4" | "retry-load-5" | "clearing-filters-1" | "export-json-2" | "clear-cache-3" | "logs-4";

export interface EmptyAndErrorRecoveryCompactOnePageTaskChipUtilityProps {
  actions?: Partial<Record<EmptyAndErrorRecoveryCompactOnePageTaskChipUtilityActionId, () => void>>;

}

export function EmptyAndErrorRecoveryCompactOnePageTaskChipUtility({ actions }: EmptyAndErrorRecoveryCompactOnePageTaskChipUtilityProps) {
  return (
    <>
      {/* TopNavBar (Shared Component - Suppressed for task/recovery focus, but keeping a simplified header) */}
      <header className="bg-surface border-b border-outline-variant h-12 flex items-center px-margin justify-between shrink-0">
      <div className="flex items-center gap-sm">
      <BadgeCheck  style={{fontVariationSettings: "'FILL' 1"}} className="text-primary" aria-hidden={true} focusable="false" />
      <span className="font-headline-md text-headline-md text-primary">TaskChip Utility</span>
      </div>
      </header>
      <div className="flex flex-1 overflow-hidden">
      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-xl flex flex-col items-center justify-center bg-surface-container-low">
      <div className="w-full max-w-[800px] grid grid-cols-1 md:grid-cols-2 gap-xl">
      {/* Empty State: No Tasks Found */}
      <section className="bg-surface border border-outline-variant rounded p-xl flex flex-col items-center text-center shadow-sm">
      <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center mb-md">
      <Inbox className="text-[32px] text-on-surface-variant" aria-hidden={true} focusable="false" />
      </div>
      <h2 className="font-headline-md text-headline-md text-on-surface mb-sm">No Tasks Found</h2>
      <p className="font-body-md text-body-md text-on-surface-variant mb-lg">Your workspace is currently empty. Get started by creating your first task or importing an existing list.</p>
      <div className="w-full border-t border-outline-variant pt-lg mb-lg">
      <p className="font-label-sm text-label-sm text-on-surface-variant mb-sm">Applied Filters</p>
      <div className="flex flex-wrap gap-xs justify-center mb-md">
      <span className="inline-flex items-center gap-xs px-sm py-xs bg-surface-container rounded border border-outline-variant font-label-sm text-label-sm">
                                      Status: Open
                                      <button className="hover:text-error transition-colors" type="button" aria-label="Close" data-action-id="close-1" onClick={actions?.["close-1"]}><X className="text-[14px]" aria-hidden={true} focusable="false" /></button>
      </span>
      <span className="inline-flex items-center gap-xs px-sm py-xs bg-surface-container rounded border border-outline-variant font-label-sm text-label-sm">
                                      Assignee: Me
                                      <button className="hover:text-error transition-colors" type="button" aria-label="Close" data-action-id="close-2" onClick={actions?.["close-2"]}><X className="text-[14px]" aria-hidden={true} focusable="false" /></button>
      </span>
      </div>
      <p className="font-body-sm text-body-sm text-secondary">Try adjusting or <a className="text-primary hover:underline" href="#" data-action-id="clearing-filters-1" onClick={(event) => { event.preventDefault(); actions?.["clearing-filters-1"]?.(); }}>clearing filters</a> to see more results.</p>
      </div>
      <button className="bg-primary-container text-on-primary h-8 px-lg rounded font-label-md text-label-md hover:bg-primary transition-colors flex items-center gap-xs" type="button" data-action-id="create-new-task-3" onClick={actions?.["create-new-task-3"]}>
      <Plus className="text-[18px]" aria-hidden={true} focusable="false" />
                              Create New Task
                          </button>
      </section>
      {/* Error State: Data Load Failure */}
      <section className="bg-surface border border-error-container rounded p-xl flex flex-col items-center text-center shadow-sm relative overflow-hidden">
      {/* Subtle red top border indicator */}
      <div className="absolute top-0 left-0 w-full h-1 bg-error"></div>
      <div className="w-16 h-16 rounded-full bg-error-container flex items-center justify-center mb-md">
      <CloudOff className="text-[32px] text-on-error-container" aria-hidden={true} focusable="false" />
      </div>
      <h2 className="font-headline-md text-headline-md text-on-surface mb-sm">Data Load Failure</h2>
      <p className="font-body-md text-body-md text-on-surface-variant mb-lg">We couldn't connect to the server to retrieve your tasks. Please check your connection and try again.</p>
      <div className="w-full bg-surface-container-lowest border border-outline-variant p-md rounded mb-lg text-left font-mono-sm text-mono-sm text-on-surface-variant overflow-x-auto">
      <p className="font-label-sm text-label-sm text-secondary mb-xs">Error Details:</p>
      <code>ERR_CONNECTION_TIMED_OUT</code><br />
      <code>Endpoint: /api/v1/tasks/sync</code><br />
      <code>Timestamp: 2023-10-27T14:32:01Z</code>
      </div>
      <div className="flex gap-md">
      <button className="bg-transparent border border-primary-container text-primary-container h-8 px-lg rounded font-label-md text-label-md hover:bg-surface-container transition-colors" type="button" data-action-id="report-issue-4" onClick={actions?.["report-issue-4"]}>
                                  Report Issue
                              </button>
      <button className="bg-primary-container text-on-primary h-8 px-lg rounded font-label-md text-label-md hover:bg-primary transition-colors flex items-center gap-xs" type="button" data-action-id="retry-load-5" onClick={actions?.["retry-load-5"]}>
      <RefreshCw className="text-[18px]" aria-hidden={true} focusable="false" />
                                  Retry Load
                              </button>
      </div>
      </section>
      </div>
      </main>
      </div>
      {/* Footer (Shared Component) */}
      <footer className="bg-surface-container-lowest border-t border-outline-variant fixed bottom-0 left-0 w-full h-8 flex justify-between items-center px-margin z-50">
      <span className="font-label-md text-label-md text-on-surface-variant">System Health: <span className="text-error">Degraded</span></span>
      <div className="flex gap-md">
      <a className="font-mono-sm text-mono-sm text-on-surface-variant hover:text-primary transition-colors" href="#" data-action-id="export-json-2" onClick={(event) => { event.preventDefault(); actions?.["export-json-2"]?.(); }}>Export JSON</a>
      <a className="font-mono-sm text-mono-sm text-on-surface-variant hover:text-primary transition-colors" href="#" data-action-id="clear-cache-3" onClick={(event) => { event.preventDefault(); actions?.["clear-cache-3"]?.(); }}>Clear Cache</a>
      <a className="font-mono-sm text-mono-sm text-primary underline hover:text-primary transition-colors" href="#" data-action-id="logs-4" onClick={(event) => { event.preventDefault(); actions?.["logs-4"]?.(); }}>Logs</a>
      </div>
      </footer>
    </>
  );
}
