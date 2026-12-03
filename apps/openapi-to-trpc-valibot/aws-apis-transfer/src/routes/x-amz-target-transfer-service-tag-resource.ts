import { initTRPC, TRPCError } from '@trpc/server'
import { TagResourceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceTagResourceRouter = t.router({
  postXAmzTargetTransferServiceTagResource: t.procedure
    .input(TagResourceRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
