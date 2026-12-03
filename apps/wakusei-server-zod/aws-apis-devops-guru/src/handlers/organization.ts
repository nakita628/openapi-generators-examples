import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AwsAccountIdSchema,
  DescribeOrganizationHealthResponseSchema,
  DescribeOrganizationOverviewResponseSchema,
  DescribeOrganizationResourceCollectionHealthResponseSchema,
  InsightSeveritiesSchema,
  InsightStatusesSchema,
  ListInsightsAnyStatusFilterSchema,
  ListInsightsClosedStatusFilterSchema,
  ListInsightsOngoingStatusFilterSchema,
  ListOrganizationInsightsResponseSchema,
  OrganizationalUnitIdSchema,
  ResourceCollectionSchema,
  SearchOrganizationInsightsResponseSchema,
  ServiceCollectionSchema,
  TimestampSchema,
} from '../components'

export const postOrganizationHealth = os
  .route({
    method: 'POST',
    path: '/organization/health',
    description:
      'Returns active insights, predictive insights, and resource hours analyzed in last hour.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AccountIds: z
        .array(AwsAccountIdSchema)
        .min(0)
        .max(5)
        .meta({ description: 'The ID of the Amazon Web Services account.' })
        .exactOptional(),
      OrganizationalUnitIds: z
        .array(OrganizationalUnitIdSchema)
        .min(0)
        .max(5)
        .meta({ description: 'The ID of the organizational unit.' })
        .exactOptional(),
    }),
  )
  .output(DescribeOrganizationHealthResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOverview = os
  .route({
    method: 'POST',
    path: '/organization/overview',
    description:
      "Returns an overview of your organization's history based on the specified time range. The overview includes the total reactive and proactive insights.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      FromTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            ' The start of the time range passed in. The start time granularity is at the day level. The floor of the start time is used. Returned information occurred after this day. ',
        }),
      ToTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            ' The end of the time range passed in. The start time granularity is at the day level. The floor of the start time is used. Returned information occurred before this day. If this is not specified, then the current day is used. ',
        })
        .exactOptional(),
      AccountIds: z
        .array(AwsAccountIdSchema)
        .min(0)
        .max(5)
        .meta({ description: 'The ID of the Amazon Web Services account.' })
        .exactOptional(),
      OrganizationalUnitIds: z
        .array(OrganizationalUnitIdSchema)
        .min(0)
        .max(5)
        .meta({ description: 'The ID of the organizational unit.' })
        .exactOptional(),
    }),
  )
  .output(DescribeOrganizationOverviewResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationHealthResourceCollection = os
  .route({
    method: 'POST',
    path: '/organization/health/resource-collection',
    description:
      "Provides an overview of your system's health. If additional member accounts are part of your organization, you can filter those accounts using the <code>AccountIds</code> field.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      NextToken: z.string().exactOptional(),
      OrganizationResourceCollectionType: z
        .enum(['AWS_CLOUD_FORMATION', 'AWS_SERVICE', 'AWS_ACCOUNT', 'AWS_TAGS'])
        .meta({
          description:
            ' An Amazon Web Services resource collection type. This type specifies how analyzed Amazon Web Services resources are defined. The two types of Amazon Web Services resource collections supported are Amazon Web Services CloudFormation stacks and Amazon Web Services resources that contain the same Amazon Web Services tag. DevOps Guru can be configured to analyze the Amazon Web Services resources that are defined in the stacks or that are tagged using the same tag <i>key</i>. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
        }),
      AccountIds: z
        .array(AwsAccountIdSchema)
        .min(0)
        .max(5)
        .meta({ description: 'The ID of the Amazon Web Services account.' })
        .exactOptional(),
      OrganizationalUnitIds: z
        .array(OrganizationalUnitIdSchema)
        .min(0)
        .max(5)
        .meta({ description: 'The ID of the organizational unit.' })
        .exactOptional(),
      MaxResults: z
        .int()
        .min(1)
        .max(500)
        .meta({
          description:
            'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
        })
        .exactOptional(),
    }),
  )
  .output(DescribeOrganizationResourceCollectionHealthResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationInsights = os
  .route({
    method: 'POST',
    path: '/organization/insights',
    description: 'Returns a list of insights associated with the account or OU Id.',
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
      AccountIds: z
        .array(AwsAccountIdSchema)
        .min(0)
        .max(1)
        .meta({ description: 'The ID of the Amazon Web Services account. ' })
        .exactOptional(),
      OrganizationalUnitIds: z
        .array(OrganizationalUnitIdSchema)
        .min(0)
        .max(1)
        .meta({ description: 'The ID of the organizational unit.' })
        .exactOptional(),
    }),
  )
  .output(ListOrganizationInsightsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationInsightsSearch = os
  .route({
    method: 'POST',
    path: '/organization/insights/search',
    description:
      '<p> Returns a list of insights in your organization. You can specify which insights are returned by their start time, one or more statuses (<code>ONGOING</code>, <code>CLOSED</code>, and <code>CLOSED</code>), one or more severities (<code>LOW</code>, <code>MEDIUM</code>, and <code>HIGH</code>), and type (<code>REACTIVE</code> or <code>PROACTIVE</code>). </p> <p> Use the <code>Filters</code> parameter to specify status and severity search parameters. Use the <code>Type</code> parameter to specify <code>REACTIVE</code> or <code>PROACTIVE</code> in your search. </p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      AccountIds: z
        .array(AwsAccountIdSchema)
        .length(1)
        .meta({ description: 'The ID of the Amazon Web Services account. ' }),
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
          ServiceCollection: ServiceCollectionSchema.exactOptional(),
        })
        .meta({
          description:
            ' Filters you can use to specify which events are returned when <code>ListEvents</code> is called. ',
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
  .output(SearchOrganizationInsightsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
