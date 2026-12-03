import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  EventClassSchema,
  EventDataSourceSchema,
  EventSourceSchema,
  EventTimeRangeSchema,
  InsightIdSchema,
  ListEventsResponseSchema,
  ResourceCollectionSchema,
} from '../components'

export const postEvents = os
  .route({
    method: 'POST',
    path: '/events',
    description:
      ' Returns a list of the events emitted by the resources that are evaluated by DevOps Guru. You can use filters to specify which events are returned. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Filters: type({
        'InsightId?': type(InsightIdSchema).and(
          type('unknown').describe(
            ' An ID of an insight that is related to the events you want to filter for. ',
          ),
        ),
        'EventTimeRange?': type(EventTimeRangeSchema).and(
          type('unknown').describe(
            ' A time range during which you want the filtered events to have occurred. ',
          ),
        ),
        'EventClass?': type(EventClassSchema).and(
          type('unknown').describe(
            ' The class of the events you want to filter for, such as an infrastructure change, a deployment, or a schema change. ',
          ),
        ),
        'EventSource?': type(EventSourceSchema).and(
          type('unknown').describe(
            ' The Amazon Web Services source that emitted the events you want to filter for. ',
          ),
        ),
        'DataSource?': type(EventDataSourceSchema).and(
          type('unknown').describe(
            ' The source, <code>AWS_CLOUD_TRAIL</code> or <code>AWS_CODE_DEPLOY</code>, of the events you want returned. ',
          ),
        ),
        'ResourceCollection?': ResourceCollectionSchema,
      }).describe(
        ' Filters you can use to specify which events are returned when <code>ListEvents</code> is called. ',
      ),
      'AccountId?': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
        .describe('The ID of the Amazon Web Services account. '),
    }),
  )
  .output(ListEventsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
