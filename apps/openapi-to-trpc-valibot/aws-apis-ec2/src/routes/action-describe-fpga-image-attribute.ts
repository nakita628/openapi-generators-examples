import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDescribeFpgaImageAttributeRouter = t.router({
  getActionDescribeFpgaImageAttribute: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        FpgaImageId: v.string(),
        Attribute: v.picklist(['description', 'name', 'loadPermission', 'productCodes']),
        Action: v.literal('DescribeFpgaImageAttribute'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeFpgaImageAttribute: t.procedure
    .input(
      v.object({
        Action: v.literal('DescribeFpgaImageAttribute'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
