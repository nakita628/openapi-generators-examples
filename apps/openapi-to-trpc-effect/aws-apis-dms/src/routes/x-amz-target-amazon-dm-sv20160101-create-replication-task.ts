import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateReplicationTaskMessageSchema,
  CreateReplicationTaskResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101CreateReplicationTaskRouter = t.router({
  postXAmzTargetAmazonDMSv20160101CreateReplicationTask: t.procedure
    .input(Schema.toStandardSchemaV1(CreateReplicationTaskMessageSchema))
    .output(Schema.toStandardSchemaV1(CreateReplicationTaskResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
