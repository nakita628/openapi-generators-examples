import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const webhookCreateJsonRouter = t.router({
  postWebhookCreateJson: t.procedure
    .input(
      v.object({
        entity: v.string(),
        action: v.string(),
        callback: v.optional(v.string()),
        label: v.optional(v.string()),
        fields: v.optional(v.string(), 'force_all'),
        active: v.optional(v.boolean(), true),
        store_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ id: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
