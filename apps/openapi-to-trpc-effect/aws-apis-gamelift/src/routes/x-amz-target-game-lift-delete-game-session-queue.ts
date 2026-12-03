import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteGameSessionQueueInputSchema,
  DeleteGameSessionQueueOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDeleteGameSessionQueueRouter = t.router({
  postXAmzTargetGameLiftDeleteGameSessionQueue: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteGameSessionQueueInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteGameSessionQueueOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
