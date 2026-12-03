import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          reportRequests: Schema.optionalKey(
            Schema.Array(ReportRequestSchema).annotate({
              description:
                'Requests, each request will have a separate response. There can be a maximum of 5 requests. All requests should have the same `dateRanges`, `viewId`, `segments`, `samplingLevel`, and `cohortGroup`.',
            }),
          ),
          useResourceQuotas: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Enables [resource based quotas](/analytics/devguides/reporting/core/v4/limits-quotas#analytics_reporting_api_v4), (defaults to `False`). If this field is set to `True` the per view (profile) quotas are governed by the computational cost of the request. Note that using cost based quotas will higher enable sampling rates. (10 Million for `SMALL`, 100M for `LARGE`. See the [limits and quotas documentation](/analytics/devguides/reporting/core/v4/limits-quotas#analytics_reporting_api_v4) for details.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetReportsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4UserActivitySearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          activityTypes: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'ACTIVITY_TYPE_UNSPECIFIED',
                'PAGEVIEW',
                'SCREENVIEW',
                'GOAL',
                'ECOMMERCE',
                'EVENT',
              ]),
            ).annotate({
              description:
                'Set of all activity types being requested. Only acvities matching these types will be returned in the response. If empty, all activies will be returned.',
            }),
          ),
          dateRange: Schema.optionalKey(
            DateRangeSchema.annotate({
              description:
                'Date range for which to retrieve the user activity. If a date range is not provided, the default date range is (startDate: current date - 7 days, endDate: current date - 1 day).',
            }),
          ),
          pageSize: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                "Page size is for paging and specifies the maximum number of returned rows. Page size should be > 0. If the value is 0 or if the field isn't specified, the request returns the default of 1000 rows per page.",
            }),
          ),
          pageToken: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A continuation token to get the next page of the results. Adding this to the request will return the rows after the pageToken. The pageToken should be the value returned in the nextPageToken parameter in the response to the [SearchUserActivityRequest](#SearchUserActivityRequest) request.',
            }),
          ),
          user: Schema.optionalKey(
            UserSchema.annotate({
              description:
                'Required. Unique user Id to query for. Every [SearchUserActivityRequest](#SearchUserActivityRequest) must contain this field.',
            }),
          ),
          viewId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The Analytics [view ID](https://support.google.com/analytics/answer/1009618) from which to retrieve data. Every [SearchUserActivityRequest](#SearchUserActivityRequest) must contain the `viewId`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchUserActivityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
