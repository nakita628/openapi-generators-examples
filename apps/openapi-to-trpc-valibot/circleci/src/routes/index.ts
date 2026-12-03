import { initTRPC } from '@trpc/server'
import { insightsRouter } from './insights'
import { jobsRouter } from './jobs'
import { meRouter } from './me'
import { organizationRouter } from './organization'
import { pipelineRouter } from './pipeline'
import { projectRouter } from './project'
import { scheduleRouter } from './schedule'
import { userRouter } from './user'
import { workflowRouter } from './workflow'
import { orgRouter } from './org'
import { ownerRouter } from './owner'
import { contextRouter } from './context'
import { organizationsRouter } from './organizations'
import { projectsRouter } from './projects'
import { deployRouter } from './deploy'
import { webhookRouter } from './webhook'
import { otelRouter } from './otel'

const t = initTRPC.create()

export const appRouter = t.router({
  insights: insightsRouter,
  jobs: jobsRouter,
  me: meRouter,
  organization: organizationRouter,
  pipeline: pipelineRouter,
  project: projectRouter,
  schedule: scheduleRouter,
  user: userRouter,
  workflow: workflowRouter,
  org: orgRouter,
  owner: ownerRouter,
  context: contextRouter,
  organizations: organizationsRouter,
  projects: projectsRouter,
  deploy: deployRouter,
  webhook: webhookRouter,
  otel: otelRouter,
})
