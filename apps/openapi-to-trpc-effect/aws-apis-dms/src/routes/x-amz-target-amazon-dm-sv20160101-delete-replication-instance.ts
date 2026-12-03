import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteReplicationInstanceMessageSchema,
  DeleteReplicationInstanceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DeleteReplicationInstanceRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DeleteReplicationInstance: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteReplicationInstanceMessageSchema))
    .output(Schema.toStandardSchemaV1(DeleteReplicationInstanceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
