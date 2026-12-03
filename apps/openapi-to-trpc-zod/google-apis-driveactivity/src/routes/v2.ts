import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConsolidationStrategySchema, QueryDriveActivityResponseSchema } from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  postV2ActivityQuery: t.procedure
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
        ancestorName: z
          .string()
          .meta({
            description:
              'Return activities for this Drive folder, plus all children and descendants. The format is `items/ITEM_ID`.',
          })
          .exactOptional(),
        consolidationStrategy: ConsolidationStrategySchema.meta({
          description:
            "Details on how to consolidate related actions that make up the activity. If not set, then related actions aren't consolidated.",
        }).exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              'The filtering for items returned from this query request. The format of the filter string is a sequence of expressions, joined by an optional "AND", where each expression is of the form "field operator value". Supported fields: - `time`: Uses numerical operators on date values either in terms of milliseconds since Jan 1, 1970 or in RFC 3339 format. Examples: - `time > 1452409200000 AND time <= 1492812924310` - `time >= "2016-01-10T01:02:03-05:00"` - `detail.action_detail_case`: Uses the "has" operator (:) and either a singular value or a list of allowed action types enclosed in parentheses, separated by a space. To exclude a result from the response, prepend a hyphen (`-`) to the beginning of the filter string. Examples: - `detail.action_detail_case:RENAME` - `detail.action_detail_case:(CREATE RESTORE)` - `-detail.action_detail_case:MOVE` ',
          })
          .exactOptional(),
        itemName: z
          .string()
          .meta({
            description: 'Return activities for this Drive item. The format is `items/ITEM_ID`.',
          })
          .exactOptional(),
        pageSize: z
          .int32()
          .meta({
            description:
              'The minimum number of activities desired in the response; the server attempts to return at least this quantity. The server may also return fewer activities if it has a partial response ready before the request times out. If not set, a default value is used.',
          })
          .exactOptional(),
        pageToken: z
          .string()
          .meta({
            description:
              'The token identifies which page of results to return. Set this to the next_page_token value returned from a previous query to obtain the following page of results. If not set, the first page of results is returned.',
          })
          .exactOptional(),
      }),
    )
    .output(QueryDriveActivityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
