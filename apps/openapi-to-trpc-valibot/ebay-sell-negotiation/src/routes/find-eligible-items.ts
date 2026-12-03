import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PagedEligibleItemCollectionSchema } from '../components'

const t = initTRPC.create()

export const findEligibleItemsRouter = t.router({
  getFindEligibleItems: t.procedure
    .input(v.partial(v.object({ limit: v.string(), offset: v.string() })))
    .output(PagedEligibleItemCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
