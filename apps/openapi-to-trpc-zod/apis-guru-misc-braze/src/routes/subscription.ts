import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const subscriptionRouter = t.router({
  getSubscriptionStatusGet: t.procedure
    .input(
      z.object({
        subscription_group_id: z
          .string()
          .meta({ examples: ['{{subscription_group_id}}'] })
          .exactOptional(),
        external_id: z
          .string()
          .meta({ examples: ['{{external_identifier}}'] })
          .exactOptional(),
        phone: z
          .string()
          .meta({ examples: ['+11112223333'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionUserStatus: t.procedure
    .input(
      z.object({
        external_id: z
          .string()
          .meta({ examples: ['{{external_id}}'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['100'] })
          .exactOptional(),
        offset: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
        phone: z
          .string()
          .meta({ examples: ['+11112223333'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
