import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteGameSessionQueueInputSchema,
  DeleteGameSessionQueueOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDeleteGameSessionQueueRouter = t.router({
  postXAmzTargetGameLiftDeleteGameSessionQueue: t.procedure
    .input(DeleteGameSessionQueueInputSchema)
    .output(DeleteGameSessionQueueOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
