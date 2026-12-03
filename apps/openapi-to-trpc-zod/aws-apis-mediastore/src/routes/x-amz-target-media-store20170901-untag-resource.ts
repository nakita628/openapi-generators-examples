import { initTRPC, TRPCError } from '@trpc/server'
import { UntagResourceInputSchema, UntagResourceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901UntagResourceRouter = t.router({
  postXAmzTargetMediaStore20170901UntagResource: t.procedure
    .input(UntagResourceInputSchema)
    .output(UntagResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
