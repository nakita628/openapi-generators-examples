import { initTRPC } from '@trpc/server'
import { groupRouter } from './group'
import { canaryRouter } from './canary'
import { canariesRouter } from './canaries'
import { runtimeVersionsRouter } from './runtime-versions'
import { resourceRouter } from './resource'
import { groupsRouter } from './groups'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({
  group: groupRouter,
  canary: canaryRouter,
  canaries: canariesRouter,
  runtimeVersions: runtimeVersionsRouter,
  resource: resourceRouter,
  groups: groupsRouter,
  tags: tagsRouter,
})
