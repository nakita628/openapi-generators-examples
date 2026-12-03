import { initTRPC, TRPCError } from '@trpc/server'
import { UntagResourceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218UntagResourceRouter = t.router({
  postXAmzTargetOpsWorks20130218UntagResource: t.procedure
    .input(UntagResourceRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
