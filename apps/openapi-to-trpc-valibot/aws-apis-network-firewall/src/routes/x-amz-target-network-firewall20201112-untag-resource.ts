import { initTRPC, TRPCError } from '@trpc/server'
import { UntagResourceRequestSchema, UntagResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112UntagResourceRouter = t.router({
  postXAmzTargetNetworkFirewall20201112UntagResource: t.procedure
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
