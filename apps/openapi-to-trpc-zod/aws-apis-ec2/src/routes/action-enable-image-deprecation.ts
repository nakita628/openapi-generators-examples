import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionEnableImageDeprecationRouter = t.router({
  getActionEnableImageDeprecation: t.procedure
    .input(
      z.object({
        ImageId: z.string(),
        DeprecateAt: z.iso.datetime({ offset: true }),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('EnableImageDeprecation'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableImageDeprecation: t.procedure
    .input(
      z.object({ Action: z.literal('EnableImageDeprecation'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
