import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyEventSubscriptionRouter = t.router({
  getActionModifyEventSubscription: t.procedure
    .input(
      z.object({
        SubscriptionName: z.string(),
        SnsTopicArn: z.string().exactOptional(),
        SourceType: z.string().exactOptional(),
        EventCategories: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        Enabled: z.boolean().exactOptional(),
        Action: z.literal('ModifyEventSubscription'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyEventSubscription: t.procedure
    .input(
      z.object({ Action: z.literal('ModifyEventSubscription'), Version: z.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
