import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetScalingPlanResourceForecastDataRequestSchema,
  GetScalingPlanResourceForecastDataResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAnyScaleScalingPlannerFrontendServiceGetScalingPlanResourceForecastDataRouter =
  t.router({
    postXAmzTargetAnyScaleScalingPlannerFrontendServiceGetScalingPlanResourceForecastData:
      t.procedure
        .input(Schema.toStandardSchemaV1(GetScalingPlanResourceForecastDataRequestSchema))
        .output(Schema.toStandardSchemaV1(GetScalingPlanResourceForecastDataResponseSchema))
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })
