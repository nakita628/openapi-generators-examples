import { initTRPC, TRPCError } from '@trpc/server'
import {
  RebootReplicationInstanceMessageSchema,
  RebootReplicationInstanceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101RebootReplicationInstanceRouter = t.router({
  postXAmzTargetAmazonDMSv20160101RebootReplicationInstance: t.procedure
    .input(RebootReplicationInstanceMessageSchema)
    .output(RebootReplicationInstanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
