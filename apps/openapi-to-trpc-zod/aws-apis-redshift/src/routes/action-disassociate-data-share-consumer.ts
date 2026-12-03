import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDisassociateDataShareConsumerRouter = t.router({
  getActionDisassociateDataShareConsumer: t.procedure
    .input(
      z.object({
        DataShareArn: z.string().max(2147483647),
        DisassociateEntireAccount: z.boolean().exactOptional(),
        ConsumerArn: z.string().max(2147483647).exactOptional(),
        ConsumerRegion: z.string().max(2147483647).exactOptional(),
        Action: z.literal('DisassociateDataShareConsumer'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateDataShareConsumer: t.procedure
    .input(
      z.object({
        Action: z.literal('DisassociateDataShareConsumer'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
