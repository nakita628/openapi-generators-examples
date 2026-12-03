import { initTRPC, TRPCError } from '@trpc/server'
import {
  ModifyReplicationSubnetGroupMessageSchema,
  ModifyReplicationSubnetGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101ModifyReplicationSubnetGroupRouter = t.router({
  postXAmzTargetAmazonDMSv20160101ModifyReplicationSubnetGroup: t.procedure
    .input(ModifyReplicationSubnetGroupMessageSchema)
    .output(ModifyReplicationSubnetGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
