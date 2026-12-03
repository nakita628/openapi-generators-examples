import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateNamedQueryInputSchema, UpdateNamedQueryOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaUpdateNamedQueryRouter = t.router({
  postXAmzTargetAmazonAthenaUpdateNamedQuery: t.procedure
    .input(UpdateNamedQueryInputSchema)
    .output(UpdateNamedQueryOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
