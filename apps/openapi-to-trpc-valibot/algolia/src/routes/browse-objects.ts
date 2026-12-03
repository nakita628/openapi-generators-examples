import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BrowseParamsObjectSchema } from '../components'

const t = initTRPC.create()

export const browseObjectsRouter = t.router({
  getBrowseObjects: t.procedure
    .input(v.object({ indexName: v.string(), browseParams: BrowseParamsObjectSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
