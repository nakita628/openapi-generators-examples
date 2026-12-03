import { initTRPC } from '@trpc/server'
import { previewsRouter } from './previews'
import { processesRouter } from './processes'
import { projectsRouter } from './projects'
import { reportsRouter } from './reports'
import { resultsRouter } from './results'
import { uploadsRouter } from './uploads'

const t = initTRPC.create()

export const appRouter = t.router({
  previews: previewsRouter,
  processes: processesRouter,
  projects: projectsRouter,
  reports: reportsRouter,
  results: resultsRouter,
  uploads: uploadsRouter,
})
