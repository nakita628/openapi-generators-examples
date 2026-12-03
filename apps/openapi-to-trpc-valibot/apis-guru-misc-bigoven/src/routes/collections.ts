import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BigOvenModelAPI2CollectionInfoSchema } from '../components'

const t = initTRPC.create()

export const collectionsRouter = t.router({
  getCollections: t.procedure
    .input(v.partial(v.object({ test: v.string() })))
    .output(v.array(BigOvenModelAPI2CollectionInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
