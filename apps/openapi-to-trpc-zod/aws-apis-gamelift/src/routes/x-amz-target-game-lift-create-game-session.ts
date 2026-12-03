import { initTRPC, TRPCError } from '@trpc/server'
import { CreateGameSessionInputSchema, CreateGameSessionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftCreateGameSessionRouter = t.router({
  postXAmzTargetGameLiftCreateGameSession: t.procedure
    .input(CreateGameSessionInputSchema)
    .output(CreateGameSessionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
