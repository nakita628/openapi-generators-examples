import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ToggleWebhookNotificationsSchema, TopicsValueSchema } from '../components'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  putNotificationsWebhooks: t.procedure
    .input(
      z.strictObject({
        enabled: z
          .boolean()
          .meta({ description: 'Enable or disable webhook notifications on the project' })
          .exactOptional(),
        topics: z
          .array(TopicsValueSchema)
          .meta({ description: 'List of topics to send notifications for' })
          .exactOptional(),
        source_id: z
          .string()
          .meta({ description: 'The Hookdeck Source to send the webhook to' })
          .exactOptional(),
      }),
    )
    .output(ToggleWebhookNotificationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
