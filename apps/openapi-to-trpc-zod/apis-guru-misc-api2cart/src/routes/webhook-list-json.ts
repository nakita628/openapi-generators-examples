import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { WebhookSchema } from '../components'

const t = initTRPC.create()

export const webhookListJsonRouter = t.router({
  getWebhookListJson: t.procedure
    .input(
      z.object({
        params: z.string().default('id,entity,action,callback').exactOptional(),
        start: z.int().default(0).exactOptional(),
        count: z.int().default(10).exactOptional(),
        entity: z.string().exactOptional(),
        action: z.string().exactOptional(),
        active: z.boolean().exactOptional(),
        ids: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ webhook: z.array(WebhookSchema).exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
