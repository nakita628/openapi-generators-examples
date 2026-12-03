import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CancelReplayRequestSchema, CancelReplayResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsCancelReplayRouter = t.router({
  postXAmzTargetAWSEventsCancelReplay: t.procedure
    .input(Schema.toStandardSchemaV1(CancelReplayRequestSchema))
    .output(Schema.toStandardSchemaV1(CancelReplayResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
