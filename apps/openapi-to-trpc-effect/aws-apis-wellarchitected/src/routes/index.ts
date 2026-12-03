import { initTRPC } from '@trpc/server'
import { workloadsRouter } from './workloads'
import { lensesRouter } from './lenses'
import { consolidatedReportFormatRouter } from './consolidated-report-format'
import { importLensRouter } from './import-lens'
import { notificationsRouter } from './notifications'
import { shareInvitationsRouter } from './share-invitations'
import { tagsRouter } from './tags'
import { workloadsSummariesRouter } from './workloads-summaries'
import { globalSettingsRouter } from './global-settings'

const t = initTRPC.create()

export const appRouter = t.router({
  workloads: workloadsRouter,
  lenses: lensesRouter,
  consolidatedReportFormat: consolidatedReportFormatRouter,
  importLens: importLensRouter,
  notifications: notificationsRouter,
  shareInvitations: shareInvitationsRouter,
  tags: tagsRouter,
  workloadsSummaries: workloadsSummariesRouter,
  globalSettings: globalSettingsRouter,
})
