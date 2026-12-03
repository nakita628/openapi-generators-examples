import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateWorkGroupInputSchema, UpdateWorkGroupOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaUpdateWorkGroupRouter = t.router({
  postXAmzTargetAmazonAthenaUpdateWorkGroup: t.procedure
    .input(UpdateWorkGroupInputSchema)
    .output(UpdateWorkGroupOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
