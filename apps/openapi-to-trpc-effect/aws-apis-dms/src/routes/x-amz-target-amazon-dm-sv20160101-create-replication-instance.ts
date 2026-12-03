import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateReplicationInstanceMessageSchema,
  CreateReplicationInstanceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101CreateReplicationInstanceRouter = t.router({
  postXAmzTargetAmazonDMSv20160101CreateReplicationInstance: t.procedure
    .input(Schema.toStandardSchemaV1(CreateReplicationInstanceMessageSchema))
    .output(Schema.toStandardSchemaV1(CreateReplicationInstanceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
