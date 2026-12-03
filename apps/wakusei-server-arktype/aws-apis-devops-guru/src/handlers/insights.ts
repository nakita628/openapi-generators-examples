import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DeleteInsightResponseSchema,
  DescribeInsightResponseSchema,
  InsightSeveritiesSchema,
  InsightStatusesSchema,
  ListInsightsAnyStatusFilterSchema,
  ListInsightsClosedStatusFilterSchema,
  ListInsightsOngoingStatusFilterSchema,
  ListInsightsResponseSchema,
  ResourceCollectionSchema,
  SearchInsightsResponseSchema,
  ServiceCollectionSchema,
  TimestampSchema,
} from '../components'

export const getInsightsId = os
  .route({
    method: 'GET',
    path: '/insights/{Id}',
    description: ' Returns details about an insight that you specify using its ID. ',
    successDescription: 'Success',
  })
  .input(
    type({
      Id: type('string')
        .and(/^[\w-]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'AccountId?': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
    }),
  )
  .output(DescribeInsightResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInsightsId = os
  .route({
    method: 'DELETE',
    path: '/insights/{Id}',
    description:
      'Deletes the insight along with the associated anomalies, events and recommendations.',
    successDescription: 'Success',
  })
  .input(
    type({
      Id: type('string')
        .and(/^[\w-]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    }),
  )
  .output(DeleteInsightResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInsights = os
  .route({
    method: 'POST',
    path: '/insights',
    description:
      ' Returns a list of insights in your Amazon Web Services account. You can specify which insights are returned by their start time and status (<code>ONGOING</code>, <code>CLOSED</code>, or <code>ANY</code>). ',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      StatusFilter: type({
        'Ongoing?': type(ListInsightsOngoingStatusFilterSchema).and(
          type('unknown').describe(
            ' A <code>ListInsightsAnyStatusFilter</code> that specifies ongoing insights that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
          ),
        ),
        'Closed?': type(ListInsightsClosedStatusFilterSchema).and(
          type('unknown').describe(
            ' A <code>ListInsightsClosedStatusFilter</code> that specifies closed insights that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
          ),
        ),
        'Any?': type(ListInsightsAnyStatusFilterSchema).and(
          type('unknown').describe(
            ' A <code>ListInsightsAnyStatusFilter</code> that specifies insights of any status that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
          ),
        ),
      }).describe(
        ' A filter used by <code>ListInsights</code> to specify which insights to return. ',
      ),
    }),
  )
  .output(ListInsightsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInsightsSearch = os
  .route({
    method: 'POST',
    path: '/insights/search',
    description:
      '<p> Returns a list of insights in your Amazon Web Services account. You can specify which insights are returned by their start time, one or more statuses (<code>ONGOING</code> or <code>CLOSED</code>), one or more severities (<code>LOW</code>, <code>MEDIUM</code>, and <code>HIGH</code>), and type (<code>REACTIVE</code> or <code>PROACTIVE</code>). </p> <p> Use the <code>Filters</code> parameter to specify status and severity search parameters. Use the <code>Type</code> parameter to specify <code>REACTIVE</code> or <code>PROACTIVE</code> in your search. </p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      StartTimeRange: type({
        'FromTime?': type(TimestampSchema).and(
          type('unknown').describe(' The start time of the time range. '),
        ),
        'ToTime?': type(TimestampSchema).and(
          type('unknown').describe(' The end time of the time range. '),
        ),
      }).describe(
        ' A time range used to specify when the behavior of an insight or anomaly started. ',
      ),
      'Filters?': type({
        'Severities?': type(InsightSeveritiesSchema).and(
          type('unknown').describe(' An array of severity values used to search for insights. '),
        ),
        'Statuses?': type(InsightStatusesSchema).and(
          type('unknown').describe(' An array of status values used to search for insights. '),
        ),
        'ResourceCollection?': ResourceCollectionSchema,
        'ServiceCollection?': type(ServiceCollectionSchema).and(
          type('unknown').describe('A collection of the names of Amazon Web Services services.'),
        ),
      }).describe(
        'Specifies values used to filter responses when searching for insights. You can use a <code>ResourceCollection</code>, <code>ServiceCollection</code>, array of severities, and an array of status values. Each filter type contains one or more values to search for. If you specify multiple filter types, the filter types are joined with an <code>AND</code>, and the request returns only results that match all of the specified filters.',
      ),
      Type: type("'REACTIVE' | 'PROACTIVE'").describe(
        ' The type of insights you are searching for (<code>REACTIVE</code> or <code>PROACTIVE</code>). ',
      ),
    }),
  )
  .output(SearchInsightsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
