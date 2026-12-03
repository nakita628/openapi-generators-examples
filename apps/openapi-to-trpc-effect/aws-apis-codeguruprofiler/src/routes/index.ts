import { initTRPC } from '@trpc/server'
import { profilingGroupsRouter } from './profiling-groups'
import { profilingGroupsClientTokenRouter } from './profiling-groups-client-token'
import { internalRouter } from './internal'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({
  profilingGroups: profilingGroupsRouter,
  profilingGroupsClientToken: profilingGroupsClientTokenRouter,
  internal: internalRouter,
  tags: tagsRouter,
})
