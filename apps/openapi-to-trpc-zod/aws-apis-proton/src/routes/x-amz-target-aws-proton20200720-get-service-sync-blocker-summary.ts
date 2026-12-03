import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetServiceSyncBlockerSummaryInputSchema,
  GetServiceSyncBlockerSummaryOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720GetServiceSyncBlockerSummaryRouter = t.router({
  postXAmzTargetAwsProton20200720GetServiceSyncBlockerSummary: t.procedure
    .input(GetServiceSyncBlockerSummaryInputSchema)
    .output(GetServiceSyncBlockerSummaryOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
