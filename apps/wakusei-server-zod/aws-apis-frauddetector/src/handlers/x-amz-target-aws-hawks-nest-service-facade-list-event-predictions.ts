import { os } from '@orpc/server'
import * as z from 'zod'
import {
  FilterConditionSchema,
  ListEventPredictionsResultSchema,
  PredictionTimeRangeSchema,
} from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeListEventPredictions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.ListEventPredictions',
    description:
      '<p>Gets a list of past predictions. The list can be filtered by detector ID, detector version ID, event ID, event type, or by specifying a time period. If filter is not specified, the most recent prediction is returned.</p> <p>For example, the following filter lists all past predictions for <code>xyz</code> event type - <code>{ "eventType":{ "value": "xyz" }” } </code> </p> <p>This is a paginated API. If you provide a null <code>maxResults</code>, this action will retrieve a maximum of 10 records per page. If you provide a <code>maxResults</code>, the value must be between 50 and 100. To get the next page results, provide the <code>nextToken</code> from the response as part of your request. A null <code>nextToken</code> fetches the records from the beginning. </p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
