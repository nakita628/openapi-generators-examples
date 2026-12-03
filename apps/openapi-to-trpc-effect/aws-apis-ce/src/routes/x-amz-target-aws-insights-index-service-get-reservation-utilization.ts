import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetReservationUtilizationRequestSchema,
  GetReservationUtilizationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceGetReservationUtilizationRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceGetReservationUtilization: t.procedure
    .input(Schema.toStandardSchemaV1(GetReservationUtilizationRequestSchema))
    .output(Schema.toStandardSchemaV1(GetReservationUtilizationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
