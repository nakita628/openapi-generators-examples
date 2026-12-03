import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribePlatformVersionRouter = t.router({
  getActionDescribePlatformVersion: t.procedure
    .input(
      z.object({
        PlatformArn: z.string().exactOptional(),
        Action: z.literal('DescribePlatformVersion'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribePlatformVersion: t.procedure
    .input(
      z.object({ Action: z.literal('DescribePlatformVersion'), Version: z.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
