import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateReplicationSubnetGroupMessageSchema,
  CreateReplicationSubnetGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101CreateReplicationSubnetGroupRouter = t.router({
  postXAmzTargetAmazonDMSv20160101CreateReplicationSubnetGroup: t.procedure
    .input(Schema.toStandardSchemaV1(CreateReplicationSubnetGroupMessageSchema))
    .output(Schema.toStandardSchemaV1(CreateReplicationSubnetGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
