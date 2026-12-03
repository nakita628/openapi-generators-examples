import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SubscriberSchema } from '../components'

const t = initTRPC.create()

export const subscriberListJsonRouter = t.router({
  getSubscriberListJson: t.procedure
    .input(
      z.object({
        start: z.int().default(0).exactOptional(),
        count: z.int().default(10).exactOptional(),
        subscribed: z.boolean().exactOptional(),
        store_id: z.string().exactOptional(),
        email: z.string().exactOptional(),
        params: z.string().default('force_all').exactOptional(),
        exclude: z.string().exactOptional(),
        created_from: z.string().exactOptional(),
        created_to: z.string().exactOptional(),
        modified_from: z.string().exactOptional(),
        modified_to: z.string().exactOptional(),
        page_cursor: z.string().exactOptional(),
        response_fields: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z
          .object({
            subscribers: z.array(SubscriberSchema).exactOptional(),
            total_count: z.int().exactOptional(),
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
