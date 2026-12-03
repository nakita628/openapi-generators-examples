import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyEventSubscriptionRouter = t.router({
  getActionModifyEventSubscription: t.procedure
    .input(
      z.object({
        SubscriptionName: z.string().max(2147483647),
        SnsTopicArn: z.string().max(2147483647).exactOptional(),
        SourceType: z.string().max(2147483647).exactOptional(),
        SourceIds: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        EventCategories: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        Severity: z.string().max(2147483647).exactOptional(),
        Enabled: z.boolean().exactOptional(),
        Action: z.literal('ModifyEventSubscription'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyEventSubscription: t.procedure
    .input(
      z.object({ Action: z.literal('ModifyEventSubscription'), Version: z.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
