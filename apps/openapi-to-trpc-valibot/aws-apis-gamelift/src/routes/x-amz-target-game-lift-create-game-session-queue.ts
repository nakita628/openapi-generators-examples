import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateGameSessionQueueInputSchema,
  CreateGameSessionQueueOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftCreateGameSessionQueueRouter = t.router({
  postXAmzTargetGameLiftCreateGameSessionQueue: t.procedure
    .input(CreateGameSessionQueueInputSchema)
    .output(CreateGameSessionQueueOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
