import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      Id: type('string')
        .and(/^[\w~.-]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'AccountId?': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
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
    type({
      InsightId: type('string')
        .and(/^[\w-]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'StartTimeRange?': type({
        'FromTime?': type(TimestampSchema).and(
          type('unknown').describe(' The start time of the time range. '),
        ),
        'ToTime?': type(TimestampSchema).and(
          type('unknown').describe(' The end time of the time range. '),
        ),
      }).describe(
        ' A time range used to specify when the behavior of an insight or anomaly started. ',
      ),
      'AccountId?': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
        .describe('The ID of the Amazon Web Services account. '),
      'Filters?': type({ 'ServiceCollection?': ServiceCollectionSchema }).describe(
        ' Specifies one or more service names that are used to list anomalies. ',
      ),
    }),
  )
  .output(ListAnomaliesForInsightResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
