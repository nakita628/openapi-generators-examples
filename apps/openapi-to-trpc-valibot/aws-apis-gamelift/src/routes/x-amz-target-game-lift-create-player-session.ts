import { initTRPC, TRPCError } from '@trpc/server'
import { CreatePlayerSessionInputSchema, CreatePlayerSessionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftCreatePlayerSessionRouter = t.router({
  postXAmzTargetGameLiftCreatePlayerSession: t.procedure
    .input(CreatePlayerSessionInputSchema)
    .output(CreatePlayerSessionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
