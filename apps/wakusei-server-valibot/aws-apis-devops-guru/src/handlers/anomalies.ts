import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DescribeAnomalyResponseSchema,
  ListAnomaliesForInsightResponseSchema,
  ServiceCollectionSchema,
  TimestampSchema,
} from '../components'

export const getAnomaliesId = os
  .route({
    method: 'GET',
    path: '/anomalies/{Id}',
    description: ' Returns details about an anomaly that you specify using its ID. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Id: v.pipe(v.string(), v.regex(/^[\w~.-]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
      AccountId: v.optional(v.pipe(v.string(), v.regex(/^\d{12}$/), v.codePoints(12))),
    }),
  )
  .output(DescribeAnomalyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnomaliesInsightInsightId = os
  .route({
    method: 'POST',
    path: '/anomalies/insight/{InsightId}',
    description:
      ' Returns a list of the anomalies that belong to an insight that you specify using its ID. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InsightId: v.pipe(v.string(), v.regex(/^[\w-]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      StartTimeRange: v.optional(
        v.pipe(
          v.partial(
            v.object({
              FromTime: v.intersect([
                TimestampSchema,
                v.pipe(v.any(), v.description(' The start time of the time range. ')),
              ]),
              ToTime: v.intersect([
                TimestampSchema,
                v.pipe(v.any(), v.description(' The end time of the time range. ')),
              ]),
            }),
          ),
          v.description(
            ' A time range used to specify when the behavior of an insight or anomaly started. ',
          ),
        ),
      ),
      AccountId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^\d{12}$/), v.codePoints(12)),
          v.description('The ID of the Amazon Web Services account. '),
        ),
      ),
      Filters: v.optional(
        v.pipe(
          v.partial(v.object({ ServiceCollection: ServiceCollectionSchema })),
          v.description(' Specifies one or more service names that are used to list anomalies. '),
        ),
      ),
    }),
  )
  .output(ListAnomaliesForInsightResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
