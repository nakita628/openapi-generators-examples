import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const webhookUpdateJsonRouter = t.router({
  putWebhookUpdateJson: t.procedure
    .input(
      v.object({
        id: v.string(),
        callback: v.optional(v.string()),
        label: v.optional(v.string()),
        fields: v.optional(v.string()),
        active: v.optional(v.boolean()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ updated: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
