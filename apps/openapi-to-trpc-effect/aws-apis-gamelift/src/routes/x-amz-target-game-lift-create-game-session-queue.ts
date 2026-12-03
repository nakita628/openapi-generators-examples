import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateGameSessionQueueInputSchema,
  CreateGameSessionQueueOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftCreateGameSessionQueueRouter = t.router({
  postXAmzTargetGameLiftCreateGameSessionQueue: t.procedure
    .input(Schema.toStandardSchemaV1(CreateGameSessionQueueInputSchema))
    .output(Schema.toStandardSchemaV1(CreateGameSessionQueueOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
