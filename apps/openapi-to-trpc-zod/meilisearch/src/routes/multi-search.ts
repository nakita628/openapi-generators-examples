import { initTRPC, TRPCError } from '@trpc/server'
import { FederatedSearchResultSchema, FederatedSearchSchema } from '../components'

const t = initTRPC.create()

export const multiSearchRouter = t.router({
  postMultiSearch: t.procedure
    .input(FederatedSearchSchema)
    .output(FederatedSearchResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
