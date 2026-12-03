import { initTRPC, TRPCError } from '@trpc/server'
import { UntagResourceInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810UntagResourceRouter = t.router({
  postXAmzTargetDynamoDB20120810UntagResource: t.procedure
    .input(UntagResourceInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
