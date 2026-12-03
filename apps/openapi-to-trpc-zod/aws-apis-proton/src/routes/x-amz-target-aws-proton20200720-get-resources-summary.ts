import { initTRPC, TRPCError } from '@trpc/server'
import { GetResourcesSummaryInputSchema, GetResourcesSummaryOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720GetResourcesSummaryRouter = t.router({
  postXAmzTargetAwsProton20200720GetResourcesSummary: t.procedure
    .input(GetResourcesSummaryInputSchema)
    .output(GetResourcesSummaryOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
