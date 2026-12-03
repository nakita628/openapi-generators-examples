import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Id: v.pipe(v.string(), v.regex(/^[\w-]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
      AccountId: v.optional(v.pipe(v.string(), v.regex(/^\d{12}$/), v.codePoints(12))),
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
    v.object({
      Id: v.pipe(v.string(), v.regex(/^[\w-]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      StatusFilter: v.pipe(
        v.partial(
          v.object({
            Ongoing: v.intersect([
              ListInsightsOngoingStatusFilterSchema,
              v.pipe(
                v.any(),
                v.description(
                  ' A <code>ListInsightsAnyStatusFilter</code> that specifies ongoing insights that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
                ),
              ),
            ]),
            Closed: v.intersect([
              ListInsightsClosedStatusFilterSchema,
              v.pipe(
                v.any(),
                v.description(
                  ' A <code>ListInsightsClosedStatusFilter</code> that specifies closed insights that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
                ),
              ),
            ]),
            Any: v.intersect([
              ListInsightsAnyStatusFilterSchema,
              v.pipe(
                v.any(),
                v.description(
                  ' A <code>ListInsightsAnyStatusFilter</code> that specifies insights of any status that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          ' A filter used by <code>ListInsights</code> to specify which insights to return. ',
        ),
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      StartTimeRange: v.pipe(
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
      Filters: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Severities: v.intersect([
                InsightSeveritiesSchema,
                v.pipe(
                  v.any(),
                  v.description(' An array of severity values used to search for insights. '),
                ),
              ]),
              Statuses: v.intersect([
                InsightStatusesSchema,
                v.pipe(
                  v.any(),
                  v.description(' An array of status values used to search for insights. '),
                ),
              ]),
              ResourceCollection: ResourceCollectionSchema,
              ServiceCollection: v.intersect([
                ServiceCollectionSchema,
                v.pipe(
                  v.any(),
                  v.description('A collection of the names of Amazon Web Services services.'),
                ),
              ]),
            }),
          ),
          v.description(
            'Specifies values used to filter responses when searching for insights. You can use a <code>ResourceCollection</code>, <code>ServiceCollection</code>, array of severities, and an array of status values. Each filter type contains one or more values to search for. If you specify multiple filter types, the filter types are joined with an <code>AND</code>, and the request returns only results that match all of the specified filters.',
          ),
        ),
      ),
      Type: v.pipe(
        v.picklist(['REACTIVE', 'PROACTIVE']),
        v.description(
          ' The type of insights you are searching for (<code>REACTIVE</code> or <code>PROACTIVE</code>). ',
        ),
      ),
    }),
  )
  .output(SearchInsightsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
