import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const deleteWebhookRouter = t.router({
  postDeleteWebhook: t.procedure
    .input(
      z.object({
        drop_pending_updates: z
          .boolean()
          .meta({ description: 'Pass *True* to drop all pending updates' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ok: z.boolean().default(true), result: z.boolean().default(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
