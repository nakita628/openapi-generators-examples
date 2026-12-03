import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SubscriptionSchema, UsageRecordSchema, UsageRecordsListSchema } from '../components'

const t = initTRPC.create()

export const subscriptionsRouter = t.router({
  getSubscriptionsSubscriptionId: t.procedure
    .input(z.object({ subscriptionId: z.uuid() }))
    .output(SubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecords: t.procedure
    .input(
      z.object({
        subscriptionId: z.uuid(),
        subscriptionItemId: z.uuid(),
        quantity: z
          .int32()
          .meta({
            description:
              'The initial quantity for the usage record. Must be a whole number that is greater than or equal to 0',
          }),
        timestamp: z.iso
          .datetime({ offset: true })
          .meta({ description: 'DateTime in UTC of when the the product was consumed/used' }),
      }),
    )
    .output(UsageRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecordsUsageRecordId: t.procedure
    .input(
      z.object({
        subscriptionId: z.uuid(),
        subscriptionItemId: z.uuid(),
        usageRecordId: z.uuid(),
        quantity: z
          .int32()
          .meta({
            description:
              'The new quantity for the usage record. Must be a whole number that is greater than or equal to 0',
          }),
      }),
    )
    .output(UsageRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdUsageRecords: t.procedure
    .input(z.object({ subscriptionId: z.uuid() }))
    .output(UsageRecordsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
