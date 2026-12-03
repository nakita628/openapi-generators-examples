import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateEventSubscriptionRouter = t.router({
  getActionCreateEventSubscription: t.procedure
    .input(
      z.object({
        SubscriptionName: z.string().max(2147483647),
        SnsTopicArn: z.string().max(2147483647),
        SourceType: z.string().max(2147483647).exactOptional(),
        SourceIds: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        EventCategories: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        Severity: z.string().max(2147483647).exactOptional(),
        Enabled: z.boolean().exactOptional(),
        Tags: z.array(z.intersection(TagSchema, z.any())).exactOptional(),
        Action: z.literal('CreateEventSubscription'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateEventSubscription: t.procedure
    .input(
      z.object({ Action: z.literal('CreateEventSubscription'), Version: z.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
