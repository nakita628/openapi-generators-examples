import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeLimitsInputSchema, DescribeLimitsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202DescribeLimitsRouter = t.router({
  postXAmzTargetKinesis20131202DescribeLimits: t.procedure
    .input(DescribeLimitsInputSchema)
    .output(DescribeLimitsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
