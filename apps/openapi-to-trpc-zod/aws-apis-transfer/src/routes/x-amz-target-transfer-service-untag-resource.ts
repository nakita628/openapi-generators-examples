import { initTRPC, TRPCError } from '@trpc/server'
import { UntagResourceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceUntagResourceRouter = t.router({
  postXAmzTargetTransferServiceUntagResource: t.procedure
    .input(UntagResourceRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
