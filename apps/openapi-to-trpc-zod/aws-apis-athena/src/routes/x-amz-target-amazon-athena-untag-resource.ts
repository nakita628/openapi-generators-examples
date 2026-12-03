import { initTRPC, TRPCError } from '@trpc/server'
import { UntagResourceInputSchema, UntagResourceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaUntagResourceRouter = t.router({
  postXAmzTargetAmazonAthenaUntagResource: t.procedure
    .input(UntagResourceInputSchema)
    .output(UntagResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
