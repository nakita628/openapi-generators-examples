import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      Id: z
        .string()
        .regex(/^[\w-]*$/)
        .min(1)
        .max(100),
      AccountId: z
        .string()
        .regex(/^\d{12}$/)
        .length(12)
        .exactOptional(),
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
    z.object({
      Id: z
        .string()
        .regex(/^[\w-]*$/)
        .min(1)
        .max(100),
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      StatusFilter: z
        .object({
          Ongoing: z
            .intersection(
              ListInsightsOngoingStatusFilterSchema,
              z
                .any()
                .meta({
                  description:
                    ' A <code>ListInsightsAnyStatusFilter</code> that specifies ongoing insights that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
                }),
            )
            .exactOptional(),
          Closed: z
            .intersection(
              ListInsightsClosedStatusFilterSchema,
              z
                .any()
                .meta({
                  description:
                    ' A <code>ListInsightsClosedStatusFilter</code> that specifies closed insights that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
                }),
            )
            .exactOptional(),
          Any: z
            .intersection(
              ListInsightsAnyStatusFilterSchema,
              z
                .any()
                .meta({
                  description:
                    ' A <code>ListInsightsAnyStatusFilter</code> that specifies insights of any status that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            ' A filter used by <code>ListInsights</code> to specify which insights to return. ',
        }),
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      StartTimeRange: z
        .object({
          FromTime: z
            .intersection(
              TimestampSchema,
              z.any().meta({ description: ' The start time of the time range. ' }),
            )
            .exactOptional(),
          ToTime: z
            .intersection(
              TimestampSchema,
              z.any().meta({ description: ' The end time of the time range. ' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            ' A time range used to specify when the behavior of an insight or anomaly started. ',
        }),
      Filters: z
        .object({
          Severities: z
            .intersection(
              InsightSeveritiesSchema,
              z
                .any()
                .meta({
                  description: ' An array of severity values used to search for insights. ',
                }),
            )
            .exactOptional(),
          Statuses: z
            .intersection(
              InsightStatusesSchema,
              z
                .any()
                .meta({ description: ' An array of status values used to search for insights. ' }),
            )
            .exactOptional(),
          ResourceCollection: ResourceCollectionSchema.exactOptional(),
          ServiceCollection: z
            .intersection(
              ServiceCollectionSchema,
              z
                .any()
                .meta({
                  description: 'A collection of the names of Amazon Web Services services.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Specifies values used to filter responses when searching for insights. You can use a <code>ResourceCollection</code>, <code>ServiceCollection</code>, array of severities, and an array of status values. Each filter type contains one or more values to search for. If you specify multiple filter types, the filter types are joined with an <code>AND</code>, and the request returns only results that match all of the specified filters.',
        })
        .exactOptional(),
      Type: z
        .enum(['REACTIVE', 'PROACTIVE'])
        .meta({
          description:
            ' The type of insights you are searching for (<code>REACTIVE</code> or <code>PROACTIVE</code>). ',
        }),
    }),
  )
  .output(SearchInsightsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
