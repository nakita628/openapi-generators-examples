import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionResetImageAttributeRouter = t.router({
  getActionResetImageAttribute: t.procedure
    .input(
      z.object({
        Attribute: z.literal('launchPermission'),
        ImageId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('ResetImageAttribute'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionResetImageAttribute: t.procedure
    .input(z.object({ Action: z.literal('ResetImageAttribute'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
