import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateFleetAttributesInputSchema, UpdateFleetAttributesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftUpdateFleetAttributesRouter = t.router({
  postXAmzTargetGameLiftUpdateFleetAttributes: t.procedure
    .input(UpdateFleetAttributesInputSchema)
    .output(UpdateFleetAttributesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
