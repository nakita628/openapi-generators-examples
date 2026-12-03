import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ActionNotificationExportResultEntitySchema } from '../components'

const t = initTRPC.create()

export const actionNotificationExportResultsRouter = t.router({
  getActionNotificationExportResults: t.procedure
    .input(
      v.object({
        user_id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        action_notification_export_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(v.array(ActionNotificationExportResultEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
