import { initTRPC } from '@trpc/server'
import { virtualclustersRouter } from './virtualclusters'
import { jobtemplatesRouter } from './jobtemplates'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({
  virtualclusters: virtualclustersRouter,
  jobtemplates: jobtemplatesRouter,
  tags: tagsRouter,
})
