import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteReplicationTaskMessageSchema,
  DeleteReplicationTaskResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DeleteReplicationTaskRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DeleteReplicationTask: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteReplicationTaskMessageSchema))
    .output(Schema.toStandardSchemaV1(DeleteReplicationTaskResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
