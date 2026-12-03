import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  FilterConditionSchema,
  ListEventPredictionsResultSchema,
  PredictionTimeRangeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeListEventPredictionsRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeListEventPredictions: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        eventId: z
          .intersection(FilterConditionSchema, z.any().meta({ description: ' The event ID. ' }))
          .exactOptional(),
        eventType: z
          .intersection(
            FilterConditionSchema,
            z.any().meta({ description: ' The event type associated with the detector. ' }),
          )
          .exactOptional(),
        detectorId: z
          .intersection(FilterConditionSchema, z.any().meta({ description: ' The detector ID. ' }))
          .exactOptional(),
        detectorVersionId: z
          .intersection(
            FilterConditionSchema,
            z.any().meta({ description: ' The detector version ID. ' }),
          )
          .exactOptional(),
        predictionTimeRange: z
          .intersection(
            PredictionTimeRangeSchema,
            z
              .any()
              .meta({ description: ' The time period for when the predictions were generated. ' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListEventPredictionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
