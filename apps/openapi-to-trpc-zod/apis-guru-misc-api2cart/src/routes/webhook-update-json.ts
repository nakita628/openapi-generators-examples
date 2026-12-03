import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const webhookUpdateJsonRouter = t.router({
  putWebhookUpdateJson: t.procedure
    .input(
      z.object({
        id: z.string(),
        callback: z.string().exactOptional(),
        label: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        active: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ updated: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
