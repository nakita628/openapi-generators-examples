import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartReplayRequestSchema, StartReplayResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsStartReplayRouter = t.router({
  postXAmzTargetAWSEventsStartReplay: t.procedure
    .input(Schema.toStandardSchemaV1(StartReplayRequestSchema))
    .output(Schema.toStandardSchemaV1(StartReplayResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
