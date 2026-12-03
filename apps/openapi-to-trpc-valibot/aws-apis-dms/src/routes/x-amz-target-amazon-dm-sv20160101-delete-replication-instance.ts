import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteReplicationInstanceMessageSchema,
  DeleteReplicationInstanceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DeleteReplicationInstanceRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DeleteReplicationInstance: t.procedure
    .input(DeleteReplicationInstanceMessageSchema)
    .output(DeleteReplicationInstanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
