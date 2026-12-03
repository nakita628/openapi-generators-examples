import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDescribePlatformVersionRouter = t.router({
  getActionDescribePlatformVersion: t.procedure
    .input(
      v.object({
        PlatformArn: v.optional(v.string()),
        Action: v.literal('DescribePlatformVersion'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribePlatformVersion: t.procedure
    .input(
      v.object({ Action: v.literal('DescribePlatformVersion'), Version: v.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
