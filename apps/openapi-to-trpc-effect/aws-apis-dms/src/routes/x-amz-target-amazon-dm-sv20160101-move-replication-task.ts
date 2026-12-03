import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MoveReplicationTaskMessageSchema, MoveReplicationTaskResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101MoveReplicationTaskRouter = t.router({
  postXAmzTargetAmazonDMSv20160101MoveReplicationTask: t.procedure
    .input(Schema.toStandardSchemaV1(MoveReplicationTaskMessageSchema))
    .output(Schema.toStandardSchemaV1(MoveReplicationTaskResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
