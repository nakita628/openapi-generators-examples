import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionEnableVpcClassicLinkRouter = t.router({
  getActionEnableVpcClassicLink: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        VpcId: v.string(),
        Action: v.literal('EnableVpcClassicLink'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableVpcClassicLink: t.procedure
    .input(
      v.object({ Action: v.literal('EnableVpcClassicLink'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
