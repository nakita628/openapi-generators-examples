import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ActionNotificationExportResultEntitySchema } from '../components'

const t = initTRPC.create()

export const actionNotificationExportResultsRouter = t.router({
  getActionNotificationExportResults: t.procedure
    .input(
      z.object({
        user_id: z.int32().exactOptional(),
        cursor: z.string().exactOptional(),
        per_page: z.int32().exactOptional(),
        action_notification_export_id: z.int32(),
      }),
    )
    .output(z.array(ActionNotificationExportResultEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
