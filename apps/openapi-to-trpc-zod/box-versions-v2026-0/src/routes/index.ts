import { initTRPC } from '@trpc/server'
import { automateWorkflowsRouter } from './automate-workflows'
import { notesRouter } from './notes'
import { documentSplitsRouter } from './document-splits'
import { queryRouter } from './query'
import { queryInsightsRouter } from './query-insights'
import { shuttleSystemsRouter } from './shuttle-systems'
import { shuttleJobsRouter } from './shuttle-jobs'
import { shuttleRunsRouter } from './shuttle-runs'
import { shuttleJobSchedulesRouter } from './shuttle-job-schedules'
import { shuttlePathMappingsRouter } from './shuttle-path-mappings'
import { shuttlePathMappingImportsRouter } from './shuttle-path-mapping-imports'
import { shuttleSubjectMappingImportsRouter } from './shuttle-subject-mapping-imports'
import { shuttleSubjectMappingsRouter } from './shuttle-subject-mappings'
import { shuttleDiscoveredSubjectsRouter } from './shuttle-discovered-subjects'
import { shuttlePathEntriesRouter } from './shuttle-path-entries'
import { shuttleMappingErrorsRouter } from './shuttle-mapping-errors'
import { shuttleReportsRouter } from './shuttle-reports'
import { aiSessionsRouter } from './ai-sessions'

const t = initTRPC.create()

export const appRouter = t.router({
  automateWorkflows: automateWorkflowsRouter,
  notes: notesRouter,
  documentSplits: documentSplitsRouter,
  query: queryRouter,
  queryInsights: queryInsightsRouter,
  shuttleSystems: shuttleSystemsRouter,
  shuttleJobs: shuttleJobsRouter,
  shuttleRuns: shuttleRunsRouter,
  shuttleJobSchedules: shuttleJobSchedulesRouter,
  shuttlePathMappings: shuttlePathMappingsRouter,
  shuttlePathMappingImports: shuttlePathMappingImportsRouter,
  shuttleSubjectMappingImports: shuttleSubjectMappingImportsRouter,
  shuttleSubjectMappings: shuttleSubjectMappingsRouter,
  shuttleDiscoveredSubjects: shuttleDiscoveredSubjectsRouter,
  shuttlePathEntries: shuttlePathEntriesRouter,
  shuttleMappingErrors: shuttleMappingErrorsRouter,
  shuttleReports: shuttleReportsRouter,
  aiSessions: aiSessionsRouter,
})
