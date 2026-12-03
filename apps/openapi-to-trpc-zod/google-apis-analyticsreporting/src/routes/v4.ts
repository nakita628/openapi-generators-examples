import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DateRangeSchema,
  GetReportsResponseSchema,
  ReportRequestSchema,
  SearchUserActivityResponseSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const v4Router = t.router({
  postV4ReportsBatchGet: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        reportRequests: z
          .array(ReportRequestSchema)
          .meta({
            description:
              'Requests, each request will have a separate response. There can be a maximum of 5 requests. All requests should have the same `dateRanges`, `viewId`, `segments`, `samplingLevel`, and `cohortGroup`.',
          })
          .exactOptional(),
        useResourceQuotas: z
          .boolean()
          .meta({
            description:
              'Enables [resource based quotas](/analytics/devguides/reporting/core/v4/limits-quotas#analytics_reporting_api_v4), (defaults to `False`). If this field is set to `True` the per view (profile) quotas are governed by the computational cost of the request. Note that using cost based quotas will higher enable sampling rates. (10 Million for `SMALL`, 100M for `LARGE`. See the [limits and quotas documentation](/analytics/devguides/reporting/core/v4/limits-quotas#analytics_reporting_api_v4) for details.',
          })
          .exactOptional(),
      }),
    )
    .output(GetReportsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4UserActivitySearch: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        activityTypes: z
          .array(
            z.enum([
              'ACTIVITY_TYPE_UNSPECIFIED',
              'PAGEVIEW',
              'SCREENVIEW',
              'GOAL',
              'ECOMMERCE',
              'EVENT',
            ]),
          )
          .meta({
            description:
              'Set of all activity types being requested. Only acvities matching these types will be returned in the response. If empty, all activies will be returned.',
          })
          .exactOptional(),
        dateRange: DateRangeSchema.meta({
          description:
            'Date range for which to retrieve the user activity. If a date range is not provided, the default date range is (startDate: current date - 7 days, endDate: current date - 1 day).',
        }).exactOptional(),
        pageSize: z
          .int32()
          .meta({
            description:
              "Page size is for paging and specifies the maximum number of returned rows. Page size should be > 0. If the value is 0 or if the field isn't specified, the request returns the default of 1000 rows per page.",
          })
          .exactOptional(),
        pageToken: z
          .string()
          .meta({
            description:
              'A continuation token to get the next page of the results. Adding this to the request will return the rows after the pageToken. The pageToken should be the value returned in the nextPageToken parameter in the response to the [SearchUserActivityRequest](#SearchUserActivityRequest) request.',
          })
          .exactOptional(),
        user: UserSchema.meta({
          description:
            'Required. Unique user Id to query for. Every [SearchUserActivityRequest](#SearchUserActivityRequest) must contain this field.',
        }).exactOptional(),
        viewId: z
          .string()
          .meta({
            description:
              'Required. The Analytics [view ID](https://support.google.com/analytics/answer/1009618) from which to retrieve data. Every [SearchUserActivityRequest](#SearchUserActivityRequest) must contain the `viewId`.',
          })
          .exactOptional(),
      }),
    )
    .output(SearchUserActivityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
