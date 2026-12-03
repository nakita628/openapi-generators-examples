import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  FilterConditionSchema,
  ListEventPredictionsResultSchema,
  PredictionTimeRangeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeListEventPredictionsRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeListEventPredictions: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          eventId: v.intersect([
            FilterConditionSchema,
            v.pipe(v.any(), v.description(' The event ID. ')),
          ]),
          eventType: v.intersect([
            FilterConditionSchema,
            v.pipe(v.any(), v.description(' The event type associated with the detector. ')),
          ]),
          detectorId: v.intersect([
            FilterConditionSchema,
            v.pipe(v.any(), v.description(' The detector ID. ')),
          ]),
          detectorVersionId: v.intersect([
            FilterConditionSchema,
            v.pipe(v.any(), v.description(' The detector version ID. ')),
          ]),
          predictionTimeRange: v.intersect([
            PredictionTimeRangeSchema,
            v.pipe(
              v.any(),
              v.description(' The time period for when the predictions were generated. '),
            ),
          ]),
        }),
      ),
    )
    .output(ListEventPredictionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
