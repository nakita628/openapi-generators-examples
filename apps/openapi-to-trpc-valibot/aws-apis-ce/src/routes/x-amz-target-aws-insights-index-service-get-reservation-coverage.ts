import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetReservationCoverageRequestSchema,
  GetReservationCoverageResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceGetReservationCoverageRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceGetReservationCoverage: t.procedure
    .input(GetReservationCoverageRequestSchema)
    .output(GetReservationCoverageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
