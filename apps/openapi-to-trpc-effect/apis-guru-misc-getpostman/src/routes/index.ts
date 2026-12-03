import { initTRPC } from '@trpc/server'
import { apisRouter } from './apis'
import { collectionsRouter } from './collections'
import { environmentsRouter } from './environments'
import { importRouter } from './import'
import { meRouter } from './me'
import { mocksRouter } from './mocks'
import { monitorsRouter } from './monitors'
import { webhooksRouter } from './webhooks'
import { workspacesRouter } from './workspaces'

const t = initTRPC.create()

export const appRouter = t.router({
  apis: apisRouter,
  collections: collectionsRouter,
  environments: environmentsRouter,
  import: importRouter,
  me: meRouter,
  mocks: mocksRouter,
  monitors: monitorsRouter,
  webhooks: webhooksRouter,
  workspaces: workspacesRouter,
})
