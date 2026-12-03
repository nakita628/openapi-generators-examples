import { initTRPC } from '@trpc/server'
import { IndustriesRouter } from './industries'
import { jobTypesRouter } from './job-types'
import { jobsRouter } from './jobs'
import { majorProjectsRouter } from './major-projects'
import { regionsRouter } from './regions'

const t = initTRPC.create()

export const appRouter = t.router({
  Industries: IndustriesRouter,
  jobTypes: jobTypesRouter,
  jobs: jobsRouter,
  majorProjects: majorProjectsRouter,
  regions: regionsRouter,
})
