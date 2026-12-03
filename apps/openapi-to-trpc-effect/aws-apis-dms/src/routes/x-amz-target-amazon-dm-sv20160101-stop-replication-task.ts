import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopReplicationTaskMessageSchema, StopReplicationTaskResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101StopReplicationTaskRouter = t.router({
  postXAmzTargetAmazonDMSv20160101StopReplicationTask: t.procedure
    .input(Schema.toStandardSchemaV1(StopReplicationTaskMessageSchema))
    .output(Schema.toStandardSchemaV1(StopReplicationTaskResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
