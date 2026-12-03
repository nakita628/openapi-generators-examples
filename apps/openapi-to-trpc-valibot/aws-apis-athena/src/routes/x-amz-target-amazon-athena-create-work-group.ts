import { initTRPC, TRPCError } from '@trpc/server'
import { CreateWorkGroupInputSchema, CreateWorkGroupOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaCreateWorkGroupRouter = t.router({
  postXAmzTargetAmazonAthenaCreateWorkGroup: t.procedure
    .input(CreateWorkGroupInputSchema)
    .output(CreateWorkGroupOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
