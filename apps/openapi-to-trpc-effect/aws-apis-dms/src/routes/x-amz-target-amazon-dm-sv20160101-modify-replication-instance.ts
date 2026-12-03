import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ModifyReplicationInstanceMessageSchema,
  ModifyReplicationInstanceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101ModifyReplicationInstanceRouter = t.router({
  postXAmzTargetAmazonDMSv20160101ModifyReplicationInstance: t.procedure
    .input(Schema.toStandardSchemaV1(ModifyReplicationInstanceMessageSchema))
    .output(Schema.toStandardSchemaV1(ModifyReplicationInstanceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
