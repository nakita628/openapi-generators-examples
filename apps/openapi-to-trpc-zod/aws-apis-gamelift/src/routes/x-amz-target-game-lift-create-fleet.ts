import { initTRPC, TRPCError } from '@trpc/server'
import { CreateFleetInputSchema, CreateFleetOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftCreateFleetRouter = t.router({
  postXAmzTargetGameLiftCreateFleet: t.procedure
    .input(CreateFleetInputSchema)
    .output(CreateFleetOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
