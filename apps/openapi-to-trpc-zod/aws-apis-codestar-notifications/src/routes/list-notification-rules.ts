import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListNotificationRulesFilterSchema, ListNotificationRulesResultSchema } from '../components'

const t = initTRPC.create()

export const listNotificationRulesRouter = t.router({
  postListNotificationRules: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .array(ListNotificationRulesFilterSchema)
          .meta({
            description:
              '<p>The filters to use to return information by service or resource type. For valid values, see <a>ListNotificationRulesFilter</a>.</p> <note> <p>A filter with the same name can appear more than once when used with OR statements. Filters with different names should be applied with AND statements.</p> </note>',
          })
          .exactOptional(),
      }),
    )
    .output(ListNotificationRulesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
