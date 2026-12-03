import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ToggleWebhookNotificationsSchema, TopicsValueSchema } from '../components'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  putNotificationsWebhooks: t.procedure
    .input(
      v.partial(
        v.strictObject({
          enabled: v.pipe(
            v.boolean(),
            v.description('Enable or disable webhook notifications on the project'),
          ),
          topics: v.pipe(
            v.array(TopicsValueSchema),
            v.description('List of topics to send notifications for'),
          ),
          source_id: v.pipe(
            v.string(),
            v.description('The Hookdeck Source to send the webhook to'),
          ),
        }),
      ),
    )
    .output(ToggleWebhookNotificationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
