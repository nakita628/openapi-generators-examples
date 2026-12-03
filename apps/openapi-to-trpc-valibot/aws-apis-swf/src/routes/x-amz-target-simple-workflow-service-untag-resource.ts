import { initTRPC, TRPCError } from '@trpc/server'
import { UntagResourceInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceUntagResourceRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceUntagResource: t.procedure
    .input(UntagResourceInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
