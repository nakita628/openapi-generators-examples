import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { ConsolidationStrategySchema, QueryDriveActivityResponseSchema } from './components'

export const contract = {
  postV2ActivityQuery: oc
    .route({
      method: 'POST',
      path: '/v2/activity:query',
      tags: ['activity'],
      description: 'Query past activity in Google Drive.',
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
        ancestorName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Return activities for this Drive folder, plus all children and descendants. The format is `items/ITEM_ID`.',
            ),
          ),
        ),
        consolidationStrategy: v.optional(ConsolidationStrategySchema),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The filtering for items returned from this query request. The format of the filter string is a sequence of expressions, joined by an optional "AND", where each expression is of the form "field operator value". Supported fields: - `time`: Uses numerical operators on date values either in terms of milliseconds since Jan 1, 1970 or in RFC 3339 format. Examples: - `time > 1452409200000 AND time <= 1492812924310` - `time >= "2016-01-10T01:02:03-05:00"` - `detail.action_detail_case`: Uses the "has" operator (:) and either a singular value or a list of allowed action types enclosed in parentheses, separated by a space. To exclude a result from the response, prepend a hyphen (`-`) to the beginning of the filter string. Examples: - `detail.action_detail_case:RENAME` - `detail.action_detail_case:(CREATE RESTORE)` - `-detail.action_detail_case:MOVE` ',
            ),
          ),
        ),
        itemName: v.optional(
          v.pipe(
            v.string(),
            v.description('Return activities for this Drive item. The format is `items/ITEM_ID`.'),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The minimum number of activities desired in the response; the server attempts to return at least this quantity. The server may also return fewer activities if it has a partial response ready before the request times out. If not set, a default value is used.',
            ),
          ),
        ),
        pageToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The token identifies which page of results to return. Set this to the next_page_token value returned from a previous query to obtain the following page of results. If not set, the first page of results is returned.',
            ),
          ),
        ),
      }),
    )
    .output(QueryDriveActivityResponseSchema),
}
