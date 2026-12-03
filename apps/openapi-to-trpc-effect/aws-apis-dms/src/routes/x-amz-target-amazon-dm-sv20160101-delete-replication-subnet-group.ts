import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteReplicationSubnetGroupMessageSchema,
  DeleteReplicationSubnetGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DeleteReplicationSubnetGroupRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DeleteReplicationSubnetGroup: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteReplicationSubnetGroupMessageSchema))
    .output(Schema.toStandardSchemaV1(DeleteReplicationSubnetGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
