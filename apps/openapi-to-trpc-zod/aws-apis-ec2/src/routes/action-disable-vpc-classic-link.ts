import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDisableVpcClassicLinkRouter = t.router({
  getActionDisableVpcClassicLink: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        VpcId: z.string(),
        Action: z.literal('DisableVpcClassicLink'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableVpcClassicLink: t.procedure
    .input(
      z.object({ Action: z.literal('DisableVpcClassicLink'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
