import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { WebhookSchema } from '../components'

const t = initTRPC.create()

export const webhookListJsonRouter = t.router({
  getWebhookListJson: t.procedure
    .input(
      v.object({
        params: v.optional(v.string(), 'id,entity,action,callback'),
        start: v.optional(v.pipe(v.number(), v.integer()), 0),
        count: v.optional(v.pipe(v.number(), v.integer()), 10),
        entity: v.optional(v.string()),
        action: v.optional(v.string()),
        active: v.optional(v.boolean()),
        ids: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ webhook: v.array(WebhookSchema) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
