import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetSavingsPlansUtilizationRequestSchema,
  GetSavingsPlansUtilizationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilizationRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilization: t.procedure
    .input(Schema.toStandardSchemaV1(GetSavingsPlansUtilizationRequestSchema))
    .output(Schema.toStandardSchemaV1(GetSavingsPlansUtilizationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
