import { initTRPC, TRPCError } from '@trpc/server'
import { UntagResourceRequestSchema, UntagResourceResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsUntagResourceRouter = t.router({
  postXAmzTargetSSMContactsUntagResource: t.procedure
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
