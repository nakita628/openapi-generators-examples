import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDisableVpcClassicLinkRouter = t.router({
  getActionDisableVpcClassicLink: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        VpcId: v.string(),
        Action: v.literal('DisableVpcClassicLink'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableVpcClassicLink: t.procedure
    .input(
      v.object({ Action: v.literal('DisableVpcClassicLink'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
