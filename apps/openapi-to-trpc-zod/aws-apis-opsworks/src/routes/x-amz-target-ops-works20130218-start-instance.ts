import { initTRPC, TRPCError } from '@trpc/server'
import { StartInstanceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218StartInstanceRouter = t.router({
  postXAmzTargetOpsWorks20130218StartInstance: t.procedure
    .input(StartInstanceRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
