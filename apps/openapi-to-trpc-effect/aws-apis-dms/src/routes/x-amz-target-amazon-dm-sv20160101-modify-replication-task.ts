import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ModifyReplicationTaskMessageSchema,
  ModifyReplicationTaskResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101ModifyReplicationTaskRouter = t.router({
  postXAmzTargetAmazonDMSv20160101ModifyReplicationTask: t.procedure
    .input(Schema.toStandardSchemaV1(ModifyReplicationTaskMessageSchema))
    .output(Schema.toStandardSchemaV1(ModifyReplicationTaskResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
