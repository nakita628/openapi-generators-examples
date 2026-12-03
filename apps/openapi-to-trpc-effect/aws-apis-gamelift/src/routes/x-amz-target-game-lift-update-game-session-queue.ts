import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateGameSessionQueueInputSchema,
  UpdateGameSessionQueueOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftUpdateGameSessionQueueRouter = t.router({
  postXAmzTargetGameLiftUpdateGameSessionQueue: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateGameSessionQueueInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateGameSessionQueueOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
