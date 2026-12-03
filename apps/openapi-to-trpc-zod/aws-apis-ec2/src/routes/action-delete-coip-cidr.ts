import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteCoipCidrRouter = t.router({
  getActionDeleteCoipCidr: t.procedure
    .input(
      z.object({
        Cidr: z.string(),
        CoipPoolId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DeleteCoipCidr'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteCoipCidr: t.procedure
    .input(z.object({ Action: z.literal('DeleteCoipCidr'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
