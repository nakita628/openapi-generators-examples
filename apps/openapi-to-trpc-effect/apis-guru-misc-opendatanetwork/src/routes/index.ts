import { initTRPC } from '@trpc/server'
import { dataRouter } from './data'
import { entityRouter } from './entity'
import { searchRouter } from './search'
import { suggestRouter } from './suggest'

const t = initTRPC.create()

export const appRouter = t.router({
  data: dataRouter,
  entity: entityRouter,
  search: searchRouter,
  suggest: suggestRouter,
})
