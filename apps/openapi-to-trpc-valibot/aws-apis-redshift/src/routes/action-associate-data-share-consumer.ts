import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionAssociateDataShareConsumerRouter = t.router({
  getActionAssociateDataShareConsumer: t.procedure
    .input(
      v.object({
        DataShareArn: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        AssociateEntireAccount: v.optional(v.boolean()),
        ConsumerArn: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        ConsumerRegion: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        Action: v.literal('AssociateDataShareConsumer'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateDataShareConsumer: t.procedure
    .input(
      v.object({
        Action: v.literal('AssociateDataShareConsumer'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
