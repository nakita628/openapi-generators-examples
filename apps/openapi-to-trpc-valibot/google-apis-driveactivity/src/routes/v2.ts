import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ConsolidationStrategySchema, QueryDriveActivityResponseSchema } from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  postV2ActivityQuery: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          ancestorName: v.pipe(
            v.string(),
            v.description(
              'Return activities for this Drive folder, plus all children and descendants. The format is `items/ITEM_ID`.',
            ),
          ),
          consolidationStrategy: v.pipe(
            ConsolidationStrategySchema,
            v.description(
              "Details on how to consolidate related actions that make up the activity. If not set, then related actions aren't consolidated.",
            ),
          ),
          filter: v.pipe(
            v.string(),
            v.description(
              'The filtering for items returned from this query request. The format of the filter string is a sequence of expressions, joined by an optional "AND", where each expression is of the form "field operator value". Supported fields: - `time`: Uses numerical operators on date values either in terms of milliseconds since Jan 1, 1970 or in RFC 3339 format. Examples: - `time > 1452409200000 AND time <= 1492812924310` - `time >= "2016-01-10T01:02:03-05:00"` - `detail.action_detail_case`: Uses the "has" operator (:) and either a singular value or a list of allowed action types enclosed in parentheses, separated by a space. To exclude a result from the response, prepend a hyphen (`-`) to the beginning of the filter string. Examples: - `detail.action_detail_case:RENAME` - `detail.action_detail_case:(CREATE RESTORE)` - `-detail.action_detail_case:MOVE` ',
            ),
          ),
          itemName: v.pipe(
            v.string(),
            v.description('Return activities for this Drive item. The format is `items/ITEM_ID`.'),
          ),
          pageSize: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The minimum number of activities desired in the response; the server attempts to return at least this quantity. The server may also return fewer activities if it has a partial response ready before the request times out. If not set, a default value is used.',
            ),
          ),
          pageToken: v.pipe(
            v.string(),
            v.description(
              'The token identifies which page of results to return. Set this to the next_page_token value returned from a previous query to obtain the following page of results. If not set, the first page of results is returned.',
            ),
          ),
        }),
      ),
    )
    .output(QueryDriveActivityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
