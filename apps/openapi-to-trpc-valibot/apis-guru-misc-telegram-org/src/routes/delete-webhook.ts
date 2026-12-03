import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const deleteWebhookRouter = t.router({
  postDeleteWebhook: t.procedure
    .input(
      v.partial(
        v.object({
          drop_pending_updates: v.pipe(
            v.boolean(),
            v.description('Pass *True* to drop all pending updates'),
          ),
        }),
      ),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
