import { initTRPC } from '@trpc/server'
import { channelsRouter } from './channels'
import { harvestJobsRouter } from './harvest-jobs'
import { originEndpointsRouter } from './origin-endpoints'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({
  channels: channelsRouter,
  harvestJobs: harvestJobsRouter,
  originEndpoints: originEndpointsRouter,
  tags: tagsRouter,
})
