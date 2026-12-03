import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConsolidationStrategySchema, QueryDriveActivityResponseSchema } from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  postV2ActivityQuery: t.procedure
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
          ancestorName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Return activities for this Drive folder, plus all children and descendants. The format is `items/ITEM_ID`.',
            }),
          ),
          consolidationStrategy: Schema.optionalKey(
            ConsolidationStrategySchema.annotate({
              description:
                "Details on how to consolidate related actions that make up the activity. If not set, then related actions aren't consolidated.",
            }),
          ),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The filtering for items returned from this query request. The format of the filter string is a sequence of expressions, joined by an optional "AND", where each expression is of the form "field operator value". Supported fields: - `time`: Uses numerical operators on date values either in terms of milliseconds since Jan 1, 1970 or in RFC 3339 format. Examples: - `time > 1452409200000 AND time <= 1492812924310` - `time >= "2016-01-10T01:02:03-05:00"` - `detail.action_detail_case`: Uses the "has" operator (:) and either a singular value or a list of allowed action types enclosed in parentheses, separated by a space. To exclude a result from the response, prepend a hyphen (`-`) to the beginning of the filter string. Examples: - `detail.action_detail_case:RENAME` - `detail.action_detail_case:(CREATE RESTORE)` - `-detail.action_detail_case:MOVE` ',
            }),
          ),
          itemName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Return activities for this Drive item. The format is `items/ITEM_ID`.',
            }),
          ),
          pageSize: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The minimum number of activities desired in the response; the server attempts to return at least this quantity. The server may also return fewer activities if it has a partial response ready before the request times out. If not set, a default value is used.',
            }),
          ),
          pageToken: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The token identifies which page of results to return. Set this to the next_page_token value returned from a previous query to obtain the following page of results. If not set, the first page of results is returned.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QueryDriveActivityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
