import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  DateRangeSchema,
  GetReportsResponseSchema,
  ReportRequestSchema,
  SearchUserActivityResponseSchema,
  UserSchema,
} from './components'

export const contract = {
  postV4ReportsBatchGet: oc
    .route({
      method: 'POST',
      path: '/v4/reports:batchGet',
      tags: ['reports'],
      description: 'Returns the Analytics data.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        reportRequests: v.optional(
          v.pipe(
            v.array(ReportRequestSchema),
            v.description(
              'Requests, each request will have a separate response. There can be a maximum of 5 requests. All requests should have the same `dateRanges`, `viewId`, `segments`, `samplingLevel`, and `cohortGroup`.',
            ),
          ),
        ),
        useResourceQuotas: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Enables [resource based quotas](/analytics/devguides/reporting/core/v4/limits-quotas#analytics_reporting_api_v4), (defaults to `False`). If this field is set to `True` the per view (profile) quotas are governed by the computational cost of the request. Note that using cost based quotas will higher enable sampling rates. (10 Million for `SMALL`, 100M for `LARGE`. See the [limits and quotas documentation](/analytics/devguides/reporting/core/v4/limits-quotas#analytics_reporting_api_v4) for details.',
            ),
          ),
        ),
      }),
    )
    .output(GetReportsResponseSchema),
  postV4UserActivitySearch: oc
    .route({
      method: 'POST',
      path: '/v4/userActivity:search',
      tags: ['userActivity'],
      description: 'Returns User Activity data.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        activityTypes: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'ACTIVITY_TYPE_UNSPECIFIED',
                'PAGEVIEW',
                'SCREENVIEW',
                'GOAL',
                'ECOMMERCE',
                'EVENT',
              ]),
            ),
            v.description(
              'Set of all activity types being requested. Only acvities matching these types will be returned in the response. If empty, all activies will be returned.',
            ),
          ),
        ),
        dateRange: v.optional(DateRangeSchema),
        pageSize: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              "Page size is for paging and specifies the maximum number of returned rows. Page size should be > 0. If the value is 0 or if the field isn't specified, the request returns the default of 1000 rows per page.",
            ),
          ),
        ),
        pageToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A continuation token to get the next page of the results. Adding this to the request will return the rows after the pageToken. The pageToken should be the value returned in the nextPageToken parameter in the response to the [SearchUserActivityRequest](#SearchUserActivityRequest) request.',
            ),
          ),
        ),
        user: v.optional(UserSchema),
        viewId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The Analytics [view ID](https://support.google.com/analytics/answer/1009618) from which to retrieve data. Every [SearchUserActivityRequest](#SearchUserActivityRequest) must contain the `viewId`.',
            ),
          ),
        ),
      }),
    )
    .output(SearchUserActivityResponseSchema),
}
