import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteFilterRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDeleteFilterRouter = t.router({
  postXAmzTargetAmazonPersonalizeDeleteFilter: t.procedure
    .input(DeleteFilterRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
