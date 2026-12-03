import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const webhookCountJsonRouter = t.router({
  getWebhookCountJson: t.procedure
    .input(
      z.object({
        entity: z.string().exactOptional(),
        action: z.string().exactOptional(),
        active: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ webhook_count: z.int().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
