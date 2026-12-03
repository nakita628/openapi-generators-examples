import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ModifyReplicationSubnetGroupMessageSchema,
  ModifyReplicationSubnetGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101ModifyReplicationSubnetGroupRouter = t.router({
  postXAmzTargetAmazonDMSv20160101ModifyReplicationSubnetGroup: t.procedure
    .input(Schema.toStandardSchemaV1(ModifyReplicationSubnetGroupMessageSchema))
    .output(Schema.toStandardSchemaV1(ModifyReplicationSubnetGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
