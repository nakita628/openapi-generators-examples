import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const webhookEventsJsonRouter = t.router({
  getWebhookEventsJson: t.procedure
    .output(
      z.object({
        result: z
          .object({
            events: z
              .array(
                z.object({
                  action: z.string().exactOptional(),
                  entity: z.string().exactOptional(),
                  webhook_name: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
