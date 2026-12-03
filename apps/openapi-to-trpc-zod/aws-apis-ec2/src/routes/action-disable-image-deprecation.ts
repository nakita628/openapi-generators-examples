import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDisableImageDeprecationRouter = t.router({
  getActionDisableImageDeprecation: t.procedure
    .input(
      z.object({
        ImageId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DisableImageDeprecation'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableImageDeprecation: t.procedure
    .input(
      z.object({ Action: z.literal('DisableImageDeprecation'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
