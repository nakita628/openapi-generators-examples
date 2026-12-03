import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateRdsDbInstanceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218UpdateRdsDbInstanceRouter = t.router({
  postXAmzTargetOpsWorks20130218UpdateRdsDbInstance: t.procedure
    .input(UpdateRdsDbInstanceRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
