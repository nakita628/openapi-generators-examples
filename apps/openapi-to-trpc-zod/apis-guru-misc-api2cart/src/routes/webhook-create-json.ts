import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const webhookCreateJsonRouter = t.router({
  postWebhookCreateJson: t.procedure
    .input(
      z.object({
        entity: z.string(),
        action: z.string(),
        callback: z.string().exactOptional(),
        label: z.string().exactOptional(),
        fields: z.string().default('force_all').exactOptional(),
        active: z.boolean().default(true).exactOptional(),
        store_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ id: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
