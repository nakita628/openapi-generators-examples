import { initTRPC, TRPCError } from '@trpc/server'
import {
  ModifyReplicationTaskMessageSchema,
  ModifyReplicationTaskResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101ModifyReplicationTaskRouter = t.router({
  postXAmzTargetAmazonDMSv20160101ModifyReplicationTask: t.procedure
    .input(ModifyReplicationTaskMessageSchema)
    .output(ModifyReplicationTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
