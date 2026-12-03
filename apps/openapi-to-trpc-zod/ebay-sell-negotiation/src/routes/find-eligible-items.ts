import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PagedEligibleItemCollectionSchema } from '../components'

const t = initTRPC.create()

export const findEligibleItemsRouter = t.router({
  getFindEligibleItems: t.procedure
    .input(z.object({ limit: z.string().exactOptional(), offset: z.string().exactOptional() }))
    .output(PagedEligibleItemCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
