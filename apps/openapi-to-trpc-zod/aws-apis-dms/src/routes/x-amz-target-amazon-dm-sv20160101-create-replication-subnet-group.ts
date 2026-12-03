import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateReplicationSubnetGroupMessageSchema,
  CreateReplicationSubnetGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101CreateReplicationSubnetGroupRouter = t.router({
  postXAmzTargetAmazonDMSv20160101CreateReplicationSubnetGroup: t.procedure
    .input(CreateReplicationSubnetGroupMessageSchema)
    .output(CreateReplicationSubnetGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
