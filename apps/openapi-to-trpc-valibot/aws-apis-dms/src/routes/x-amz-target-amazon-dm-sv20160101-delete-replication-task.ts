import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteReplicationTaskMessageSchema,
  DeleteReplicationTaskResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DeleteReplicationTaskRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DeleteReplicationTask: t.procedure
    .input(DeleteReplicationTaskMessageSchema)
    .output(DeleteReplicationTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
