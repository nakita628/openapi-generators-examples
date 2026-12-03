import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteInstanceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DeleteInstanceRouter = t.router({
  postXAmzTargetOpsWorks20130218DeleteInstance: t.procedure
    .input(DeleteInstanceRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
