import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListNotificationRulesFilterSchema, ListNotificationRulesResultSchema } from '../components'

const t = initTRPC.create()

export const listNotificationRulesRouter = t.router({
  postListNotificationRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          Filters: Schema.optionalKey(
            Schema.Array(ListNotificationRulesFilterSchema).annotate({
              description:
                '<p>The filters to use to return information by service or resource type. For valid values, see <a>ListNotificationRulesFilter</a>.</p> <note> <p>A filter with the same name can appear more than once when used with OR statements. Filters with different names should be applied with AND statements.</p> </note>',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListNotificationRulesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
