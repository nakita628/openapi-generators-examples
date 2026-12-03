import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListNotificationRulesFilterSchema, ListNotificationRulesResultSchema } from '../components'

export const postListNotificationRules = os
  .route({
    method: 'POST',
    path: '/listNotificationRules',
    description: 'Returns a list of the notification rules for an Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Filters: v.optional(
        v.pipe(
          v.array(ListNotificationRulesFilterSchema),
          v.description(
            '<p>The filters to use to return information by service or resource type. For valid values, see <a>ListNotificationRulesFilter</a>.</p> <note> <p>A filter with the same name can appear more than once when used with OR statements. Filters with different names should be applied with AND statements.</p> </note>',
          ),
        ),
      ),
    }),
  )
  .output(ListNotificationRulesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
