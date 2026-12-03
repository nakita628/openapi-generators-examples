import { initTRPC, TRPCError } from '@trpc/server'
import { UntagResourceRequestSchema, UntagResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceUntagResourceRouter = t.router({
  postXAmzTargetSWBExternalServiceUntagResource: t.procedure
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
