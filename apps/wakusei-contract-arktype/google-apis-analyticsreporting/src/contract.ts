import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'reportRequests?': type(ReportRequestSchema)
          .array()
          .describe(
            'Requests, each request will have a separate response. There can be a maximum of 5 requests. All requests should have the same `dateRanges`, `viewId`, `segments`, `samplingLevel`, and `cohortGroup`.',
          ),
        'useResourceQuotas?': type('boolean').describe(
          'Enables [resource based quotas](/analytics/devguides/reporting/core/v4/limits-quotas#analytics_reporting_api_v4), (defaults to `False`). If this field is set to `True` the per view (profile) quotas are governed by the computational cost of the request. Note that using cost based quotas will higher enable sampling rates. (10 Million for `SMALL`, 100M for `LARGE`. See the [limits and quotas documentation](/analytics/devguides/reporting/core/v4/limits-quotas#analytics_reporting_api_v4) for details.',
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
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'activityTypes?': type(
          "'ACTIVITY_TYPE_UNSPECIFIED' | 'PAGEVIEW' | 'SCREENVIEW' | 'GOAL' | 'ECOMMERCE' | 'EVENT'",
        )
          .array()
          .describe(
            'Set of all activity types being requested. Only acvities matching these types will be returned in the response. If empty, all activies will be returned.',
          ),
        'dateRange?': DateRangeSchema,
        'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          "Page size is for paging and specifies the maximum number of returned rows. Page size should be > 0. If the value is 0 or if the field isn't specified, the request returns the default of 1000 rows per page.",
        ),
        'pageToken?': type('string').describe(
          'A continuation token to get the next page of the results. Adding this to the request will return the rows after the pageToken. The pageToken should be the value returned in the nextPageToken parameter in the response to the [SearchUserActivityRequest](#SearchUserActivityRequest) request.',
        ),
        'user?': UserSchema,
        'viewId?': type('string').describe(
          'Required. The Analytics [view ID](https://support.google.com/analytics/answer/1009618) from which to retrieve data. Every [SearchUserActivityRequest](#SearchUserActivityRequest) must contain the `viewId`.',
        ),
      }),
    )
    .output(SearchUserActivityResponseSchema),
}
