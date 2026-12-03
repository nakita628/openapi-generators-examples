import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteNamedQueryInputSchema, DeleteNamedQueryOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaDeleteNamedQueryRouter = t.router({
  postXAmzTargetAmazonAthenaDeleteNamedQuery: t.procedure
    .input(DeleteNamedQueryInputSchema)
    .output(DeleteNamedQueryOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
