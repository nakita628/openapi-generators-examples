import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RebootReplicationInstanceMessageSchema,
  RebootReplicationInstanceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101RebootReplicationInstanceRouter = t.router({
  postXAmzTargetAmazonDMSv20160101RebootReplicationInstance: t.procedure
    .input(Schema.toStandardSchemaV1(RebootReplicationInstanceMessageSchema))
    .output(Schema.toStandardSchemaV1(RebootReplicationInstanceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
