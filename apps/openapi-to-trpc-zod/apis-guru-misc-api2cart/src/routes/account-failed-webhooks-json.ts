import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { A2CDateTimeSchema } from '../components'

const t = initTRPC.create()

export const accountFailedWebhooksJsonRouter = t.router({
  getAccountFailedWebhooksJson: t.procedure
    .input(
      z.object({
        count: z.int().default(10).exactOptional(),
        start: z.int().default(0).exactOptional(),
        ids: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z
          .object({
            all_failed_webhook: z.string().exactOptional(),
            webhook: z
              .array(
                z.object({
                  entity_id: z.string().exactOptional(),
                  time: A2CDateTimeSchema.exactOptional(),
                  webhook_id: z.int().exactOptional(),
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
