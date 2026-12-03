import { initTRPC, TRPCError } from '@trpc/server'
import { UntagResourceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSecretsmanagerUntagResourceRouter = t.router({
  postXAmzTargetSecretsmanagerUntagResource: t.procedure
    .input(UntagResourceRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
