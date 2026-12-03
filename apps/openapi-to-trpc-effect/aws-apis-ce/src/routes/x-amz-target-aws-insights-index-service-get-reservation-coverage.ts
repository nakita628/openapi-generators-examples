import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetReservationCoverageRequestSchema,
  GetReservationCoverageResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceGetReservationCoverageRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceGetReservationCoverage: t.procedure
    .input(Schema.toStandardSchemaV1(GetReservationCoverageRequestSchema))
    .output(Schema.toStandardSchemaV1(GetReservationCoverageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
