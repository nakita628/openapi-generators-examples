import { initTRPC } from '@trpc/server'
import { authRouter } from './auth'
import { dataSourcesRouter } from './data-sources'
import { entitiesRouter } from './entities'
import { groupsRouter } from './groups'
import { infoRouter } from './info'
import { infraRouter } from './infra'
import { microSegRouter } from './micro-seg'
import { searchRouter } from './search'

const t = initTRPC.create()

export const appRouter = t.router({
  auth: authRouter,
  dataSources: dataSourcesRouter,
  entities: entitiesRouter,
  groups: groupsRouter,
  info: infoRouter,
  infra: infraRouter,
  microSeg: microSegRouter,
  search: searchRouter,
})
