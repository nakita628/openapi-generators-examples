import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetSavingsPlansUtilizationRequestSchema,
  GetSavingsPlansUtilizationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilizationRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilization: t.procedure
    .input(GetSavingsPlansUtilizationRequestSchema)
    .output(GetSavingsPlansUtilizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
