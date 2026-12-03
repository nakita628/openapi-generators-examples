import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionCreateDefaultVpcRouter = t.router({
  getActionCreateDefaultVpc: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('CreateDefaultVpc'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDefaultVpc: t.procedure
    .input(z.object({ Action: z.literal('CreateDefaultVpc'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
