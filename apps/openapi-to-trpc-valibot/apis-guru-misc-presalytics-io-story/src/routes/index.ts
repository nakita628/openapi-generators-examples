import { initTRPC } from '@trpc/server'
import { rootRouter } from './root'
import { cacheRouter } from './cache'
import { collaboratorsRouter } from './collaborators'
import { environmentRouter } from './environment'
import { fileRouter } from './file'
import { noTagsSpecRouter } from './no-tags-spec'
import { outlineSchemaRouter } from './outline-schema'
import { permissionTypesRouter } from './permission-types'
import { sessionsRouter } from './sessions'
import { viewsRouter } from './views'

const t = initTRPC.create()

export const appRouter = t.router({
  root: rootRouter,
  cache: cacheRouter,
  collaborators: collaboratorsRouter,
  environment: environmentRouter,
  file: fileRouter,
  noTagsSpec: noTagsSpecRouter,
  outlineSchema: outlineSchemaRouter,
  permissionTypes: permissionTypesRouter,
  sessions: sessionsRouter,
  views: viewsRouter,
})
