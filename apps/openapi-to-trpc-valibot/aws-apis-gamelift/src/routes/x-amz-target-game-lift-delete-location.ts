import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteLocationInputSchema, DeleteLocationOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDeleteLocationRouter = t.router({
  postXAmzTargetGameLiftDeleteLocation: t.procedure
    .input(DeleteLocationInputSchema)
    .output(DeleteLocationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
