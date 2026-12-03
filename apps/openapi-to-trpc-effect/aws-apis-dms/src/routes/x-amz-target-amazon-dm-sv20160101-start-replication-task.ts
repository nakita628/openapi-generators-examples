import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartReplicationTaskMessageSchema,
  StartReplicationTaskResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101StartReplicationTaskRouter = t.router({
  postXAmzTargetAmazonDMSv20160101StartReplicationTask: t.procedure
    .input(Schema.toStandardSchemaV1(StartReplicationTaskMessageSchema))
    .output(Schema.toStandardSchemaV1(StartReplicationTaskResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
