import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeauthorizeDataShareRouter = t.router({
  getActionDeauthorizeDataShare: t.procedure
    .input(
      z.object({
        DataShareArn: z.string().max(2147483647),
        ConsumerIdentifier: z.string().max(2147483647),
        Action: z.literal('DeauthorizeDataShare'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeauthorizeDataShare: t.procedure
    .input(
      z.object({ Action: z.literal('DeauthorizeDataShare'), Version: z.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
