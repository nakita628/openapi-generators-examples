import { initTRPC, TRPCError } from '@trpc/server'
import { CreateLocationInputSchema, CreateLocationOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftCreateLocationRouter = t.router({
  postXAmzTargetGameLiftCreateLocation: t.procedure
    .input(CreateLocationInputSchema)
    .output(CreateLocationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
