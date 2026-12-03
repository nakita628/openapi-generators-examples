import { initTRPC, TRPCError } from '@trpc/server'
import {
  ModifyReplicationInstanceMessageSchema,
  ModifyReplicationInstanceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101ModifyReplicationInstanceRouter = t.router({
  postXAmzTargetAmazonDMSv20160101ModifyReplicationInstance: t.procedure
    .input(ModifyReplicationInstanceMessageSchema)
    .output(ModifyReplicationInstanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
